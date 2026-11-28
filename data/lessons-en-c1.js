/*
   Библиотека уроков школы: английский C1, уроков: 6.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LESSONS_EN = (window.LESSONS_EN || []).concat([
 {
  "id": "c1-01",
  "level": "C1",
  "title": "Тонкие различия времён: Present Perfect vs Past Simple (UK/US), «опыт» и «новость», временная дистанция",
  "goal": "Тонко выбираю между Present Perfect и Past Simple",
  "match": [
   "Present Perfect vs Past Simple C1",
   "временная дистанция",
   "британский и американский перфект",
   "опыт и новость",
   "tense nuances",
   "hot news perfect",
   "Тонкие различия времён: Present Perfect vs Past Simple (UK/US), «опыт» и «новость», временная дистанция"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "past simple",
   "uk vs us"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "На уровнях A2–B1 тебя учили жёсткому правилу: видишь `already / just / yet` — ставь **Present Perfect**, видишь `yesterday` — ставь **Past Simple**. А потом ты включаешь американский сериал и слышишь: *\"Did you eat yet?\"* Или открываешь британскую газету, где новость начинается в Present Perfect, а уже со второго предложения спокойно переходит в Past Simple."
   },
   {
    "type": "p",
    "text": "На уровне C1 выбор между **Present Perfect** и **Past Simple** — это уже не механическая охота за словами-маркерами, а **управление фокусом и психологической дистанцией**. Носитель сам решает: для него это событие всё ещё «живое и открытое в настоящем» или уже «закрытая глава в прошлом»."
   },
   {
    "type": "h",
    "text": "Механика: «открытое окно» против «закрытой коробки»"
   },
   {
    "type": "p",
    "text": "Представь время не как линейку, а как отношение говорящего к моменту:"
   },
   {
    "type": "p",
    "text": "==Present Perfect (`have/has + V3`)== = событие находится в **открытой временной рамке**, связанной с «сейчас» (человек жив, период не закончился, новость актуальна, опыт можно повторить)."
   },
   {
    "type": "p",
    "text": "==Past Simple (`V2 / did + V`)== = событие лежит в **закрытой коробке** в прошлом (период завершён, человек умер, ты перешёл к деталям «как/где/когда это было»)."
   },
   {
    "type": "p",
    "text": "Схема базовых форм (для сверки в сложных конструкциях):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**+**: `S + have/has + V3` (актуальность сейчас) vs `S + V2`",
      "note": "закрытый факт прошлого",
      "audio": "c1-01-01.mp3"
     },
     {
      "en": "**−**: `S + haven't/hasn't + V3` vs `S + didn't + V`",
      "audio": "c1-01-02.mp3"
     },
     {
      "en": "**?**: `Have/Has + S + V3?` vs `Did + S + V?`",
      "audio": "c1-01-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "4 тонких контекста, где ошибаются даже на B2"
   },
   {
    "type": "table",
    "head": [
     "Ситуация",
     "Present Perfect (фокус «сейчас»)",
     "Past Simple (фокус «тогда / закрыто»)",
     "В чём разница в смысле"
    ],
    "rows": [
     [
      "**«Горячая новость» → детали**",
      "__Has__ anyone told you? Mark __has resigned__.",
      "He __handed__ in his notice at noon.",
      "Заголовок новости — в Perfect; как только пошли детали (когда/почему/как) — сразу Past Simple."
     ],
     [
      "**Период времени (`today`, `this morning`)**",
      "I __haven't checked__ my inbox __this morning__. *(сейчас 10:30)*",
      "I __didn't check__ my inbox __this morning__. *(сейчас 16:00)*",
      "Утро ещё идёт → Perfect. Утро кончилось → Past Simple."
     ],
     [
      "**Живой автор / открытое событие**",
      "Nolan __has directed__ over a dozen films.",
      "Kubrick __directed__ *2001: A Space Odyssey*.",
      "Нолан жив и может снять ещё; Кубрика нет в живых — карьера закрыта."
     ],
     [
      "**Психологическая дистанция**",
      "__Have__ you __seen__ the new exhibition? *(ещё идёт)*",
      "__Did__ you __see__ the new exhibition? *(уже закрылась или ты уже вернулся из поездки)*",
      "Выбором времени ты подсказываешь собеседнику, успеет ли он ещё туда попасть."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Конструкции со счётом и отсчётом времени"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==This / It is the first (second, best, worst) time + Present Perfect==:",
      "audio": "c1-01-04.mp3"
     },
     {
      "en": "*This is the third time you __have cancelled__ on me this month.*",
      "ru": "Ты уже третий раз отменяешь нашу встречу за этот месяц.",
      "audio": "c1-01-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В прошедшем контексте (внутри рассказа о прошлом) сдвигаемся в Past Perfect: *It was the first time I __had ever flown__ business class.* — *Тогда я впервые в жизни летел бизнес-классом.*"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==It has been / It's [период] since + Past Simple (или Present Perfect)==:",
      "audio": "c1-01-06.mp3"
     },
     {
      "en": "*It's been ages since we __last spoke__.*",
      "ru": "Сто лет прошло с тех пор, как мы последний раз разговаривали.",
      "audio": "c1-01-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В разговорном US English нередко звучит *It's been ages since we've spoken*, если речь о состоянии, которое длится до сих пор (обычно в отрицательном или непрерывном смысле), но классический стандарт для точечного действия — **Past Simple**."
    ]
   },
   {
    "type": "h",
    "text": "💡 Британский vs Американский и «учебник vs живая речь»"
   },
   {
    "type": "p",
    "text": "Это главное место, где источники расходятся."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**С `just`, `already`, `yet`**: в британском английском (BrE) стандартом остаётся Present Perfect (*I've just finished*, *Have you eaten yet?*). В американском (AmE) в живой речи **Past Simple** с этими наречиями абсолютно нормален и частотен по данным корпуса COCA (*I just finished*, *Did you eat yet?*, *She already left*). На экзамене Cambridge C1 Advanced оба варианта принимаются, если ты последователен в рамках одного текста, но в британских письменных форматах надёжнее Perfect.",
     "**С `ever / never`**: в AmE в разговоре спокойно говорят *Did you ever try surfing?*, тогда как в BrE почти всегда *Have you ever tried surfing?*",
     "**С `This is the first time`**: носители в США и молодёжь в соцсетях иногда ставят Past Simple (*This is the first time I saw this*), но в формальном письме и на C1-экзаменах это считается разговорным снижением — держи **Present Perfect**."
    ]
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "p",
    "text": "В русском одно прошедшее время «сделал / видел / был». Из-за этого русскоязычный на C1 попадает в две ловушки:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Переводит «уже» и «только что» автоматически через Past Simple даже в британском формальном письме, где нужен фокус на текущем результате.",
     "Перебарщивает с «гиперкоррекцией»: усвоив, что Present Perfect — это «умное и продвинутое время», лепит его туда, где есть скрытая привязка к прошлому (*I have been to Rome when I was a kid* ❌ — фраза `when I was a kid` намертво закрывает период, нужен Past Simple)."
    ]
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Apple __has unveiled__ a new headset. The CEO __presented__ it during a 40-minute keynote.*",
      "ru": "*Apple представила новую гарнитуру. Гендиректор показал её во время 40-минутной презентации.* (Новость → детали)",
      "audio": "c1-01-08.mp3"
     },
     {
      "en": "*__Have__ you __heard__ from Lena today?*",
      "ru": "*Лена тебе сегодня писала/звонила?* (День ещё не кончился)",
      "audio": "c1-01-09.mp3"
     },
     {
      "en": "*I __didn't have__ time for breakfast this morning, so I'm starving now.*",
      "ru": "*Утром у меня не было времени позавтракать, так что сейчас я умираю с голоду.* (Сейчас уже день/вечер)",
      "audio": "c1-01-10.mp3"
     },
     {
      "en": "*__Did__ you __enjoy__ the concert?*",
      "ru": "*Тебе понравился концерт?* (Концерт закончился)",
      "audio": "c1-01-11.mp3"
     },
     {
      "en": "*__Have__ you __been enjoying__ the festival so far?*",
      "ru": "*Тебе пока нравится фестиваль?* (Фестиваль ещё идёт)",
      "audio": "c1-01-12.mp3"
     },
     {
      "en": "*That's the second coffee you__'ve spilled__ on your keyboard this week.*",
      "ru": "Это уже второй кофе, который ты пролил на клавиатуру на этой неделе.",
      "audio": "c1-01-13.mp3"
     },
     {
      "en": "*My grandfather __lived__ in Berlin for twenty years before moving to Munich.*",
      "ru": "*Мой дедушка прожил в Берлине двадцать лет, прежде чем переехать в Мюнхен.* (Закрытый этап)",
      "audio": "c1-01-14.mp3"
     },
     {
      "en": "*My sister __has lived__ in Berlin for twenty years and still refuses to buy a car.*",
      "ru": "*Моя сестра живёт в Берлине двадцать лет и до сих пор отказывается покупать машину.* (Живёт там сейчас)",
      "audio": "c1-01-15.mp3"
     },
     {
      "en": "*I __already sent__ you the revised contract — check your spam folder.* — *Я уже отправил тебе обновлённый договор",
      "ru": "проверь папку «Спам».* (Естественный AmE)",
      "audio": "c1-01-16.mp3"
     },
     {
      "en": "*I__'ve just realised__ why the numbers don't add up.*",
      "ru": "*Я только что понял, почему цифры не сходятся.* (BrE / нейтральный стандарт)",
      "audio": "c1-01-17.mp3"
     },
     {
      "en": "*How long has it been since you __took__ a proper weekend off?*",
      "ru": "Сколько уже прошло с тех пор, как ты брал нормальные выходные?",
      "audio": "c1-01-18.mp3"
     },
     {
      "en": "*Even though she __spent__ only a year in Tokyo, she __has kept__ in touch with all her neighbours.*",
      "ru": "*Хотя она провела в Токио всего год, она до сих пор поддерживает связь со всеми соседями.* (Контраст закрытого прошлого и живой связи с настоящим)",
      "audio": "c1-01-19.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "This is the first time I am trying Georgian food",
      "good": "**This is the first time I've tried Georgian food.**",
      "why": "В русском здесь настоящее («я пробую»), а в английском с конструкцией `This is the first/second time` требуется **Present Perfect**."
     },
     {
      "bad": "Shakespeare has written 37 plays",
      "good": "**Shakespeare wrote 37 plays.**",
      "why": "Автор умер, его творческая эпоха закрыта; Present Perfect намекал бы, что он всё ещё жив и может написать 38-ю."
     },
     {
      "bad": "I've met him when we were both at university",
      "good": "**I met him when we were both at university.**",
      "why": "Придаточное с `when` задаёт закрытый отрезок в прошлом, поэтому Present Perfect невозможен."
     },
     {
      "bad": "How long is it since you have left your old job?",
      "good": "**How long has it been since you left your old job?**",
      "why": "Точка отсчёта после `since` (однократное событие `leave`) стоит в **Past Simple**, а период до настоящего — в Present Perfect (`has been`)."
     },
     {
      "bad": "Did you finish your report? — Not yet, I still work on it",
      "good": "**Have you finished your report? — Not yet, I'm still working on it.**",
      "why": "В нейтральном/британском контексте с ожиданием результата на сейчас (`yet`) лучше Perfect, плюс текущее действие требует Continuous."
     },
     {
      "bad": "Have you seen the moon last night? It was huge!",
      "good": "**Did you see the moon last night? It was huge!**",
      "why": "`last night` — жёстко закрытый маркер прошлого, несовместимый с Present Perfect."
     },
     {
      "bad": "Look, I didn't eat anything all day, and it's only 2 PM",
      "good": "**Look, I haven't eaten anything all day, and it's only 2 PM.**",
      "why": "День ещё не закончился, поэтому период открыт — нужен **Present Perfect**."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-01-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I haven't seen Jake this morning",
     "I didn't see Jake this morning",
     "I haven't been seeing Jake this morning",
     "I don't see Jake this morning"
    ],
    "answer": 1,
    "prompt": "Сейчас 17:30. Выбери естественную фразу про утро того же дня.",
    "explain": "В 17:30 утро уже закончилось, временной отрезок закрыт — нужен Past Simple."
   },
   {
    "id": "c1-01-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Это американский сленг",
     "Ошибка согласования времён",
     "Переход от общего факта («впервые за всё время») к конкретному эпизоду на прошедшей встрече",
     "Глагол `make` не употребляется в Present Perfect"
    ],
    "answer": 2,
    "prompt": "В примере: *\"This is the first time a junior analyst has challenged the board's forecast—and she made a stronger case.\"* Почему вторая часть в Past Simple?",
    "explain": "Конструкция `This is the first time` вводит опыт/рекорд в Perfect, а детали конкретного выступления даются в Past Simple."
   },
   {
    "id": "c1-01-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have met",
     "meet",
     "met",
     "were meeting"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "It's been nearly three years since we last ___ in person.",
    "explain": "После `since` точечное событие прошлого, от которого ведётся отсчёт, ставится в Past Simple."
   },
   {
    "id": "c1-01-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "lived",
     "has lived",
     "was living",
     "had lived"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My aunt ___ in Vienna for ten years now, and she has no plans to leave.",
    "explain": "Указатель `for ten years now` и продолжение ситуации в настоящем требуют Present Perfect."
   },
   {
    "id": "c1-01-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу о «горячей новости» (2 лишние плитки)",
    "tiles": [
     "have",
     "just",
     "they",
     "announced",
     "the",
     "merger",
     "did",
     "yesterday"
    ],
    "extra": 2,
    "answer": "They have just announced the merger.",
    "explain": "Для свежей новости в стандартном/британском варианте используется Present Perfect с `just` между `have` и V3."
   },
   {
    "id": "c1-01-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу о счёте повторений (1 лишняя плитка)",
    "tiles": [
     "that's",
     "the",
     "second",
     "time",
     "he",
     "has",
     "missed",
     "the",
     "deadline",
     "misses"
    ],
    "extra": 1,
    "answer": "That's the second time he has missed the deadline.",
    "explain": "После `That's the second time` всегда идёт Present Perfect, а не Present Simple."
   },
   {
    "id": "c1-01-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «Mozart has composed over 600 works during his short life.»",
    "answer": "Mozart composed over 600 works during his short life.",
    "accept": [],
    "explain": "Моцарт умер, период его жизни завершён, поэтому нужен Past Simple.",
    "wasFix": true
   },
   {
    "id": "c1-01-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский (нейтральный/британский вариант): «Это лучший документальный фильм, который я когда-либо смотрел».",
    "answer": "This is the best documentary I've ever seen.",
    "accept": [
     "This is the best documentary I've ever watched.",
     "It's the best documentary I have ever seen",
     "It's the best documentary I have ever watched."
    ],
    "explain": "После превосходной степени с оценкой всего жизненного опыта используется Present Perfect с `ever`."
   },
   {
    "id": "c1-01-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Выставка откроется завтра",
     "Выставка, скорее всего, уже закрылась (или собеседник уже уехал из города)",
     "Говорящий приглашает сходить на неё сегодня вечером",
     "Выставка идёт прямо сейчас и будет открыта ещё месяц"
    ],
    "answer": 1,
    "audio": "Did you see the Van Gogh exhibition?",
    "prompt": "Что подразумевает говорящий в британском контексте?",
    "explain": "Выбор Past Simple вместо `Have you seen` сигнализирует о закрытой временной рамке."
   },
   {
    "id": "c1-01-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "have had",
     "had",
     "have been having",
     "am having"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Ben",
      "en": "You look exhausted."
     },
     {
      "who": "Clara",
      "en": "I am. I ___ three back-to-back calls before noon, and I still haven't had lunch."
     }
    ],
    "explain": "Фраза `before noon` задаёт уже завершённый отрезок времени (раз она ещё не обедала, полдень прошёл), нужен Past Simple."
   }
  ],
  "summary": {
   "text": "Выбор между Present Perfect и Past Simple на уровне C1 зависит не от формальных маркеров, а от того, открыт ли период времени и актуален ли фокус на «сейчас». Новости начинай в Present Perfect и переходи на Past Simple для деталей; с `This is the first time` и незавершёнными периодами держи Perfect, а в американской разговорной речи учитывай допустимость Past Simple с `just / already / yet`.",
   "example": {
    "en": "They've finally launched the new platform—the team pushed the update live at midnight.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Elvis has left the building.",
     "src": "объявление после концертов Элвиса Пресли (с 1956 года), сейчас — устойчивое выражение",
     "ru": "«Элвис покинул здание.»",
     "why": "Present Perfect как «новость с результатом сейчас»: его здесь больше нет, ждать бесполезно. В американском варианте в разговоре возможно и *Elvis left*, но формула закрепилась именно в Perfect."
    }
   ],
   "dialogue": {
    "intro": "Созвон двух коллег, британца Оливера и американки Майи, в пятницу днём.",
    "lines": [
     {
      "who": "Maya",
      "en": "Hey Oliver, **did you already look** at the client's feedback?",
      "ru": "Привет, Оливер, ты уже посмотрел правки клиента?"
     },
     {
      "who": "Oliver",
      "en": "Well, I**'ve just opened** the file, actually. Give me two seconds. Oh, wait—they**'ve cut** half the budget!",
      "ru": "Ну, я вообще-то только что открыл файл. Дай мне пару секунд. Ой, подожди — они урезали половину бюджета!"
     },
     {
      "who": "Maya",
      "en": "Yeah, I know. They **sent** that email right before lunch. I **didn't tell** you earlier because you were in that pitch.",
      "ru": "Да, я знаю. Они прислали это письмо прямо перед обедом. Я не сказала тебе раньше, потому что ты был на том питче."
     },
     {
      "who": "Oliver",
      "en": "Come on, this is the third time they**'ve moved** the goalposts this quarter.",
      "ru": "Да ладно, это уже третий раз за квартал, когда они меняют правила на ходу."
     },
     {
      "who": "Maya",
      "en": "Tell me about it. **Did you ever work** with a client this indecisive?",
      "ru": "И не говори. Тебе когда-нибудь приходилось работать с настолько нерешительным клиентом?"
     },
     {
      "who": "Oliver",
      "en": "Honestly, I**'ve never seen** anything quite like it. Wait—**did** you **call** Sarah this morning to warn her?",
      "ru": "Честно говоря, я никогда ничего подобного не видел. Погоди — ты звонила Саре сегодня утром, чтобы предупредить её?"
     },
     {
      "who": "Maya",
      "en": "I tried, twice, before eleven. She **wasn't** picking up. Though I **haven't checked** Slack since noon, so she might have replied there.",
      "ru": "Пыталась, дважды, до одиннадцати. Она не брала трубку. Правда, я не проверяла Slack с полудня, так что она могла ответить туда."
     },
     {
      "who": "Oliver",
      "en": "Let's hope so. It's been almost a month since we **had** a smooth sign-off.",
      "ru": "Будем надеяться. Прошёл почти месяц с тех пор, как у нас было спокойное согласование."
     },
     {
      "who": "Maya",
      "en": "Right? At least we **finished** the prototype yesterday, so we've got leverage.",
      "ru": "Вот именно! Хорошо хоть мы вчера закончили прототип, так что у нас есть козырь."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение друга после возвращения из поездки в Лондон.",
    "en": "Honestly, I can't believe how fast this week **went**. I**'ve been** to London twice before, back when I was a student, so I **thought** I knew the city pretty well. Turns out, it**'s changed** massively since my last visit. This is the first time I**'ve stayed** out east near Hackney, and I completely **fell** in love with the neighbourhood. I **haven't stopped** talking about this tiny bakery I **found** on Tuesday morning—seriously, best sourdough I**'ve ever tasted**. The funny thing is, I **didn't even plan** to go there; it just started pouring and I **ducked** inside. Anyway, it's been way too long since we **caught up** properly, so let's grab dinner once I unpack.",
    "ru": "Честно говоря, не верится, как быстро пролетела эта неделя. Я бывал в Лондоне дважды до этого, ещё в студенчестве, поэтому думал, что неплохо знаю город. Оказалось, он колоссально изменился с моего последнего визита. Я впервые остановился на востоке, возле Хакни, и полностью влюбился в этот район. Я до сих пор не могу перестать говорить об одной крошечной пекарне, которую нашёл во вторник утром — серьёзно, лучший хлеб на закваске, который я когда-либо пробовал. Самое смешное, что я даже не планировал туда идти: просто хлынул ливень, и я забежал внутрь. В общем, прошло слишком много времени с тех пор, как мы нормально виделись, так что давай поужинаем, как только я разберу чемодан."
   }
  }
 },
 {
  "id": "c1-02",
  "level": "C1",
  "title": "Модальные C1: `may/might/could well`, `be bound to`, `be likely to`, `can't help -ing`, `would rather / would sooner`",
  "goal": "Говорю о вероятности: may well, be bound to, be likely to",
  "match": [
   "модальные C1",
   "may well",
   "be bound to",
   "can't help",
   "would rather would sooner",
   "advanced modals",
   "Модальные C1: `may/might/could well`, `be bound to`, `be likely to`, `can't help -ing`, `would rather / would sooner`"
  ],
  "tags": [
   "modals",
   "probability",
   "preferences",
   "hedging"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "На уровне B1 ты говоришь *It might rain* («может, пойдёт дождь») или *It will definitely happen* («точно случится»). Это чёрно-белая шкала. На уровне C1 тебе нужны **полутона уверенности и предпочтения**: сказать не «возможно», а «очень даже вероятно»; не «обязательно», а «неизбежно по самой логике вещей»; не «я не хочу», а «я бы предпочёл, чтобы ты этого не делал». Именно эти конструкции делают речь взрослой и убедительной."
   },
   {
    "type": "h",
    "text": "1. Шкала вероятности: `may/might/could well`, `be likely to`, `be bound to`"
   },
   {
    "type": "p",
    "text": "Слово **`well`** после `may / might / could` кардинально меняет смысл: оно превращает слабое «а вдруг» (30%) в уверенное **«вполне вероятно / очень даже может быть» (65–75%)**, часто с оттенком дипломатичной осторожности."
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Примерная уверенность",
     "Оттенок смысла",
     "Пример"
    ],
    "rows": [
     [
      "==`may / might / could well + V`==",
      "~65–75%",
      "Весьма вероятно (с вежливой оговоркой)",
      "*The policy __may well__ backfire.* — *Эта мера вполне может дать обратный эффект.*"
     ],
     [
      "==`be (very/highly/quite) likely to + V`==",
      "~70–85%",
      "Объективно вероятно, есть основания",
      "*Ticket prices __are likely to__ rise next month.* — *Цены на билеты, вероятно, вырастут в следующем месяце.*"
     ],
     [
      "==`be unlikely to + V`==",
      "~15–20%",
      "Маловероятно",
      "*He__'s unlikely to__ admit he was wrong.* — *Он вряд ли признает, что ошибся.*"
     ],
     [
      "==`be bound to + V`==",
      "~95–100%",
      "Неизбежно, «точно так и будет»",
      "*With that schedule, you__'re bound to__ burn out.* — *С таким графиком ты неизбежно выгоришь.*"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Важные тонкости:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==`can well`== в значении вероятности события («может случиться») **не используется**! Нельзя сказать *It can well rain* ❌. Но `can well` живёт в устойчивых фразах с глаголами понимания/воображения: *I can well imagine* («я вполне могу себе представить»), *I can well understand* («я прекрасно понимаю»).",
      "audio": "c1-02-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В отрицании `may/might well` обычно **не** отрицают напрямую через *may not well* ❌ — скажи *might well not + V* (*They __might well not__ agree* — *Они вполне могут не согласиться*).",
     "Для вопросов с `likely` используй `Is it likely that…` или `Are they likely to…`, а не `May well they…?` ❌."
    ]
   },
   {
    "type": "h",
    "text": "2. Неконтролируемая реакция: `can't help + V-ing` vs `can't help but + V`"
   },
   {
    "type": "p",
    "text": "Когда ты не можешь удержаться от смеха, тревоги или мысли:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Основная форма (UK и US):** ==`can't / couldn't help + V-ing`== — *I __can't help thinking__ we missed something.* (*Не могу отделаться от мысли, что мы что-то упустили.*)",
     "**Более литературный / частый в US вариант:** ==`can't / couldn't help but + V`== (голый инфинитив без `to`!) — *You __can't help but admire__ her grit.* (*Невозможно не восхищаться её стойкостью.*)",
     "Значение «ничего не поделаешь / я не виноват»: *I can't help it!* — *Я ничего не могу с собой поделать!*"
    ]
   },
   {
    "type": "h",
    "text": "3. Предпочтения: `would rather` и `would sooner`"
   },
   {
    "type": "p",
    "text": "`would sooner` — почти полный синоним `would rather`, чуть более выразительный (часто звучит, когда альтернатива тебе совсем не нравится: «я скорее сделаю А, чем Б»)."
   },
   {
    "type": "p",
    "text": "Здесь критично различать **одного субъекта** (ты говоришь про свои действия) и **разных субъектов** (ты хочешь, чтобы *кто-то другой* сделал или не сделал что-то):"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Один субъект (настоящее/будущее):** ==`S + would rather/sooner + (not) + V`== (без `to`!)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I__'d rather stay__ in tonight.*",
      "ru": "Я бы лучше остался сегодня дома.",
      "audio": "c1-02-02.mp3"
     },
     {
      "en": "*I__'d sooner walk__ in the rain than wait another hour for a cab.*",
      "ru": "Я скорее пойду пешком под дождём, чем буду ещё час ждать такси.",
      "audio": "c1-02-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Один субъект (сожаление о прошлом):** ==`S + would rather/sooner + (not) + have + V3`=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I__'d rather have gone__ by train.*",
      "ru": "Лучше бы я поехал поездом.",
      "audio": "c1-02-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Разные субъекты (настоящее/будущее):** ==`S1 + would rather/sooner + S2 + Past Simple`=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I__'d rather you didn't__ mention this to Alex.*",
      "ru": "Я бы предпочёл, чтобы ты не упоминал об этом Алексу.",
      "audio": "c1-02-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Разные субъекты (прошлое):** ==`S1 + would rather/sooner + S2 + Past Perfect`=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She__'d sooner I had told__ her the truth right away.*",
      "ru": "Она предпочла бы, чтобы я сразу сказал ей правду.",
      "audio": "c1-02-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "В разговорной речи носители нередко используют `be sure to` как синоним `be bound to` (*You're sure to like it*), но `be bound to` чаще передаёт логическую неизбежность, включая негативную (*It's bound to break* — «оно точно сломается», а *It's sure to break* звучит неестественно). А конструкцию `would just as soon` (*I'd just as soon skip the meeting*) ты часто услышишь в США — она означает «мне всё равно / я бы с тем же удовольствием пропустил»."
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "p",
    "text": "В русском мы говорим «Я бы предпочёл, чтобы ты **не звонил**» — и по форме это случайно совпадает с английским Past Simple (`didn't call`)! Но как только речь идёт о *положительном* желании («Я бы предпочёл, чтобы ты **пришёл** завтра»), мозг начинает подставлять будущее или инфинитив (*I'd rather you will come* ❌ / *I'd rather you to come* ❌). Запомни железно: другой субъект после `would rather` **всегда** откатывает время на шаг назад (`came` для настоящего/будущего, `had come` для прошлого)."
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The deal __could well__ fall through if they don't compromise on royalties.*",
      "ru": "Сделка вполне может сорваться, если они не пойдут на компромисс по роялти.",
      "audio": "c1-02-07.mp3"
     },
     {
      "en": "*Don't stress about the first draft—there __are bound to__ be a few awkward sentences.* — *Не переживай из-за первого черновика",
      "ru": "там неизбежно окажется пара корявых фраз.*",
      "audio": "c1-02-08.mp3"
     },
     {
      "en": "*She __might well not__ want to relocate so soon after buying a house.*",
      "ru": "Она вполне может не захотеть переезжать так скоро после покупки дома.",
      "audio": "c1-02-09.mp3"
     },
     {
      "en": "*Remote work __is highly likely to__ remain the norm in tech.*",
      "ru": "Удалёнка с высокой вероятностью останется нормой в IT.",
      "audio": "c1-02-10.mp3"
     },
     {
      "en": "*I __can't help wondering__ what would have happened if I'd taken that offer.*",
      "ru": "Не могу перестать гадать, что бы вышло, прими я то предложение.",
      "audio": "c1-02-11.mp3"
     },
     {
      "en": "*You __can't help but laugh__ when he tries to imitate his boss.*",
      "ru": "Невозможно удержаться от смеха, когда он пародирует своего начальника.",
      "audio": "c1-02-12.mp3"
     },
     {
      "en": "*I__'d rather not__ get into office politics, if you don't mind.*",
      "ru": "Я бы предпочёл не влезать в офисные интриги, если ты не против.",
      "audio": "c1-02-13.mp3"
     },
     {
      "en": "*I__'d sooner__ sleep on the airport floor than pay €400 for a terrible hotel.*",
      "ru": "Я скорее переночую на полу в аэропорту, чем заплачу 400 евро за ужасный отель.",
      "audio": "c1-02-14.mp3"
     },
     {
      "en": "*Would you __rather we rescheduled__ for Thursday?*",
      "ru": "Ты бы предпочёл, чтобы мы перенесли на четверг?",
      "audio": "c1-02-15.mp3"
     },
     {
      "en": "*Honestly, I__'d rather you hadn't__ forwarded that draft to the client.*",
      "ru": "Честно говоря, лучше бы ты не пересылал тот черновик клиенту.",
      "audio": "c1-02-16.mp3"
     },
     {
      "en": "*I __can well__ imagine how frustrating that delay must have been.*",
      "ru": "Я прекрасно могу себе представить, как сильно раздражала та задержка.",
      "audio": "c1-02-17.mp3"
     },
     {
      "en": "*If you leave your bike unlocked outside the station, it__'s bound to__ get stolen.*",
      "ru": "Если оставишь велосипед непристёгнутым у вокзала, его точно украдут.",
      "audio": "c1-02-18.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "It can well snow tomorrow, look at the clouds",
      "good": "**It may / might / could well snow tomorrow, look at the clouds.**",
      "why": "`can well` не используется для прогноза событий (только с `imagine / understand / see / believe`)."
     },
     {
      "bad": "I'd rather you don't smoke on the balcony",
      "good": "**I'd rather you didn't smoke on the balcony.**",
      "why": "При смене субъекта после `would rather` требуется Past Simple, а не Present Simple."
     },
     {
      "bad": "She'd rather to stay at a boutique hotel",
      "good": "**She'd rather stay at a boutique hotel.**",
      "why": "После `would rather / would sooner` ставится голый инфинитив без `to`."
     },
     {
      "bad": "I can't help to smile whenever I see that photo",
      "good": "**I can't help smiling (или: can't help but smile) whenever I see that photo.**",
      "why": "После `can't help` идёт герундий (`-ing`), либо `but + инфинитив без to`."
     },
     {
      "bad": "He may not well agree to those terms",
      "good": "**He may well not agree to those terms.**",
      "why": "В отрицании `not` ставится **после** `well`, а не перед ним."
     },
     {
      "bad": "They are bound that they win the contract",
      "good": "**They are bound to win the contract.**",
      "why": "После `be bound` используется только инфинитив `to + V`, а не придаточное с `that`."
     },
     {
      "bad": "I'd sooner you called me yesterday",
      "good": "**I'd sooner you had called me yesterday.**",
      "why": "Предпочтение о действии другого человека в *прошлом* требует **Past Perfect**."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-02-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "She might not well come",
     "She can well not come",
     "She might well not come",
     "She is bound not come"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически верное предложение с оттенком «вполне вероятно, что не придёт».",
    "explain": "В отрицании `not` стоит после `well`, а `can well` для прогноза событий не используется."
   },
   {
    "id": "c1-02-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "К прошлому",
     "К настоящему или будущему",
     "К давно прошедшему (до другого события)",
     "К регулярным привычкам в детстве"
    ],
    "answer": 1,
    "prompt": "В примере: *\"I'd rather you told me straight.\"* К какому времени относится действие `told`?",
    "explain": "После `would rather + другой субъект` форма Past Simple относится к настоящему/будущему."
   },
   {
    "id": "c1-02-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "can well",
     "are bound to",
     "are bound",
     "likely to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "With zero sleep and three espressos, you ___ feel shaky by noon.",
    "explain": "`be bound to + V` выражает логическую неизбежность; в варианте `d` пропущен глагол `be`."
   },
   {
    "id": "c1-02-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "couldn't help to",
     "couldn't help but",
     "couldn't help",
     "couldn't help me"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I ___ admiring how calmly she handled that angry customer.",
    "explain": "Перед герундием (`admiring`) используется `can't/couldn't help` без `but` и без `to`."
   },
   {
    "id": "c1-02-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери фразу о предпочтении в прошлом (1 лишняя плитка)",
    "tiles": [
     "I'd",
     "rather",
     "have",
     "taken",
     "the",
     "early",
     "flight",
     "to"
    ],
    "extra": 1,
    "answer": "I'd rather have taken the early flight.",
    "explain": "Для сожаления о собственном действии в прошлом используется `would rather + have + V3` без `to`."
   },
   {
    "id": "c1-02-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери вежливую просьбу к собеседнику (2 лишние плитки)",
    "tiles": [
     "would",
     "you",
     "rather",
     "we",
     "met",
     "tomorrow",
     "meet",
     "will"
    ],
    "extra": 2,
    "answer": "Would you rather we met tomorrow?",
    "explain": "Разные субъекты (`you` и `we`) требуют Past Simple (`met`) для будущего времени."
   },
   {
    "id": "c1-02-q07",
    "type": "fix",
    "tag": "modals",
    "prompt": "Найди ошибку",
    "text": "He'd sooner resigning than compromise his principles.",
    "answer": 2,
    "fixed": "He'd sooner resign than compromise his principles.",
    "explain": "После `would sooner` нужен голый инфинитив без `to` и без `-ing`."
   },
   {
    "id": "c1-02-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи: «Не могу отделаться от мысли, что мы забыли закрыть окно».",
    "answer": "I can't help thinking (that) we forgot to close (shut) the window.",
    "accept": [
     "I can't help feeling (that) we forgot to close (shut) the window.",
     "I can't help but think..."
    ],
    "explain": "Конструкция `can't help + V-ing` передаёт непроизвольную мысль."
   },
   {
    "id": "c1-02-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Собеседник ещё не отправил ссылку",
     "Собеседник уже отправил ссылку в общий чат, и говорящий этим недоволен",
     "Говорящий просит отправить ссылку позже",
     "Говорящий сам отправил ссылку по ошибке"
    ],
    "answer": 1,
    "audio": "I'd rather you hadn't shared the link in the group chat.",
    "prompt": "Что произошло на самом деле?",
    "explain": "`would rather + S2 + Past Perfect` выражает сожаление о уже совершённом действии другого человека."
   },
   {
    "id": "c1-02-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "like",
     "sooner",
     "bound",
     "rather to"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Nora",
      "en": "Should we invite Greg to the brainstorming session?"
     },
     {
      "who": "Max",
      "en": "Honestly, I'd ___ we kept the group small today."
     }
    ],
    "explain": "Только `would sooner` (как и `would rather` без `to`) сочетается напрямую с придаточным `we kept`."
   }
  ],
  "summary": {
   "text": "Используй `may/might/could well` для уверенного «вполне вероятно» и `be bound to` для неизбежного результата. Для непроизвольной реакции бери `can't help + V-ing` (или `can't help but + V`), а после `would rather / would sooner` с **другим** субъектом всегда сдвигай время назад (Past Simple для настоящего/будущего, Past Perfect для прошлого).",
   "example": {
    "en": "She might well be busy today, so I'd rather we moved the call to tomorrow.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I would prefer not to.",
     "src": "Бартлби, Герман Мелвилл, «Писец Бартлби» (*Bartleby, the Scrivener*, 1853)",
     "ru": "«Я бы предпочёл не делать этого.»",
     "why": "`would prefer (not) to` — родня `would rather (not)`: вежливый, но непреклонный отказ. Знаменитая фраза из-за того, что Бартлби отвечает так на любую просьбу."
    }
   ],
   "dialogue": {
    "intro": "Два друга, Лиам и Хлоя, обсуждают запуск совместного YouTube-канала в кофейне.",
    "lines": [
     {
      "who": "Liam",
      "en": "So, if we launch next Monday, the algorithm **might well** push the first video to a cold audience.",
      "ru": "Значит, если запустимся в следующий понедельник, алгоритм вполне может протолкнуть первое видео на холодную аудиторию."
     },
     {
      "who": "Chloe",
      "en": "Sure, or it **could well** get fifty views and die. Still, we**'re bound to** learn more from publishing than from endlessly tweaking the intro.",
      "ru": "Конечно, а ещё оно вполне может набрать пятьдесят просмотров и умереть. И всё же мы неизбежно узнаем больше от публикации, чем от бесконечной полировки интро."
     },
     {
      "who": "Liam",
      "en": "Fair point. Though I **can't help worrying** that the audio in episode two sounds a bit echoey.",
      "ru": "Резонно. Хотя я не могу перестать переживать, что звук во втором выпуске слегка отдаёт эхом."
     },
     {
      "who": "Chloe",
      "en": "Come on, nobody notices that except editors. Honestly, I**'d rather we launched** something 90% ready than waited another month for perfection.",
      "ru": "Да брось, этого никто не замечает, кроме монтажёров. Честно говоря, я бы предпочла, чтобы мы выпустили ролик, готовый на 90%, а не ждали ещё месяц ради идеала."
     },
     {
      "who": "Liam",
      "en": "Wait—**would you rather I didn't** re-record the voiceover at all?",
      "ru": "Погоди — ты бы предпочла, чтобы я вообще не перезаписывал озвучку?"
     },
     {
      "who": "Chloe",
      "en": "I**'d sooner** spend that energy on episode three. You**'re unlikely to** gain a single subscriber from fixing a tiny room echo.",
      "ru": "Я бы скорее потратила эти силы на третий выпуск. Ты вряд ли получишь хотя бы одного подписчика из-за исправления крошечного эха комнаты."
     },
     {
      "who": "Liam",
      "en": "Alright, alright. I **can well** see why you're the producer here.",
      "ru": "Ладно-ладно. Я прекрасно понимаю, почему продюсер тут ты."
     },
     {
      "who": "Chloe",
      "en": "And I**'d rather have finished** this coffee while it was hot, so let's upload the draft and move on!",
      "ru": "А я бы предпочла допить этот кофе, пока он был горячим, так что давай загружать черновик и ехать дальше!"
     }
    ]
   },
   "monologue": {
    "intro": "Ведущая бизнес-подкаста рассуждает о смене карьеры.",
    "en": "When people switch industries in their thirties, they **are bound to** feel like impostors for the first six months. I remember sitting in my first strategy meeting and thinking, *I **can't help wondering** when they'll figure out I'm winging it.* Looking back, I**'d rather have asked** more basic questions instead of nodding politely. The truth is, senior colleagues **are far more likely to** respect honesty than fake confidence. Sure, admitting you don't know a term **may well** feel uncomfortable for ten seconds, yet I**'d sooner** look curious on day one than make an expensive mistake on day ninety. You **can't help but grow** when you stop pretending.",
    "ru": "Когда люди меняют сферу деятельности после тридцати, они неизбежно чувствуют себя самозванцами первые полгода. Я помню, как сидела на своём первом стратегическом совещании и думала: «Не могу отделаться от мысли, когда же они поймут, что я импровизирую». Оглядываясь назад, лучше бы я задавала больше базовых вопросов вместо того, чтобы вежливо кивать. Правда в том, что опытные коллеги с гораздо большей вероятностью зауважают честность, чем наигранную уверенность. Конечно, признаться, что ты не знаешь какой-то термин, вполне может быть неловко секунд десять, но я скорее покажусь любопытной в первый день, чем совершу дорогую ошибку на девяностый. Невозможно не расти, когда перестаёшь притворяться."
   }
  }
 },
 {
  "id": "c1-03",
  "level": "C1",
  "title": "Модальные с перфектом и континуусом: `must have been working`, `could have told me`, `needn't have worried`",
  "goal": "Делаю выводы о прошлом: must have been doing",
  "match": [
   "модальные с перфектом",
   "must have been doing",
   "could have told",
   "needn't have vs didn't need to",
   "perfect continuous modals",
   "Модальные с перфектом и континуусом: `must have been working`, `could have told me`, `needn't have worried`"
  ],
  "tags": [
   "modals",
   "perfect modals",
   "continuous",
   "past deduction"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "На уровне B2 ты освоил базовые перфектные модальные (`must have left`, `should have called`). На C1 они становятся **трёхмерными**: во-первых, добавляется **Continuous** (`must have been working`), чтобы строить догадки о *процессе* в прошлом; во-вторых, `could have` и `might have` начинают работать как **упрёк и сарказм**; в-третьих, наконец закрывается классическая разница между `needn't have done` и `didn't need to do`."
   },
   {
    "type": "h",
    "text": "1. Модальные + Perfect Continuous: догадка о процессе в прошлом"
   },
   {
    "type": "p",
    "text": "Формула: ==`S + modal + have been + V-ing`=="
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**+**: `He must have been driving when you called.`",
      "audio": "c1-03-01.mp3"
     },
     {
      "en": "**−**: `She can't / couldn't have been listening carefully.`",
      "audio": "c1-03-02.mp3"
     },
     {
      "en": "**?**: `What could he have been thinking?`",
      "audio": "c1-03-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Зачем нужен именно Continuous, а не простой `modal + have + V3`?"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He __must have worked__ late.*",
      "ru": "вывод о **факте** (он поработал допоздна).",
      "audio": "c1-03-04.mp3"
     },
     {
      "en": "*He __must have been working__ late.*",
      "ru": "вывод о **процессе в конкретный момент** (например, в 11 вечера в офисе горел свет) или о **длительном действии, следы которого видны сейчас** (у него красные глаза и три пустые кружки кофе).",
      "audio": "c1-03-05.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Модальный",
     "Значение с `have been + V-ing`",
     "Пример"
    ],
    "rows": [
     [
      "`must`",
      "Почти полная уверенность в процессе в прошлом",
      "*You __must have been freezing__ out there without a coat!* — *Ты, должно быть, ужасно мёрз там без пальто!*"
     ],
     [
      "`can't / couldn't`",
      "Невозможно, чтобы это происходило",
      "*They __can't have been paying__ attention.* — *Не может быть, чтобы они слушали внимательно.*"
     ],
     [
      "`may / might / could`",
      "Возможно, процесс шёл в тот момент",
      "*She __might have been joking__, you never know.* — *Возможно, она шутила — с ней не угадаешь.*"
     ],
     [
      "`should / ought to`",
      "Ожидание/долг, который нарушили",
      "*I __should have been preparing__ for the audit instead of scrolling.* — *Мне следовало готовиться к аудиту, а не скроллить ленту.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "2. `Could have` и `might have` как упрёк и раздражение"
   },
   {
    "type": "p",
    "text": "На B2 `could have + V3` значит «мог бы (была возможность, но не сделал)». На C1 интонация (ударение на **could / might**) превращает эту конструкцию в острый **упрёк**: «ну можно же было..!»."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*You __could have told__ me you were bringing five extra people!*",
      "ru": "Ты вообще-то мог бы сказать мне, что приведёшь ещё пятерых!",
      "audio": "c1-03-06.mp3"
     },
     {
      "en": "*He __might at least have texted__ to say he'd be late.*",
      "ru": "Он мог бы хотя бы написать, что опаздывает.",
      "audio": "c1-03-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В отрицании **для упрёка** используй `shouldn't have`, а не `couldn't have` (`couldn't have` значит только «физически/логически не мог»)."
    ]
   },
   {
    "type": "h",
    "text": "3. `Needn't have + V3` vs `didn't need to + V`"
   },
   {
    "type": "p",
    "text": "Одна из самых частых проверок на C1 Advanced и IELTS:"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Действие совершили?",
     "Смысл",
     "Пример"
    ],
    "rows": [
     [
      "==`needn't have + V3`==",
      "**ДА**, сделали (зря)",
      "Ты потратил усилия, а потом оказалось, что это было не нужно",
      "*We __needn't have rushed__—the flight was delayed by two hours anyway.* — *Зря мы торопились: рейс всё равно задержали на два часа.*"
     ],
     [
      "==`didn't need to + V`==",
      "**Обычно НЕТ** (знали заранее)",
      "Необходимости не было, поэтому не стали делать",
      "*We __didn't need to rush__ because the airline texted us about the delay.* — *Нам не пришлось торопиться, потому что авиакомпания прислала СМС о задержке.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (UK vs US)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **американском английском** форма `needn't have + V3` звучит книжно и используется редко. Американцы почти в обоих случаях говорят ==`didn't have to` / `didn't need to`==, полагаясь на контекст (*You didn't have to buy all this food!* — «Ну зачем ты накупил столько еды!»). В британском английском и на экзаменах C1 контраст `needn't have done` vs `didn't need to do` остаётся живым и важным.",
     "Вместо `can't have been` американцы чаще выбирают `couldn't have been` (*He couldn't have been going that fast*).",
     "Вежливое предположение о прошлом через **`would have + V3`**: *That __would have been__ around 2018, right?* — *Это, должно быть, было где-то в 2018-м, верно?* Очень естественный маркер речи уровня C1."
    ]
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском «должно быть, не заметил» строят через отрицание при глаголе — отсюда классическая ошибка *He mustn't have noticed* ❌. Для логического вывода «не может быть, чтобы» английский требует **`can't / couldn't have`**, а `mustn't` вообще не работает для прошлых догадок!",
     "«Я мог бы не идти» по-русски двусмысленно (то ли не пошёл, то ли пошёл зря). В английском нужно чётко выбрать между `didn't need to go` и `needn't have gone`."
    ]
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She didn't hear the doorbell—she __must have been wearing__ her noise-cancelling headphones.* — *Она не слышала звонка",
      "ru": "должно быть, была в наушниках с шумоподавлением.*",
      "audio": "c1-03-08.mp3"
     },
     {
      "en": "*They __can't have been rehearsing__ for very long; half the band missed the cue.*",
      "ru": "Не может быть, чтобы они долго репетировали: полгруппы пропустило вступление.",
      "audio": "c1-03-09.mp3"
     },
     {
      "en": "*You __could have warned__ me the boss was in a terrible mood before I walked in!*",
      "ru": "Ты мог бы предупредить меня, что шеф не в духе, прежде чем я туда зашёл!",
      "audio": "c1-03-10.mp3"
     },
     {
      "en": "*He __might have let__ us know he'd moved the meeting online.*",
      "ru": "Мог бы и сообщить нам, что перенёс встречу в онлайн.",
      "audio": "c1-03-11.mp3"
     },
     {
      "en": "*I __needn't have printed__ thirty copies—everyone brought their laptops.* — *Зря я распечатал тридцать экземпляров",
      "ru": "все пришли с ноутбуками.*",
      "audio": "c1-03-12.mp3"
     },
     {
      "en": "*I __didn't need to print__ any copies because the organiser sent out a PDF beforehand.*",
      "ru": "Мне не пришлось ничего печатать, потому что организатор заранее разослал PDF.",
      "audio": "c1-03-13.mp3"
     },
     {
      "en": "*What __could he have been thinking__ when he signed that clause without a lawyer?*",
      "ru": "О чём он только думал, подписывая этот пункт без юриста?",
      "audio": "c1-03-14.mp3"
     },
     {
      "en": "*We __should have been testing__ the backup server all week, not the night before launch.*",
      "ru": "Нам следовало тестировать резервный сервер всю неделю, а не в ночь перед запуском.",
      "audio": "c1-03-15.mp3"
     },
     {
      "en": "*That __would have been__ the summer right before we moved to Berlin.*",
      "ru": "Это, наверное, было то самое лето перед нашим переездом в Берлин.",
      "audio": "c1-03-16.mp3"
     },
     {
      "en": "*Sorry I missed you—I __must have been standing__ at the wrong exit.* — *Извини, что разминулись",
      "ru": "я, видимо, стоял не у того выхода.*",
      "audio": "c1-03-17.mp3"
     },
     {
      "en": "*You __might at least have asked__ before borrowing my studio mic.*",
      "ru": "Ты бы хоть спросил, прежде чем брать мой студийный микрофон.",
      "audio": "c1-03-18.mp3"
     },
     {
      "en": "*I __needn't have worried__ about the interview; the panel turned out to be super friendly.*",
      "ru": "Зря я переживал из-за собеседования: комиссия оказалась очень дружелюбной.",
      "audio": "c1-03-19.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He mustn't have been sleeping—his car wasn't in the driveway",
      "good": "**He can't / couldn't have been sleeping—his car wasn't in the driveway.**",
      "why": "Для вывода «не может быть, чтобы» используется `can't/couldn't have`, а не `mustn't have`."
     },
     {
      "bad": "We didn't need to buy umbrellas, look, we carried them all day in the sun!",
      "good": "**We needn't have bought umbrellas, look, we carried them all day in the sun!**",
      "why": "Зонты *купили*, но зря — в стандартном C1 здесь требуется `needn't have + V3`."
     },
     {
      "bad": "She must have working late last night",
      "good": "**She must have been working late last night.**",
      "why": "В перфектном континуусе нельзя пропускать `been` между `have` и `V-ing`."
     },
     {
      "bad": "You shouldn't have been telling me that! (если речь об одном факте)",
      "good": "**You shouldn't have told me that!**",
      "why": "Для однократного завершённого действия нужен простой перфектный инфинитив (`have + V3`), а не Continuous."
     },
     {
      "bad": "You couldn't have left the dishes in the sink like that! (как упрёк)",
      "good": "**You shouldn't have left the dishes in the sink like that!**",
      "why": "Отрицательный упрёк строится через `shouldn't have`, а `couldn't have` означает «не мог физически/логически»."
     },
     {
      "bad": "They needn't to have brought wine",
      "good": "**They needn't have brought wine.**",
      "why": "`needn't` — чистый модальный глагол, после него частица `to` не ставится."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-03-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "Someone must work late",
     "Someone must have been working late",
     "Someone must have worked lately",
     "Someone should have been working late"
    ],
    "answer": 1,
    "prompt": "В окне офиса в полночь горел свет. Как выразить уверенную догадку о процессе в тот момент?",
    "explain": "Для вывода о длительном действии в конкретный момент прошлого используется `must have been + V-ing`."
   },
   {
    "id": "c1-03-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "Вежливое разрешение",
     "Неуверенная догадка",
     "Упрёк / раздражение (ты не сделал очевидную вещь)",
     "Описание физической невозможности"
    ],
    "answer": 2,
    "prompt": "В примере: *\"You could have told me the investor was your uncle!\"* Какую функцию выполняет `could have`?",
    "explain": "`could have + V3` с акцентом на модальном глаголе выражает упрёк."
   },
   {
    "id": "c1-03-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "needn't have",
     "didn't need to",
     "needn't to",
     "mustn't have"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Fortunately, the entrance was free, so we ___ pay a cent.",
    "explain": "Платить не пришлось (действие не совершалось), поэтому нужен `didn't need to + V`."
   },
   {
    "id": "c1-03-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "didn't need to",
     "couldn't have",
     "needn't have",
     "mustn't have"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You ___ baked a cake—we already have three desserts! (Но гость уже принёс торт.)",
    "explain": "Действие совершено напрасно, в стандартном/британском C1 это передаёт `needn't have + V3`."
   },
   {
    "id": "c1-03-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери вывод о невозможности процесса (1 лишняя плитка)",
    "tiles": [
     "she",
     "can't",
     "have",
     "been",
     "listening",
     "to",
     "the",
     "briefing",
     "mustn't"
    ],
    "extra": 1,
    "answer": "She can't have been listening to the briefing.",
    "explain": "Отрицательный вывод в прошлом строится с `can't/couldn't`, а не `mustn't`."
   },
   {
    "id": "c1-03-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери упрёк с `might` (1 лишняя плитка)",
    "tiles": [
     "you",
     "might",
     "at",
     "least",
     "have",
     "called",
     "me",
     "to"
    ],
    "extra": 1,
    "answer": "You might at least have called me.",
    "explain": "`might (at least) have + V3` выражает упрёк; `to` после модального лишнее."
   },
   {
    "id": "c1-03-q07",
    "type": "fix",
    "tag": "modals",
    "prompt": "Найди ошибку",
    "text": "He mustn't have been driving that fast; the road was icy.",
    "answer": 1,
    "fixed": "He can't / couldn't have been driving that fast; the road was icy.",
    "explain": "`mustn't` не используется для логических выводов о прошлом."
   },
   {
    "id": "c1-03-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи (используй конструкцию с `needn't`): «Зря я брал зонт — дождя так и не было».",
    "answer": "I needn't have taken an umbrella—it didn't rain at all.",
    "accept": [
     "I needn't have brought an umbrella—it didn't rain at all.",
     "...there was no rain."
    ],
    "explain": "Действие совершено зря → `needn't have + V3`."
   },
   {
    "id": "c1-03-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Нереальное условие третьего типа",
     "Спокойное предположение о дате/факте в прошлом",
     "Сожаление о прошлом",
     "Отказ сделать что-то в прошлом"
    ],
    "answer": 1,
    "audio": "That would have been in early 2020, just before the lockdown.",
    "prompt": "Что выражает `would have been`?",
    "explain": "`would have + V3` часто используется носителями для мягкого, уверенного предположения о прошлом."
   },
   {
    "id": "c1-03-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "must carry",
     "must have been carrying",
     "should have carried",
     "can't have been carrying"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Alex",
      "en": "Why were you so out of breath when I called?"
     },
     {
      "who": "Mia",
      "en": "Oh, I ___ up the stairs with two bags of groceries!"
     }
    ],
    "explain": "Объяснение процесса, происходившего в момент звонка в прошлом."
   }
  ],
  "summary": {
   "text": "Добавляй `have been + V-ing` к модальным, когда строишь вывод или упрёк о *процессе* в прошлом, а для отрицательной догадки всегда бери `can't / couldn't have` (никогда `mustn't have`). Различай `needn't have + V3` (сделал зря) и `didn't need to + V` (не было нужды, поэтому не делал), а `could/might have` смело используй для упрёка.",
   "example": {
    "en": "She can't have been checking her phone—you needn't have sent six messages.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Someone must have been telling lies about Josef K.",
     "src": "Франц Кафка, «Процесс» (*The Trial*, 1925; англ. перевод Дэвида Уилли, Project Gutenberg), первая фраза романа",
     "ru": "«Кто-то, должно быть, оклеветал Йозефа К.»",
     "why": "`must have been telling` — модальный глагол + перфект + continuous: уверенная догадка о длительном действии в прошлом («наверняка кто-то долго наговаривал»)."
    },
    {
     "en": "I don't think you should be so proud of that, though I am sure it must have been very pleasant.",
     "src": "Сесили, Оскар Уайльд, «Как важно быть серьёзным» (*The Importance of Being Earnest*, 1895), акт 2",
     "ru": "«Не думаю, что этим стоит так гордиться, хотя уверена, что это, должно быть, было очень приятно.»",
     "why": "простая перфектная форма `must have been` рядом с ироничным `should` — тот же модальный глагол в двух разных функциях в одной фразе."
    }
   ],
   "dialogue": {
    "intro": "Соседи по квартире, Дэниел и Софи, возвращаются домой после ужина у друзей.",
    "lines": [
     {
      "who": "Sophie",
      "en": "You **could have warned** me that your cousin is a professional chef! I brought a store-bought pie.",
      "ru": "Ты мог бы предупредить меня, что твой кузен — профессиональный шеф-повар! Я принесла магазинный пирог."
     },
     {
      "who": "Daniel",
      "en": "Wait, I thought I told you! Anyway, you **needn't have worried**—he actually loved it and asked where you got it.",
      "ru": "Погоди, я думал, я сказал! В любом случае, зря переживала — ему пирог реально понравился, он даже спросил, где ты его взяла."
     },
     {
      "who": "Sophie",
      "en": "Seriously? Well, he **must have been trying** to be polite.",
      "ru": "Серьёзно? Ну, должно быть, он просто пытался быть вежливым."
     },
     {
      "who": "Daniel",
      "en": "No, I'm serious! He **couldn't have been faking** that second slice. By the way, why did Sam leave so abruptly around nine?",
      "ru": "Да нет, я серьёзно! Не мог же он притворяться, когда брал второй кусок. Кстати, почему Сэм так резко ушёл около девяти?"
     },
     {
      "who": "Sophie",
      "en": "Not sure. He **might have been feeling** under the weather, or maybe he had an early shift. He **might have said** goodbye properly, though.",
      "ru": "Не уверена. Может, неважно себя чувствовал, а может, у него ранняя смена. Хотя мог бы и попрощаться нормально."
     },
     {
      "who": "Daniel",
      "en": "True. Oh, and how did we even meet Sam? Was it at Kate's birthday?",
      "ru": "Точно. Ой, а как мы вообще с Сэмом познакомились? На дне рождения Кейт?"
     },
     {
      "who": "Sophie",
      "en": "No, that **would have been** at the charity run back in 2023. You **can't have been paying** much attention—you two talked for an hour!",
      "ru": "Нет, это, должно быть, было на благотворительном забеге в 2023-м. Ты, видимо, плохо слушал — вы тогда проболтали целый час!"
     },
     {
      "who": "Daniel",
      "en": "Fair enough. At least we **didn't need to cook** tonight—and I still have leftover pie for breakfast.",
      "ru": "Справедливо. Хорошо хоть готовить сегодня не пришлось — да ещё и кусок пирога остался на завтрак."
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ путешественника о потерянном багаже.",
    "en": "When my suitcase didn't show up on the carousel in Lisbon, I immediately thought the airline **must have left** it in Madrid. The clerk at the desk **couldn't have been working** there long, because she looked even more panicked than I did. Honestly, they **could have given** me a basic voucher right away instead of making me fill out three paper forms. I ended up buying a whole week's worth of clothes at a mall nearby—which, as it turned out, I **needn't have done** at all. Six hours later, a courier knocked on my hotel door with my bag. Whoever loaded the connecting flight **must have been rushing**, because the tag had snapped right off.",
    "ru": "Когда мой чемодан не появился на ленте в Лиссабоне, я сразу подумал, что авиакомпания, должно быть, оставила его в Мадриде. Сотрудница за стойкой, не может быть, чтобы работала там давно — она выглядела ещё более запаниковавшей, чем я. Честно говоря, они могли бы сразу выдать мне базовый ваучер вместо того, чтобы заставлять заполнять три бумажные анкеты. В итоге я купил одежды на целую неделю в ближайшем торговом центре — чего, как оказалось, вообще зря делал. Через шесть часов в дверь моего номера постучал курьер с моим чемоданом. Кто бы ни грузил стыковочный рейс, он, должно быть, сильно спешил, потому что бирка просто оторвалась."
   }
  }
 },
 {
  "id": "c1-04",
  "level": "C1",
  "title": "Будущее C1: `be to`, `be due to`, `be on the point of`, `be set to`",
  "goal": "Говорю о планах и графиках: be to, be due to, be set to",
  "match": [
   "будущее C1",
   "be to",
   "be due to",
   "be set to",
   "be on the point of",
   "advanced future forms",
   "Будущее C1: `be to`, `be due to`, `be on the point of`, `be set to`"
  ],
  "tags": [
   "tenses",
   "future",
   "formal register",
   "news english"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "На уровнях A1–B2 для будущего хватало `will`, `going to`, `Present Continuous` и `Future Perfect`. Но стоит открыть *The Economist*, *BBC*, корпоративный меморандум или деловое письмо — и ты почти не встретишь там `going to`. Вместо него работают **полумодальные конструкции будущего**: `be to`, `be due to`, `be set to`, `be on the point of`. Они точно показывают, *откуда* берётся это будущее: официальный указ, расписание, прогноз аналитиков или секунды до события."
   },
   {
    "type": "h",
    "text": "Таблица конструкций будущего C1"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Формула",
     "Значение и регистр",
     "Пример"
    ],
    "rows": [
     [
      "==`be to`==",
      "`am/is/are + to + V`",
      "Официальные планы, распоряжения, строгие правила, новости (формально)",
      "*The Prime Minister __is to address__ Parliament tomorrow.* — *Премьер-министр выступит перед парламентом завтра.*"
     ],
     [
      "==`be due to`==",
      "`am/is/are + due to + V`",
      "По расписанию, графику, сроку (нейтрально/делово)",
      "*The report __is due to__ be published on Friday.* — *Отчёт должен быть опубликован в пятницу.*"
     ],
     [
      "==`be set to`==",
      "`am/is/are + set to + V`",
      "Прогноз: всё готово к тому, что это случится (СМИ, аналитика)",
      "*AI chip demand __is set to__ double this year.* — *Спрос на ИИ-чипы, по прогнозам, удвоится в этом году.*"
     ],
     [
      "==`be on the point of` / `on the verge of`==",
      "`be + on the point/verge of + V-ing / noun`",
      "Буквально в шаге от события, на грани (драматичнее, чем `be about to`)",
      "*She __was on the point of__ quitting when the promotion came through.* — *Она была в шаге от увольнения, когда пришло повышение.*"
     ],
     [
      "==`be about to`==",
      "`be + about to + V`",
      "Вот-вот произойдёт (разговорно и нейтрально)",
      "*Hurry up, the webinar __is about to__ start!* — *Поторопись, вебинар вот-вот начнётся!*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "4 скрытых значения `be to`, которые нужно знать на C1"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Официальные договорённости и новости** (в заголовках глагол `be` выбрасывают):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Tech giant __to open__ new R&D hub in Warsaw.* (= *is to open*)",
      "ru": "Техногигант откроет новый R&D-центр в Варшаве.",
      "audio": "c1-04-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Приказы, инструкции, запреты** (часто в пассиве):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*No equipment __is to be removed__ without written consent.*",
      "ru": "Запрещается выносить оборудование без письменного согласия.",
      "audio": "c1-04-02.mp3"
     },
     {
      "en": "*You __are to remain__ in your seats until the light goes off.*",
      "ru": "Вам предписано оставаться на местах, пока не погаснет сигнал.",
      "audio": "c1-04-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Условие цели (`If + S + be to + V`)** — «если мы хотим, чтобы...»:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If the project __is to succeed__, we need clearer deadlines.*",
      "ru": "Если мы хотим, чтобы проект удался, нам нужны более чёткие дедлайны.",
      "audio": "c1-04-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Судьба в прошлом (`was/were to + V`)** — «чему суждено было случиться»:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*They shook hands, unaware they __were never to meet__ again.*",
      "ru": "Они пожали руки, не подозревая, что им больше никогда не суждено встретиться.",
      "audio": "c1-04-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "*Несбывшийся план в прошлом:* ==`was/were to have + V3`== — *The bridge __was to have opened__ in June, but funding stalled.* (*Мост должен был открыться в июне, но финансирование застряло.*)"
    ]
   },
   {
    "type": "h",
    "text": "Схемы форм (на примере `be to` и `be on the point of`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**+**: `S + am/is/are + to + V` / `S + am/is/are + on the point of + V-ing`",
      "audio": "c1-04-06.mp3"
     },
     {
      "en": "**−**: `S + am/is/are + not to + V` (строгий запрет!) / `S + am/is/are + not on the point of + V-ing`",
      "audio": "c1-04-07.mp3"
     },
     {
      "en": "**?**: `Am/Is/Are + S + to + V?` / `Is/Are + S + due to + V?`",
      "audio": "c1-04-08.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*Примечание:* `be about to` в отрицании (`not about to`) меняет смысл на разговорный **категорический отказ** (особенно в AmE): *I__'m not about to__ apologise for doing my job!* — *Я и не собираюсь извиняться за то, что делаю свою работу!*"
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`be to` звучит сухо и директивно в бытовом разговоре. Если скажешь другу *We are to meet at seven*, прозвучит как военный приказ; для дружеских планов оставляй *We're meeting at seven*.",
      "audio": "c1-04-09.mp3"
     },
     {
      "en": "`be on the verge of` чаще тяготеет к эмоциональным или кризисным состояниям (*on the verge of tears / collapse / a breakthrough*), тогда как `be on the point of` более нейтрально-действенное (*on the point of signing / leaving*).",
      "audio": "c1-04-10.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "После `be due to` не ставь глагол, если речь о существительном или причине: *The train is due at 6:15* (прибывает по расписанию), а *due to the storm* — это уже предлог причины («из-за шторма»). Не путай их!"
    ]
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском «должен» покрывает всё сразу — и расписание (`due to`), и приказ (`is to`), и моральный долг (`should`), и вероятность (`must`). Русскоязычные ставят `must` в новости (*The summit must start tomorrow* ❌ вместо *is due to / is to start tomorrow*).",
     "После `on the point of / on the verge of` рука сама тянется к инфинитиву (*on the point to leave* ❌), но `of` — предлог, значит после него строго **V-ing** или существительное!"
    ]
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The central bank __is to announce__ its interest rate decision at 2 PM.*",
      "ru": "Центробанк объявит решение по ключевой ставке в 14:00.",
      "audio": "c1-04-11.mp3"
     },
     {
      "en": "*Our flight __is due to__ land in Frankfurt at 08:40.*",
      "ru": "Наш рейс по расписанию приземляется во Франкфурте в 08:40.",
      "audio": "c1-04-12.mp3"
     },
     {
      "en": "*Electric vehicle sales __are set to__ surpass last year's record.*",
      "ru": "Продажи электромобилей, судя по всему, превзойдут прошлогодний рекорд.",
      "audio": "c1-04-13.mp3"
     },
     {
      "en": "*I __was on the point of__ closing my laptop when an urgent ticket popped up.*",
      "ru": "Я уже собирался закрыть ноутбук, как вдруг прилетела срочная задача.",
      "audio": "c1-04-14.mp3"
     },
     {
      "en": "*The startup was __on the verge of__ bankruptcy before that angel investor stepped in.*",
      "ru": "Стартап был на грани банкротства, пока не вмешался тот бизнес-ангел.",
      "audio": "c1-04-15.mp3"
     },
     {
      "en": "*You __are not to__ share these credentials with anyone outside the security team.*",
      "ru": "Вам запрещено делиться этими учётными данными с кем-либо вне службы безопасности.",
      "audio": "c1-04-16.mp3"
     },
     {
      "en": "*If this merger __is to work__, both teams need to drop their egos.*",
      "ru": "Чтобы это слияние сработало, обеим командам нужно умерить амбиции.",
      "audio": "c1-04-17.mp3"
     },
     {
      "en": "*That casual conversation in a café __was to change__ the entire direction of her career.*",
      "ru": "Тому случайному разговору в кафе суждено было изменить весь ход её карьеры.",
      "audio": "c1-04-18.mp3"
     },
     {
      "en": "*The stadium __was to have hosted__ the final, but construction fell behind schedule.*",
      "ru": "Стадион должен был принять финал, но стройка выбилась из графика.",
      "audio": "c1-04-19.mp3"
     },
     {
      "en": "*I__'m not about to__ pay triple the price just for priority boarding.*",
      "ru": "Я и не собираюсь платить втрое больше только ради приоритетной посадки.",
      "audio": "c1-04-20.mp3"
     },
     {
      "en": "*The new privacy regulations __are due to__ take effect in January.*",
      "ru": "Новые правила конфиденциальности должны вступить в силу в январе.",
      "audio": "c1-04-21.mp3"
     },
     {
      "en": "*Scientists say they are __on the verge of__ a major breakthrough in battery storage.*",
      "ru": "Учёные заявляют, что находятся на пороге крупного прорыва в хранении энергии.",
      "audio": "c1-04-22.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I was on the point to call you when you texted",
      "good": "**I was on the point of calling you when you texted.**",
      "why": "После `on the point of` всегда идёт **V-ing** (или существительное), а не `to + V`."
     },
     {
      "bad": "The conference must begin at 9 AM sharp",
      "good": "**The conference is due to begin at 9 AM sharp.**",
      "why": "Для расписания используй `be due to`, а не `must`."
     },
     {
      "bad": "The new CEO is set that he restructures the branch",
      "good": "**The new CEO is set to restructure the branch.**",
      "why": "После `be set` требуется инфинитив `to + V`."
     },
     {
      "bad": "You don't have to enter the lab without a badge. (в значении строгого запрета)",
      "good": "**You are not to enter the lab without a badge.**",
      "why": "`don't have to` значит «не обязательно», а строгий официальный запрет — `be not to`."
     },
     {
      "bad": "If the plan will succeed, we need more funding",
      "good": "**If the plan is to succeed, we need more funding.**",
      "why": "В условном придаточном цели после `if` нельзя ставить `will` — используется `be to`."
     },
     {
      "bad": "I'm not about to leave in five minutes. (если просто констатируешь, что не скоро уходишь)",
      "good": "**I'm not going to leave for a while / I'm not leaving yet.**",
      "why": "Отрицание `not about to` почти всегда значит эмоциональный отказ («я и не собираюсь!»), а не нейтральное отсутствие скорого действия."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-04-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "The delegation is going to arrive tomorrow",
     "The delegation is to arrive tomorrow",
     "The delegation is about arriving tomorrow",
     "The delegation is on the point to arrive tomorrow"
    ],
    "answer": 1,
    "prompt": "Какая фраза звучит как официальное сообщение в деловых новостях о предстоящем визите?",
    "explain": "`be to + V` — стандартная форма для официальных планов и новостей."
   },
   {
    "id": "c1-04-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Студия давно закрыла фильм",
     "Студия планировала выпуск по графику",
     "Студия была буквально в шаге от того, чтобы отменить фильм",
     "Студия категорически отказалась отменять фильм"
    ],
    "answer": 2,
    "prompt": "В примере: *\"The studio was on the point of shelving the entire film.\"* Что означает эта конструкция?",
    "explain": "`be on the point of + V-ing` обозначает максимальную близость к действию, которое вот-вот должно было случиться."
   },
   {
    "id": "c1-04-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "is on the point of",
     "is due to",
     "is about",
     "sets to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The revised tax law ___ take effect on 1 April.",
    "explain": "`be due to + V` передаёт запланированное по графику/дате событие."
   },
   {
    "id": "c1-04-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "will",
     "is to",
     "is due",
     "is about to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "If our team ___ win this tender, we must cut the delivery timeline by 15%.",
    "explain": "`If + S + be to + V` выражает необходимое условие для достижения цели («если мы хотим...»)."
   },
   {
    "id": "c1-04-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу о прогнозе рынка (1 лишняя плитка)",
    "tiles": [
     "housing",
     "prices",
     "are",
     "set",
     "to",
     "climb",
     "further",
     "climbing"
    ],
    "extra": 1,
    "answer": "Housing prices are set to climb further.",
    "explain": "После `be set to` идёт инфинитив без `-ing`."
   },
   {
    "id": "c1-04-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу о моменте «на грани» (2 лишние плитки)",
    "tiles": [
     "she",
     "was",
     "on",
     "the",
     "verge",
     "of",
     "resigning",
     "to",
     "resign"
    ],
    "extra": 2,
    "answer": "She was on the verge of resigning.",
    "explain": "Предлог `of` требует герундия (`resigning`)."
   },
   {
    "id": "c1-04-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "Visitors are not to taking photographs inside the gallery.",
    "answer": 4,
    "fixed": "Visitors are not to take photographs inside the gallery.",
    "explain": "Официальный запрет строится по схеме `be not to + V` (инфинитив)."
   },
   {
    "id": "c1-04-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи (используй `be not about to`): «Я и не собираюсь работать в воскресенье без доплаты».",
    "answer": "I'm not about to work on Sunday without extra pay.",
    "accept": [
     "I'm not about to work on Sunday without extra overtime."
    ],
    "explain": "`be not about to + V` — идиоматичный решительный отказ."
   },
   {
    "id": "c1-04-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Музей успешно открылся в мае",
     "Музей планировали открыть в мае, но этого не произошло",
     "Музей откроется в следующем мае",
     "Музей никогда не планировали открывать"
    ],
    "answer": 1,
    "audio": "The museum was to have reopened in May.",
    "prompt": "Что из этого следует?",
    "explain": "`was/were to have + V3` описывает официальный план в прошлом, который сорвался."
   },
   {
    "id": "c1-04-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "was due to",
     "was set to",
     "was on the point of",
     "was to"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Liam",
      "en": "Why did you look so relieved after checking your email?"
     },
     {
      "who": "Sara",
      "en": "I ___ cancelling our venue booking when the sponsor finally wired the deposit!"
     }
    ],
    "explain": "Только `on the point of` сочетается с герундием `cancelling` и передаёт значение «буквально в шаге от»."
   }
  ],
  "summary": {
   "text": "Разделяй оттенки будущего: `be to` — официальные планы, строгие приказы и условие цели (`If we are to…`); `be due to` — расписание и дедлайны; `be set to` — аналитический прогноз; `be on the point / verge of + V-ing` — буквально секунда до события. Помни, что `not about to` — это резкий отказ («и не собираюсь»).",
   "example": {
    "en": "The summit is due to open at nine, and clean energy is set to dominate the agenda.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Its five-year mission: to explore strange new worlds…",
     "src": "капитан Кирк, вступление к сериалу «Звёздный путь» (*Star Trek*, 1966)",
     "ru": "«Его пятилетняя миссия — исследовать неизведанные миры…»",
     "why": "`mission: to explore` — сокращённая форма официального `Its mission is to explore`: `be to` для заранее определённой задачи или плана."
    }
   ],
   "dialogue": {
    "intro": "Редактор новостного отдела Кейт и журналист Райан перед вечерним выпуском.",
    "lines": [
     {
      "who": "Kate",
      "en": "Ryan, what's the status on the rail strike story? The bulletin **is due to** go live in twenty minutes.",
      "ru": "Райан, что там с материалом про забастовку железнодорожников? Выпуск должен выйти в эфир через двадцать минут."
     },
     {
      "who": "Ryan",
      "en": "Almost there. The union leader **is to meet** the transport minister at six, so we should know more soon.",
      "ru": "Почти готово. Лидер профсоюза встретится с министром транспорта в шесть, так что скоро узнаем больше."
     },
     {
      "who": "Kate",
      "en": "Wait—I thought talks **were to have resumed** yesterday?",
      "ru": "Погоди — я думала, переговоры должны были возобновиться вчера?"
     },
     {
      "who": "Ryan",
      "en": "They were, yeah, and the government **was on the point of** making a fresh offer, until a leaked memo blew everything up.",
      "ru": "Должны были, да, и правительство было в шаге от того, чтобы сделать новое предложение, пока слитая записка всё не сорвала."
     },
     {
      "who": "Kate",
      "en": "Classic. Well, if commuters **are to get** to work tomorrow, someone needs to blink tonight.",
      "ru": "Классика. Ну, если мы хотим, чтобы люди завтра добрались до работы, кто-то должен уступить сегодня вечером."
     },
     {
      "who": "Ryan",
      "en": "Agreed. Either way, ticket refunds **are set to** cost the operator millions.",
      "ru": "Согласен. В любом случае, возвраты билетов, судя по всему, обойдутся оператору в миллионы."
     },
     {
      "who": "Kate",
      "en": "Right. Make sure the intern knows nobody **is to publish** unverified figures on our social feeds.",
      "ru": "Точно. Проследи, чтобы стажёр знал: никто не имеет права публиковать неподтверждённые цифры в наших соцсетях."
     },
     {
      "who": "Ryan",
      "en": "Already told him. Trust me, he**'s not about to** make that mistake twice!",
      "ru": "Уже сказал ему. Поверь, он точно не собирается повторять эту ошибку дважды!"
     }
    ]
   },
   "monologue": {
    "intro": "Предприниматель рассказывает историю своей компании на конференции.",
    "en": "Back in 2021, our logistics software **was on the verge of** shutting down. Two major clients had pulled out, and I **was on the point of** drafting the closure email. Then a regional supermarket chain called—their legacy system **was due to** expire in six weeks, and they needed a replacement fast. That single phone call **was to become** the turning point for our entire team. We realised that if we **were to survive**, we had to stop building flashy features and focus strictly on reliability. Today, our platform **is set to** process its ten-millionth order next month.",
    "ru": "В 2021 году наш сервис логистики был на грани закрытия. Два крупных клиента ушли, и я был в шаге от того, чтобы написать письмо о ликвидации. И тут позвонила региональная сеть супермаркетов: срок действия их старой системы должен был истечь через шесть недель, и им срочно требовалась замена. Тому единственному звонку суждено было стать поворотной точкой для всей нашей команды. Мы поняли, что если хотим выжить, нужно перестать пилить эффектные фичи и сфокусироваться строго на надёжности. Сегодня наша платформа готова обработать десятимиллионный заказ уже в следующем месяце."
   }
  }
 },
 {
  "id": "c1-05",
  "level": "C1",
  "title": "Условия без `if`: `Were it not for`, `Had it not been for`, `But for`, `Should you need`, `Supposing`, `Given that`",
  "goal": "Строю условия без if: Were it not for, Should you need",
  "match": [
   "условия без if",
   "инверсия в условных",
   "Were it not for",
   "Had it not been for",
   "But for",
   "Should you need",
   "inverted conditionals",
   "Условия без `if`: `Were it not for`, `Had it not been for`, `But for`, `Should you need`, `Supposing`, `Given that`"
  ],
  "tags": [
   "conditionals",
   "inversion",
   "formal register",
   "linking words"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "Условные предложения с `if` — рабочая лошадка английского, но на уровне C1 они часто звучат слишком плоско. В деловых письмах, эссе, юридических текстах и выразительных выступлениях носители убирают `if` и заменяют его либо **инверсией** (`Should you need…`, `Had I known…`), либо **сжатым предлогом** (`But for…`), либо **точным союзом** (`Supposing…`, `Given that…`). Это сразу повышает регистр и убирает лишние слова."
   },
   {
    "type": "h",
    "text": "1. Инверсия в условных предложениях (1-й, 2-й, 3-й типы)"
   },
   {
    "type": "p",
    "text": "Механика проста: мы выбрасываем `if` и выносим вспомогательный глагол (`Should`, `Were`, `Had`) **перед подлежащим**."
   },
   {
    "type": "table",
    "head": [
     "Тип условия",
     "С `if` (нейтрально)",
     "Без `if` (инверсия, C1)",
     "Смысл и регистр"
    ],
    "rows": [
     [
      "**1-й тип** (реальное/вежливое)",
      "*If you should need any help…*",
      "==`Should + S + (not) + V`==<br>*__Should you need__ any help…*",
      "Формальная вежливость (письма, инструкции, договоры)"
     ],
     [
      "**2-й тип** (маловероятное/гипотеза)",
      "*If I were to accept…*<br>*If she were here…*",
      "==`Were + S + (not) + to V`== / ==`Were + S + adj/noun`==<br>*__Were I to accept__…* / *__Were she__ here…*",
      "Формальная или драматическая гипотеза"
     ],
     [
      "**3-й тип** (нереальное прошлое)",
      "*If we had known earlier…*",
      "==`Had + S + (not) + V3`==<br>*__Had we known__ earlier…*",
      "Сожаление, рефлексия, академический анализ"
     ]
    ]
   },
   {
    "type": "p",
    "text": "**Железное правило отрицания:** в инверсии **НИКОГДА** не сокращай `not` с глаголом!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Hadn't I checked the file, we would have lost the client.*",
      "bad": true
     },
     {
      "en": "*__Had I not checked__ the file, we would have lost the client.*",
      "good": true,
      "audio": "c1-05-01.mp3"
     },
     {
      "en": "*Weren't it for your advice…*",
      "bad": true
     },
     {
      "en": "*__Were it not for__ your advice…*",
      "good": true,
      "audio": "c1-05-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Золотая тройка «Если бы не…»: `Were it not for`, `Had it not been for`, `But for`"
   },
   {
    "type": "p",
    "text": "Все три конструкции переводятся одинаково — **«если бы не...»**, но отличаются грамматикой и временем:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==`Were it not for + существительное / V-ing`==",
      "ru": "«если бы не (сейчас / вообще)» → 2-й тип (`would + V`).",
      "audio": "c1-05-03.mp3"
     },
     {
      "en": "*__Were it not for__ the time difference, we'd collaborate every day.*",
      "ru": "Если бы не разница во времени, мы бы работали вместе каждый день.",
      "audio": "c1-05-04.mp3"
     },
     {
      "en": "==`Had it not been for + существительное / V-ing`==",
      "ru": "«если бы не (тогда в прошлом)» → 3-й тип (`would have + V3`) или смешанный (`would + V` сейчас).",
      "audio": "c1-05-05.mp3"
     },
     {
      "en": "*__Had it not been for__ her quick thinking, the server would have crashed.*",
      "ru": "Если бы не её быстрая реакция, сервер бы упал.",
      "audio": "c1-05-06.mp3"
     },
     {
      "en": "==`But for + существительное / V-ing`==",
      "ru": "универсальный сжатый вариант для **обоих** времён (время определяется по главной части!):",
      "audio": "c1-05-07.mp3"
     },
     {
      "en": "*__But for__ the traffic, we'd be there by now.*",
      "ru": "Если бы не пробки, мы бы уже были там.",
      "note": "2-й тип",
      "audio": "c1-05-08.mp3"
     },
     {
      "en": "*__But for__ his loan, the bakery wouldn't have survived.*",
      "ru": "Если бы не его заём, пекарня бы не выжила.",
      "note": "3-й тип",
      "audio": "c1-05-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Другие союзы вместо `if`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==`Supposing / Suppose (that)`==",
      "ru": "«а представь / допустим, что...» (разговорное и живое, часто в вопросах):",
      "audio": "c1-05-10.mp3"
     },
     {
      "en": "*__Supposing__ they reject the quote—what's plan B?* — *Допустим, они отклонят смету",
      "ru": "какой план Б?*",
      "audio": "c1-05-11.mp3"
     },
     {
      "en": "==`Given (that)`==",
      "ru": "«учитывая (тот факт), что...» (логическая предпосылка, не гипотеза, а реальный факт):",
      "audio": "c1-05-12.mp3"
     },
     {
      "en": "*__Given that__ you've never coded before, your progress is remarkable.*",
      "ru": "Учитывая, что ты раньше никогда не программировал, твой прогресс впечатляет.",
      "audio": "c1-05-13.mp3"
     },
     {
      "en": "==`Provided / Providing (that)` / `On condition that`==",
      "ru": "«при условии, что...» (строгое ограничение):",
      "audio": "c1-05-14.mp3"
     },
     {
      "en": "*We'll waive the fee, __provided that__ you renew for twelve months.*",
      "ru": "Мы отменим комиссию при условии, что вы продлите подписку на двенадцать месяцев.",
      "audio": "c1-05-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Во 2-м типе инверсию можно делать **только** с `Were` (либо глагол `be` сам по себе: *Were I in your shoes*, либо оборот `Were + S + to + V`: *Were the price to drop*). Нельзя инвертировать обычный глагол: ❌ *Knew I the answer* или ❌ *Had I more time* (в значении «если бы у меня сейчас было время» — `Had I…` воспринимается как 3-й тип, а для 2-го нужно *Were I to have more time*).",
     "В живой речи `Should you need anything` часто звучит в конце рабочих писем и на ресепшене отелей; а вот `Were it not for` в обычном дружеском чате может показаться чересчур театральным — там чаще скажут `If it weren't for` или `Without`."
    ]
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "После `Were it not for`, `Had it not been for` и `But for` русскоязычные пытаются поставить целое предложение с глаголом (*But for he helped me* ❌). Но `for` — это предлог, поэтому после него ставится только **существительное**, местоимение или герундий (*But for his help* ✅).",
     "После `Should you…` хочется добавить `will` (*Should you will need* ❌) или `to` (*Should you to need* ❌). Нужен чистый инфинитив (`Should you need`)."
    ]
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*__Should you require__ any further documentation, please do not hesitate to contact us.*",
      "ru": "Если вам потребуются дополнительные документы, пожалуйста, без колебаний свяжитесь с нами.",
      "audio": "c1-05-16.mp3"
     },
     {
      "en": "*__Should the weather worsen__, the outdoor stage will move indoors.*",
      "ru": "Если погода ухудшится, открытую сцену перенесут в помещение.",
      "audio": "c1-05-17.mp3"
     },
     {
      "en": "*__Were I to start__ the business all over again, I'd hire an accountant on day one.*",
      "ru": "Если бы мне пришлось начинать бизнес заново, я бы нанял бухгалтера в первый же день.",
      "audio": "c1-05-18.mp3"
     },
     {
      "en": "*__Were she__ slightly more patient, she'd make a brilliant mentor.*",
      "ru": "Будь она чуть терпеливее, из неё вышла бы блестящая наставница.",
      "audio": "c1-05-19.mp3"
     },
     {
      "en": "*__Had we checked__ the fine print, we would never have signed that lease.*",
      "ru": "Прочитай мы мелкий шрифт, мы бы ни за что не подписали ту аренду.",
      "audio": "c1-05-20.mp3"
     },
     {
      "en": "*__Had it not been for__ that unexpected grant, the research would have stopped in March.*",
      "ru": "Если бы не тот неожиданный грант, исследование остановилось бы в марте.",
      "audio": "c1-05-21.mp3"
     },
     {
      "en": "*__Were it not for__ noise-cancelling earbuds, I couldn't get a single sentence written in this café.*",
      "ru": "Если бы не наушники с шумоподавлением, я бы в этом кафе ни строчки не написал.",
      "audio": "c1-05-22.mp3"
     },
     {
      "en": "*__But for__ the goalkeeper's last-second save, we'd have lost the final.*",
      "ru": "Если бы не сейв вратаря на последней секунде, мы бы проиграли финал.",
      "audio": "c1-05-23.mp3"
     },
     {
      "en": "*__Supposing__ we cut the trip down to four days—would you still be up for it?* — *Допустим, мы сократим поездку до четырёх дней",
      "ru": "ты всё ещё будешь за?*",
      "audio": "c1-05-24.mp3"
     },
     {
      "en": "*__Given that__ the budget was halved, the production quality is surprisingly high.*",
      "ru": "Учитывая, что бюджет урезали вдвое, качество продакшна на удивление высокое.",
      "audio": "c1-05-25.mp3"
     },
     {
      "en": "*__Given__ the tight turnaround, we had to outsource the subtitles.*",
      "ru": "Учитывая сжатые сроки, нам пришлось отдать субтитры на аутсорс.",
      "audio": "c1-05-26.mp3"
     },
     {
      "en": "*You can borrow the camera, __on condition that__ you insure it for the shoot.*",
      "ru": "Можешь взять камеру при условии, что застрахуешь её на время съёмки.",
      "audio": "c1-05-27.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Hadn't we booked early, we wouldn't have found a room",
      "good": "**Had we not booked early, we wouldn't have found a room.**",
      "why": "В инвертированных условных `not` никогда не сливается с глаголом, оно стоит после подлежащего."
     },
     {
      "bad": "But for she lent me her car, I'd have missed the train",
      "good": "**But for her lending me her car (или: But for her car), I'd have missed the train.**",
      "why": "После предлога `for` нельзя ставить придаточное с подлежащим и личным глаголом — только существительное или герундий."
     },
     {
      "bad": "Should you will have any questions, email me",
      "good": "**Should you have any questions, email me.**",
      "why": "`Should` уже берёт на себя роль вспомогательного глагола, `will` не нужен."
     },
     {
      "bad": "Were I know the answer, I would tell you",
      "good": "**Were I to know the answer, I would tell you.**",
      "why": "Во 2-м типе с обычными глаголами используется структура `Were + S + to + V`."
     },
     {
      "bad": "Had I more money right now, I'd buy that lens",
      "good": "**Were I to have more money right now (или: If I had more money right now), I'd buy that lens.**",
      "why": "Инверсия `Had + S` без V3 в значении «если бы я имел сейчас» звучит устарело/ошибочно; `Had + S` работает для 3-го типа (`Had I had…`)."
     },
     {
      "bad": "Given that the rain, we cancelled the picnic",
      "good": "**Given the rain (или: Given that it was raining), we cancelled the picnic.**",
      "why": "`Given + существительное`, но `Given that + полное предложение`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-05-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Weren't it for your support, I'd give up",
     "Were it not for your support, I'd give up",
     "Were not it for your support, I'd give up",
     "If were it not for your support, I'd give up"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильную инверсию с отрицанием.",
    "explain": "В инверсии нет `if`, а `not` стоит отдельно после подлежащего `it`."
   },
   {
    "id": "c1-05-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Нулевому",
     "Первому (реальное/вероятное условие в формальном стиле)",
     "Второму (нереальное настоящее)",
     "Третьему (нереальное прошлое)"
    ],
    "answer": 1,
    "prompt": "В примере: *\"Should any technical issues arise during the livestream...\"* Какому типу условного предложения это соответствует?",
    "explain": "`Should + S + V` заменяет `If + S + (should) + V` в 1-м типе."
   },
   {
    "id": "c1-05-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "Were it not",
     "Had it not been for",
     "Should it not be for",
     "Given that"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ her quick intervention, the negotiations would have collapsed completely.",
    "explain": "Результат в прошлом (`would have collapsed`) + существительное (`her quick intervention`) требуют `Had it not been for`."
   },
   {
    "id": "c1-05-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "But for",
     "Were",
     "Given that",
     "Provided"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ you've already read the brief, let's skip straight to the budget.",
    "explain": "Речь не о гипотезе, а о реальном известном факте («учитывая, что...»)."
   },
   {
    "id": "c1-05-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери условие 2-го типа с инверсией (2 лишние плитки)",
    "tiles": [
     "were",
     "the",
     "company",
     "to",
     "relocate",
     "many",
     "would",
     "quit",
     "if",
     "relocated"
    ],
    "extra": 2,
    "answer": "Were the company to relocate, many would quit.",
    "explain": "2-й тип с глаголом действия строится как `Were + S + to + V` без `if`."
   },
   {
    "id": "c1-05-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу с `But for` (1 лишняя плитка)",
    "tiles": [
     "but",
     "for",
     "the",
     "delay",
     "we",
     "would",
     "be",
     "home",
     "now",
     "because"
    ],
    "extra": 1,
    "answer": "But for the delay, we would be home now.",
    "explain": "`But for + существительное` заменяет «если бы не»."
   },
   {
    "id": "c1-05-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «Hadn't he forgotten his passport, he would be in Rome right now.»",
    "answer": "Had he not forgotten his passport, he would be in Rome right now.",
    "accept": [],
    "explain": "В инвертированных условных запрещено сокращение `Hadn't`.",
    "wasFix": true
   },
   {
    "id": "c1-05-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Перепиши без `if` (используй инверсию): *If you need further assistance, please call reception.*",
    "answer": "Should you need further assistance, please call reception.",
    "accept": [],
    "explain": "Формальная замена `If you need` в 1-м типе — `Should you need`."
   },
   {
    "id": "c1-05-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Учитывая, что поезд уже отменили",
     "Если бы поезд не отменили",
     "Допустим / а что, если поезд отменят?",
     "При условии, что поезд не отменят"
    ],
    "answer": 2,
    "audio": "Supposing the train gets cancelled—what's our backup plan?",
    "prompt": "Какой смысл несёт `Supposing`?",
    "explain": "`Supposing` вводит гипотетический сценарий для обсуждения."
   },
   {
    "id": "c1-05-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "given that",
     "should it be",
     "but for",
     "supposing"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Max",
      "en": "How did you finish the edit before sunrise?"
     },
     {
      "who": "Leo",
      "en": "Honestly, ___ Emma's help with the colour grading, I'd still be rendering!"
     }
    ],
    "explain": "Перед существительным `Emma's help` со значением «если бы не» идеально встаёт `but for`."
   }
  ],
  "summary": {
   "text": "Убирай `if` через инверсию: `Should + S + V` (1-й тип), `Were + S + to V` (2-й), `Had + S + V3` (3-й) — и никогда не сокращай `not` с первым глаголом. Для «если бы не + существительное» бери `Were it not for` (сейчас), `Had it not been for` (в прошлом) или универсальное `But for`.",
   "example": {
    "en": "Had we not spotted that clause in time, the studio would have lost the rights.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Your mission, should you choose to accept it…",
     "src": "формула брифинга, «Миссия невыполнима» (*Mission: Impossible*, 1996)",
     "ru": "«Ваша миссия, если вы решите её принять…»",
     "why": "`should you choose` = `if you choose`: условие без `if` с инверсией. Звучит официально и чуть торжественно."
    },
    {
     "en": "There but for the grace of God go I.",
     "src": "приписывается Джону Брэдфорду (Англия, XVI век)",
     "ru": "«Если бы не милость Божья, на его месте был бы я.»",
     "why": "`but for` = «если бы не»: условие без `if` — сжатая версия *If it were not for the grace of God, I would be there*."
    }
   ],
   "dialogue": {
    "intro": "Юрист Елена и владелец дизайн-студии Виктор обсуждают новый контракт.",
    "lines": [
     {
      "who": "Elena",
      "en": "**Given that** this is your biggest international client so far, I'd really tighten the payment clause.",
      "ru": "Учитывая, что это твой крупнейший международный клиент на сегодня, я бы серьёзно ужесточила пункт об оплате."
     },
     {
      "who": "Viktor",
      "en": "Agreed. **Had we done** that last year with the Berlin agency, we wouldn't have waited four months for an invoice.",
      "ru": "Согласен. Сделай мы так в прошлом году с берлинским агентством, нам не пришлось бы четыре месяца ждать оплаты счёта."
     },
     {
      "who": "Elena",
      "en": "Exactly. So here's what I added: **should they delay** payment by more than fourteen days, work pauses automatically.",
      "ru": "Вот именно. Так что я добавила вот что: если они задержат оплату более чем на четырнадцать дней, работа автоматически ставится на паузу."
     },
     {
      "who": "Viktor",
      "en": "Love it. **Supposing** they push back on that clause—how hard should I hold the line?",
      "ru": "Отлично. А допустим, они начнут сопротивляться этому пункту — насколько жёстко мне стоять на своём?"
     },
     {
      "who": "Elena",
      "en": "Firmly. **Were you to waive** it now, you'd set a terrible precedent for the whole retainer.",
      "ru": "Жёстко. Если ты откажешься от него сейчас, то создашь ужасный прецедент для всего долгосрочного контракта."
     },
     {
      "who": "Viktor",
      "en": "Fair point. Honestly, **but for** your paranoia, I'd probably have signed the first draft yesterday!",
      "ru": "Резонно. Честно говоря, если бы не твоя паранойя, я бы, наверное, подписал первый черновик ещё вчера!"
     },
     {
      "who": "Elena",
      "en": "Hey, I prefer \"professional foresight.\" **Had it not been for** one messy copyright case early in my career, I might have been more relaxed too.",
      "ru": "Эй, я предпочитаю называть это «профессиональной дальновидностью». Если бы не одно запутанное дело об авторском праве в начале моей карьеры, я бы, возможно, тоже относилась спокойнее."
     },
     {
      "who": "Viktor",
      "en": "Well, **provided that** they sign off by Friday, we kick off on Monday. Thanks, Elena.",
      "ru": "Ну что ж, при условии, что они всё подпишут до пятницы, в понедельник стартуем. Спасибо, Елена."
     }
    ]
   },
   "monologue": {
    "intro": "Выступление на встрече выпускников архитектурной школы.",
    "en": "Looking back at my twenties, I realise how much of a career comes down to timing and generosity. **Had it not been for** a professor who refused to accept my lazy second draft, I would never have learned what real craft feels like. **But for** a tiny grant I won by sheer luck, I wouldn't have been able to spend a winter studying timber construction in Finland. People often ask me: \"**Supposing** you could go back, would you skip those broke freelance years?\" Honestly, no. **Were I to erase** the mistakes, I'd erase half my judgement. **Given that** every good architect learns mostly from what didn't work, those tough years were priceless.",
    "ru": "Оглядываясь на свои двадцать с небольшим, я понимаю, насколько сильно карьера зависит от удачного момента и человеческой щедрости. Если бы не преподаватель, отказавшийся принимать мой халтурный второй черновик, я бы так и не узнал, что такое настоящее мастерство. Если бы не крошечный грант, выигранный по чистой случайности, я бы не смог провести зиму, изучая деревянное зодчество в Финляндии. Меня часто спрашивают: «Допустим, ты мог бы вернуться назад — ты бы пропустил те безденежные годы фриланса?» Честно говоря, нет. Сотри я ошибки, я бы стёр половину своего чутья. Учитывая, что каждый хороший архитектор учится в основном на том, что не сработало, те трудные годы были бесценны."
   }
  }
 },
 {
  "id": "c1-06",
  "level": "C1",
  "title": "Сослагательное наклонение (Subjunctive): `I suggest (that) he be`, `It's essential that she attend`, `If I were`, `as if / as though`",
  "goal": "Использую сослагательное: I suggest he be, as if",
  "match": [
   "сослагательное наклонение",
   "subjunctive",
   "suggest that he be",
   "essential that she attend",
   "as if as though",
   "mandative subjunctive",
   "Сослагательное наклонение (Subjunctive): `I suggest (that) he be`, `It's essential that she attend`, `If I were`, `as if / as though`"
  ],
  "tags": [
   "subjunctive",
   "formal register",
   "clauses",
   "uk vs us"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно на уровне C1"
   },
   {
    "type": "p",
    "text": "Ты читаешь официальный отчёт или слушаешь американский подкаст и вдруг спотыкаешься о фразу: *\"The committee recommended that the manager **resign** immediately\"* или *\"It is vital that he **be** informed.\"* Мозг бьёт тревогу: «Где `-s` у `resign`?! Почему `he be`, а не `he is`?! Это опечатка?»"
   },
   {
    "type": "p",
    "text": "Нет, это **сослагательное наклонение (Subjunctive)** — живая и статусная грамматика уровня C1. В русском «я настаиваю, чтобы он пришёл» выделяется частицей «бы». В английском для этого существует особая «обнулённая» форма глагола — **голый инфинитив**, который не меняется ни по лицам, ни по временам."
   },
   {
    "type": "h",
    "text": "1. Mandative Subjunctive (требование, совет, необходимость)"
   },
   {
    "type": "p",
    "text": "Работает после слов, выражающих **рекомендацию, приказ, требование, важность или срочность**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Глаголы:** `suggest`, `recommend`, `insist`, `demand`, `propose`, `request`, `urge`, `advise`, `ask`, `require`.",
     "**Прилагательные:** `It is essential / vital / crucial / imperative / important / advisable / necessary / desirable that…`",
     "**Существительные:** `the recommendation / demand / requirement / suggestion / proposal that…`"
    ]
   },
   {
    "type": "p",
    "text": "Формулы:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**+ (актив):** ==`… (that) + S + V`== (никакого `-s`, никакого Past Simple!)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*They insisted (that) she __attend__ the hearing.*",
      "ru": "Они настояли, чтобы она присутствовала на слушании.",
      "audio": "c1-06-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**− (отрицание):** ==`… (that) + S + not + V`== (никакого `don't / doesn't / didn't`!)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It is imperative that the client __not find out__ before the announcement.*",
      "ru": "Крайне важно, чтобы клиент не узнал до официального анонса.",
      "audio": "c1-06-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Пассив:** ==`… (that) + S + be + V3`=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The lawyer recommended that the clause __be rewritten__.*",
      "ru": "Юрист порекомендовал переписать этот пункт.",
      "audio": "c1-06-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Британский vs Американский и регистр"
   },
   {
    "type": "p",
    "text": "Здесь расхождение между UK и US зафиксировано во всех корпусах (COCA, BNC) и грамматиках:"
   },
   {
    "type": "table",
    "head": [
     "Вариант",
     "Пример",
     "Где звучит естественно"
    ],
    "rows": [
     [
      "**Mandative Subjunctive** (`that he attend`)",
      "*I suggest that he __attend__.*",
      "**Стандарт в AmE** (даже в нейтральной речи); в **BrE** — формальный/деловой стиль."
     ],
     [
      "**`should + V`** (`that he should attend`)",
      "*I suggest that he __should attend__.*",
      "**Классический BrE** (от нейтрального до формального). В AmE встречается реже."
     ],
     [
      "**Обычный Indicative** (`that he attends`)",
      "*I suggest that he __attends__.*",
      "Разговорный **BrE** (в официальных текстах и на C1-письме лучше предпочесть Subjunctive или `should`)."
     ]
    ]
   },
   {
    "type": "p",
    "text": "*Важно:* один глагол — **исключение**, где `suggest` НЕ требует сослагательного, потому что значит не «предлагать сделать», а **«намекать / свидетельствовать о факте»**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The data suggests that prices __are__ rising.* (факт, индикатив",
      "ru": "НЕ `be`!)",
      "audio": "c1-06-04.mp3"
     },
     {
      "en": "*I suggest that the price __be__ lowered.*",
      "note": "предложение к действию — Subjunctive!",
      "audio": "c1-06-05.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "То же самое с **`insist`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He insisted that he __was__ innocent.* (утверждал факт → индикатив).",
      "audio": "c1-06-06.mp3"
     },
     {
      "en": "*He insisted that the meeting __be__ postponed.* (требовал действия → Subjunctive).",
      "audio": "c1-06-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. `Were`-Subjunctive и устойчивые формулы"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==`If I were` / `I wish it were`==: в формальном письме и на C1-экзаменах предпочтительнее `were` вместо `was` со всеми лицами (`If he were to ask…`). В живом разговоре `was` абсолютно нормален, кроме клише *If I were you*.",
      "audio": "c1-06-08.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Живые застывшие фразы с Subjunctive, которые отлично звучат на C1:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==`Be that as it may`==",
      "ru": "Как бы там ни было…",
      "audio": "c1-06-09.mp3"
     },
     {
      "en": "==`Come what may`==",
      "ru": "Будь что будет.",
      "audio": "c1-06-10.mp3"
     },
     {
      "en": "==`Suffice it to say (that)…`==",
      "ru": "Достаточно сказать, что…",
      "audio": "c1-06-11.mp3"
     },
     {
      "en": "==`Far be it from me to…`==",
      "ru": "Не мне (судить / вмешиваться), но…",
      "audio": "c1-06-12.mp3"
     },
     {
      "en": "==`So be it.`==",
      "ru": "Пусть будет так / Да будет так.",
      "audio": "c1-06-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. `As if` и `as though` («как будто / словно»)"
   },
   {
    "type": "p",
    "text": "Оба выражения взаимозаменяемы (`as though` чуть мягче/книжнее). Выбор времени после них передаёт **твоё отношение к реальности**:"
   },
   {
    "type": "table",
    "head": [
     "Время после `as if / as though`",
     "Что ты имеешь в виду",
     "Пример"
    ],
    "rows": [
     [
      "**Present Simple / Continuous**",
      "Это похоже на **правду / реальную вероятность**",
      "*Look at those clouds—it looks as if it__'s going__ to storm.* — *Посмотри на тучи — похоже, реально будет гроза.*"
     ],
     [
      "**Past Simple / `were`**",
      "Это **неправда** сейчас (метафора, преувеличение)",
      "*He talks as if he __owned__ the company.* — *Он говорит так, будто владеет этой компанией (но это не так).*"
     ],
     [
      "**Past Perfect**",
      "Нереальное сравнение с **прошлым**",
      "*She walked past me as though we __had never met__.* — *Она прошла мимо, словно мы никогда не были знакомы.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Где подводит русская логика"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском «я предлагаю ему пойти» — инфинитив. Отсюда самая частая ошибка русскоязычных: ❌ *I suggest him to go* / ❌ *I recommend you to read this*. Запомни: после `suggest` и `recommend` **нельзя** ставить `someone + to V`! Только `suggest (that) he go` или `suggest going`.",
     "Отрицание через `don't / didn't` внутри Subjunctive (*They demanded that he doesn't leave* ❌ → *that he **not** leave* ✅)."
    ]
   },
   {
    "type": "h",
    "text": "12 живых примеров"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The board demanded that the CEO __step down__ before the annual meeting.*",
      "ru": "Совет директоров потребовал, чтобы гендиректор ушёл в отставку до ежегодного собрания.",
      "audio": "c1-06-14.mp3"
     },
     {
      "en": "*It is vital that every applicant __submit__ a portfolio by midnight.*",
      "ru": "Крайне важно, чтобы каждый соискатель отправил портфолио до полуночи.",
      "audio": "c1-06-15.mp3"
     },
     {
      "en": "*The doctor recommended that he __not drive__ for forty-eight hours.*",
      "ru": "Врач порекомендовал ему не садиться за руль в течение сорока восьми часов.",
      "audio": "c1-06-16.mp3"
     },
     {
      "en": "*We propose that the deadline __be extended__ by two weeks.*",
      "ru": "Мы предлагаем продлить дедлайн на две недели.",
      "audio": "c1-06-17.mp3"
     },
     {
      "en": "*The survey suggests that remote staff __work__ slightly longer hours.* — *Опрос свидетельствует о том, что удалённые сотрудники работают чуть дольше.* (Факт",
      "ru": "не Subjunctive!)",
      "audio": "c1-06-18.mp3"
     },
     {
      "en": "*__Be that as it may__, we still have to deliver the report on Monday.*",
      "ru": "Как бы там ни было, отчёт нам всё равно сдавать в понедельник.",
      "audio": "c1-06-19.mp3"
     },
     {
      "en": "*__Suffice it to say__, the launch did not go according to plan.*",
      "ru": "Достаточно сказать, что запуск пошёл не по плану.",
      "audio": "c1-06-20.mp3"
     },
     {
      "en": "*__Far be it from me to__ criticise your methods, but isn't that spreadsheet a bit risky?*",
      "ru": "Не мне критиковать твои методы, но не слишком ли рискованна эта таблица?",
      "audio": "c1-06-21.mp3"
     },
     {
      "en": "*He treats his assistant as if she __were__ a mind reader.*",
      "ru": "Он обращается с ассистенткой так, будто она умеет читать мысли.",
      "audio": "c1-06-22.mp3"
     },
     {
      "en": "*You look as though you__'ve seen__ a ghost—what happened?* — *Ты выглядишь так, словно привидение увидел",
      "ru": "что случилось?* (Реальное впечатление сейчас)",
      "audio": "c1-06-23.mp3"
     },
     {
      "en": "*She described Lisbon so vividly, it felt as if she __had lived__ there for decades.*",
      "ru": "Она так живо описала Лиссабон, что казалось, будто она прожила там десятилетия.",
      "audio": "c1-06-24.mp3"
     },
     {
      "en": "*If we have to pull an all-nighter to hit the festival deadline, __so be it__.* — *Если придётся не спать всю ночь ради дедлайна фестиваля",
      "ru": "пусть будет так.*",
      "audio": "c1-06-25.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I suggest you to check the contract again",
      "good": "**I suggest (that) you check the contract again.**",
      "why": "После `suggest` (и `recommend`) нельзя использовать конструкцию `object + to V`."
     },
     {
      "bad": "The manager demanded that he doesn't leave early",
      "good": "**The manager demanded that he not leave early.**",
      "why": "В отрицательном Subjunctive не используется `do/does/did` — только `not + V`."
     },
     {
      "bad": "It is essential that the report is submitted by noon. (в формальном C1/AmE)",
      "good": "**It is essential that the report be submitted (или BrE: should be submitted) by noon.**",
      "why": "В формальном регистре после `essential that` нужен Subjunctive (`be + V3`) или `should be + V3`."
     },
     {
      "bad": "Evidence suggests that the city be older than previously thought",
      "good": "**Evidence suggests that the city is older than previously thought.**",
      "why": "Здесь `suggest` означает «свидетельствует о факте», а не «предлагает сделать» — Subjunctive неуместен!"
     },
     {
      "bad": "She acts as if she knows everything, though she clearly doesn't",
      "good": "**She acts as if she knew everything, though she clearly doesn't.**",
      "why": "Раз мы точно знаем, что это неправда, после `as if` нужен сдвиг в Past Simple."
     },
     {
      "bad": "Far be it from me criticising your idea",
      "good": "**Far be it from me to criticise your idea.**",
      "why": "Устойчивая формула требует инфинитива `to + V`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "c1-06-q01",
    "type": "choice",
    "tag": "subjunctive",
    "options": [
     "The committee urged that he resigns immediately",
     "The committee urged that he resign immediately",
     "The committee urged him that he resigned immediately",
     "The committee urged that he to resign immediately"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически верное предложение в формальном стиле с Mandative Subjunctive.",
    "explain": "После `urge that` в Subjunctive ставится голый инфинитив (`resign`) без `-s`."
   },
   {
    "id": "c1-06-q02",
    "type": "choice",
    "tag": "subjunctive",
    "options": [
     "Он действительно выиграл контракт заранее",
     "Это правило согласования в косвенной речи",
     "Нереальное сравнение с событием, которое якобы уже произошло к моменту питча",
     "После `as if` всегда ставится Past Perfect"
    ],
    "answer": 2,
    "prompt": "В примере: *\"He walked into the pitch as if he had already won the contract.\"* Почему здесь Past Perfect?",
    "explain": "Для нереального сравнения, относящегося к более раннему моменту, после `as if` используется Past Perfect."
   },
   {
    "id": "c1-06-q03",
    "type": "fill",
    "tag": "subjunctive",
    "options": [
     "doesn't do",
     "won't do",
     "not do",
     "not to do"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The doctor strongly advised that the patient ___ any heavy lifting for a month.",
    "explain": "Отрицание в Mandative Subjunctive строится строго по схеме `not + голый инфинитив`."
   },
   {
    "id": "c1-06-q04",
    "type": "fill",
    "tag": "subjunctive",
    "options": [
     "impair",
     "impairs",
     "be impairing",
     "should impair"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Recent studies suggest that sleep deprivation ___ memory consolidation.",
    "explain": "Здесь `suggest` = «свидетельствуют о научном факте», а не рекомендация к действию, поэтому нужен обычный Present Simple."
   },
   {
    "id": "c1-06-q05",
    "type": "build",
    "tag": "subjunctive",
    "prompt": "Собери формальное пассивное предложение (1 лишняя плитка)",
    "tiles": [
     "it",
     "is",
     "vital",
     "that",
     "the",
     "data",
     "be",
     "encrypted",
     "is"
    ],
    "extra": 1,
    "answer": "It is vital that the data be encrypted.",
    "explain": "Пассивный Subjunctive образуется как `be + V3`."
   },
   {
    "id": "c1-06-q06",
    "type": "build",
    "tag": "subjunctive",
    "prompt": "Собери устойчивую вводную фразу (2 лишние плитки)",
    "tiles": [
     "be",
     "that",
     "as",
     "it",
     "may",
     "we",
     "need",
     "more",
     "time",
     "is",
     "can"
    ],
    "extra": 2,
    "answer": "Be that as it may, we need more time.",
    "explain": "Фиксированная идиома `Be that as it may` («как бы там ни было») не изменяется."
   },
   {
    "id": "c1-06-q07",
    "type": "type",
    "tag": "subjunctive",
    "prompt": "Исправь предложение: «I recommend you to arrive at the embassy thirty minutes early.»",
    "answer": "I recommend (that) you arrive at the embassy thirty minutes early.",
    "accept": [],
    "explain": "После `recommend` нельзя ставить `object + to V`.",
    "wasFix": true
   },
   {
    "id": "c1-06-q08",
    "type": "type",
    "tag": "subjunctive",
    "prompt": "Переведи (используй Subjunctive): «Юрист настоял на том, чтобы этот пункт был удалён».",
    "answer": "The lawyer insisted the (this) clause be removed (deleted).",
    "accept": [
     "The lawyer that the (this) clause be removed (deleted)."
    ],
    "explain": "`insist` в значении требования + пассивный Subjunctive `be + V3`."
   },
   {
    "id": "c1-06-q09",
    "type": "listen",
    "tag": "subjunctive",
    "options": [
     "Он точно знает, что друг провалил собеседование",
     "Он считает очень вероятным, что друг действительно получил работу",
     "Он упрекает друга за самоуверенность",
     "Речь о событии десять лет назад"
    ],
    "answer": 1,
    "audio": "Look at his smile—it looks as if he got the job!",
    "prompt": "Что думает говорящий?",
    "explain": "Здесь `got` — реальное прошлое (не нереальное настоящее), по контексту улыбки говорящий считает это правдой."
   },
   {
    "id": "c1-06-q10",
    "type": "dialog",
    "tag": "subjunctive",
    "options": [
     "suffice it to say",
     "far be it from me",
     "so be it",
     "be that as it may"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Nadia",
      "en": "Are you really okay with redoing the whole shoot on Saturday?"
     },
     {
      "who": "Tom",
      "en": "Look, if that's what it takes to save the campaign, ___."
     }
    ],
    "explain": "`so be it` означает «пусть будет так / что ж, смиримся и сделаем»."
   }
  ],
  "summary": {
   "text": "После глаголов и прилагательных требования, совета и важности (`insist`, `suggest`, `vital`, `imperative`) используй Mandative Subjunctive: `that + S + (not) + голый инфинитив` (или `be + V3` в пассиве; в BrE также `should + V`). После `as if / as though` выбирай настоящее время для правдоподобных вещей и сдвиг назад (`Past Simple / were / Past Perfect`) для нереальных сравнений.",
   "example": {
    "en": "It is imperative that the draft be approved today, come what may.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Long live the King!",
     "src": "традиционное приветствие монарху; звучит, например, у Трусливого Льва в «Волшебнике страны Оз» (1939)",
     "ru": "«Да здравствует король!»",
     "why": "застывшее сослагательное наклонение: `live` без `-s` после `the King` (так же *God save the King*, *So be it*)."
    },
    {
     "en": "As if!",
     "src": "Шер Хоровиц, «Бестолковые» (*Clueless*, 1995)",
     "ru": "«Ага, щас! / Как будто!»",
     "why": "`as if` — та же связка, что в *He acts as if he were the boss*, только обрезанная до саркастической реакции «Ещё чего!»."
    }
   ],
   "dialogue": {
    "intro": "Арт-директор Марк и продюсер Ханна разбирают провальную репетицию презентации.",
    "lines": [
     {
      "who": "Hannah",
      "en": "Look, **far be it from me to** tell you how to run your deck, Mark, but slide seven is chaos.",
      "ru": "Слушай, не мне учить тебя, как собирать презентацию, Марк, но седьмой слайд — это хаос."
     },
     {
      "who": "Mark",
      "en": "Hey, I only got the numbers at noon! It sounds **as if** you **think** I just threw this together.",
      "ru": "Эй, я получил цифры только в полдень! Звучит так, будто ты думаешь, что я набросал это на коленке."
     },
     {
      "who": "Hannah",
      "en": "No, I know you worked hard. **Be that as it may**, the client requested that the pricing model **be simplified** before tomorrow's call.",
      "ru": "Нет, я знаю, что ты старался. Как бы там ни было, клиент попросил, чтобы модель ценообразования упростили до завтрашнего созвона."
     },
     {
      "who": "Mark",
      "en": "Fine. Did they also insist that we **cut** the case study?",
      "ru": "Ладно. Они ещё и настояли, чтобы мы вырезали кейс?"
     },
     {
      "who": "Hannah",
      "en": "Not cut it—just trim it. Actually, Alex recommended that you **not spend** more than two minutes on the backstory.",
      "ru": "Не вырезали — просто сократили. Вообще-то Алекс порекомендовал тебе не тратить больше двух минут на предысторию."
     },
     {
      "who": "Mark",
      "en": "**Suffice it to say**, he's not a fan of my storytelling.",
      "ru": "Достаточно сказать, что он не фанат моего сторителлинга."
     },
     {
      "who": "Hannah",
      "en": "Come on, don't act **as though** he **were** attacking you personally. He just wants us to close the deal. It's crucial that everyone **stay** focused on the ROI.",
      "ru": "Да брось, не веди себя так, словно он нападает на тебя лично. Он просто хочет, чтобы мы закрыли сделку. Критически важно, чтобы все держали фокус на окупаемости."
     },
     {
      "who": "Mark",
      "en": "Alright, fair enough. If I have to rewrite three slides tonight, **so be it**.",
      "ru": "Ладно, справедливо. Если придётся переписать три слайда сегодня вечером — пусть будет так."
     }
    ]
   },
   "monologue": {
    "intro": "Запись из аудиодневника менеджера после сложного аудита.",
    "en": "Today's compliance review was brutal—**suffice it to say**, nobody left the room smiling. The lead auditor insisted that our data-retention policy **be updated** within ten days, and she made it clear it is essential that every contractor **sign** the revised NDA. One of the founders tried to brush it off **as though** it **were** just a minor formality, which only made things tenser. **Be that as it may**, I actually think the audit did us a favour. Our legal adviser suggested that we **not rush** the rollout and instead audit every integration properly. **Come what may**, we'll come out of this much stronger.",
    "ru": "Сегодняшняя проверка соответствия была жёсткой — достаточно сказать, что никто не вышел из комнаты с улыбкой. Ведущий аудитор настояла, чтобы наша политика хранения данных была обновлена в течение десяти дней, и дала ясно понять: критически важно, чтобы каждый подрядчик подписал обновлённое соглашение о неразглашении. Один из основателей попытался отмахнуться, словно это просто мелкая формальность, отчего обстановка стала только напряжённее. Как бы там ни было, я на самом деле думаю, что аудит оказал нам услугу. Наш юрист предложил нам не спешить с запуском, а вместо этого тщательно проверить каждую интеграцию. Будь что будет, мы выйдем из этого гораздо сильнее."
   }
  }
 }
]);
