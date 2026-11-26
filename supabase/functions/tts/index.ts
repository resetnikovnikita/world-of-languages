// =========================================================================
// WordDeck — озвучка слов: Google Cloud Text-to-Speech за серверной функцией
//
// Клиент присылает { text, lang, rate } и получает MP3. Ключ Google лежит
// в секрете GOOGLE_TTS_API_KEY и в браузер не попадает.
//
// Кэш: готовый звук сохраняется в Supabase Storage, бакет tts-cache,
// по пути <язык>/<голос>/<скорость>/<sha256 текста>.mp3. Второй запрос
// того же слова отдаётся из бакета, без обращения в Google.
//
// Развёртывание:
//   supabase secrets set GOOGLE_TTS_API_KEY=<ключ>
//   supabase functions deploy tts
// Бакет создаёт sql/08-style-tts.sql; если его нет, функция создаст сама.
// =========================================================================
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Expose-Headers': 'x-tts-cache',
};
const BUCKET = 'tts-cache';
const MAX_CHARS = 300;
const SLOW = 0.75;

// язык изучаемого слова → код языка и нейронный голос Google.
// Если голоса с таким именем у Google нет, запрос повторяется без имени —
// тогда Google сам подбирает голос для этого языка.
const VOICES: Record<string, { code: string; name: string }> = {
  en: { code: 'en-US', name: 'en-US-Neural2-F' },
  ru: { code: 'ru-RU', name: 'ru-RU-Wavenet-A' },
  es: { code: 'es-ES', name: 'es-ES-Neural2-A' },
  fr: { code: 'fr-FR', name: 'fr-FR-Neural2-A' },
  de: { code: 'de-DE', name: 'de-DE-Neural2-F' },
  it: { code: 'it-IT', name: 'it-IT-Neural2-A' },
  pt: { code: 'pt-PT', name: 'pt-PT-Wavenet-A' },
  zh: { code: 'cmn-CN', name: 'cmn-CN-Wavenet-A' },
  ja: { code: 'ja-JP', name: 'ja-JP-Neural2-B' },
  ko: { code: 'ko-KR', name: 'ko-KR-Neural2-A' },
  ar: { code: 'ar-XA', name: 'ar-XA-Wavenet-A' },
  tr: { code: 'tr-TR', name: 'tr-TR-Wavenet-A' },
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
const audio = (bytes: Uint8Array | ArrayBuffer, cache: 'hit' | 'miss') =>
  new Response(bytes, { headers: { ...CORS, 'Content-Type': 'audio/mpeg', 'x-tts-cache': cache } });

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function synthesize(key: string, text: string, code: string, name: string | null, rate: number) {
  const voice: Record<string, string> = { languageCode: code };
  if (name) voice.name = name;
  return await fetch('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + encodeURIComponent(key), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text },
      voice,
      audioConfig: { audioEncoding: 'MP3', speakingRate: rate },
    }),
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);

  const url = Deno.env.get('SUPABASE_URL') ?? '';
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const googleKey = Deno.env.get('GOOGLE_TTS_API_KEY') ?? '';

  // озвучка — только для вошедших: иначе функцией мог бы пользоваться кто угодно за наш счёт
  // (проверяем сами, служебным клиентом: функция развёрнута без проверки JWT на шлюзе)
  const admin = createClient(url, service);
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  if (userErr || !userData?.user) return json({ error: 'unauthorized' }, 401);

  let body: { text?: unknown; lang?: unknown; rate?: unknown };
  try {
    body = await req.json();
  } catch (_e) {
    return json({ error: 'bad json' }, 400);
  }
  const text = String(body.text ?? '').trim().slice(0, MAX_CHARS);
  if (!text) return json({ error: 'empty text' }, 400);
  const lang = String(body.lang ?? 'en').toLowerCase().slice(0, 2);
  const v = VOICES[lang] ?? VOICES.en;
  const rate = Number(body.rate) < 1 ? SLOW : 1;

  const path =`${v.code}/${v.name}/${rate}/${await sha256Hex(text)}.mp3`;

  // 1. кэш
  const cached = await admin.storage.from(BUCKET).download(path);
  if (cached.data) return audio(await cached.data.arrayBuffer(), 'hit');

  // 2. Google
  if (!googleKey) return json({ error: 'GOOGLE_TTS_API_KEY is not set' }, 503);
  let res = await synthesize(googleKey, text, v.code, v.name, rate);
  if (res.status === 400) res = await synthesize(googleKey, text, v.code, null, rate);
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    console.error('google tts', res.status, detail);
    return json({ error: 'tts failed', status: res.status }, 502);
  }
  const out = await res.json();
  if (!out?.audioContent) return json({ error: 'empty audio' }, 502);
  const bytes = base64ToBytes(out.audioContent);

  // 3. в кэш; сбой записи не мешает отдать звук
  const put = () => admin.storage.from(BUCKET).upload(path, bytes, { contentType: 'audio/mpeg', upsert: true });
  let up = await put();
  if (up.error && /not found/i.test(up.error.message)) {
    await admin.storage.createBucket(BUCKET, { public: false });
    up = await put();
  }
  if (up.error) console.error('tts cache:', up.error.message);

  return audio(bytes, 'miss');
});
