/* =========================================================================
   WordDeck — достижения: 40 штук с фото и условия их получения.

   Единственное место, где описано, за что даётся медаль. Приложение
   (index.html) только считает статистику и рисует медальоны.

   n     — номер, он же порядок на экране «Все достижения»;
   slug  — имя файла: assets/achievements/ach-NN-<slug>.png;
   group — раздел экрана «Все достижения»;
   cond  — правило из ACH_RULES (и ключ текста условия: achc_<cond>);
   v     — порог для правила, если он нужен;
   name  — русское название, запасное: показываемые названия на 12 языках
           лежат в локализации (ключ achNames), в том же порядке.

   Статистика s, по которой считаются правила:
     lessons   — пройдено уроков (строки lesson_history);
     sessions  — закончено сессий карточек;
     words     — слов и фраз в колоде;
     hasPath   — учебный путь построен;
     keyOk     — ключ Gemini подключён;
     streak    — лучшая серия дней подряд;
     early     — было занятие до 8:00; night — после 23:00;
     materials — добавлено своих материалов;
     topics    — пройдено тем пути; levels — закрыто уровней целиком;
     drills    — разобрано слабых мест с Учителем;
     asks      — вопросов Учителю; msgs — всего сообщений Учителю;
     questions — сообщений со знаком вопроса;
     voice     — голосовых реплик Учителю;
     listens   — прослушиваний слов;
     perfect   — сессий карточек без единой ошибки;
     fast      — была сессия быстрее трёх минут;
     combo     — лучшая серия верных ответов подряд в карточках;
     balance   — в один день были урок, карточки и вопрос Учителю;
     friends   — друзей; tier — ступень ранга (с нуля).
   ========================================================================= */
window.ACH_GROUPS = ['start', 'streak', 'words', 'path', 'teacher', 'skill', 'special'];

window.ACH_RULES = {
  lessons1:  s => s.lessons >= 1,
  lessons:   (s, v) => s.lessons >= v,
  sessions1: s => s.sessions >= 1,
  key:       s => !!s.keyOk,
  words1:    s => s.words >= 1,
  words:     (s, v) => s.words >= v,
  path:      s => !!s.hasPath,
  streak:    (s, v) => s.streak >= v,
  early:     s => !!s.early,
  material:  s => s.materials >= 1,
  topics1:   s => s.topics >= 1,
  topics:    (s, v) => s.topics >= v,
  level1:    s => s.levels >= 1,
  levels:    (s, v) => s.levels >= v,
  drill:     s => s.drills >= 1,
  ask1:      s => s.asks >= 1,
  voice1:    s => s.voice >= 1,
  msgs:      (s, v) => s.msgs >= v,
  voice:     (s, v) => s.voice >= v,
  questions: (s, v) => s.questions >= v,
  listens:   (s, v) => s.listens >= v,
  perfect1:  s => s.perfect >= 1,
  perfect:   (s, v) => s.perfect >= v,
  fast:      s => !!s.fast,
  combo:     (s, v) => s.combo >= v,
  balance:   s => !!s.balance,
  night:     s => !!s.night,
  friend:    s => s.friends >= 1,
  legend:    s => s.tier >= 9
};

