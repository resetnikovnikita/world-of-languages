/*
   Итоговые тесты уровней (по 40 вопросов): экзамен «Пройти тест» в конце уровня.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LEVEL_TESTS_EN = {
 "A1": [
  {
   "id": "a1-t01",
   "type": "choice",
   "tag": "word order",
   "lesson": "a1-01",
   "options": [
    "I every morning drink coffee at home",
    "I drink coffee at home every morning",
    "I drink every morning coffee at home",
    "Drink I coffee at home every morning"
   ],
   "answer": 1,
   "prompt": "Какое предложение построено правильно?",
   "explain": "Порядок «кто → что делает → что → где → когда»: время уходит в самый конец."
  },
  {
   "id": "a1-t02",
   "type": "build",
   "tag": "word order",
   "lesson": "a1-01",
   "prompt": "Собери предложение: «Мы играем в футбол в парке по субботам».",
   "tiles": [
    "We",
    "play",
    "football",
    "in the park",
    "on Saturdays.",
    "are",
    "plays"
   ],
   "extra": 2,
   "answer": "We play football in the park on Saturdays.",
   "explain": "Подлежащее → глагол → объект → место → время."
  },
  {
   "id": "a1-t03",
   "type": "fill",
   "tag": "to be",
   "lesson": "a1-02",
   "options": [
    "is",
    "am",
    "are",
    "be"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "My parents ___ at work right now.",
   "explain": "`my parents` = `they`, а с `they` глагол to be — `are`."
  },
  {
   "id": "a1-t04",
   "type": "type",
   "tag": "to be",
   "lesson": "a1-02",
   "prompt": "Исправь предложение: «She don't is a student.»",
   "answer": "She isn't a student.",
   "accept": [],
   "explain": "To be сам строит отрицание (`is not / isn't`), помощник `do` ему не нужен.",
   "wasFix": true
  },
  {
   "id": "a1-t05",
   "type": "fill",
   "tag": "do/does",
   "lesson": "a1-03",
   "options": [
    "work",
    "works",
    "working",
    "is work"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "My brother ___ in a bank.",
   "explain": "`my brother` = `he`, в Present Simple к глаголу добавляется окончание `-s`."
  },
  {
   "id": "a1-t06",
   "type": "choice",
   "tag": "do/does",
   "lesson": "a1-03",
   "options": [
    "Does your sister speaks English?",
    "Is your sister speak English?",
    "Does your sister speak English?",
    "Do your sister speak English?"
   ],
   "answer": 2,
   "prompt": "Как правильно задать вопрос: «Твоя сестра говорит по-английски?»",
   "explain": "С `she` нужен помощник `does`, а глагол после него остаётся без `-s`."
  },
  {
   "id": "a1-t07",
   "type": "choice",
   "tag": "present simple",
   "lesson": "a1-04",
   "options": [
    "Look! The baby sleeps",
    "The shop opens at nine every day",
    "I read a great book at the moment",
    "Listen! Somebody sings"
   ],
   "answer": 1,
   "prompt": "В каком предложении Present Simple выбран **правильно**?",
   "explain": "Расписание и регулярное действие (`every day`) — Present Simple; остальные описывают то, что происходит прямо сейчас."
  },
  {
   "id": "a1-t08",
   "type": "fill",
   "tag": "present simple",
   "lesson": "a1-04",
   "options": [
    "always",
    "usually",
    "rarely",
    "often"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "We ___ go to the cinema — maybe once a year.",
   "explain": "«примерно раз в год» — это редко, `rarely`."
  },
  {
   "id": "a1-t09",
   "type": "build",
   "tag": "questions",
   "lesson": "a1-05",
   "prompt": "Собери вопрос: «Где ты живёшь?»",
   "tiles": [
    "Where",
    "do",
    "you",
    "live?",
    "does",
    "are"
   ],
   "extra": 2,
   "answer": "Where do you live?",
   "explain": "Вопросительное слово → помощник `do` → подлежащее → глагол."
  },
  {
   "id": "a1-t10",
   "type": "type",
   "tag": "questions",
   "lesson": "a1-05",
   "prompt": "Исправь предложение: «Can you tell me where is the station?»",
   "answer": "Can you tell me where the station is?",
   "accept": [],
   "explain": "В косвенном вопросе после `Can you tell me` порядок слов прямой, как в утверждении.",
   "wasFix": true
  },
  {
   "id": "a1-t11",
   "type": "fill",
   "tag": "present continuous",
   "lesson": "a1-06",
   "options": [
    "watch",
    "watches",
    "are watching",
    "watching"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Shh! The kids ___ a film right now.",
   "explain": "Действие происходит прямо сейчас — Present Continuous: `are + -ing`."
  },
  {
   "id": "a1-t12",
   "type": "type",
   "tag": "present continuous",
   "lesson": "a1-06",
   "prompt": "Переведи на английский: «Я сейчас не работаю, я отдыхаю».",
   "answer": "I'm not working now, I'm resting.",
   "accept": [
    "I am not working now, I am resting.",
    "I'm not working right now, I'm relaxing."
   ],
   "explain": "Оба действия в момент речи — `am (not) + -ing`."
  },
  {
   "id": "a1-t13",
   "type": "choice",
   "tag": "tenses",
   "lesson": "a1-07",
   "options": [
    "I'm knowing the answer",
    "I know the answer",
    "I knowing the answer",
    "I am know the answer"
   ],
   "answer": 1,
   "prompt": "Выбери правильное предложение.",
   "explain": "`know` — глагол состояния, в Continuous он не ставится."
  },
  {
   "id": "a1-t14",
   "type": "dialog",
   "tag": "tenses",
   "lesson": "a1-07",
   "options": [
    "are",
    "do",
    "does",
    "is"
   ],
   "answer": 1,
   "prompt": "Дополни диалог:",
   "lines": [
    {
     "who": "Lena",
     "en": "What ___ you usually do on Sundays?"
    },
    {
     "who": "Max",
     "en": "I usually sleep late and then go for a walk."
    }
   ],
   "explain": "`usually` — привычка, Present Simple; вопрос строится с помощником `do`."
  },
  {
   "id": "a1-t15",
   "type": "fill",
   "tag": "articles",
   "lesson": "a1-08",
   "options": [
    "a",
    "an",
    "the",
    "—"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "I have ___ umbrella in my bag.",
   "explain": "`umbrella` начинается с гласного звука, поэтому `an`."
  },
  {
   "id": "a1-t16",
   "type": "choice",
   "tag": "articles",
   "lesson": "a1-08",
   "options": [
    "She plays the tennis every day",
    "I saw a moon last night",
    "I bought a book. The book is about cats",
    "My father is the doctor by profession"
   ],
   "answer": 2,
   "prompt": "Где артикль стоит правильно?",
   "explain": "Первое упоминание — `a book`, второе — уже известная книга, `the book`."
  },
  {
   "id": "a1-t17",
   "type": "fill",
   "tag": "pronouns",
   "lesson": "a1-09",
   "options": [
    "she",
    "hers",
    "her",
    "herself"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "This is Anna and that is ___ car.",
   "explain": "Перед существительным (`car`) ставится притяжательное `her`."
  },
  {
   "id": "a1-t18",
   "type": "type",
   "tag": "pronouns",
   "lesson": "a1-09",
   "prompt": "Исправь предложение: «Is this bag your? — Yes, it's my.»",
   "answer": "Is this bag yours? — Yes, it's mine.",
   "accept": [],
   "explain": "Без существительного после слова нужны формы `yours`, `mine`.",
   "wasFix": true
  },
  {
   "id": "a1-t19",
   "type": "fill",
   "tag": "there is/are",
   "lesson": "a1-10",
   "options": [
    "There are",
    "There is",
    "It is",
    "Have"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "___ some milk in the fridge.",
   "explain": "`milk` — неисчисляемое, поэтому `there is`."
  },
  {
   "id": "a1-t20",
   "type": "choice",
   "tag": "there is/are",
   "lesson": "a1-10",
   "options": [
    "The cat is on the table",
    "The cat is under the table",
    "The cat is behind the table",
    "The cat is next the table"
   ],
   "answer": 1,
   "prompt": "Как сказать «Кошка под столом»?",
   "explain": "«под» — `under`; `next` без `to` не употребляется."
  },
  {
   "id": "a1-t21",
   "type": "build",
   "tag": "there is/are",
   "lesson": "a1-10",
   "prompt": "Собери вопрос: «Рядом есть банкомат?»",
   "tiles": [
    "Is",
    "there",
    "an ATM",
    "near here?",
    "Are",
    "Have"
   ],
   "extra": 2,
   "answer": "Is there an ATM near here?",
   "explain": "В вопросе `is` выходит вперёд: `Is there…?`"
  },
  {
   "id": "a1-t22",
   "type": "fill",
   "tag": "can",
   "lesson": "a1-11",
   "options": [
    "don't can",
    "can't",
    "doesn't can",
    "not can"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "She ___ swim, but she can ride a bike.",
   "explain": "Отрицание у `can` строится без `do`: `can't`."
  },
  {
   "id": "a1-t23",
   "type": "type",
   "tag": "can",
   "lesson": "a1-11",
   "prompt": "Переведи на английский: «Не открывай окно, пожалуйста».",
   "answer": "Please don't open the window.",
   "accept": [
    "Don't open the window, please."
   ],
   "explain": "Запрет в повелительном наклонении — `Don't + глагол`."
  },
  {
   "id": "a1-t24",
   "type": "fill",
   "tag": "countable nouns",
   "lesson": "a1-12",
   "options": [
    "many",
    "much",
    "a lot",
    "some"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "How ___ water do you drink every day?",
   "explain": "`water` неисчисляемое, поэтому `how much`."
  },
  {
   "id": "a1-t25",
   "type": "choice",
   "tag": "countable nouns",
   "lesson": "a1-12",
   "options": [
    "I don't have some money",
    "I don't have any money",
    "I have any money",
    "I don't have no money"
   ],
   "answer": 1,
   "prompt": "Выбери правильное предложение.",
   "explain": "В отрицании используется `any`; двойное отрицание (`don't … no`) недопустимо."
  },
  {
   "id": "a1-t26",
   "type": "dialog",
   "tag": "real-life phrases",
   "lesson": "a1-13",
   "options": [
    "I want give me",
    "I'd like",
    "I like",
    "give"
   ],
   "answer": 1,
   "prompt": "Дополни диалог в кафе:",
   "lines": [
    {
     "who": "Waiter",
     "en": "Are you ready to order?"
    },
    {
     "who": "Guest",
     "en": "Yes, ___ a cappuccino, please."
    }
   ],
   "explain": "Вежливый заказ — `I'd like…`."
  },
  {
   "id": "a1-t27",
   "type": "choice",
   "tag": "real-life phrases",
   "lesson": "a1-13",
   "options": [
    "Where station?",
    "Say me where is the station",
    "Excuse me, how can I get to the station?",
    "You know station where?"
   ],
   "answer": 2,
   "prompt": "Как вежливо спросить дорогу?",
   "explain": "`Excuse me` + полный вопрос — стандартная вежливая формула."
  },
  {
   "id": "a1-t28",
   "type": "fill",
   "tag": "past simple",
   "lesson": "a1-14",
   "options": [
    "go",
    "goes",
    "went",
    "goed"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Yesterday we ___ to the beach.",
   "explain": "`go` — неправильный глагол, прошедшая форма `went`."
  },
  {
   "id": "a1-t29",
   "type": "fix",
   "tag": "past simple",
   "lesson": "a1-14",
   "prompt": "Найди ошибку",
   "text": "Did you saw that film?",
   "answer": 2,
   "fixed": "Did you see that film?",
   "explain": "После `did` глагол стоит в начальной форме."
  },
  {
   "id": "a1-t30",
   "type": "listen",
   "tag": "past simple",
   "lesson": "a1-14",
   "options": [
    "Он хорошо спал прошлой ночью",
    "Он плохо спал прошлой ночью",
    "Он сейчас не может уснуть",
    "Он не будет спать сегодня"
   ],
   "answer": 1,
   "audio": "I didn't sleep well last night.",
   "prompt": "Что сказал человек?",
   "explain": "`didn't sleep well` — отрицание в Past Simple, «не выспался вчера»."
  },
  {
   "id": "a1-t31",
   "type": "choice",
   "tag": "tenses",
   "lesson": "a1-15",
   "options": [
    "I call you yesterday, but you don't answer now",
    "I called you yesterday, but you aren't answering now",
    "I was call you yesterday, but you not answer now",
    "I called you yesterday, but you didn't answer now"
   ],
   "answer": 1,
   "prompt": "Какое время нужно: «Я звонил тебе вчера, но сейчас ты не отвечаешь»?",
   "explain": "`yesterday` — Past Simple, а `now` — то, что происходит сейчас (Present Continuous)."
  },
  {
   "id": "a1-t32",
   "type": "fill",
   "tag": "tenses",
   "lesson": "a1-15",
   "options": [
    "went",
    "goes",
    "is going",
    "go"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Every summer my family ___ to the sea, but last summer we stayed at home.",
   "explain": "`every summer` — привычка, Present Simple с `-es` для `my family` (= it)."
  },
  {
   "id": "a1-t33",
   "type": "fill",
   "tag": "future",
   "lesson": "a1-16",
   "options": [
    "will to",
    "is going to",
    "goes to",
    "is rain"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Look at those dark clouds! It ___ rain.",
   "explain": "Есть видимый признак (тучи) — прогноз через `be going to`."
  },
  {
   "id": "a1-t34",
   "type": "dialog",
   "tag": "future",
   "lesson": "a1-16",
   "options": [
    "am going",
    "'ll",
    "answer",
    "going to"
   ],
   "answer": 1,
   "prompt": "Дополни диалог:",
   "lines": [
    {
     "who": "Kate",
     "en": "The phone is ringing!"
    },
    {
     "who": "Tom",
     "en": "Don't worry, I ___ answer it."
    }
   ],
   "explain": "Решение, принятое прямо в момент речи, — `will` (`I'll`)."
  },
  {
   "id": "a1-t35",
   "type": "fill",
   "tag": "prepositions",
   "lesson": "a1-17",
   "options": [
    "in / at",
    "at / on",
    "on / at",
    "on / in"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "The meeting is ___ Monday ___ 10 a.m.",
   "explain": "Дни недели — `on`, точное время — `at`."
  },
  {
   "id": "a1-t36",
   "type": "choice",
   "tag": "prepositions",
   "lesson": "a1-17",
   "options": [
    "I saw him two days before",
    "I saw him two days ago",
    "I saw him ago two days",
    "I see him two days ago"
   ],
   "answer": 1,
   "prompt": "Где маркер времени стоит правильно?",
   "explain": "«два дня назад» — `two days ago`, и это Past Simple (`saw`)."
  },
  {
   "id": "a1-t37",
   "type": "fill",
   "tag": "prepositions",
   "lesson": "a1-17",
   "options": [
    "on",
    "at",
    "in",
    "—"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "I was born ___ 2007.",
   "explain": "Годы, месяцы, времена года — с предлогом `in`."
  },
  {
   "id": "a1-t38",
   "type": "choice",
   "tag": "vocabulary",
   "lesson": "a1-18",
   "options": [
    "very hungry-hungry",
    "starving",
    "much hungry",
    "so hungries"
   ],
   "answer": 1,
   "prompt": "Как сказать «очень голодный» сильным прилагательным?",
   "explain": "`starving` — сильное прилагательное со значением «очень голодный»; `very` с ним не нужно."
  },
  {
   "id": "a1-t39",
   "type": "fix",
   "tag": "vocabulary",
   "lesson": "a1-18",
   "prompt": "Найди ошибку",
   "text": "The film was very amazing!",
   "answer": 3,
   "fixed": "The film was absolutely amazing!",
   "explain": "С сильными прилагательными (`amazing`, `terrible`, `starving`) используют `absolutely` или `really`, а не `very`."
  },
  {
   "id": "a1-t40",
   "type": "listen",
   "tag": "to be",
   "lesson": "a1-02",
   "options": [
    "Из Лондона",
    "Из Манчестера",
    "Из Лондона и Манчестера",
    "Они не говорят, откуда они"
   ],
   "answer": 1,
   "audio": "We aren't from London, we're from Manchester.",
   "prompt": "Откуда эти люди?",
   "explain": "`aren't from London` — не из Лондона, `we're from Manchester` — из Манчестера."
  }
 ],
 "A2": [
  {
   "id": "a2-t01",
   "type": "choice",
   "tag": "tenses",
   "lesson": "a2-01",
   "options": [
    "At 7 pm yesterday I drove home",
    "At 7 pm yesterday I was driving home",
    "At 7 pm yesterday I am driving home",
    "At 7 pm yesterday I was drive home"
   ],
   "answer": 1,
   "prompt": "Выбери правильное предложение о процессе вчера в 7 вечера:",
   "explain": "Для действия в процессе в точную минуту в прошлом используется Past Continuous (`was/were + V-ing`)."
  },
  {
   "id": "a2-t02",
   "type": "fill",
   "tag": "tenses",
   "lesson": "a2-02",
   "options": [
    "cooked",
    "was cooking",
    "cook",
    "have cooked"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "While I ___ dinner, the lights suddenly went out.",
   "explain": "После `while` длительный фон в прошлом ставится в Past Continuous (`was cooking`)."
  },
  {
   "id": "a2-t03",
   "type": "fix",
   "tag": "tenses",
   "lesson": "a2-02",
   "prompt": "Найди ошибку",
   "text": "When I walked into the room, my brother read a book, so I tried to be quiet.",
   "answer": 8,
   "fixed": "When I walked into the room, my brother was reading a book, so I tried to be quiet.",
   "explain": "Чтение было в разгаре в момент входа, поэтому нужен Past Continuous (`was reading`), а не цепочка действий."
  },
  {
   "id": "a2-t04",
   "type": "fill",
   "tag": "used to",
   "lesson": "a2-03",
   "options": [
    "used",
    "use",
    "using",
    "usually"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Did you ___ to live near the sea when you were a child?",
   "explain": "В вопросе вспомогательный `Did` забирает прошедшее время на себя, поэтому пишется `use to` без `-d`."
  },
  {
   "id": "a2-t05",
   "type": "build",
   "tag": "used to",
   "lesson": "a2-03",
   "prompt": "Собери предложение «Раньше на углу был маленький книжный магазин»",
   "tiles": [
    "on the corner.",
    "used to",
    "There",
    "a small bookshop",
    "be",
    "was",
    "being"
   ],
   "extra": 2,
   "answer": "There used to be a small bookshop on the corner.",
   "explain": "Конструкция «раньше существовал» строится по формуле `There used to be` + существительное."
  },
  {
   "id": "a2-t06",
   "type": "choice",
   "tag": "irregular verbs",
   "lesson": "a2-04",
   "options": [
    "costed, payed, caught",
    "cost, paid, caught",
    "cost, payed, catched",
    "cost, paid, cought"
   ],
   "answer": 1,
   "prompt": "В какой строке **все три** неправильных глагола написаны верно в форме Past Simple (V2)?",
   "explain": "`cost` не меняется, `pay` даёт `paid`, а `catch` относится к группе `-aught` (`caught`)."
  },
  {
   "id": "a2-t07",
   "type": "fill",
   "tag": "linking words",
   "lesson": "a2-05",
   "options": [
    "In the end",
    "At the end",
    "Finally",
    "After that"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "___ of the concert, the whole crowd sang along together.",
   "explain": "Перед `of + существительное` («в конце чего-то») всегда используется `at the end of`."
  },
  {
   "id": "a2-t08",
   "type": "build",
   "tag": "questions",
   "lesson": "a2-06",
   "prompt": "Собери вопрос «Кто отправил тебе это сообщение?»",
   "tiles": [
    "this message?",
    "sent",
    "Who",
    "you",
    "did",
    "send"
   ],
   "extra": 2,
   "answer": "Who sent you this message?",
   "explain": "Это вопрос к подлежащему (`Who` = деятель), поэтому `did` не ставится, а глагол остаётся в V2 (`sent`)."
  },
  {
   "id": "a2-t09",
   "type": "dialog",
   "tag": "questions",
   "lesson": "a2-06",
   "options": [
    "With who did you go?",
    "Who did you go with?",
    "Who went you with?",
    "Who did you went with?"
   ],
   "answer": 1,
   "prompt": "Выбери правильный вопрос на место пропуска:",
   "lines": [
    {
     "who": "Anna",
     "en": "I just got back from a weekend trip to Rome!"
    },
    {
     "who": "Tom",
     "en": "Awesome! ___"
    },
    {
     "who": "Anna",
     "en": "With my sister and her husband."
    }
   ],
   "explain": "В естественном вопросе к дополнению с `did + V1` предлог `with` уходит в самый конец."
  },
  {
   "id": "a2-t10",
   "type": "fill",
   "tag": "tenses",
   "lesson": "a2-07",
   "options": [
    "ride",
    "rode",
    "ridden",
    "riding"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Have you ever ___ a motorbike?",
   "explain": "После `Have you ever` требуется третья форма глагола (`ride – rode – ridden`)."
  },
  {
   "id": "a2-t11",
   "type": "choice",
   "tag": "tenses",
   "lesson": "a2-08",
   "options": [
    "I yet haven't booked our train tickets",
    "I haven't booked our train tickets yet",
    "I haven't already booked our train tickets",
    "I just have booked our train tickets"
   ],
   "answer": 1,
   "prompt": "Выбери предложение с **правильным** порядком слов:",
   "explain": "В отрицаниях Present Perfect слово `yet` всегда стоит в самом конце предложения."
  },
  {
   "id": "a2-t12",
   "type": "fix",
   "tag": "tenses",
   "lesson": "a2-08",
   "prompt": "Найди ошибку",
   "text": "She has already went to the airport.",
   "answer": 3,
   "fixed": "She has already gone to the airport.",
   "explain": "После `has already` нужна третья форма `V3` (`gone`), а не вторая (`went`)."
  },
  {
   "id": "a2-t13",
   "type": "fill",
   "tag": "tenses",
   "lesson": "a2-09",
   "options": [
    "have gone",
    "have been",
    "went",
    "were going"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "We ___ to Prague in 2021 and stayed for five days.",
   "explain": "Указан закрытый год в прошлом (`in 2021`), поэтому Present Perfect запрещён — нужен Past Simple (`went`)."
  },
  {
   "id": "a2-t14",
   "type": "type",
   "tag": "tenses",
   "lesson": "a2-09",
   "prompt": "Переведи на английский: «Когда ты приехал в Берлин?»",
   "answer": "When did you arrive in Berlin?",
   "accept": [
    "When did you get to Berlin?",
    "When did you come to Berlin?"
   ],
   "explain": "Вопрос `When…?` спрашивает о конкретной точке в прошлом и всегда строится в Past Simple (`did + V1`)."
  },
  {
   "id": "a2-t15",
   "type": "fill",
   "tag": "tenses",
   "lesson": "a2-10",
   "options": [
    "for",
    "since",
    "from",
    "ago"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "I've known my best friend ___ we were twelve.",
   "explain": "Перед точкой старта в прошлом (`we were twelve`) используется предлог/союз `since`."
  },
  {
   "id": "a2-t16",
   "type": "type",
   "tag": "tenses",
   "lesson": "a2-10",
   "prompt": "Исправь предложение: «How long do you live in this neighbourhood?»",
   "answer": "How long have you lived in this neighbourhood?",
   "accept": [],
   "explain": "Вопрос о длительности ситуации, начавшейся в прошлом и продолжающейся сейчас, требует Present Perfect.",
   "wasFix": true
  },
  {
   "id": "a2-t17",
   "type": "listen",
   "tag": "present perfect",
   "lesson": "a2-11",
   "options": [
    "Он уже вернулся с почты",
    "Он ушёл на почту и сейчас там (или в пути туда)",
    "Он бывал на этой почте раньше",
    "Он работает на почте"
   ],
   "answer": 1,
   "audio": "Sorry, Ben isn't at his desk — he's gone to the post office.",
   "prompt": "Где сейчас находится Бен?",
   "explain": "`has gone to` означает, что человек ушёл и ещё не вернулся."
  },
  {
   "id": "a2-t18",
   "type": "choice",
   "tag": "tenses",
   "lesson": "a2-12",
   "options": [
    "Don't get up, I'm opening the door!",
    "Don't get up, I'm going to open the door!",
    "Don't get up, I'll get it!",
    "Don't get up, I open it!"
   ],
   "answer": 2,
   "prompt": "Внезапно звонит дверной звонок, и ты говоришь другу: «Не вставай, я открою!» Какой вариант звучит естественно?",
   "explain": "Для спонтанного решения, принятого прямо в момент речи, используется `will` (`'ll`)."
  },
  {
   "id": "a2-t19",
   "type": "dialog",
   "tag": "tenses",
   "lesson": "a2-12",
   "options": [
    "I've seen it at the cinema last Saturday",
    "I saw it at the cinema last Saturday and loved it!",
    "I was seeing it last Saturday",
    "I used to see it last Saturday"
   ],
   "answer": 1,
   "prompt": "Выбери реплику на место пропуска:",
   "lines": [
    {
     "who": "Max",
     "en": "Have you seen the new sci-fi movie yet?"
    },
    {
     "who": "Kira",
     "en": "Yes, I have! ___"
    },
    {
     "who": "Max",
     "en": "Nice, I'll watch it this Friday then."
    }
   ],
   "explain": "При переходе от общего опыта (Present Perfect) к конкретной дате (`last Saturday`) диалог переключается на Past Simple (`saw`, `loved`)."
  },
  {
   "id": "a2-t20",
   "type": "fill",
   "tag": "comparatives",
   "lesson": "a2-13",
   "options": [
    "baddest",
    "worse",
    "worst",
    "most bad"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "That was the ___ hotel breakfast I've ever had!",
   "explain": "Превосходная степень исключения `bad` — строго `the worst`."
  },
  {
   "id": "a2-t21",
   "type": "type",
   "tag": "comparatives",
   "lesson": "a2-13",
   "prompt": "Исправь предложение: «My new apartment is more bigger than the old one.»",
   "answer": "My new apartment is bigger than the old one.",
   "accept": [],
   "explain": "Нельзя смешивать `more` и окончание `-er` — двойное сравнение запрещено.",
   "wasFix": true
  },
  {
   "id": "a2-t22",
   "type": "build",
   "tag": "comparatives",
   "lesson": "a2-14",
   "prompt": "Собери предложение «Эта куртка недостаточно тёплая для зимы»",
   "tiles": [
    "for winter.",
    "warm",
    "This jacket",
    "enough",
    "isn't",
    "too"
   ],
   "extra": 1,
   "answer": "This jacket isn't warm enough for winter.",
   "explain": "С прилагательными слово `enough` всегда ставится справа (`warm enough`)."
  },
  {
   "id": "a2-t23",
   "type": "fill",
   "tag": "comparatives",
   "lesson": "a2-14",
   "options": [
    "very",
    "much",
    "too much",
    "enough"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Taking the night train is ___ cheaper than booking a last-minute flight.",
   "explain": "Перед сравнительной степенью (`cheaper`) вместо `very` используется усилитель `much` (или `a lot`)."
  },
  {
   "id": "a2-t24",
   "type": "choice",
   "tag": "adverbs",
   "lesson": "a2-15",
   "options": [
    "The nine-hour flight was tired, so I felt really tiring",
    "The nine-hour flight was tiring, so I felt really tired",
    "The nine-hour flight was tiring, so I felt really tiring",
    "The nine-hour flight was tired, so I felt really tired"
   ],
   "answer": 1,
   "prompt": "Выбери правильное предложение:",
   "explain": "Причина усталости (перелёт) берёт `-ing` (`tiring`), а чувство человека — `-ed` (`tired`)."
  },
  {
   "id": "a2-t25",
   "type": "listen",
   "tag": "adverbs",
   "lesson": "a2-15",
   "options": [
    "Она почти не работает, но говорит по-немецки",
    "Она свободно говорит по-немецки и очень усердно работает",
    "Ей тяжело даётся немецкий",
    "Она в последнее время много говорит по-немецки"
   ],
   "answer": 1,
   "audio": "She speaks German fluently, and she works very hard.",
   "prompt": "Что означает эта фраза?",
   "explain": "`fluently` — «свободно», а `work hard` — «усердно работать» (не путать с `hardly` — «почти не»)."
  },
  {
   "id": "a2-t26",
   "type": "choice",
   "tag": "modals",
   "lesson": "a2-16",
   "options": [
    "You mustn't wear a suit at our office",
    "You don't have to wear a suit at our office",
    "You haven't to wear a suit at our office",
    "You shouldn't to wear a suit at our office"
   ],
   "answer": 1,
   "prompt": "В офисе свободный дресс-код — костюм носить не обязательно. Как сказать это правильно?",
   "explain": "Отсутствие обязанности («не обязательно, выбор за тобой») передаётся через `don't have to`, а `mustn't` означало бы запрет."
  },
  {
   "id": "a2-t27",
   "type": "type",
   "tag": "modals",
   "lesson": "a2-16",
   "prompt": "Переведи на английский: «Вчера нам пришлось взять такси.»",
   "answer": "Yesterday we had to take a taxi.",
   "accept": [
    "We had to take a taxi yesterday."
   ],
   "explain": "У `must` нет прошедшего времени для обязанности, поэтому в прошлом всегда используется `had to + V1`."
  },
  {
   "id": "a2-t28",
   "type": "build",
   "tag": "modals",
   "lesson": "a2-17",
   "prompt": "Собери предложение «Он, скорее всего, не успеет на первый поезд»",
   "tiles": [
    "won't",
    "the first train.",
    "He",
    "probably",
    "catch",
    "will",
    "to"
   ],
   "extra": 2,
   "answer": "He probably won't catch the first train.",
   "explain": "В отрицательных прогнозах наречие `probably` всегда ставится перед `won't`."
  },
  {
   "id": "a2-t29",
   "type": "fill",
   "tag": "conditionals",
   "lesson": "a2-18",
   "options": [
    "will land",
    "lands",
    "landed",
    "is landing"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "I'll call you as soon as my flight ___.",
   "explain": "После временного союза `as soon as` для будущего времени `will` запрещён — нужен Present Simple с окончанием `-s` (`lands`)."
  },
  {
   "id": "a2-t30",
   "type": "type",
   "tag": "conditionals",
   "lesson": "a2-18",
   "prompt": "Исправь предложение: «If it will snow tonight, we won't drive to the mountains.»",
   "answer": "If it snows tonight, we won't drive to the mountains.",
   "accept": [],
   "explain": "Внутри придаточного условия с `if` в First Conditional используется Present Simple, без `will`.",
   "wasFix": true
  },
  {
   "id": "a2-t31",
   "type": "fill",
   "tag": "gerund/infinitive",
   "lesson": "a2-19",
   "options": [
    "to listen to",
    "listening to",
    "listen to",
    "listening"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Do you enjoy ___ podcasts on your way to work?",
   "explain": "Глагол `enjoy` требует герундий (`-ing`), а глагол `listen` — предлог `to` (`listening to`)."
  },
  {
   "id": "a2-t32",
   "type": "type",
   "tag": "gerund/infinitive",
   "lesson": "a2-19",
   "prompt": "Переведи на английский: «Я хочу, чтобы ты прочитал это письмо.»",
   "answer": "I want you to read this email.",
   "accept": [
    "I want you to read this letter."
   ],
   "explain": "Русское «хочу, чтобы ты…» переводится конструкцией `want + человек + to V1`, без `that`."
  },
  {
   "id": "a2-t33",
   "type": "choice",
   "tag": "relative clauses",
   "lesson": "a2-20",
   "options": [
    "That's the café where we had breakfast in",
    "That's the café who has great croissants",
    "That's the café where we had breakfast",
    "That's the café which we had breakfast"
   ],
   "answer": 2,
   "prompt": "Выбери грамматически правильное предложение:",
   "explain": "`where` уже означает «в котором», поэтому лишний предлог `in` в конце не нужен."
  },
  {
   "id": "a2-t34",
   "type": "build",
   "tag": "relative clauses",
   "lesson": "a2-20",
   "prompt": "Собери предложение «Вот дизайнер, который сделал наш сайт»",
   "tiles": [
    "our website.",
    "the designer",
    "who",
    "That's",
    "built",
    "which",
    "he"
   ],
   "extra": 2,
   "answer": "That's the designer who built our website.",
   "explain": "Для людей используется `who` (не `which`), без дублирования местоимения `he`."
  },
  {
   "id": "a2-t35",
   "type": "fill",
   "tag": "pronouns",
   "lesson": "a2-21",
   "options": [
    "All people",
    "Everyone",
    "Everybody are",
    "Everything are"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "___ in our team is ready for the launch!",
   "explain": "`Everyone` согласуется с глаголом в единственном числе (`is`) и подходит по смыслу для команды людей."
  },
  {
   "id": "a2-t36",
   "type": "fix",
   "tag": "pronouns",
   "lesson": "a2-21",
   "prompt": "Найди ошибку",
   "text": "I didn't see nobody at the reception desk.",
   "answer": 3,
   "fixed": "I didn't see anybody at the reception desk.",
   "explain": "В английском запрещено двойное отрицание — в предложении может быть только один «минус»."
  },
  {
   "id": "a2-t37",
   "type": "fill",
   "tag": "prepositions",
   "lesson": "a2-22",
   "options": [
    "from",
    "of",
    "on",
    "about"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Our weekend hike depends ___ the weather forecast.",
   "explain": "Глагол `depend` всегда употребляется с предлогом `on`."
  },
  {
   "id": "a2-t38",
   "type": "choice",
   "tag": "phrasal verbs",
   "lesson": "a2-23",
   "options": [
    "Don't worry, I'll pick up you at seven!",
    "Don't worry, I'll pick you up at seven!",
    "Don't worry, I'll pick up to you at seven!",
    "Don't worry, I'll pick you at seven!"
   ],
   "answer": 1,
   "prompt": "Выбери правильный вариант с фразовым глаголом:",
   "explain": "В разделяемом фразовом глаголе `pick up` личное местоимение `you` обязательно ставится в середину."
  },
  {
   "id": "a2-t39",
   "type": "listen",
   "tag": "phrasal verbs",
   "lesson": "a2-23",
   "options": [
    "Выбросить старое молоко",
    "Молоко закончилось — нужно зайти и купить его по дороге домой",
    "Убрать молоко в холодильник",
    "Узнать, сколько стоит молоко"
   ],
   "answer": 1,
   "audio": "We've run out of milk, so could you pick some up on your way home?",
   "prompt": "О чём просит говорящий?",
   "explain": "`run out of` означает «закончиться (о запасах)», а `pick up` в быту — «захватить / купить по пути»."
  },
  {
   "id": "a2-t40",
   "type": "dialog",
   "tag": "real-life phrases",
   "lesson": "a2-24",
   "options": [
    "He likes cooking and playing tennis",
    "He's tall with short dark hair and glasses",
    "He's super friendly, tidy, and easy-going!",
    "He is like very friendly"
   ],
   "answer": 2,
   "prompt": "Выбери логичный ответ на вопрос:",
   "lines": [
    {
     "who": "Ben",
     "en": "So you have a new flatmate! What is he like?"
    },
    {
     "who": "Sara",
     "en": "___"
    },
    {
     "who": "Ben",
     "en": "Sounds great, I'm glad you get on well!"
    }
   ],
   "explain": "Вопрос `What is he like?` спрашивает о характере (не о внешности и не о хобби), и слово `like` в ответе не повторяется."
  }
 ],
 "B1": [
  {
   "id": "b1-t01",
   "type": "choice",
   "tag": "tenses",
   "lesson": "b1-01",
   "options": [
    "Do you stare at the screen all day?",
    "Have you been staring at the screen all day?",
    "Are you staring at the screen since morning?",
    "Did you stare at the screen for six hours now?"
   ],
   "answer": 1,
   "prompt": "Ты видишь, что твой коллега сидит с красными глазами и трёт виски за компьютером. Как естественно спросить, не работал ли он без перерыва?",
   "explain": "Видимый след процесса в настоящем и маркер длительности `all day` требуют Present Perfect Continuous."
  },
  {
   "id": "b1-t02",
   "type": "fill",
   "tag": "tenses",
   "lesson": "b1-02",
   "options": [
    "have been viewing",
    "are viewing",
    "have viewed",
    "were viewing"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "We're exhausted — we ___ twelve apartments this week, and we still haven't chosen one.",
   "explain": "Как только указано точное количество (`twelve apartments`), используется Present Perfect Simple, а не Continuous."
  },
  {
   "id": "b1-t03",
   "type": "type",
   "tag": "tenses",
   "lesson": "b1-02",
   "prompt": "Исправь предложение: «How long have you been owning this electric scooter?»",
   "answer": "How long have you owned this electric scooter?",
   "accept": [],
   "explain": "`own` (владеть) — глагол состояния, поэтому даже с `How long` он ставится только в Present Perfect Simple.",
   "wasFix": true
  },
  {
   "id": "b1-t04",
   "type": "fill",
   "tag": "tenses",
   "lesson": "b1-03",
   "options": [
    "has",
    "was",
    "had",
    "did"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "By the time the ambulance reached the ski slope, a local doctor ___ already checked the skier's ankle.",
   "explain": "Действие врача произошло **до** прибытия скорой в прошлом (`reached`), поэтому нужен Past Perfect (`had checked`)."
  },
  {
   "id": "b1-t05",
   "type": "build",
   "tag": "tenses",
   "lesson": "b1-04",
   "prompt": "Собери предложение: «Я ждал такси, когда заметил, что забыл шарф в кафе».",
   "tiles": [
    "I",
    "was waiting",
    "for a taxi",
    "when",
    "I noticed",
    "I'd left",
    "my scarf in the café.",
    "waited",
    "have left"
   ],
   "extra": 2,
   "answer": "I was waiting for a taxi when I noticed I'd left my scarf in the café.",
   "explain": "Фоновый процесс (`was waiting`) + прерывающее событие (`noticed`) + флешбэк до этого (`I'd left`) — классическая связка Narrative tenses."
  },
  {
   "id": "b1-t06",
   "type": "dialog",
   "tag": "tenses",
   "lesson": "b1-04",
   "options": [
    "made",
    "had made",
    "was pouring out",
    "has been pouring out"
   ],
   "answer": 2,
   "prompt": "Дополни диалог:",
   "lines": [
    {
     "who": "Marina",
     "en": "Why did you look so shocked when you walked into the kitchen yesterday?"
    },
    {
     "who": "Pavel",
     "en": "Because the toaster ___ smoke and nobody was even in the room!"
    },
    {
     "who": "Marina",
     "en": "Oh no, did you unplug it in time?"
    }
   ],
   "explain": "Павел описывает процесс, который уже шёл на фоне в тот момент, когда он зашёл на кухню (`walked into`), — Past Continuous."
  },
  {
   "id": "b1-t07",
   "type": "choice",
   "tag": "past habits",
   "lesson": "b1-05",
   "options": [
    "Раньше я водил машину зимой три месяца, а потом бросил",
    "Мне понадобилось три месяца, чтобы адаптироваться и привыкнуть к вождению зимой",
    "Я до сих пор вообще не умею водить зимой",
    "Каждую зиму я, бывало, водил по три месяца"
   ],
   "answer": 1,
   "prompt": "Что точно означает предложение *\"It took me three months to get used to driving in winter\"*?",
   "explain": "`get used to + V-ing` обозначает процесс привыкания/адаптации, а не прошлую привычку."
  },
  {
   "id": "b1-t08",
   "type": "fix",
   "tag": "past habits",
   "lesson": "b1-05",
   "prompt": "Найди ошибку",
   "text": "When my grandparents lived in the village, they would own three horses and a tiny orchard.",
   "answer": 8,
   "fixed": "When my grandparents lived in the village, they used to own three horses and a tiny orchard.",
   "explain": "Владение (`own`) — состояние, а не повторяющееся действие, поэтому с ним работает только `used to`, но не `would`."
  },
  {
   "id": "b1-t09",
   "type": "fill",
   "tag": "tenses",
   "lesson": "b1-06",
   "options": [
    "have",
    "will have",
    "'ll be having",
    "am going to having"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Don't knock on my door between 2 and 3 p.m. tomorrow — I ___ an online job interview.",
   "explain": "Действие будет идти прямо в указанный промежуток времени в будущем — нужен Future Continuous (`'ll be having`)."
  },
  {
   "id": "b1-t10",
   "type": "choice",
   "tag": "conditionals",
   "lesson": "b1-07",
   "options": [
    "I'm printing the booking if my phone dies",
    "I'm printing the booking unless my phone dies",
    "I'm printing the booking in case my phone dies",
    "I'm printing the booking in case my phone will die"
   ],
   "answer": 2,
   "prompt": "Ты берёшь с собой бумажную копию брони отеля на случай, если в аэропорту сядет телефон. Какая фраза передаёт этот смысл точно?",
   "explain": "Подстраховка заранее выражается через `in case` + Present Simple (без `will`)."
  },
  {
   "id": "b1-t11",
   "type": "build",
   "tag": "conditionals",
   "lesson": "b1-08",
   "prompt": "Собери предложение: «На твоём месте я бы перечитал договор перед подписанием».",
   "tiles": [
    "If",
    "I",
    "were",
    "you,",
    "I'd",
    "reread",
    "the contract before signing.",
    "am",
    "would be"
   ],
   "extra": 2,
   "answer": "If I were you, I'd reread the contract before signing.",
   "explain": "Устойчивая формула совета в Second Conditional — `If I were you, I'd + V1`."
  },
  {
   "id": "b1-t12",
   "type": "type",
   "tag": "conditionals",
   "lesson": "b1-08",
   "prompt": "Исправь предложение: «If our office would be closer to the river, we'd go for a walk every lunch break.»",
   "answer": "If our office were closer to the river, we'd go for a walk every lunch break.",
   "accept": [],
   "explain": "В части с `if` глагол `would` никогда не ставится — нужен Past Simple (`were`).",
   "wasFix": true
  },
  {
   "id": "b1-t13",
   "type": "choice",
   "tag": "conditionals",
   "lesson": "b1-09",
   "options": [
    "If they approved the quote today, we'll start tomorrow",
    "If they approve the quote today, we'll start tomorrow",
    "If they will approve the quote today, we start tomorrow",
    "If they approve the quote today, we'd start tomorrow"
   ],
   "answer": 1,
   "prompt": "Ты реально ждёшь ответа от клиента сегодня до шести вечера. Какое предложение звучит правильно и логично?",
   "explain": "Это реальный рабочий сценарий на ближайшее будущее, поэтому нужен чистый First Conditional (`Present Simple + will`)."
  },
  {
   "id": "b1-t14",
   "type": "fill",
   "tag": "wish",
   "lesson": "b1-10",
   "options": [
    "stops",
    "stopped",
    "would stop",
    "will stop"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "I really wish my upstairs neighbor ___ vacuuming at midnight!",
   "explain": "Раздражение от чужого повторяющегося поведения и желание, чтобы человек изменился, передаётся через `wish + would + V1`."
  },
  {
   "id": "b1-t15",
   "type": "choice",
   "tag": "modals",
   "lesson": "b1-11",
   "options": [
    "That mustn't be him!",
    "That might not be him!",
    "That can't be him!",
    "That shouldn't be him!"
   ],
   "answer": 2,
   "prompt": "Коллега улетел в командировку в Токио два часа назад, а кто-то говорит, что только что видел его у входа в офис. Как выразить уверенность, что это невозможно?",
   "explain": "Полная уверенность в невозможности факта в настоящем выражается через `can't be` (никогда не `mustn't be`)."
  },
  {
   "id": "b1-t16",
   "type": "listen",
   "tag": "modals",
   "lesson": "b1-11",
   "options": [
    "Строгий приказ детям лечь спать",
    "Сильный логический вывод о том, что дети почти наверняка спят прямо сейчас",
    "Неуверенную догадку (~30% вероятности)",
    "Обязанность родителей уложить детей позже"
   ],
   "answer": 1,
   "audio": "Shh, don't ring the doorbell — the kids must be taking their afternoon nap.",
   "prompt": "Что выражает форма `must be taking`?",
   "explain": "`must + be + V-ing` — модальный глагол высокой уверенности для действия, происходящего в момент речи."
  },
  {
   "id": "b1-t17",
   "type": "fill",
   "tag": "modals",
   "lesson": "b1-12",
   "options": [
    "mustn't",
    "aren't supposed",
    "needn't",
    "had better not to"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "You ___ wear a tie to tomorrow's workshop — the dress code is completely casual.",
   "explain": "Отсутствие необходимости (свобода выбора) перед голым глаголом `wear` (без `to`) выражается через `needn't`."
  },
  {
   "id": "b1-t18",
   "type": "build",
   "tag": "passive",
   "lesson": "b1-13",
   "prompt": "Собери предложение в пассиве: «Эта историческая библиотека была спроектирована итальянским архитектором».",
   "tiles": [
    "This",
    "historic library",
    "was",
    "designed",
    "by",
    "an Italian",
    "architect.",
    "with",
    "designing"
   ],
   "extra": 2,
   "answer": "This historic library was designed by an Italian architect.",
   "explain": "Past Simple Passive строится по формуле `was/were + V3`, а исполнитель действия вводится предлогом `by`."
  },
  {
   "id": "b1-t19",
   "type": "fill",
   "tag": "passive",
   "lesson": "b1-14",
   "options": [
    "will complete",
    "will be completed",
    "are completing",
    "have completed"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Don't worry — all the safety checks ___ before the flight takes off.",
   "explain": "Проверки выполняются кем-то (пассив) в будущем — нужна форма Future Simple Passive (`will be + V3`)."
  },
  {
   "id": "b1-t20",
   "type": "choice",
   "tag": "passive",
   "lesson": "b1-14",
   "options": [
    "My car is repairing right now, so I took the subway",
    "My car has repaired right now, so I took the subway",
    "My car is being repaired right now, so I took the subway",
    "My car is been repaired right now, so I took the subway"
   ],
   "answer": 2,
   "prompt": "Как сказать: «Мою машину сейчас ремонтируют, поэтому я поехал на метро»?",
   "explain": "Пассивное действие в процессе прямо сейчас строится через Present Continuous Passive (`am/is/are + being + V3`)."
  },
  {
   "id": "b1-t21",
   "type": "type",
   "tag": "passive",
   "lesson": "b1-15",
   "prompt": "Переведи на английский, используя каузативную конструкцию `have / get something done`: «Вчера мне проверили зрение (у окулиста)».",
   "answer": "I had my eyes checked yesterday.",
   "accept": [
    "I got my eyes checked yesterday.",
    "I had my eyesight tested yesterday.",
    "I got my eyes tested yesterday."
   ],
   "explain": "Услуга, которую специалист выполняет для тебя, передаётся конструкцией `have/get + объект + V3`."
  },
  {
   "id": "b1-t22",
   "type": "fill",
   "tag": "reported speech",
   "lesson": "b1-16",
   "options": [
    "said",
    "told",
    "explained",
    "spoke"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "During the meeting, Sarah ___ us that the product launch had been moved to May.",
   "explain": "Сразу после глагола стоит адресат без предлога `to` (`us`), а с прямым объектом лица используется `tell` (`told us`), но не `say`."
  },
  {
   "id": "b1-t23",
   "type": "type",
   "tag": "reported speech",
   "lesson": "b1-16",
   "prompt": "Исправь предложение: «He said me that he couldn't join the conference call.»",
   "answer": "He told me that he couldn't join the conference call.",
   "accept": [],
   "explain": "После `say` нельзя сразу ставить объект лица без предлога `to` — нужен глагол `told me` или `said to me`.",
   "wasFix": true
  },
  {
   "id": "b1-t24",
   "type": "build",
   "tag": "reported speech",
   "lesson": "b1-17",
   "prompt": "Собери косвенный вопрос: «Она спросила меня, был ли я когда-нибудь в Праге».",
   "tiles": [
    "She",
    "asked",
    "me",
    "if",
    "I had",
    "ever been",
    "to Prague.",
    "had I",
    "did"
   ],
   "extra": 2,
   "answer": "She asked me if I had ever been to Prague.",
   "explain": "В косвенном вопросе Да/Нет используется союз `if / whether`, прямой порядок слов (`I had`, не `had I`) и сдвиг времён в Past Perfect."
  },
  {
   "id": "b1-t25",
   "type": "choice",
   "tag": "reported speech",
   "lesson": "b1-18",
   "options": [
    "He suggested us to take a taxi",
    "She refused helping with the luggage",
    "They warned us not to swim near the rocks",
    "Mark promised calling me at six"
   ],
   "answer": 2,
   "prompt": "Какая фраза с `reporting verb` построена **грамматически правильно**?",
   "explain": "`warn + объект + (not) to + V1` — верная модель; после `suggest` нужен `-ing` или `that`, а после `refuse` и `promise` — `to + V1`."
  },
  {
   "id": "b1-t26",
   "type": "fill",
   "tag": "relative clauses",
   "lesson": "b1-19",
   "options": [
    "that",
    "what",
    "which",
    "where"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "My brother's bakery, ___ opened just six months ago, already has a line every morning.",
   "explain": "Придаточное выделено запятыми (Non-defining), поэтому `that` запрещено; для подлежащего-предмета перед глаголом `opened` подходит только `which`."
  },
  {
   "id": "b1-t27",
   "type": "listen",
   "tag": "relative clauses",
   "lesson": "b1-19",
   "options": [
    "Во втором предложении сервер так и не починили",
    "Во втором предложении понятно, о каком именно коллеге речь, а факт про сервер — дополнительная деталь",
    "Первое предложение про прошлое, а второе — про будущее",
    "Разницы нет, запятые ставятся по желанию"
   ],
   "answer": 1,
   "audio": "The colleague who fixed our server gets a bonus.",
   "prompt": "vs *\"My colleague, who fixed our server, gets a bonus.\"* В чём смысловая разница из-за запятых во втором предложении?",
   "explain": "Non-defining придаточное в запятых не выделяет объект из группы, а добавляет попутную информацию о уже известном человеке."
  },
  {
   "id": "b1-t28",
   "type": "choice",
   "tag": "gerund/infinitive",
   "lesson": "b1-20",
   "options": [
    "Please remember to send the invoice before five",
    "Don't forget to water the plants while I'm away",
    "I'll never forget watching the sunrise from Mount Fuji",
    "He stopped to buy flowers on his way home"
   ],
   "answer": 2,
   "prompt": "В какой фразе речь идёт о **воспоминании о прошлом**, а НЕ о задаче на будущее?",
   "explain": "Глаголы `remember / forget` + герундий (`V-ing`) всегда описывают воспоминание о уже случившемся опыте."
  },
  {
   "id": "b1-t29",
   "type": "dialog",
   "tag": "gerund/infinitive",
   "lesson": "b1-20",
   "options": [
    "to add",
    "adding",
    "add",
    "added"
   ],
   "answer": 1,
   "prompt": "Дополни диалог:",
   "lines": [
    {
     "who": "Dima",
     "en": "This sauce tastes a bit flat — something's missing!"
    },
    {
     "who": "Olya",
     "en": "Hmm, try ___ a pinch of smoked paprika and a drop of lime juice."
    },
    {
     "who": "Dima",
     "en": "Ooh, good idea!"
    }
   ],
   "explain": "Когда предлагаешь простой эксперимент/вариант («попробуй добавить, посмотрим, что выйдет»), используется `try + V-ing`."
  },
  {
   "id": "b1-t30",
   "type": "build",
   "tag": "gerund/infinitive",
   "lesson": "b1-21",
   "prompt": "Собери предложение: «Босс заставил нас переделать презентацию за один вечер».",
   "tiles": [
    "The boss",
    "made",
    "us",
    "redo",
    "the presentation",
    "in one evening.",
    "to redo",
    "we"
   ],
   "extra": 2,
   "answer": "The boss made us redo the presentation in one evening.",
   "explain": "После `make` в активном залоге стоит объектное местоимение (`us`) и голый глагол без `to` (`redo`)."
  },
  {
   "id": "b1-t31",
   "type": "fill",
   "tag": "questions",
   "lesson": "b1-22",
   "options": [
    "haven't you",
    "have you",
    "did you",
    "aren't you"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "You've never been to a live jazz club before, ___?",
   "explain": "Слово `never` делает основу отрицательной, а время — Present Perfect (`'ve`), поэтому нужен утвердительный хвостик `have you?`."
  },
  {
   "id": "b1-t32",
   "type": "type",
   "tag": "questions",
   "lesson": "b1-23",
   "prompt": "Исправь предложение: «Could you tell me how much does a monthly metro pass cost?»",
   "answer": "Could you tell me how much a monthly metro pass costs?",
   "accept": [],
   "explain": "В косвенном вежливом вопросе порядок слов прямой, `does` исчезает, а окончание `-s` возвращается к глаголу (`costs`).",
   "wasFix": true
  },
  {
   "id": "b1-t33",
   "type": "type",
   "tag": "adjectives",
   "lesson": "b1-24",
   "prompt": "Переведи на английский, используя `enough`: «В комнате недостаточно светло, чтобы читать без лампы».",
   "answer": "The room isn't bright enough to read without a lamp.",
   "accept": [
    "It isn't bright enough in the room to read without a lamp.",
    "The room is not light enough to read without a lamp."
   ],
   "explain": "Слово `enough` ставится **после** прилагательного (`bright / light enough`), за которым следует инфинитив с `to`."
  },
  {
   "id": "b1-t34",
   "type": "choice",
   "tag": "linking words",
   "lesson": "b1-25",
   "options": [
    "Although the loud music, we managed to talk",
    "Despite of the heavy snow, all trains ran on time",
    "The flat is small, however the location is unbeatable",
    "Even though the queue was huge, we got our coffee in five minutes"
   ],
   "answer": 3,
   "prompt": "Выбери предложение, в котором связка контраста употреблена **без единой ошибки**.",
   "explain": "После `Even though` стоит полное предложение (`the queue was huge`), без лишнего `but`, а в остальных вариантах нарушена грамматика или пунктуация."
  },
  {
   "id": "b1-t35",
   "type": "build",
   "tag": "linking words",
   "lesson": "b1-26",
   "prompt": "Собери предложение: «Я записал её номер, чтобы не потерять его».",
   "tiles": [
    "I",
    "wrote down",
    "her number",
    "so that",
    "I wouldn't",
    "lose it.",
    "in order",
    "won't"
   ],
   "extra": 2,
   "answer": "I wrote down her number so that I wouldn't lose it.",
   "explain": "Цель в прошлом с `so that` согласуется по времени и требует `wouldn't` (а не `won't`)."
  },
  {
   "id": "b1-t36",
   "type": "fill",
   "tag": "quantifiers",
   "lesson": "b1-27",
   "options": [
    "neither",
    "either",
    "none",
    "every"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "I checked four different websites for concert tickets, and ___ of them had any seats left.",
   "explain": "Сайтов было **четыре** (3+), поэтому для значения «ни один из» нужно `none of`, а `neither` работает только для двух."
  },
  {
   "id": "b1-t37",
   "type": "dialog",
   "tag": "short answers",
   "lesson": "b1-28",
   "options": [
    "So could I",
    "Neither couldn't I",
    "Neither could I",
    "Me too"
   ],
   "answer": 2,
   "prompt": "Дополни диалог естественной реакцией согласия:",
   "lines": [
    {
     "who": "Kate",
     "en": "I couldn't sleep at all during that overnight flight!"
    },
    {
     "who": "Artem",
     "en": "___ — my neck still hurts!"
    }
   ],
   "explain": "Фраза Кати отрицательная с модальным глаголом `couldn't`, поэтому согласие строится через `Neither + положительный could + I`."
  },
  {
   "id": "b1-t38",
   "type": "type",
   "tag": "phrasal verbs",
   "lesson": "b1-29",
   "prompt": "Перепиши предложение, заменив `the invitation` на местоимение **`it`**: *\"I can't believe he turned down the invitation!\"*",
   "answer": "I can't believe he turned it down!",
   "accept": [],
   "explain": "`turn down` («отклонить») — разделяемый фразовый глагол, поэтому местоимение `it` обязано стоять в середине."
  },
  {
   "id": "b1-t39",
   "type": "choice",
   "tag": "phrasal verbs",
   "lesson": "b1-29",
   "options": [
    "We've run out of printer paper again",
    "It turned out that the café was closed on Mondays",
    "She is really looking forward to visit Lisbon next month",
    "Can you pick me up from the station at seven?"
   ],
   "answer": 2,
   "prompt": "Какая фраза с фразовым глаголом **неверна**?",
   "explain": "После `look forward to` слово `to` является предлогом, поэтому требуется герундий `visiting`, а не `visit`."
  },
  {
   "id": "b1-t40",
   "type": "listen",
   "tag": "functional language",
   "lesson": "b1-30",
   "options": [
    "Грубый отказ без объяснения причин",
    "Вежливое, аргументированное несогласие (сначала признание мысли собеседника, затем своя позиция)",
    "Неформальное прощание с другом",
    "Подача жалобы в отель"
   ],
   "answer": 1,
   "audio": "I see your point about the deadline, although from my point of view, cutting the testing phase is too risky.",
   "prompt": "Какую коммуникативную задачу решает эта реплика?",
   "explain": "Метод «сэндвича» (`I see your point… although from my point of view…`) — эталонная стратегия вежливого спора на уровне B1."
  }
 ],
 "B2": [
  {
   "id": "b2-t01",
   "type": "fill",
   "tag": "tenses",
   "lesson": "b2-01",
   "options": [
    "ran",
    "was running",
    "had been running",
    "had run"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "When the technician finally restored the power, the backup generator ___ for nearly nine hours straight.",
   "explain": "Длительный процесс (`for nearly nine hours`) до конкретной точки в прошлом (`restored`) требует Past Perfect Continuous."
  },
  {
   "id": "b2-t02",
   "type": "choice",
   "tag": "tenses",
   "lesson": "b2-02",
   "options": [
    "By the end of next week, we will sign all five contracts",
    "By the end of next week, we will be signing all five contracts",
    "By the end of next week, we will have signed all five contracts",
    "By the end of next week, we have signed all five contracts"
   ],
   "answer": 2,
   "prompt": "Какая фраза верно передаёт результат к дедлайну в будущем?",
   "explain": "Маркер `by + будущая точка` с завершённым количеством требует Future Perfect Simple."
  },
  {
   "id": "b2-t03",
   "type": "fill",
   "tag": "tenses",
   "lesson": "b2-03",
   "options": [
    "was due to",
    "would",
    "was going",
    "was about"
   ],
   "answer": 0,
   "prompt": "Вставь слово",
   "text": "The ferry ___ dock at 18:40, but high waves forced the crew to reroute to another harbour.",
   "explain": "Официальное расписание в прошлом, которое сорвалось, передаётся конструкцией `was due to + V1`."
  },
  {
   "id": "b2-t04",
   "type": "type",
   "tag": "tenses",
   "lesson": "b2-04",
   "prompt": "Исправь предложение: «I'm believing that hybrid work is here to stay for good.»",
   "answer": "I believe that hybrid work is here to stay for good.",
   "accept": [],
   "explain": "Глагол состояния `believe` в значении «считать правдой / иметь мнение» не употребляется в Continuous.",
   "wasFix": true
  },
  {
   "id": "b2-t05",
   "type": "choice",
   "tag": "tenses",
   "lesson": "b2-05",
   "options": [
    "Стартап уже открыл центр робототехники в Варшаве",
    "Стартап закрыл центр робототехники в Варшаве",
    "Стартап планирует открыть / откроет центр робототехники в Варшаве",
    "В Варшаве нашли центр робототехники"
   ],
   "answer": 2,
   "prompt": "Как правильно перевести новостной заголовок *\"Tech Startup to Open Robotics Hub in Warsaw\"*?",
   "explain": "Инфинитив `to + V1` в заголовках СМИ всегда обозначает запланированное событие в будущем."
  },
  {
   "id": "b2-t06",
   "type": "dialog",
   "tag": "tenses",
   "lesson": "b2-06",
   "options": [
    "has received",
    "received",
    "had been receiving",
    "receives"
   ],
   "answer": 1,
   "prompt": "Выбери реплику:",
   "lines": [
    {
     "who": "Olga",
     "en": "Have you heard? Denis got into the Berlin film residency!"
    },
    {
     "who": "Mark",
     "en": "No way! When did he find out?"
    },
    {
     "who": "Olga",
     "en": "He ___ the acceptance email last night — he'd been waiting for it since March!"
    }
   ],
   "explain": "После объявления новости уточнение с конкретным временем (`last night`) переходит в Past Simple."
  },
  {
   "id": "b2-t07",
   "type": "build",
   "tag": "conditionals",
   "lesson": "b2-07",
   "prompt": "Собери фразу («Если бы мы сохранили чек, мы смогли бы обменять куртку»)",
   "tiles": [
    "If",
    "we",
    "had",
    "kept",
    "the receipt,",
    "we",
    "could",
    "have",
    "exchanged",
    "the jacket.",
    "keep",
    "would of"
   ],
   "extra": 2,
   "answer": "If we had kept the receipt, we could have exchanged the jacket.",
   "explain": "Third Conditional для нереальной возможности в прошлом = `If + had + V3, could have + V3`."
  },
  {
   "id": "b2-t08",
   "type": "fill",
   "tag": "conditionals",
   "lesson": "b2-08",
   "options": [
    "wouldn't have been",
    "weren't",
    "wouldn't be",
    "won't be"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "If you had set two alarms last night, we ___ sprinting through Terminal 2 right now!",
   "explain": "Mixed Conditional Типа А — прошлое условие (`had set`) влияет на процесс прямо сейчас (`wouldn't be sprinting right now`)."
  },
  {
   "id": "b2-t09",
   "type": "fix",
   "tag": "conditionals",
   "lesson": "b2-09",
   "prompt": "Найди ошибку",
   "text": "It's high time the council fixes the potholes on Station Road.",
   "answer": 5,
   "fixed": "It's high time the council fixed the potholes on Station Road.",
   "explain": "После `It's (high / about) time + субъект` всегда используется Unreal Past (Past Simple)."
  },
  {
   "id": "b2-t10",
   "type": "choice",
   "tag": "modals",
   "lesson": "b2-10",
   "options": [
    "She might not have heard the doorbell",
    "She mustn't have heard the doorbell",
    "She can't have left the house — her boots and coat are right here!",
    "She shouldn't have left the house"
   ],
   "answer": 2,
   "prompt": "Выбери фразу, которая выражает **95–100% уверенность, что действие НЕ произошло**:",
   "explain": "Уверенное логическое исключение в прошлом выражается через `can't have / couldn't have + V3`, а не `mustn't have`."
  },
  {
   "id": "b2-t11",
   "type": "listen",
   "tag": "modals",
   "lesson": "b2-11",
   "options": [
    "Он не стал покупать местную сим-карту",
    "Он купил местную сим-карту, но в итоге потратил деньги зря",
    "Ему пришлось купить две сим-карты",
    "Он собирается купить сим-карту завтра"
   ],
   "answer": 1,
   "audio": "I needn't have bought a local SIM card — the hotel Wi-Fi covered the entire resort.",
   "prompt": "Что реально сделал говорящий?",
   "explain": "`needn't have + V3` означает, что действие совершилось, но оказалось напрасным."
  },
  {
   "id": "b2-t12",
   "type": "fill",
   "tag": "conditionals",
   "lesson": "b2-12",
   "options": [
    "if",
    "unless",
    "in case",
    "otherwise"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Write down the lockbox code on paper ___ your phone dies before you reach the flat.",
   "explain": "Действие делается заранее для подстраховки до возможной проблемы (`in case + Present Simple`)."
  },
  {
   "id": "b2-t13",
   "type": "choice",
   "tag": "passive",
   "lesson": "b2-13",
   "options": [
    "He hates to being questioned about his schedule",
    "The parcel arrived without being damaged during transit",
    "This painting got known worldwide in the 1960s",
    "The filter needs to clean once a month"
   ],
   "answer": 1,
   "prompt": "Какое предложение грамматически **ВЕРНО**?",
   "explain": "После предлога `without` используется пассивный герундий `being + V3`; `know` не образует `get-passive`, а `need` требует `to be cleaned / cleaning`."
  },
  {
   "id": "b2-t14",
   "type": "build",
   "tag": "passive",
   "lesson": "b2-14",
   "prompt": "Собери фразу («Полагают, что художница написала этот портрет в Венеции»)",
   "tiles": [
    "The artist",
    "is",
    "thought",
    "to",
    "have",
    "painted",
    "this portrait",
    "in Venice.",
    "that",
    "painting"
   ],
   "extra": 2,
   "answer": "The artist is thought to have painted this portrait in Venice.",
   "explain": "Личное подлежащее + безличный пассив о прошлом событии = `is thought + to have + V3`."
  },
  {
   "id": "b2-t15",
   "type": "fill",
   "tag": "passive",
   "lesson": "b2-15",
   "options": [
    "having",
    "making",
    "doing",
    "letting"
   ],
   "answer": 0,
   "prompt": "Вставь слово",
   "text": "We're ___ the kitchen cabinets repainted next weekend while we're away.",
   "explain": "Каузатив услуги строится через `have / get + объект + V3`."
  },
  {
   "id": "b2-t16",
   "type": "type",
   "tag": "reported speech",
   "lesson": "b2-16",
   "prompt": "Исправь предложение: «The consultant suggested us to simplify the pricing table.»",
   "answer": "The consultant suggested simplifying the pricing table.",
   "accept": [],
   "explain": "После `suggest` невозможна схема `object + to + V1`.",
   "wasFix": true
  },
  {
   "id": "b2-t17",
   "type": "choice",
   "tag": "relative clauses",
   "lesson": "b2-17",
   "options": [
    "The colleague with who I shared the office retired in June",
    "The colleague with that I shared the office retired in June",
    "The colleague with whom I shared the office retired in June",
    "The colleague with whom I shared the office with retired in June"
   ],
   "answer": 2,
   "prompt": "Выбери грамматически безупречное предложение с предлогом в формальном стиле:",
   "explain": "Сразу после предлога для людей допустимо только `whom`, и предлог не дублируется в конце."
  },
  {
   "id": "b2-t18",
   "type": "build",
   "tag": "participle clauses",
   "lesson": "b2-18",
   "prompt": "Собери фразу («Прочитав отзывы, она решила забронировать другой отель»)",
   "tiles": [
    "Having",
    "read",
    "the reviews,",
    "she",
    "decided",
    "to book",
    "another hotel.",
    "Been",
    "Reading"
   ],
   "extra": 2,
   "answer": "Having read the reviews, she decided to book another hotel.",
   "explain": "Активное действие, завершившееся строго *до* решения, оформляется через Perfect Participle (`Having + V3`)."
  },
  {
   "id": "b2-t19",
   "type": "fill",
   "tag": "inversion",
   "lesson": "b2-19",
   "options": [
    "we had opened",
    "had we opened",
    "did we opened",
    "have we opened"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Hardly ___ our laptops when the café announced it was closing early for a private event.",
   "explain": "После `Hardly` в начале предложения идёт инверсия в Past Perfect (`had + S + V3`) в паре с `when`."
  },
  {
   "id": "b2-t20",
   "type": "type",
   "tag": "cleft sentences",
   "lesson": "b2-20",
   "prompt": "Переделай предложение в `What-cleft`, сделав акцент на **`consistent daily practice`**: *\"Consistent daily practice really builds fluency.\"*",
   "answer": "What really builds fluency is consistent daily practice.",
   "accept": [
    "What builds fluency is consistent daily practice."
   ],
   "explain": "Формула `What + глагол + is + [фокус]` выносит ключевой элемент в конец под логическое ударение."
  },
  {
   "id": "b2-t21",
   "type": "dialog",
   "tag": "emphasis",
   "lesson": "b2-21",
   "options": [
    "did listened",
    "did listen",
    "do listened",
    "was listen"
   ],
   "answer": 1,
   "prompt": "Выбери реплику:",
   "lines": [
    {
     "who": "Ben",
     "en": "You didn't even listen to my voice note!"
    },
    {
     "who": "Kate",
     "en": "Hey, I ___ to it! I just couldn't reply while I was on the subway."
    },
    {
     "who": "Ben",
     "en": "Oh, okay — sorry for snapping!"
    }
   ],
   "explain": "Эмфатический Past Simple для опровержения упрёка строится через `did + V1`."
  },
  {
   "id": "b2-t22",
   "type": "fix",
   "tag": "articles",
   "lesson": "b2-22",
   "prompt": "Найди ошибку",
   "text": "The unemployed faces far higher barriers when applying for a mortgage.",
   "answer": 2,
   "fixed": "The unemployed face far higher barriers when applying for a mortgage.",
   "explain": "Собирательная конструкция `the + прилагательное` для групп людей всегда требует глагола во множественном числе."
  },
  {
   "id": "b2-t23",
   "type": "fill",
   "tag": "gerund/infinitive",
   "lesson": "b2-23",
   "options": [
    "build",
    "building",
    "be built",
    "built"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Several residents strongly objected to ___ a twenty-four-hour warehouse next to the park.",
   "explain": "В `object to` слово `to` — предлог, после которого всегда идёт герундий `V-ing`."
  },
  {
   "id": "b2-t24",
   "type": "choice",
   "tag": "register",
   "lesson": "b2-24",
   "options": [
    "We gotta sort out these delivery delays ASAP, plus costs are super pricey",
    "We'll look into the shipping mess and get in touch soon",
    "Further analysis will be conducted to resolve the shipping delays and reduce operational costs",
    "Honestly, the delivery delays got totally out of hand last month"
   ],
   "answer": 2,
   "prompt": "Какое предложение **ЛУЧШЕ ВСЕГО** подходит для официального делового отчёта (строго формальный регистр)?",
   "explain": "Формальный регистр избегает сокращений, сленга и разговорных фразовых глаголов, используя пассив и латинскую лексику (`conduct`, `resolve`)."
  },
  {
   "id": "b2-t25",
   "type": "type",
   "tag": "word formation",
   "lesson": "b2-25",
   "prompt": "Образуй правильную форму слова в скобках (с нужной приставкой и суффиксом): *\"Due to chronic ___ (STAFF) in the kitchen, our mains took over an hour to arrive.\"*",
   "answer": "understaffing",
   "accept": [],
   "explain": "Нехватка персонала передаётся приставкой `under-` и существительным `understaffing`."
  },
  {
   "id": "b2-t26",
   "type": "fill",
   "tag": "collocations",
   "lesson": "b2-26",
   "options": [
    "close",
    "do",
    "meet",
    "take"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Despite the heavy rain and tight schedule, the crew managed to ___ the deadline without cutting corners.",
   "explain": "Устойчивая коллокация «уложиться в дедлайн» — `meet the deadline`."
  },
  {
   "id": "b2-t27",
   "type": "build",
   "tag": "phrasal verbs",
   "lesson": "b2-27",
   "prompt": "Собери фразу («Они так и не смогли придумать убедительное объяснение»)",
   "tiles": [
    "They",
    "couldn't",
    "come",
    "up",
    "with",
    "a convincing",
    "explanation.",
    "for",
    "in"
   ],
   "extra": 2,
   "answer": "They couldn't come up with a convincing explanation.",
   "explain": "Трёхчастный фразовый глагол «придумать» — `come up with`."
  },
  {
   "id": "b2-t28",
   "type": "listen",
   "tag": "idioms",
   "lesson": "b2-28",
   "options": [
    "Пойти на концерт живой музыки в воскресенье",
    "Не строить жёстких планов и решать по обстоятельствам",
    "Отменить встречу в воскресенье",
    "Строго следовать расписанию"
   ],
   "answer": 1,
   "audio": "We don't have a fixed itinerary for Sunday — let's just play it by ear.",
   "prompt": "Что предлагает говорящий?",
   "explain": "Идиома `play it by ear` означает «действовать по ситуации, импровизировать»."
  },
  {
   "id": "b2-t29",
   "type": "choice",
   "tag": "linking words",
   "lesson": "b2-29",
   "options": [
    "Speaking of which",
    "As I was saying",
    "Having said that",
    "After all"
   ],
   "answer": 2,
   "prompt": "Какой дискурсивный маркер логично заполняет пропуск: *\"The camera body is noticeably heavier than its rival. ___, its battery lasts twice as long.\"*",
   "explain": "`Having said that` вводит уравновешивающий контраст («При этом / тем не менее»)."
  },
  {
   "id": "b2-t30",
   "type": "dialog",
   "tag": "real-life phrases",
   "lesson": "b2-30",
   "options": [
    "You are completely wrong — that's a terrible idea",
    "I see where you're coming from wanting to hit our target date; however, launching with an iOS crash could hurt our store ratings",
    "Whatever, it's your money, let's do it",
    "Firstly, no. Secondly, we won't"
   ],
   "answer": 1,
   "prompt": "Выбери самую дипломатичную реплику для рабочего спора на уровне B2:",
   "lines": [
    {
     "who": "Client",
     "en": "I think we should launch the app this Friday without waiting for the iOS fix."
    },
    {
     "who": "Lead",
     "en": "___"
    }
   ],
   "explain": "Дипломатичное несогласие сначала признаёт мотив собеседника (`I see where you're coming from`), затем приводит взвешенный риск с хеджированием (`could hurt`)."
  },
  {
   "id": "b2-t31",
   "type": "build",
   "tag": "tenses",
   "lesson": "b2-02",
   "prompt": "Собери фразу («К следующему июню я буду вести этот подкаст уже четыре года»)",
   "tiles": [
    "By",
    "next June,",
    "I",
    "will",
    "have",
    "been",
    "hosting",
    "this podcast",
    "for",
    "four years.",
    "since",
    "be"
   ],
   "extra": 2,
   "answer": "By next June, I will have been hosting this podcast for four years.",
   "explain": "Длительность процесса (`for four years`) к точке в будущем (`By next June`) = Future Perfect Continuous."
  },
  {
   "id": "b2-t32",
   "type": "type",
   "tag": "conditionals",
   "lesson": "b2-08",
   "prompt": "Переведи на английский (Mixed Conditional Типа Б): «Если бы он лучше говорил по-немецки, он бы получил ту должность в Цюрихе в прошлом году».",
   "answer": "If he spoke better German, he would have got that position in Zurich last year.",
   "accept": [
    "If he spoke German better, he would have gotten that role in Zurich last year.",
    "If he spoke German better, he would have gotten that job in Zurich last year."
   ],
   "explain": "Постоянный навык (Past Simple) + прошлый результат (`would have + V3`)."
  },
  {
   "id": "b2-t33",
   "type": "fill",
   "tag": "conditionals",
   "lesson": "b2-09",
   "options": [
    "don't delete",
    "didn't delete",
    "wouldn't delete",
    "not delete"
   ],
   "answer": 1,
   "prompt": "Вставь слово",
   "text": "Honestly, I'd rather you ___ the raw clips before I back them up to the external drive.",
   "explain": "После `I'd rather + другой субъект (you)` для настоящего/будущего ставится Past Simple (`didn't delete`)."
  },
  {
   "id": "b2-t34",
   "type": "choice",
   "tag": "modals",
   "lesson": "b2-11",
   "options": [
    "I needn't have driven to the station — her train was cancelled an hour earlier!",
    "I shouldn't have driven to the station",
    "I didn't need to drive to the station because she caught a cab straight from the platform",
    "I ought not to have driven to the station"
   ],
   "answer": 2,
   "prompt": "Выбери предложение, из которого ясно, что человек **НЕ** поехал на вокзал:",
   "explain": "`didn't need to + V1` показывает, что необходимости не было и действие не совершалось."
  },
  {
   "id": "b2-t35",
   "type": "fill",
   "tag": "passive",
   "lesson": "b2-14",
   "options": [
    "to steal",
    "to have stolen",
    "to have been stolen",
    "being stolen"
   ],
   "answer": 2,
   "prompt": "Вставь слово",
   "text": "Three rare manuscripts are alleged ___ from the private archive during the renovation in 2021.",
   "explain": "Пассивное событие в прошлом в личном безличном пассиве строится через `to have been + V3`."
  },
  {
   "id": "b2-t36",
   "type": "type",
   "tag": "passive",
   "lesson": "b2-15",
   "prompt": "Исправь предложение: «I'll have my lawyer to check the licensing section before we sign.»",
   "answer": "I'll have my lawyer check the licensing section before we sign.",
   "accept": [],
   "explain": "Модель поручения `have + человек + V1` употребляется без частицы `to` (в отличие от `get + человек + to + V1`).",
   "wasFix": true
  },
  {
   "id": "b2-t37",
   "type": "build",
   "tag": "relative clauses",
   "lesson": "b2-17",
   "prompt": "Собери фразу («Он получил пять предложений, три из которых были из-за рубежа»)",
   "tiles": [
    "He",
    "received",
    "five",
    "offers,",
    "three",
    "of",
    "which",
    "were",
    "from abroad.",
    "whom",
    "them"
   ],
   "extra": 2,
   "answer": "He received five offers, three of which were from abroad.",
   "explain": "Неодушевлённые `offers` в non-defining relative clause после запятой требуют `of which`."
  },
  {
   "id": "b2-t38",
   "type": "type",
   "tag": "inversion",
   "lesson": "b2-19",
   "prompt": "Перепиши предложение с инверсией, начав со слов **Only after**: *\"She only realized how burnt out she was after taking a week off.\"*",
   "answer": "Only after taking a week off did she realize how burnt out she was.",
   "accept": [
    "Only after she took a week off did she realize how burnt out she was."
   ],
   "explain": "После `Only after` инверсия (`did she realize`) срабатывает во второй, главной части предложения."
  },
  {
   "id": "b2-t39",
   "type": "listen",
   "tag": "gerund/infinitive",
   "lesson": "b2-23",
   "options": [
    "Он только планирует начать сценарий в следующем месяце",
    "Длительный процесс начался в прошлом и тянулся до настоящего момента (или прямо до него)",
    "Кто-то другой писал сценарий за него",
    "Он отказался писать сценарий"
   ],
   "answer": 1,
   "audio": "He seems to have been working on that script for months without telling anyone.",
   "prompt": "Что показывает форма `to have been working`?",
   "explain": "Perfect Continuous Infinitive (`to have been + V-ing`) подчёркивает длительность предшествующего действия."
  },
  {
   "id": "b2-t40",
   "type": "dialog",
   "tag": "phrasal verbs",
   "lesson": "b2-27",
   "options": [
    "square one",
    "an arm and a leg",
    "the last straw",
    "the same page"
   ],
   "answer": 1,
   "prompt": "Выбери реплику:",
   "lines": [
    {
     "who": "Dima",
     "en": "Did the new studio monitor live up to the hype?"
    },
    {
     "who": "Lena",
     "en": "Totally! It cost ___, sure, but I can't put up with flat audio anymore — it'll pay off in the long run."
    },
    {
     "who": "Dima",
     "en": "Fair enough, good gear is worth it."
    }
   ],
   "explain": "Идиома `cost an arm and a leg` («стоить целое состояние») идеально вписывается по смыслу и грамматике после `cost`."
  }
 ]
};