window.ACH_DATA = [
  // --- Старт ---
  { n:1,  slug:'first-log',      group:'start',   cond:'lessons1',          name:'Первое бревно' },
  { n:2,  slug:'first-splash',   group:'start',   cond:'sessions1',         name:'Первый всплеск' },
  { n:3,  slug:'dam-key',        group:'start',   cond:'key',               name:'Ключ от плотины' },
  { n:4,  slug:'notebook',       group:'start',   cond:'words1',            name:'Новый блокнот' },
  { n:5,  slug:'compass',        group:'start',   cond:'path',              name:'Компас' },
  // --- Серии ---
  { n:6,  slug:'spark',          group:'streak',  cond:'streak',    v:3,    name:'Искра' },
  { n:7,  slug:'campfire',       group:'streak',  cond:'streak',    v:7,    name:'Костёр' },
  { n:8,  slug:'lantern',        group:'streak',  cond:'streak',    v:14,   name:'Фонарь' },
  { n:9,  slug:'lighthouse',     group:'streak',  cond:'streak',    v:30,   name:'Маяк' },
  { n:10, slug:'comet',          group:'streak',  cond:'streak',    v:60,   name:'Комета' },
  { n:11, slug:'eternal-flame',  group:'streak',  cond:'streak',    v:100,  name:'Вечный огонь' },
  { n:12, slug:'early-bird',     group:'streak',  cond:'early',             name:'Ранняя пташка' },
  // --- Слова ---
  { n:13, slug:'acorns',         group:'words',   cond:'words',     v:10,   name:'Горсть желудей' },
  { n:14, slug:'basket',         group:'words',   cond:'words',     v:50,   name:'Корзина' },
  { n:15, slug:'chest',          group:'words',   cond:'words',     v:100,  name:'Сундук' },
  { n:16, slug:'library',        group:'words',   cond:'words',     v:250,  name:'Библиотека' },
  { n:17, slug:'dictionary',     group:'words',   cond:'words',     v:500,  name:'Словарь-кирпич' },
  { n:18, slug:'diamond',        group:'words',   cond:'words',     v:1000, name:'Алмаз' },
  { n:19, slug:'pearl',          group:'words',   cond:'material',          name:'Жемчужина' },
  // --- Уроки и путь ---
  { n:20, slug:'floor-1',        group:'path',    cond:'topics1',           name:'Первый этаж' },
  { n:21, slug:'floor-2',        group:'path',    cond:'topics',    v:5,    name:'Второй этаж' },
  { n:22, slug:'floor-3',        group:'path',    cond:'topics',    v:10,   name:'Третий этаж' },
  { n:23, slug:'summit',         group:'path',    cond:'level1',            name:'Вершина' },
  { n:24, slug:'crown',          group:'path',    cond:'levels',    v:2,    name:'Корона' },
  { n:25, slug:'dam',            group:'path',    cond:'lessons',   v:25,   name:'Плотина' },
  { n:26, slug:'bridge',         group:'path',    cond:'drill',             name:'Мост' },
  // --- Учитель и голос ---
  { n:27, slug:'first-question', group:'teacher', cond:'ask1',              name:'Первый вопрос' },
  { n:28, slug:'microphone',     group:'teacher', cond:'voice1',            name:'Микрофон' },
  { n:29, slug:'chatterbox',     group:'teacher', cond:'msgs',      v:50,   name:'Болтун' },
  { n:30, slug:'orator',         group:'teacher', cond:'voice',     v:10,   name:'Оратор' },
  { n:31, slug:'why',            group:'teacher', cond:'questions', v:10,   name:'Почемучка' },
  { n:32, slug:'clear-sound',    group:'teacher', cond:'listens',   v:50,   name:'Чистый звук' },
  // --- Точность и скорость ---
  { n:33, slug:'bullseye',       group:'skill',   cond:'perfect1',          name:'В яблочко' },
  { n:34, slug:'sniper',         group:'skill',   cond:'perfect',   v:3,    name:'Снайпер' },
  { n:35, slug:'lightning',      group:'skill',   cond:'fast',              name:'Молния' },
  { n:36, slug:'combo',          group:'skill',   cond:'combo',     v:10,   name:'Комбо' },
  { n:37, slug:'scales',         group:'skill',   cond:'balance',           name:'Весы' },
  // --- Особые ---
  { n:38, slug:'owl',            group:'special', cond:'night',             name:'Сова' },
  { n:39, slug:'traveler',       group:'special', cond:'friend',            name:'Путешественник' },
  { n:40, slug:'dam-legend',     group:'special', cond:'legend',            name:'Легенда плотины' }
];
