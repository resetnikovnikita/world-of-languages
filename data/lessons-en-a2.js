/*
   Библиотека уроков школы: английский A2, уроков: 24.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LESSONS_EN = (window.LESSONS_EN || []).concat([
 {
  "id": "a2-01",
  "level": "A2",
  "title": "Past Continuous: процесс и фон в прошлом",
  "goal": "Рассказываю, что происходило в конкретный момент прошлого",
  "match": [
   "Past Continuous",
   "прошедшее длительное",
   "was doing",
   "процесс в прошлом",
   "past progressive",
   "was/were + ing",
   "Past Continuous: процесс и фон в прошлом"
  ],
  "tags": [
   "tenses",
   "past continuous",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь: друг спрашивает, почему ты вчера не взял трубку в семь вечера. Если ты ответишь в Past Simple — *I cooked dinner* («я приготовил ужин»), — прозвучит сухо, как отчёт из полиции: факт был, и всё. А ты хочешь объяснить, что **в тот самый момент ты был в процессе**: руки в муке, телефон на беззвучном. Вот для этого англичанам и нужен **Past Continuous** — *I was cooking dinner*."
   },
   {
    "type": "p",
    "text": "В живой речи это время работает как **камера в кино**, которая нажимает на паузу в прошлом и показывает, что происходило в кадре в конкретную секунду, или рисует атмосферу в начале рассказа: шёл дождь, играла музыка, люди спешили по домам."
   },
   {
    "type": "h",
    "text": "Как это устроено: механика и формулы"
   },
   {
    "type": "p",
    "text": "По структуре Past Continuous — это родной брат Present Continuous из уровня A1. Только вместо `am / is / are` мы ставим глагол **to be** в прошедшее время — **was** или **were**, а к смысловому глаголу приклеиваем хвост **-ing**."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ **Утверждение:** ==Подлежащее + was / were + V-ing==",
     "➖ **Отрицание:** ==Подлежащее + wasn't / weren't + V-ing==",
     "❓ **Вопрос:** ==(Wh-слово) + Was / Were + подлежащее + V-ing?=="
    ]
   },
   {
    "type": "table",
    "head": [
     "Лицо",
     "Утверждение ➕",
     "Отрицание ➖",
     "Вопрос ❓"
    ],
    "rows": [
     [
      "I / he / she / it",
      "**was** working",
      "**wasn't** working",
      "**Was** she working?"
     ],
     [
      "you / we / they",
      "**were** working",
      "**weren't** working",
      "**Were** they working?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Краткие ответы строятся через тот же `was / were` — смысловой глагол не повторяем:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Were you sleeping?* — **Yes, I was.** / **No, I wasn't.** (*Ты спал?",
      "ru": "Да. / Нет.*)",
      "audio": "a2-01-01.mp3"
     },
     {
      "en": "*Was he joking?* — **Yes, he was.** / **No, he wasn't.** (*Он шутил?",
      "ru": "Да. / Нет.*)",
      "audio": "a2-01-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Когда именно включать Past Continuous"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Процесс в точную минуту в прошлом.** У тебя есть «точка на часах»: *at 8 pm yesterday*, *at midnight*, *this time last week*."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "At 9 pm yesterday, I __was watching__ a new series.",
      "ru": "Вчера в 9 вечера я смотрел новый сериал.",
      "audio": "a2-01-03.mp3"
     },
     {
      "en": "This time last year, we __were sitting__ on a beach in Turkey.",
      "ru": "В это же время в прошлом году мы сидели на пляже в Турции.",
      "audio": "a2-01-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Длительный процесс в рамках периода** (*all morning*, *the whole day*, *from 2 to 5*). Мы подчёркиваем, что действие тянулось долго."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It __was raining__ all morning, so we stayed in.",
      "ru": "Всё утро шёл дождь, поэтому мы остались дома.",
      "audio": "a2-01-05.mp3"
     },
     {
      "en": "From 10 to 12, they __were discussing__ the new budget.",
      "ru": "С 10 до 12 они обсуждали новый бюджет.",
      "audio": "a2-01-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Фон и декорации в начале истории.** Чтобы слушатель «увидел» сцену, прежде чем начнётся главный сюжет."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The sun __was shining__, birds __were singing__, and I __was drinking__ my coffee on the balcony.",
      "ru": "Светило солнце, пели птицы, а я пил кофе на балконе.",
      "audio": "a2-01-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Неосуществлённый или прерванный план (особенно с *was going to* или глаголами движения).**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, I __was just leaving__! Can we talk tomorrow?",
      "ru": "Извини, я как раз уходил! Поговорим завтра?",
      "audio": "a2-01-08.mp3"
     },
     {
      "en": "We __were planning__ to fly to Rome, but the tickets got too expensive.",
      "ru": "Мы планировали полететь в Рим, но билеты стали слишком дорогими.",
      "audio": "a2-01-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "p",
    "text": "В русском языке у нас есть «несовершенный вид» (*я читал, он спал*), но он хитрее английского. Русское «вчера я читал книгу» может означать **и факт** (чем я вообще занимался вчера — в английском это Past Simple: *I read a book yesterday*), **и процесс в конкретный момент** (в 8 вечера я сидел с книгой — *I was reading a book at 8 pm*)."
   },
   {
    "type": "p",
    "text": "Поэтому нельзя переводить каждый русский глагол несовершенного вида через `was/were + -ing`. Задай себе контрольный вопрос: **«Я показываю кадр процесса в конкретный момент или просто называю факт?»** Если просто факт (*В детстве я жил в Казани*) — это **не** Past Continuous, а Past Simple (*I lived in Kazan*)."
   },
   {
    "type": "h",
    "text": "Исключения, орфография и тонкости"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Глаголы состояния (state verbs)** из A1 здесь тоже **не дружат с -ing**: *know, like, love, hate, want, need, understand, believe, remember, own*."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We __knew__ each other really well.",
      "ru": "Мы очень хорошо знали друг друга.",
      "note": "Не ~~were knowing~~!",
      "audio": "a2-01-10.mp3"
     },
     {
      "en": "She __wanted__ to leave early.",
      "ru": "Она хотела уйти пораньше.",
      "note": "Не ~~was wanting~~!",
      "audio": "a2-01-11.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Правописание -ing** (напоминалка):",
     "немая **-e** исчезает: *make → making*, *drive → driving* (но *be → being*, *see → seeing*);",
     "краткая ударная гласная + одна согласная → согласная удваивается: *sit → sitting*, *run → running*, *plan → planning*;"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**-ie** меняется на **-y**: *lie → lying*, *die → dying*.",
      "audio": "a2-01-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Британский и американский оттенок:** с глаголом *travel* британцы удваивают `l` (*was travelling*), а американцы пишут одну (*was traveling*). В устной речи разницы никакой."
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в строгих грамматиках пишут, что глаголы состояния никогда не ставятся в Continuous. Но в живом разговорном английском ты услышишь мягкие вежливые просьбы вроде **I was wondering if you could help me** (*Я тут подумал, не мог бы ты мне помочь*) или **I was hoping to see you** (*Я надеялся тебя увидеть*). Форма Past Continuous здесь «смягчает» просьбу, делая её менее настойчивой, чем прямолинейное *I want*."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Why __weren't you answering__ your phone at lunch?",
      "ru": "Почему ты не отвечал на телефон в обед?",
      "audio": "a2-01-13.mp3"
     },
     {
      "en": "He __was driving__ home when his boss called.",
      "ru": "Он ехал домой на машине, когда позвонил босс.",
      "audio": "a2-01-14.mp3"
     },
     {
      "en": "They __were arguing__ about the bill for twenty minutes.",
      "ru": "Они спорили из-за счёта двадцать минут.",
      "audio": "a2-01-15.mp3"
     },
     {
      "en": "What __were you doing__ in my office ten minutes ago?",
      "ru": "Что ты делал у меня в кабинете десять минут назад?",
      "audio": "a2-01-16.mp3"
     },
     {
      "en": "I __wasn't paying__ attention, sorry. Could you repeat that?",
      "ru": "Я не слушал внимательно, прости. Можешь повторить?",
      "audio": "a2-01-17.mp3"
     },
     {
      "en": "At midnight, everyone __was still dancing__ in the kitchen.",
      "ru": "В полночь все всё ещё танцевали на кухне.",
      "audio": "a2-01-18.mp3"
     },
     {
      "en": "She __was wearing__ a bright green jacket, so I saw her immediately.",
      "ru": "На ней была ярко-зелёная куртка, поэтому я сразу её заметил.",
      "audio": "a2-01-19.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Yesterday at 7 pm I cooking dinner",
      "good": "**Yesterday at 7 pm I was cooking dinner.**",
      "why": "По-русски вспомогательного глагола нет, поэтому его часто «глотают». В английском без `was/were` фраза распадается."
     },
     {
      "bad": "They was waiting for the bus",
      "good": "**They were waiting for the bus.**",
      "why": "С `you / we / they` всегда используется `were`, а не `was`."
     },
     {
      "bad": "Did you sleeping when I called?",
      "good": "**Were you sleeping when I called?**",
      "why": "`Did` принадлежит Past Simple; в Past Continuous вопрос и отрицание строит сам `was/were`."
     },
     {
      "bad": "I was knowing the answer",
      "good": "**I knew the answer.**",
      "why": "`know` — глагол состояния, он не описывает физический процесс и не используется с `-ing`."
     },
     {
      "bad": "She was wear a red coat",
      "good": "**She was wearing a red coat.**",
      "why": "После `was/were` для процесса обязательно нужен хвост `-ing`, а не голый глагол."
     },
     {
      "bad": "We were lived in Berlin in 2020",
      "good": "**We lived in Berlin in 2020.**",
      "why": "Нельзя смешивать `were` и форму `-ed`, плюс для длительного факта о месте жительства обычно выбирают Past Simple, а не Continuous."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-01-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Yesterday at 10 pm I watched a movie",
     "Yesterday at 10 pm I was watching a movie",
     "Yesterday at 10 pm I am watching a movie",
     "Yesterday at 10 pm I was watch a movie"
    ],
    "answer": 1,
    "prompt": "Выбери правильное предложение о процессе вчера в 10 вечера:",
    "explain": "Для действия в процессе в точную минуту в прошлом нужен Past Continuous (`was + V-ing`)."
   },
   {
    "id": "a2-01-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Потому что `dream` — неправильный глагол",
     "Потому что это вежливая просьба",
     "Потому что вопрос в Past Continuous строится через `was/were`, без `did`",
     "Потому что действие ещё продолжается сейчас"
    ],
    "answer": 2,
    "prompt": "В цитате из «Кунг-фу Панды» Мистер Пинг спрашивает: *\"What were you dreaming about?\"* Почему здесь стоит `were`, а не `did`?",
    "explain": "В Past Continuous вспомогательным глаголом работает сам `to be` (`was/were`), поэтому `did` не нужен."
   },
   {
    "id": "a2-01-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "was playing",
     "were playing",
     "played",
     "playing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "At 8 o'clock this morning, my neighbours ___ loud music.",
    "explain": "`my neighbours` — множественное число (`they`), поэтому требуется `were` + `-ing`."
   },
   {
    "id": "a2-01-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "didn't listening",
     "wasn't listen",
     "wasn't listening",
     "weren't listening"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Sorry, I ___ to you. Can you say that again?",
    "explain": "С `I` отрицание в Past Continuous строится как `wasn't + V-ing`."
   },
   {
    "id": "a2-01-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос «Что они обсуждали в 5 часов?»",
    "tiles": [
     "were",
     "at 5 o'clock?",
     "What",
     "discussing",
     "they",
     "did",
     "was"
    ],
    "extra": 2,
    "answer": "What were they discussing at 5 o'clock?",
    "explain": "Порядок слов в специальном вопросе Past Continuous: `Wh-слово + were + подлежащее + V-ing`."
   },
   {
    "id": "a2-01-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Всю субботу шёл дождь»",
    "tiles": [
     "was",
     "all Saturday.",
     "It",
     "raining",
     "were",
     "rained"
    ],
    "extra": 2,
    "answer": "It was raining all Saturday.",
    "explain": "Для длительного процесса на протяжении всего периода используется `It was + V-ing`."
   },
   {
    "id": "a2-01-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «She was wanting a cup of hot tea after the walk.»",
    "answer": "She wanted a cup of hot tea after the walk.",
    "accept": [],
    "explain": "`want` — глагол состояния, в Past Continuous он не употребляется.",
    "wasFix": true
   },
   {
    "id": "a2-01-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Я не спал в полночь.»",
    "answer": "I wasn't sleeping at midnight.",
    "accept": [
     "I was not sleeping at midnight."
    ],
    "explain": "Отрицание в Past Continuous для `I` — `wasn't + V-ing`, с `midnight` используется предлог `at`."
   },
   {
    "id": "a2-01-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Действие случилось год назад",
     "Вежливую, мягкую просьбу в настоящем",
     "Удивление из-за опоздания",
     "Завершённое действие в прошлом"
    ],
    "answer": 1,
    "audio": "I was wondering if you could send me the file today.",
    "prompt": "Что выражает форма `was wondering` в этой фразе?",
    "explain": "Конструкция `I was wondering if...` используется носителями для максимально вежливых, ненавязчивых просьб."
   },
   {
    "id": "a2-01-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I took a shower at that moment",
     "I was taking a shower and didn't hear the bell",
     "I was take a shower",
     "I am taking a shower"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Tom",
      "en": "Why didn't you open the door?"
     },
     {
      "who": "Anna",
      "en": "Oh, sorry! ___"
     },
     {
      "who": "Tom",
      "en": "No problem, I left the parcel on the porch."
     }
    ],
    "explain": "Анна объясняет, в каком процессе находилась в момент звонка, поэтому нужен Past Continuous (`was taking`)."
   }
  ],
  "summary": {
   "text": "Past Continuous (`was/were + V-ing`) показывает процесс в конкретный момент прошлого или рисует фон истории. Не забывай вспомогательный глагол `was/were` и помни, что глаголы состояния (*know, want, like*) в это время не ставятся.",
   "example": {
    "en": "At 9 pm yesterday, I was cooking pasta and listening to a podcast.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I was going into Tosche Station to pick up some power converters!",
     "src": "Люк Скайуокер, «Звёздные войны: Эпизод IV — Новая надежда» (1977)",
     "ru": "«Я собирался заехать на станцию Тоши, чтобы забрать преобразователи энергии!»",
     "why": "`was going` — прерванное намерение, то, что герой как раз собирался сделать."
    },
    {
     "en": "What were you dreaming about?",
     "src": "Мистер Пинг, «Кунг-фу Панда» (2008)",
     "ru": "«О чём ты мечтал во сне?» (букв. «Что тебе снилось?»)",
     "why": "специальный вопрос в Past Continuous (`Wh-слово + were + подлежащее + V-ing`)."
    }
   ],
   "dialogue": {
    "intro": "Офисный чат, утро понедельника. Лиза и Марк обсуждают пропавший торт из холодильника.",
    "lines": [
     {
      "who": "Lisa",
      "en": "Mark, be honest. What **were you doing** in the kitchen at 8:30 this morning?",
      "ru": "Марк, будь честен. Что ты делал на кухне сегодня в 8:30 утра?"
     },
     {
      "who": "Mark",
      "en": "Wait, why? I **was just making** my usual espresso. Why are you asking?",
      "ru": "Подожди, а что? Я просто делал свой обычный эспрессо. Почему ты спрашиваешь?"
     },
     {
      "who": "Lisa",
      "en": "Because someone ate the last piece of my birthday cake!",
      "ru": "Потому что кто-то съел последний кусок моего торта на день рождения!"
     },
     {
      "who": "Mark",
      "en": "Come on, it wasn't me! At 8:30 I **was talking** to Sarah by the coffee machine. Ask her!",
      "ru": "Да ладно, это не я! В 8:30 я разговаривал с Сарой у кофемашины. Спроси её!"
     },
     {
      "who": "Lisa",
      "en": "Hmm. Actually, I saw Sarah at 8:30. She **was sitting** at her desk.",
      "ru": "Хм. Вообще-то я видела Сару в 8:30. Она сидела за своим столом."
     },
     {
      "who": "Mark",
      "en": "Well, okay, maybe it was 8:20. Time flies when you're half asleep!",
      "ru": "Ну ладно, может, это было в 8:20. Время летит, когда ты полусонный!"
     },
     {
      "who": "Lisa",
      "en": "And what **were you holding** on your way back to your desk?",
      "ru": "И что ты держал в руках, когда шёл обратно к столу?"
     },
     {
      "who": "Mark",
      "en": "You know... a napkin. I **was cleaning** my glasses!",
      "ru": "Ну знаешь... салфетку. Я протирал очки!"
     },
     {
      "who": "Lisa",
      "en": "With chocolate cream on your cheek? Mark, I **was hoping** you'd at least leave me a bite.",
      "ru": "С шоколадным кремом на щеке? Марк, я надеялась, ты хотя бы оставишь мне кусочек."
     },
     {
      "who": "Mark",
      "en": "I mean, it looked so lonely in that fridge. I'll buy you a whole new cake at lunch, deal?",
      "ru": "Ну слушай, он выглядел таким одиноким в том холодильнике. Я куплю тебе целый новый торт в обед, договорились?"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение другу после поездки на поезде.",
    "en": "Hey! Sorry I didn't call you back earlier. My trip back from Munich was wild. At six o'clock, I **was standing** on the platform with two huge suitcases, and it **was pouring** with rain. Half the trains were delayed, so everybody **was checking** their phones and looking stressed. I finally got on the train, and for the first hour I **was trying** to finish my presentation on my laptop. The guy next to me **was eating** the loudest crisps on Earth, and two kids behind us **were playing** a video game without headphones. Honestly, I **wasn't enjoying** it at all — I **was just counting** the minutes until we arrived!",
    "ru": "Привет! Прости, что не перезвонил раньше. Моя обратная дорога из Мюнхена была дикой. В шесть часов я стоял на платформе с двумя огромными чемоданами, и лил проливной дождь. Половина поездов задерживалась, поэтому все проверяли телефоны и выглядели дёргаными. Я наконец сел в поезд и первый час пытался закончить презентацию на ноутбуке. Парень рядом со мной ел самые громкие чипсы на планете, а двое детей сзади играли в видеоигру без наушников. Честно, я вообще не получал от этого удовольствия — я просто считал минуты до прибытия!"
   }
  }
 },
 {
  "id": "a2-02",
  "level": "A2",
  "title": "Past Simple vs Past Continuous: when / while / as",
  "goal": "Строю историю с фоном и событием: when, while, as",
  "match": [
   "Past Simple vs Past Continuous",
   "when и while",
   "прерванное действие",
   "рассказ истории в прошлом",
   "was doing vs did",
   "Past Simple vs Past Continuous: when / while / as"
  ],
  "tags": [
   "tenses",
   "past simple",
   "past continuous",
   "linking words"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Самая частая ситуация, когда тебе реально нужен Past Continuous, — это не «что ты делал в 18:47», а **история, в которой что-то пошло не так**. Ты шёл по улице — и вдруг встретил бывшего одноклассника. Ты готовил ужин — и погас свет. Вы ехали в аэропорт — и пробили колесо."
   },
   {
    "type": "p",
    "text": "В английском два прошедших времени работают в паре как **фон и вспышка**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Past Continuous**",
      "ru": "длинный, спокойный фон (кинолента крутится).",
      "audio": "a2-02-01.mp3"
     },
     {
      "en": "**Past Simple**",
      "ru": "короткое событие, которое врывается в кадр и либо прерывает фон, либо происходит на его фоне.",
      "audio": "a2-02-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Механика: три главных сценария"
   },
   {
    "type": "p",
    "text": "Чтобы никогда не гадать, какое время выбрать, разложи события на три простые схемы:"
   },
   {
    "type": "table",
    "head": [
     "Сценарий",
     "Что происходит",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "**1. Прерванное действие**",
      "Длинное действие шло, короткое его перебило",
      "==Past Continuous + when + Past Simple==",
      "I __was sleeping__ when my phone __rang__."
     ],
     [
      "**2. Два параллельных процесса**",
      "Оба действия тянулись одновременно",
      "==Past Continuous + while + Past Continuous==",
      "I __was cooking__ while he __was setting__ the table."
     ],
     [
      "**3. Цепочка фактов**",
      "Действия шли строго одно за другим",
      "==Past Simple + (and then) + Past Simple==",
      "I __woke up__, __made__ coffee, and __left__."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Смотри, как резко меняется смысл одной и той же ситуации в зависимости от времени:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**When I arrived, they __had__ dinner.** — *Когда я пришёл, они поужинали.* (Сначала я пришёл, и потом мы сели за стол",
      "ru": "цепочка.)",
      "audio": "a2-02-03.mp3"
     },
     {
      "en": "**When I arrived, they __were having__ dinner.** — *Когда я пришёл, они (уже) ужинали.* (Я зашёл в разгар ужина",
      "ru": "фон.)",
      "audio": "a2-02-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Союзы `when`, `while` и `as`: кто с кем дружит"
   },
   {
    "type": "p",
    "text": "Эти три слова переводятся похоже («когда», «пока», «в то время как»), но ведут себя по-разному:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`when`**",
      "ru": "универсальный боец. Чаще всего стоит перед **коротким действием в Past Simple**, но может стоять и перед Past Continuous.",
      "audio": "a2-02-05.mp3"
     },
     {
      "en": "I __was walking__ home **when** it __started__ to rain.",
      "ru": "Я шёл домой, когда начался дождь.",
      "audio": "a2-02-06.mp3"
     },
     {
      "en": "**When** the taxi __arrived__, I __was still packing__.",
      "ru": "Когда приехало такси, я всё ещё собирал чемодан.",
      "audio": "a2-02-07.mp3"
     },
     {
      "en": "**`while`**",
      "ru": "любит **длинный процесс (Past Continuous)**. Подчёркивает «в то время как тянулось вот это».",
      "audio": "a2-02-08.mp3"
     },
     {
      "en": "**While** we __were waiting__ for our flight, we __met__ our old teacher.",
      "ru": "Пока мы ждали рейс, мы встретили нашего старого учителя.",
      "audio": "a2-02-09.mp3"
     },
     {
      "en": "She __was taking__ notes **while** the manager __was speaking__.",
      "ru": "Она делала заметки, пока менеджер говорил.",
      "audio": "a2-02-10.mp3"
     },
     {
      "en": "**`as`**",
      "ru": "близнец `while`, но чуть более динамичный и литературный («как раз в тот момент, когда»). Часто показывает, что два события совпали прямо на ходу.",
      "audio": "a2-02-11.mp3"
     },
     {
      "en": "**As** I __was closing__ the door, I __realized__ my keys were inside.",
      "ru": "Как раз закрывая дверь, я понял, что ключи остались внутри.",
      "audio": "a2-02-12.mp3"
     },
     {
      "en": "**As** he __was getting__ off the bus, he __dropped__ his phone.",
      "ru": "Когда он выходил из автобуса, он выронил телефон.",
      "audio": "a2-02-13.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Пунктуация:** если предложение **начинается** с `When / While / As`, после первой части ставим запятую. Если союз стоит **в середине** — запятая не нужна!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**While** I was driving**,** my boss texted me. *(есть запятая)*",
      "audio": "a2-02-14.mp3"
     },
     {
      "en": "My boss texted me **while** I was driving. *(запятой нет)*",
      "audio": "a2-02-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "p",
    "text": "В русском языке мы спокойно говорим: *«Я читал книгу, пока она готовила, а потом зазвонил телефон»* — и везде один и тот же вид глагола может сработать или не сработать. А ещё русскоязычные обожают ставить **Past Continuous после `when` для коротких действий** (*when the phone was ringing* вместо *when the phone rang*), потому что в голове крутится «когда телефон звонил» (несовершенный вид!)."
   },
   {
    "type": "p",
    "text": "Запомни железное правило: **короткое внезапное действие (позвонил, упал, вошёл, сломался, увидел) — это почти всегда Past Simple**, даже если по-русски оно звучит в несовершенном виде."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I was reading when he was entering the room.*",
      "bad": true
     },
     {
      "en": "**I was reading when he entered the room.**",
      "note": "Я читал, когда он вошёл в комнату.",
      "good": true,
      "audio": "a2-02-16.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** учебники любят жёсткую пару «`when` = Past Simple, `while` = Past Continuous». На практике носители спокойно говорят **when + Past Continuous** (*I saw him when I was walking to work*) — и в британском, и в американском английском это абсолютно естественно. А вот **while + короткое действие в Past Simple** (*while the door opened*) звучит неестественно — после `while` действительно держи длительность!"
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __was scrolling__ through Instagram when my battery __died__.",
      "ru": "Я листал инстаграм, когда у меня села батарея.",
      "audio": "a2-02-17.mp3"
     },
     {
      "en": "**While** I __was paying__ for my coffee, someone __took__ my umbrella by mistake.",
      "ru": "Пока я платил за кофе, кто-то по ошибке забрал мой зонт.",
      "audio": "a2-02-18.mp3"
     },
     {
      "en": "We __were laughing__ so hard that we __missed__ our stop.",
      "ru": "Мы так сильно смеялись, что проехали свою остановку.",
      "audio": "a2-02-19.mp3"
     },
     {
      "en": "She __burnt__ her hand **while** she __was taking__ the pizza out of the oven.",
      "ru": "Она обожгла руку, когда доставала пиццу из духовки.",
      "audio": "a2-02-20.mp3"
     },
     {
      "en": "**As** I __was running__ for the train, my bag __ripped__ open.",
      "ru": "Пока я бежал к поезду, у меня порвалась сумка.",
      "audio": "a2-02-21.mp3"
     },
     {
      "en": "He __fell__ asleep **while** he __was watching__ a documentary.",
      "ru": "Он уснул, пока смотрел документалку.",
      "audio": "a2-02-22.mp3"
     },
     {
      "en": "**When** the lights __went__ out, everyone __stopped__ talking.",
      "ru": "*Когда погас свет, все замолчали.* (Цепочка: сначала погас, потом замолчали.)",
      "audio": "a2-02-23.mp3"
     },
     {
      "en": "I __was working__ on my laptop **while** my cat __was trying__ to sleep on the keyboard.",
      "ru": "Я работал на ноутбуке, пока мой кот пытался уснуть на клавиатуре.",
      "audio": "a2-02-24.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I was watching TV when the phone was ringing",
      "good": "**I was watching TV when the phone rang.**",
      "why": "Звонок телефона — короткое прерывающее событие, здесь нужен Past Simple, а не второй Continuous."
     },
     {
      "bad": "While I came home, I saw my neighbour",
      "good": "**When I came home, I saw my neighbour.** (или **While I was coming home…**)",
      "why": "После `while` не ставят короткое завершённое действие в Past Simple; `while` требует длительности."
     },
     {
      "bad": "When I was opening the fridge, I saw it was empty",
      "good": "**When I opened the fridge, I saw it was empty.**",
      "why": "Два последовательных коротких действия идут в Past Simple (если только ты не открывал холодильник в замедленной съёмке)."
     },
     {
      "bad": "During I was cooking, my friend called",
      "good": "**While I was cooking, my friend called.**",
      "why": "`During` — предлог, после него идёт только существительное (*during dinner*), а перед подлежащим и глаголом нужен союз `while`."
     },
     {
      "bad": "*When I arrived they were eating.* (на письме)",
      "good": "**When I arrived, they were eating.**",
      "why": "Если придаточное с `when/while/as` стоит в начале предложения, запятая обязательна."
     },
     {
      "bad": "*I cooked while he was washing the dishes.* (когда хочешь подчеркнуть два параллельных процесса)",
      "good": "**I was cooking while he was washing the dishes.**",
      "why": "Для двух одновременных длительных действий в фокусе оба глагола ставим в Past Continuous."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-02-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Ничем, это полные синонимы",
     "В (1) чай начали делать после моего прихода, в (2) уже делали, когда я вошёл",
     "В (1) действие не закончилось, в (2) закончилось",
     "В (2) ошибка, нельзя смешивать два времени"
    ],
    "answer": 1,
    "prompt": "Чем отличаются предложения (1) *When I arrived, they made tea* и (2) *When I arrived, they were making tea*?",
    "explain": "Два Past Simple показывают последовательность, а пара Past Simple + Past Continuous — действие в разгаре."
   },
   {
    "id": "a2-02-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Чтобы показать привычку",
     "Чтобы отделить длительный фон (`was standing`) от резких событий (`slipped, hit`)",
     "Потому что `slip` — глагол состояния",
     "Чтобы показать будущее в прошлом"
    ],
    "answer": 1,
    "prompt": "В цитате Дока Брауна (*\"I was standing on the edge of my toilet... I slipped, hit my head\"*) зачем смешаны два времени?",
    "explain": "Past Continuous рисует сцену, а Past Simple передаёт быстрые события, которые её прервали."
   },
   {
    "id": "a2-02-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "During",
     "While",
     "What",
     "After"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ I was walking to the subway, I found twenty euros on the ground.",
    "explain": "Перед длительным действием с подлежащим и глаголом (`I was walking`) используется союз `while` (не предлог `during`)."
   },
   {
    "id": "a2-02-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "was running",
     "runs",
     "ran",
     "is running"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "She was riding her bike when a dog suddenly ___ across the road.",
    "explain": "Внезапное короткое действие, прерывающее процесс, ставится в Past Simple (`ran`)."
   },
   {
    "id": "a2-02-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Когда я вошёл в комнату, они смеялись»",
    "tiles": [
     "they",
     "entered",
     "When",
     "the room,",
     "I",
     "were laughing.",
     "while",
     "laughed."
    ],
    "extra": 2,
    "answer": "When I entered the room, they were laughing.",
    "explain": "Короткое действие входа — `When I entered` (Past Simple), фон — `they were laughing` (Past Continuous)."
   },
   {
    "id": "a2-02-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Пока Том читал, я готовила ужин»",
    "tiles": [
     "Tom",
     "I",
     "was reading,",
     "While",
     "was cooking",
     "dinner.",
     "during",
     "read,"
    ],
    "extra": 2,
    "answer": "While Tom was reading, I was cooking dinner.",
    "explain": "Два параллельных длительных процесса связываются через `while` и оба стоят в Past Continuous."
   },
   {
    "id": "a2-02-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "During we were waiting for the taxi, it started to snow.",
    "answer": 0,
    "fixed": "While we were waiting for the taxi, it started to snow.",
    "explain": "После `during` ставится только существительное, а перед целым предложением нужен союз `while`."
   },
   {
    "id": "a2-02-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Я принимал душ, когда ты позвонил.»",
    "answer": "I was taking a shower when you called.",
    "accept": [
     "I was having a shower when you called."
    ],
    "explain": "Фон — Past Continuous (`was taking/having a shower`), прервавший его звонок — Past Simple (`when you called`)."
   },
   {
    "id": "a2-02-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Я сначала вышел из автобуса, а потом дома уронил ключи",
     "Я уронил ключи прямо в момент выхода из автобуса",
     "Я каждый день ронял ключи в автобусе",
     "Автобус сломался, пока я искал ключи"
    ],
    "answer": 1,
    "audio": "As I was getting off the bus, I dropped my keys.",
    "prompt": "Какой из вариантов точно передаёт ситуацию?",
    "explain": "`As + Past Continuous` + `Past Simple` показывает, что короткое событие случилось прямо в процессе движения."
   },
   {
    "id": "a2-02-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I ran for the bus while it was falling out of my pocket",
     "I was running for the bus when it fell out of my pocket",
     "I was running for the bus when it was falling out of my pocket",
     "During I ran for the bus, it fell"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Alex",
      "en": "How did you break your phone screen?"
     },
     {
      "who": "Mia",
      "en": "___"
     },
     {
      "who": "Alex",
      "en": "Ouch! That's so unlucky."
     }
    ],
    "explain": "Бег — длительный фон (`was running`), падение телефона — короткое прерывающее событие (`when it fell`)."
   }
  ],
  "summary": {
   "text": "Используй Past Continuous для длительного фона и Past Simple для коротких событий, которые этот фон прерывают или идут друг за другом. После `while` и `as` держи длительный процесс, а после `when` чаще всего идёт короткий факт в Past Simple.",
   "example": {
    "en": "I was making coffee when the fire alarm went off.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "A long time ago, I was in Burma. My friends and I were working for the local government.",
     "src": "Альфред Пенниуорт, «Тёмный рыцарь» (2008)",
     "ru": "«Давным-давно я был в Бирме. Мы с друзьями работали на местное правительство».",
     "why": "`I was` (Past Simple задаёт временную рамку в прошлом) + `were working` (Past Continuous создаёт длительный фон для всей истории)."
    },
    {
     "en": "I was standing on the edge of my toilet hanging a clock... I slipped, hit my head on the sink.",
     "src": "Док Браун, «Назад в будущее» (1985)",
     "ru": "«Я стоял на краю унитаза, вешая часы... Я поскользнулся, ударился головой о раковину».",
     "why": "классический контраст — фон в Past Continuous (`was standing`) и цепочка резких событий в Past Simple (`slipped, hit`)."
    }
   ],
   "dialogue": {
    "intro": "Двое коллег, Кейт и Дэн, пьют кофе после утреннего созвона.",
    "lines": [
     {
      "who": "Kate",
      "en": "Dan, what happened to you on the Zoom call? You just froze!",
      "ru": "Дэн, что с тобой случилось на созвоне в Zoom? Ты просто завис!"
     },
     {
      "who": "Dan",
      "en": "Oh, don't ask. **While I was sharing** my screen, my dog **jumped** right onto my desk.",
      "ru": "Ой, не спрашивай. Пока я расшаривал экран, моя собака запрыгнула прямо на стол."
     },
     {
      "who": "Kate",
      "en": "No way! Was that the loud crash we heard?",
      "ru": "Да ладно! Это был тот громкий грохот, который мы слышали?"
     },
     {
      "who": "Dan",
      "en": "Yep. He **was chasing** a fly when he **knocked** over my mug of tea.",
      "ru": "Ага. Он гонялся за мухой, когда опрокинул мою кружку с чаем."
     },
     {
      "who": "Kate",
      "en": "Please tell me your laptop survived.",
      "ru": "Скажи, пожалуйста, что твой ноутбук выжил."
     },
     {
      "who": "Dan",
      "en": "Luckily, yes! **As I was grabbing** some paper towels, I accidentally **hit** the power button on my router.",
      "ru": "К счастью, да! Когда я хватал бумажные полотенца, я случайно нажал кнопку питания на роутере."
     },
     {
      "who": "Kate",
      "en": "Haha, well, at least everyone thought it was just bad Wi-Fi.",
      "ru": "Ха-ха, ну, по крайней мере, все подумали, что это просто плохой Wi-Fi."
     },
     {
      "who": "Dan",
      "en": "Wait, really? Because I **was shouting** \"Bad dog!\" when the video **cut** off.",
      "ru": "Подожди, правда? Потому что я кричал «Плохая собака!», когда видео оборвалось."
     },
     {
      "who": "Kate",
      "en": "Come on, we didn't hear a thing! Actually, the boss **was talking** about the quarterly report, so nobody even noticed.",
      "ru": "Да ладно, мы вообще ничего не слышали! Вообще-то босс рассказывал про квартальный отчёт, так что никто даже не заметил."
     },
     {
      "who": "Dan",
      "en": "Thank goodness. Next time I'm locking the door!",
      "ru": "Слава богу. В следующий раз запираю дверь!"
     }
    ]
   },
   "monologue": {
    "intro": "История в сторис о неловком знакомстве в кофейне.",
    "en": "So the funniest thing happened to me this morning. I **was sitting** in my favourite café and **reading** a book before work. It was super quiet. **While I was drinking** my cappuccino, a guy **walked** in and **waved** right at me with a huge smile. I didn't recognize him at all, so I panicked and **waved** back like we were best friends! **As he was walking** towards my table, I **was desperately trying** to remember his name. Then he **walked** right past me and **hugged** the girl who **was sitting** directly behind my chair. I literally wanted to disappear into my coffee cup!",
    "ru": "Сегодня утром со мной случилась самая неловкая вещь. Я сидела в своей любимой кофейне и читала книгу перед работой. Было супертихо. Пока я пила капучино, зашёл парень и помахал прямо мне с огромной улыбкой. Я его вообще не узнала, запаниковала и помахала в ответ, будто мы лучшие друзья! Пока он шёл к моему столику, я отчаянно пыталась вспомнить его имя. А потом он прошёл прямо мимо меня и обнял девушку, которая сидела прямо за моим стулом. Мне буквально хотелось раствориться в чашке кофе!"
   }
  }
 },
 {
  "id": "a2-03",
  "level": "A2",
  "title": "`used to`: привычки и состояния в прошлом",
  "goal": "Говорю о прошлых привычках и состояниях через used to",
  "match": [
   "used to",
   "привычки в прошлом",
   "раньше делал",
   "didn't use to",
   "used to vs Past Simple",
   "`used to`: привычки и состояния в прошлом"
  ],
  "tags": [
   "used to",
   "past simple",
   "tenses",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Мы постоянно сравниваем «как было раньше» и «как стало сейчас»: раньше я жил с родителями, раньше я не любил кофе, раньше тут был старый кинотеатр, а теперь кофейня. В русском для этого хватает одного слова **«раньше»**. В английском есть специальный, невероятно частотный инструмент — конструкция **`used to`**."
   },
   {
    "type": "p",
    "text": "Когда носитель слышит `I used to live in Moscow`, он автоматически понимает две вещи сразу:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это было правдой какое-то время в прошлом (привычка или длительное состояние).",
     "**Сейчас это уже НЕ так.** Ты больше там не живёшь."
    ]
   },
   {
    "type": "h",
    "text": "Механика и формулы"
   },
   {
    "type": "p",
    "text": "`Used to` ведёт себя как обычный правильный глагол в Past Simple. Это главный секрет, который спасает от 90% ошибок в отрицаниях и вопросах!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ **Утверждение:** ==Подлежащее + used to + V1==",
     "➖ **Отрицание:** ==Подлежащее + didn't use to + V1==",
     "❓ **Вопрос:** ==(Wh-слово) + Did + подлежащее + use to + V1?=="
    ]
   },
   {
    "type": "p",
    "text": "Смотри внимательно на букву **-d**: как только в предложении появляется `did / didn't`, буква **-d** у `used` **исчезает** (точно так же, как *worked → didn't work*!)."
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Пример",
     "На что смотреть"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "I **__used to__ play** tennis.",
      "Буква `-d` на месте, далее голый глагол `V1`."
     ],
     [
      "➖ Отрицание",
      "I **__didn't use to__ like** olives.",
      "Появилось `didn't` → `-d` пропала!"
     ],
     [
      "❓ Вопрос",
      "**__Did__ you __use to__ live** here?",
      "Появилось `Did` → `-d` пропала!"
     ],
     [
      "➕ Состояние",
      "She **__used to__ be** very shy.",
      "Отлично работает с `be, have, live, know, like`!"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Произношение:** `used to` произносится с глухим `[s]`, а не `[z]`: **/ˈjuːst tə/** (почти сливается в «юст-тэ»). А вот глагол *use* в значении «использовать» (*I used your pen*) звучит звонко — **/juːzd/**."
   },
   {
    "type": "h",
    "text": "`used to` vs Past Simple: когда можно заменить, а когда нет?"
   },
   {
    "type": "p",
    "text": "Это один из самых важных нюансов уровня A2."
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Повторяющиеся привычки и длительные состояния в прошлом** — можно оба варианта, но `used to` **ярче подчёркивает контраст с настоящим** («раньше да, а теперь нет»)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __used to smoke__, but I quit two years ago. = I __smoked__, but I quit two years ago.",
      "ru": "Я раньше курил, но бросил два года назад.",
      "audio": "a2-03-01.mp3"
     },
     {
      "en": "There __used to be__ a cinema on this street.",
      "ru": "Раньше на этой улице был кинотеатр.",
      "audio": "a2-03-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Разовое действие в прошлом** — **ТОЛЬКО Past Simple!** `used to` запрещён!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I used to go to Paris last summer.*",
      "bad": true
     },
     {
      "en": "**I went to Paris last summer.**",
      "ru": "Прошлым летом я ездил в Париж.",
      "good": true,
      "audio": "a2-03-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Когда указано точное количество раз или точный срок** (*three times, for five years*) — **ТОЛЬКО Past Simple!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I used to live in London for three years.*",
      "bad": true
     },
     {
      "en": "**I lived in London for three years.**",
      "ru": "Я прожил в Лондоне три года.",
      "good": true,
      "audio": "a2-03-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: три главные подставы"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Нет `use to` для настоящего времени!** Русскоязычные часто пытаются сказать *«Я обычно пью кофе»* как ~~I use to drink coffee~~. Запомни: у этой конструкции **нет настоящего времени**. Для привычек сейчас используй обычный **Present Simple + usually**:",
     "Прошлое: I __used to__ drink five cups of coffee a day. — *Раньше я пил по пять чашек кофе в день.*",
     "Настоящее: Now I __usually__ drink green tea. — *Сейчас я обычно пью зелёный чай.*",
     "**Не путай с `be used to` («привыкнуть к чему-то»).** На A2 мы учим именно `used to + V1` («раньше делал»). Конструкцию `I'm used to waking up early` («я привык вставать рано») ты встретишь на B1 — пока просто знай, что **перед нашим `used to` глагол `am/is/are/was` НЕ ставится!**",
     "**Отрицание через `never used to`.** В живой речи вместо громоздкого *didn't use to* носители очень часто говорят **never used to** — и здесь буква `-d` остаётся на месте:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **never __used to__** like jazz, and now I love it!",
      "ru": "Я раньше вообще не любил джаз, а теперь обожаю!",
      "audio": "a2-03-05.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** формальное правило требует писать `didn't use to` и `Did you use to...?` без `-d`. В реальности даже сами носители (особенно в американском интернете) часто на автомате пишут *didn't used to*, потому что на слух `use to` и `used to` звучат абсолютно одинаково (`/ˈjuːst tə/`). Но на экзаменах (вроде Cambridge A2 Key) и в грамотной переписке правильный стандарт один — **без `-d` после `did/didn't`**."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We __used to__ spend every summer at my grandma's house.",
      "ru": "Раньше мы проводили каждое лето у бабушки.",
      "audio": "a2-03-06.mp3"
     },
     {
      "en": "He __used to__ have long hair when he was at university.",
      "ru": "У него раньше были длинные волосы, когда он учился в университете.",
      "audio": "a2-03-07.mp3"
     },
     {
      "en": "__Did__ you __use to__ play video games all night?",
      "ru": "Ты раньше играл в видеоигры всю ночь напролёт?",
      "audio": "a2-03-08.mp3"
     },
     {
      "en": "This app __used to__ be free, didn't it?",
      "ru": "Это приложение раньше было бесплатным, правда?",
      "audio": "a2-03-09.mp3"
     },
     {
      "en": "People __didn't use to__ check their phones every five minutes.",
      "ru": "Раньше люди не проверяли телефоны каждые пять минут.",
      "audio": "a2-03-10.mp3"
     },
     {
      "en": "She __used to__ work as a barista before she became a designer.",
      "ru": "Раньше она работала бариста, прежде чем стала дизайнером.",
      "audio": "a2-03-11.mp3"
     },
     {
      "en": "I __used to__ hate running, but now I do 5 km every morning.",
      "ru": "Раньше я ненавидел бег, а теперь пробегаю 5 км каждое утро.",
      "audio": "a2-03-12.mp3"
     },
     {
      "en": "Where __did__ they __use to__ live before moving to Spain?",
      "ru": "Где они раньше жили до переезда в Испанию?",
      "audio": "a2-03-13.mp3"
     },
     {
      "en": "My dad __used to__ tell the worst jokes at family dinners.",
      "ru": "Мой папа раньше рассказывал худшие шутки за семейными ужинами.",
      "audio": "a2-03-14.mp3"
     },
     {
      "en": "There __didn't use to__ be so much traffic in this area.",
      "ru": "Раньше в этом районе не было таких пробок.",
      "audio": "a2-03-15.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I use to go to the gym every Friday now",
      "good": "**I usually go to the gym every Friday.**",
      "why": "У `used to` нет формы настоящего времени! Для нынешних привычек используй Present Simple + `usually`."
     },
     {
      "bad": "Did you used to play football?",
      "good": "**Did you use to play football?**",
      "why": "Как только появляется `did`, окончание `-d` у `use` пропадает."
     },
     {
      "bad": "I didn't used to like sushi",
      "good": "**I didn't use to like sushi.**",
      "why": "То же самое правило: `didn't` уже забрал прошедшее время на себя."
     },
     {
      "bad": "I used to visit Rome last year",
      "good": "**I visited Rome last year.**",
      "why": "Для одного конкретного события в прошлом `used to` использовать нельзя, только Past Simple."
     },
     {
      "bad": "I was used to live in a small town",
      "good": "**I used to live in a small town.**",
      "why": "Не ставь `was/were` перед `used to + V1`! `was used to` — это совсем другая конструкция («был привыкшим к чему-то»)."
     },
     {
      "bad": "She used to living near the sea",
      "good": "**She used to live near the sea.**",
      "why": "После `used to` («раньше делала») всегда идёт начальная форма глагола (`V1`), без `-ing`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-03-q01",
    "type": "choice",
    "tag": "used to",
    "options": [
     "Привычка в детстве",
     "Место, где ты жил раньше",
     "Поездка, которая случилась один раз прошлым летом",
     "Черта характера, которая изменилась"
    ],
    "answer": 2,
    "prompt": "В какой ситуации **нельзя** использовать `used to`?",
    "explain": "`used to` описывает только регулярные привычки или длительные состояния, а не разовые события."
   },
   {
    "id": "a2-03-q02",
    "type": "choice",
    "tag": "used to",
    "options": [
     "Нео всё ещё ест там каждую неделю",
     "Нео регулярно ел там раньше, но сейчас уже нет",
     "Нео поел там один раз вчера",
     "Нео привык есть лапшу палочками"
    ],
    "answer": 1,
    "prompt": "В цитате из «Матрицы» Нео говорит: *\"I used to eat there. Really good noodles.\"* Что эта фраза сообщает слушателю?",
    "explain": "`used to + V1` всегда передаёт прошлую привычку с контрастом «сейчас это уже в прошлом»."
   },
   {
    "id": "a2-03-q03",
    "type": "fill",
    "tag": "used to",
    "options": [
     "Did / used",
     "Did / use",
     "Were / used",
     "Do / use"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ you ___ to watch cartoons before school?",
    "explain": "Вопрос строится через `Did + подлежащее + use to` (без `-d`)."
   },
   {
    "id": "a2-03-q04",
    "type": "fill",
    "tag": "used to",
    "options": [
     "use to",
     "usually",
     "am use to",
     "used to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Now I ___ drink tea in the morning, but five years ago I used to drink only coffee.",
    "explain": "Для привычек в настоящем времени `use to` не существует — берём `usually` + Present Simple."
   },
   {
    "id": "a2-03-q05",
    "type": "build",
    "tag": "used to",
    "prompt": "Собери предложение «Раньше я не любил брокколи»",
    "tiles": [
     "like",
     "didn't",
     "I",
     "use to",
     "broccoli.",
     "used to",
     "wasn't"
    ],
    "extra": 2,
    "answer": "I didn't use to like broccoli.",
    "explain": "В отрицании используется `didn't use to` (без `-d`) + начальная форма глагола."
   },
   {
    "id": "a2-03-q06",
    "type": "build",
    "tag": "used to",
    "prompt": "Собери предложение «На этой улице раньше был кинотеатр»",
    "tiles": [
     "be",
     "There",
     "a cinema",
     "used to",
     "on this street.",
     "was",
     "being"
    ],
    "extra": 2,
    "answer": "There used to be a cinema on this street.",
    "explain": "Конструкция `there is/are` в прошлом со значением «раньше был» превращается в `There used to be`."
   },
   {
    "id": "a2-03-q07",
    "type": "type",
    "tag": "used to",
    "prompt": "Исправь предложение: «I used to go to Spain once in 2022.»",
    "answer": "I went to Spain once in 2022.",
    "accept": [],
    "explain": "Это разовое событие с точной датой, поэтому нужен Past Simple, а не `used to`.",
    "wasFix": true
   },
   {
    "id": "a2-03-q08",
    "type": "type",
    "tag": "used to",
    "prompt": "Переведи на английский: «Она раньше работала в банке.»",
    "answer": "She used to work in a bank.",
    "accept": [
     "She used to work at a bank."
    ],
    "explain": "Длительная прошлая ситуация с контрастом к настоящему — `used to + V1`."
   },
   {
    "id": "a2-03-q09",
    "type": "listen",
    "tag": "used to",
    "options": [
     "Did you used to play the guitar?",
     "Did you use to play the guitar?",
     "Do you use to play the guitar?",
     "Were you used to play the guitar?"
    ],
    "answer": 1,
    "audio": "Did you use to play the guitar?",
    "prompt": "— Выбери правильное написание услышанного вопроса:",
    "explain": "На слух `use to` и `used to` неразличимы, но на письме после `Did` пишется строго `use to`."
   },
   {
    "id": "a2-03-q10",
    "type": "dialog",
    "tag": "used to",
    "options": [
     "I didn't used to do any sport at all",
     "I never used to do any sport, so this is new for me",
     "I was used to do no sport",
     "I use to hate sport now"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Max",
      "en": "You look so fit! Do you go to the gym every day?"
     },
     {
      "who": "Lena",
      "en": "Three times a week. ___"
     },
     {
      "who": "Max",
      "en": "Well, whatever you're doing, it works!"
     }
    ],
    "explain": "`never used to + V1` — естественный разговорный вариант отрицания, где `-d` сохраняется."
   }
  ],
  "summary": {
   "text": "`Used to + V1` описывает прошлые привычки и состояния, которые больше не актуальны сейчас. В вопросах и отрицаниях `did / didn't` забирает `-d` (`Did you use to...?`, `didn't use to`), а для разовых событий и привычек в настоящем эта конструкция не подходит.",
   "example": {
    "en": "I didn't use to drink coffee, but now I can't start my day without it.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "We used to look up at the sky and wonder at our place in the stars.",
     "src": "Купер, «Интерстеллар» (2014)",
     "ru": "«Раньше мы смотрели вверх на небо и размышляли о своём месте среди звёзд».",
     "why": "`used to look up ... and wonder` — привычка человечества в прошлом, которой больше нет."
    },
    {
     "en": "I used to eat there. Really good noodles.",
     "src": "Нео, «Матрица» (1999)",
     "ru": "«Я раньше там ел. Очень вкусная лапша».",
     "why": "`used to eat` — регулярная привычка в прошлой жизни героя."
    },
    {
     "en": "I used to be with 'it', but then they changed what 'it' was.",
     "src": "Эйб Симпсон, «Симпсоны» (Сезон 7, серия 24, 1996)",
     "ru": "«Раньше я был в теме, а потом они поменяли, что значит быть в теме».",
     "why": "`used to be` — состояние в прошлом, которое резко контрастирует с настоящим."
    }
   ],
   "dialogue": {
    "intro": "Старые друзья Оливия и Сэм гуляют по району, где оба выросли.",
    "lines": [
     {
      "who": "Olivia",
      "en": "Whoa, look at this street! I barely recognize it.",
      "ru": "Ого, посмотри на эту улицу! Я её едва узнаю."
     },
     {
      "who": "Sam",
      "en": "Right? There **used to be** a tiny bakery right on that corner. Now it's a fancy gym.",
      "ru": "Правда? Прямо на том углу раньше была крошечная пекарня. А теперь модный спортзал."
     },
     {
      "who": "Olivia",
      "en": "Oh, I remember that place! We **used to buy** warm croissants there after school.",
      "ru": "О, я помню это место! Мы раньше покупали там тёплые круассаны после школы."
     },
     {
      "who": "Sam",
      "en": "Wait, **did you use to live** in that yellow building across the road?",
      "ru": "Подожди, ты раньше жила в том жёлтом доме через дорогу?"
     },
     {
      "who": "Olivia",
      "en": "No, my aunt did. I **used to spend** almost every weekend at her flat. What about you? You **used to hate** this neighbourhood!",
      "ru": "Нет, там жила моя тётя. Я раньше проводила у неё почти каждые выходные. А ты? Ты же раньше ненавидел этот район!"
     },
     {
      "who": "Sam",
      "en": "Come on, I **didn't use to hate** it — I was just bored as a teenager.",
      "ru": "Да ладно, я его не ненавидел — мне просто было скучно, когда я был подростком."
     },
     {
      "who": "Olivia",
      "en": "Actually, you **used to complain** that there was nothing to do here.",
      "ru": "Вообще-то ты раньше постоянно жаловался, что здесь нечем заняться."
     },
     {
      "who": "Sam",
      "en": "Well, I guess I grew up! Now I'd love a quiet neighbourhood. Hey, is that Mr. Brown's bookshop still open?",
      "ru": "Ну, видимо, я повзрослел! Сейчас я бы с радостью жил в тихом районе. Слушай, а книжный мистера Брауна всё ещё открыт?"
     },
     {
      "who": "Olivia",
      "en": "Yep! Some things never change. Let's go say hi.",
      "ru": "Ага! Кое-что никогда не меняется. Пойдём поздороваемся."
     }
    ]
   },
   "monologue": {
    "intro": "Интервью в подкасте о том, как удалёнка изменила жизнь.",
    "en": "My daily routine is completely different now compared to five years ago. Before I started working remotely, I **used to wake up** at 6:30 every single morning and spend two hours on the train. I **used to wear** a suit and tie every day — honestly, I don't even know where my ties are now! I **didn't use to cook** at home at all because I was always too tired in the evening, so I **used to order** takeaway almost four times a week. Now I have so much extra time. I work from my kitchen table, cook real meals, and go for a walk at lunch. I really can't imagine going back to my old schedule.",
    "ru": "Мой распорядок дня сейчас совершенно другой по сравнению с тем, что было пять лет назад. До того как я перешёл на удалёнку, я раньше просыпался в 6:30 каждое утро и тратил два часа на электричку. Я раньше каждый день носил костюм и галстук — честно, я сейчас даже не знаю, где мои галстуки! Я раньше вообще не готовил дома, потому что вечером всегда был слишком уставшим, поэтому заказывал еду на вынос почти четыре раза в неделю. Теперь у меня столько свободного времени. Я работаю за кухонным столом, готовлю нормальную еду и хожу гулять в обед. Я правда не представляю, как вернуться к старому графику."
   }
  }
 },
 {
  "id": "a2-04",
  "level": "A2",
  "title": "Неправильные глаголы: следующие 40 по частотности 🔄",
  "goal": "Уверенно использую ещё 40 частых неправильных глаголов",
  "match": [
   "неправильные глаголы A2",
   "irregular verbs",
   "таблица глаголов",
   "группы неправильных глаголов",
   "V2 и V3",
   "Неправильные глаголы: следующие 40 по частотности 🔄"
  ],
  "tags": [
   "irregular verbs",
   "past simple",
   "vocabulary",
   "tenses"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A1 ты уже освоил базовую двадцатку суперглаголов (*be, have, do, go, get, make, say, see, come, take, know, give, find, tell, eat, write* и компанию). Но стоит начать рассказывать живую историю — и сразу не хватает самых обычных слов: **подумал, принёс, купил, поймал, потратил, почувствовал, выбрал, сломал, забыл, заплатил, победил**."
   },
   {
    "type": "p",
    "text": "Зубрить алфавитный список от *arise* до *write* — верный способ уснуть на букве C. В этом уроке мы берём **40 самых частотных глаголов уровня A2** (по корпусам разговорной речи) и раскладываем их по **7 звуковым семьям**. Мозг обожает рифмы и шаблоны — так ты запомнишь их в три раза быстрее."
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Важный бонус (🔄):** мы сразу смотрим на **V2 (Past Simple)** и **V3 (третью форму)**. В Блоке 2 на тебя выйдет Present Perfect (`have/has + V3`), и тебе не придётся учить эти же 40 глаголов по второму кругу!"
   },
   {
    "type": "h",
    "text": "7 групп для быстрого запоминания (40 глаголов)"
   },
   {
    "type": "p",
    "text": "##### Группа 1. Семья `-ought / -aught` (5 глаголов)"
   },
   {
    "type": "p",
    "text": "Выглядят пугающе на письме, но все рифмуются на один звук **`/ɔːt/`** («от»):"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2 (Past)",
     "V3 (Participle)",
     "Произношение V2/V3",
     "Перевод"
    ],
    "rows": [
     [
      "**bring**",
      "brought",
      "brought",
      "`/brɔːt/`",
      "приносить"
     ],
     [
      "**think**",
      "thought",
      "thought",
      "`/θɔːt/`",
      "думать"
     ],
     [
      "**buy**",
      "bought",
      "bought",
      "`/bɔːt/`",
      "покупать"
     ],
     [
      "**catch**",
      "caught",
      "caught",
      "`/kɔːt/`",
      "ловить / успеть (на транспорт)"
     ],
     [
      "**teach**",
      "taught",
      "taught",
      "`/tɔːt/`",
      "учить (кого-то), преподавать"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "*Подсказка для письма:* если в V1 есть буква **a** (*c**a**tch, te**a**ch*) → пишем **-aught**. В остальных случаях (*bring, think, buy*) → **-ought**."
   },
   {
    "type": "p",
    "text": "##### Группа 2. «Упрямцы» — все три формы одинаковые (5 глаголов)"
   },
   {
    "type": "p",
    "text": "Ничего не меняется — ни в написании, ни в произношении. Главное — не прилепить к ним `-ed`!"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**put**",
      "put",
      "put",
      "класть, ставить"
     ],
     [
      "**cut**",
      "cut",
      "cut",
      "резать, сокращать"
     ],
     [
      "**cost**",
      "cost",
      "cost",
      "стоить"
     ],
     [
      "**hit**",
      "hit",
      "hit",
      "ударять, попадать"
     ],
     [
      "**hurt**",
      "hurt",
      "hurt",
      "причинять боль, болеть"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Группа 3. Короткие и чёткие с `-t` на конце (8 глаголов)"
   },
   {
    "type": "p",
    "text": "Долгая гласная сжимается или `d` превращается в звонкий ударный `t`:"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**feel**",
      "felt",
      "felt",
      "чувствовать"
     ],
     [
      "**keep**",
      "kept",
      "kept",
      "хранить, держать, продолжать"
     ],
     [
      "**leave**",
      "left",
      "left",
      "уходить, уезжать, оставлять"
     ],
     [
      "**mean**",
      "meant `/ment/`",
      "meant `/ment/`",
      "означать, иметь в виду"
     ],
     [
      "**send**",
      "sent",
      "sent",
      "отправлять"
     ],
     [
      "**spend**",
      "spent",
      "spent",
      "тратить (деньги/время)"
     ],
     [
      "**build**",
      "built `/bɪlt/`",
      "built `/bɪlt/`",
      "строить"
     ],
     [
      "**lose**",
      "lost",
      "lost",
      "терять, проигрывать"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Группа 4. Лесенка гласных `i → a → u` (5 глаголов)"
   },
   {
    "type": "p",
    "text": "Идеальная мелодия для запоминания вслух:"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**begin**",
      "began",
      "begun",
      "начинать(ся)"
     ],
     [
      "**drink**",
      "drank",
      "drunk",
      "пить"
     ],
     [
      "**ring**",
      "rang",
      "rung",
      "звонить"
     ],
     [
      "**sing**",
      "sang",
      "sung",
      "петь"
     ],
     [
      "**swim**",
      "swam",
      "swum",
      "плавать"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Группа 5. Семья `-ew / -own` (4 глагола)"
   },
   {
    "type": "p",
    "text": "В Past Simple все заканчиваются на **`/uː/`**, в V3 — на `-own` (или `-awn`):"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**fly**",
      "flew `/fluː/`",
      "flown",
      "летать"
     ],
     [
      "**grow**",
      "grew `/ɡruː/`",
      "grown",
      "расти, выращивать"
     ],
     [
      "**throw**",
      "threw `/θruː/`",
      "thrown",
      "бросать"
     ],
     [
      "**draw**",
      "drew `/druː/`",
      "drawn",
      "рисовать"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Группа 6. Семья «`-o-` в прошлом, `-en` в третьей» (6 глаголов)"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**break**",
      "broke",
      "broken",
      "ломать"
     ],
     [
      "**choose**",
      "chose `/tʃəʊz/`",
      "chosen",
      "выбирать"
     ],
     [
      "**speak**",
      "spoke",
      "spoken",
      "говорить"
     ],
     [
      "**steal**",
      "stole",
      "stolen",
      "красть"
     ],
     [
      "**wake**",
      "woke",
      "woken",
      "просыпаться, будить"
     ],
     [
      "**forget**",
      "forgot",
      "forgotten",
      "забывать"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Группа 7. Бытовые хиты (7 глаголов)"
   },
   {
    "type": "p",
    "text": "Те, без которых не проходит ни один день:"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "V3",
     "Перевод"
    ],
    "rows": [
     [
      "**pay**",
      "paid `/peɪd/`",
      "paid",
      "платить"
     ],
     [
      "**sell**",
      "sold",
      "sold",
      "продавать"
     ],
     [
      "**win**",
      "won `/wʌn/`",
      "won",
      "выигрывать"
     ],
     [
      "**hold**",
      "held",
      "held",
      "держать"
     ],
     [
      "**stand**",
      "stood `/stʊd/`",
      "stood",
      "стоять"
     ],
     [
      "**understand**",
      "understood",
      "understood",
      "понимать"
     ],
     [
      "**run**",
      "ran",
      "run",
      "бежать, управлять"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Как не путать близнецов и где подводит русская логика"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`bring` vs `take`:** `bring` — принести **сюда** (к говорящему: *He brought pizza to my party*), `take`",
      "ru": "унести **туда** (отсюда).",
      "audio": "a2-04-01.mp3"
     },
     {
      "en": "**`teach` vs `learn`:** по-русски и учитель «учит», и ученик «учит». В английском учитель — **teach → taught**, а ученик — **learn → learned/learnt**.",
      "audio": "a2-04-02.mp3"
     },
     {
      "en": "**`win` vs `earn`:** **win → won**",
      "ru": "выиграть в лотерею, в матче, приз. Зарплату не *win*, а *earn*!",
      "audio": "a2-04-03.mp3"
     },
     {
      "en": "**`cost` и `put`:** русскоязычный мозг так привык к `-ed`, что руки сами печатают ~~costed~~ и ~~putted~~. Помни про группу «упрямцев»!",
      "audio": "a2-04-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Формула-напоминалка для Past Simple:**",
     "➕ ==Подлежащее + V2== (*She **bought** a ticket.*)",
     "➖ ==Подлежащее + didn't + V1== (*She **didn't buy** a ticket.* — возвращаем первую форму!)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "❓ ==Did + подлежащее + V1?==",
      "note": "Did she **buy** a ticket?",
      "audio": "a2-04-05.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант:** несколько глаголов «гуляют» между правильными и неправильными. Например, `learn` (*learnt* чаще в BrE, *learned* в AmE) или `burn / dream / spell` (*dreamt / dreamed*). А вот в нашей сороковке все 40 глаголов **строго неправильные в обоих вариантах** — кроме пары нюансов произношения (например, `bought` в BrE звучит чуть более округло `/bɔːt/`, а в части США — ближе к `/bɑːt/`). И помни про **payed** — это частая опечатка даже у носителей, правильное написание строго **paid**!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __thought__ the meeting was at three, not two!",
      "ru": "Я думал, встреча в три, а не в два!",
      "audio": "a2-04-06.mp3"
     },
     {
      "en": "She __brought__ homemade cookies to the office.",
      "ru": "Она принесла в офис домашнее печенье.",
      "audio": "a2-04-07.mp3"
     },
     {
      "en": "We __caught__ the very last train home.",
      "ru": "Мы успели на самый последний поезд домой.",
      "audio": "a2-04-08.mp3"
     },
     {
      "en": "The jacket __cost__ a fortune, so I didn't buy it.",
      "ru": "Куртка стоила целое состояние, поэтому я её не купил.",
      "audio": "a2-04-09.mp3"
     },
     {
      "en": "He __spent__ the whole weekend fixing his car.",
      "ru": "Он провёл все выходные, чиня машину.",
      "audio": "a2-04-10.mp3"
     },
     {
      "en": "Sorry, I didn't __mean__ to wake you up — I __meant__ to text you. — *Прости, я не хотел тебя будить",
      "ru": "я собирался написать сообщение.*",
      "audio": "a2-04-11.mp3"
     },
     {
      "en": "Someone __stole__ my bike right outside the gym!",
      "ru": "Кто-то украл мой велосипед прямо у входа в спортзал!",
      "audio": "a2-04-12.mp3"
     },
     {
      "en": "We __chose__ the quiet table by the window.",
      "ru": "Мы выбрали тихий столик у окна.",
      "audio": "a2-04-13.mp3"
     },
     {
      "en": "My team __won__ the pub quiz last Friday.",
      "ru": "Моя команда выиграла паб-квиз в прошлую пятницу.",
      "audio": "a2-04-14.mp3"
     },
     {
      "en": "I __felt__ much better after a ten-hour sleep.",
      "ru": "Я почувствовал себя намного лучше после десятичасового сна.",
      "audio": "a2-04-15.mp3"
     },
     {
      "en": "She __flew__ to Madrid for a two-day conference.",
      "ru": "Она слетала в Мадрид на двухдневную конференцию.",
      "audio": "a2-04-16.mp3"
     },
     {
      "en": "He __understood__ every word, even though they __spoke__ really fast.",
      "ru": "Он понял каждое слово, хотя они говорили очень быстро.",
      "audio": "a2-04-17.mp3"
     },
     {
      "en": "I __forgot__ my charger at the hotel and __paid__ 30 euros for a new one.",
      "ru": "Я забыл зарядку в отеле и заплатил 30 евро за новую.",
      "audio": "a2-04-18.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "This ticket costed 200 euros",
      "good": "**This ticket cost 200 euros.**",
      "why": "`Cost` относится к группе «упрямцев»: все три формы одинаковые (`cost – cost – cost`)."
     },
     {
      "bad": "I didn't understood the joke",
      "good": "**I didn't understand the joke.**",
      "why": "После `didn't` глагол всегда возвращается в первую форму (`V1`), даже если он неправильный."
     },
     {
      "bad": "He teached me how to drive",
      "good": "**He taught me how to drive.**",
      "why": "`Teach` — неправильный глагол из группы `-aught` (`teach – taught – taught`)."
     },
     {
      "bad": "I payed by card",
      "good": "**I paid by card.**",
      "why": "Коварная орфография: `pay → paid` (как `say → said`), варианта *payed* для оплаты не существует."
     },
     {
      "bad": "She bringed her laptop to the café",
      "good": "**She brought her laptop to the café.**",
      "why": "`Bring` относится к группе `-ought` (`bring – brought – brought`)."
     },
     {
      "bad": "I choosed the blue shirt",
      "good": "**I chose the blue shirt.**",
      "why": "`Choose` теряет одну `o` в прошедшем времени (`choose – chose – chosen`)."
     },
     {
      "bad": "My team winned the match!",
      "good": "**My team won the match!**",
      "why": "`Win – won – won`, причём `won` читается точно так же, как цифра `one` (`/wʌn/`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-04-q01",
    "type": "choice",
    "tag": "irregular verbs",
    "options": [
     "bringed, thought, caught",
     "brought, thought, caught",
     "brought, thank, catched",
     "brang, thought, caught"
    ],
    "answer": 1,
    "prompt": "В какой строке **все три** глагола имеют правильную форму Past Simple (V2)?",
    "explain": "Все три глагола входят в группу `-ought / -aught`: `bring–brought`, `think–thought`, `catch–caught`."
   },
   {
    "id": "a2-04-q02",
    "type": "choice",
    "tag": "irregular verbs",
    "options": [
     "choosed / choosed",
     "choose / chosen",
     "chase / chased",
     "chose / chosen"
    ],
    "answer": 1,
    "prompt": "В цитате из фильма «Индиана Джонс» звучит фраза *\"He chose... poorly.\"* Какая начальная форма (V1) и третья форма (V3) у этого глагола?",
    "explain": "Глагол входит в группу `-o- / -en`: `choose – chose – chosen`."
   },
   {
    "id": "a2-04-q03",
    "type": "fill",
    "tag": "irregular verbs",
    "options": [
     "leaved",
     "left",
     "leave",
     "was leaving"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I was in a hurry, so I ___ my umbrella on the train.",
    "explain": "Прошедшая форма глагола `leave` («оставить») — `left`."
   },
   {
    "id": "a2-04-q04",
    "type": "fill",
    "tag": "irregular verbs",
    "options": [
     "spended",
     "spend",
     "spent",
     "were spend"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "We ___ too much money on souvenirs during our holiday.",
    "explain": "`spend` относится к группе на `-t`: `spend – spent – spent`."
   },
   {
    "id": "a2-04-q05",
    "type": "build",
    "tag": "irregular verbs",
    "prompt": "Собери предложение «Она принесла пирог и заплатила за кофе»",
    "tiles": [
     "paid",
     "a cake",
     "She",
     "for the coffee.",
     "brought",
     "and",
     "payed",
     "bringed"
    ],
    "extra": 2,
    "answer": "She brought a cake and paid for the coffee.",
    "explain": "Правильные формы Past Simple — `brought` (`bring`) и `paid` (`pay`)."
   },
   {
    "id": "a2-04-q06",
    "type": "build",
    "tag": "irregular verbs",
    "prompt": "Собери предложение «Он не понял мой вопрос»",
    "tiles": [
     "question.",
     "didn't",
     "He",
     "my",
     "understand",
     "understood"
    ],
    "extra": 1,
    "answer": "He didn't understand my question.",
    "explain": "После `didn't` всегда возвращается первая форма `understand`."
   },
   {
    "id": "a2-04-q07",
    "type": "fix",
    "tag": "irregular verbs",
    "prompt": "Найди ошибку",
    "text": "Last night I hurted my knee while I was running.",
    "answer": 3,
    "fixed": "Last night I hurt my knee while I was running.",
    "explain": "`hurt` не меняется в прошедшем времени (`hurt – hurt – hurt`)."
   },
   {
    "id": "a2-04-q08",
    "type": "type",
    "tag": "irregular verbs",
    "prompt": "Переведи на английский: «Кто-то украл мой телефон вчера.»",
    "answer": "Someone stole my phone yesterday.",
    "accept": [
     "Somebody stole my phone yesterday."
    ],
    "explain": "`steal` в Past Simple имеет форму `stole`."
   },
   {
    "id": "a2-04-q09",
    "type": "listen",
    "tag": "irregular verbs",
    "options": [
     "Я учил брата",
     "Брат учил меня",
     "Мы учились вместе с тренером",
     "Брат подумал, что я умею плавать"
    ],
    "answer": 1,
    "audio": "My brother taught me how to swim when I was six.",
    "prompt": "Кто кого учил плавать?",
    "explain": "`taught` — прошедшая форма `teach` («преподавать, учить кого-то»), не путай с `thought` («думал»)."
   },
   {
    "id": "a2-04-q10",
    "type": "dialog",
    "tag": "irregular verbs",
    "options": [
     "I waked up late and runned to the gate",
     "I woke up late and ran all the way to the gate",
     "I woke up late and run to the gate",
     "I was waking up late and ran"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Did you catch the 8 o'clock flight?"
     },
     {
      "who": "Sara",
      "en": "Barely! ___"
     },
     {
      "who": "Ben",
      "en": "Glad you made it!"
     }
    ],
    "explain": "Последовательные события в прошлом требуют форм V2 — `woke` (`wake`) и `ran` (`run`)."
   }
  ],
  "summary": {
   "text": "Учи неправильные глаголы не по алфавиту, а звуковыми семьями (`-ought/-aught`, «упрямцы» без изменений, `-t`, `i–a–u`, `-ew/-own`, `-o-/-en`). Помни: форма V2 работает только в утверждении Past Simple, а в отрицаниях и вопросах `did / didn't` всегда возвращает глагол в V1.",
   "example": {
    "en": "I thought I lost my keys, but I found them where I put them.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "He chose... poorly.",
     "src": "Рыцарь Грааля, «Индиана Джонс и последний крестовый поход» (1989)",
     "ru": "«Он выбрал... неудачно».",
     "why": "`chose` — V2 от `choose` (группа `-o- / -en`)."
    },
    {
     "en": "You thought we could be decent men in an indecent time!",
     "src": "Харви Дент, «Тёмный рыцарь» (2008)",
     "ru": "«Ты думал, мы сможем остаться порядочными людьми в непорядочное время!»",
     "why": "`thought` — V2 от `think` (группа `-ought`)."
    },
    {
     "en": "I had run for 3 years, 2 months, 14 days, and 16 hours.",
     "src": "Форрест Гамп, «Форрест Гамп» (1994)",
     "ru": "«Я пробежал три года, два месяца, четырнадцать дней и шестнадцать часов».",
     "why": "`run — ran — run`: здесь стоит третья форма `run` (после `had`), которая совпадает с первой. Простое прошедшее звучало бы как *I **ran** for 3 years…*"
    }
   ],
   "dialogue": {
    "intro": "Две подруги, Эмма и Хлоя, обсуждают неудачный онлайн-шопинг.",
    "lines": [
     {
      "who": "Emma",
      "en": "Chloe, remember that vintage coat I **bought** online last week?",
      "ru": "Хлоя, помнишь то винтажное пальто, которое я купила онлайн на прошлой неделе?"
     },
     {
      "who": "Chloe",
      "en": "Yeah! Did it finally arrive?",
      "ru": "Ага! Оно наконец приехало?"
     },
     {
      "who": "Emma",
      "en": "It arrived yesterday, and I **felt** so disappointed when I opened the box.",
      "ru": "Приехало вчера, и я почувствовала такое разочарование, когда открыла коробку."
     },
     {
      "who": "Chloe",
      "en": "Why? What happened?",
      "ru": "Почему? Что случилось?"
     },
     {
      "who": "Emma",
      "en": "First, I **chose** medium, right? Well, they **sent** me extra small! It barely **fit** my cat.",
      "ru": "Во-первых, я выбрала размер M, да? Ну так они прислали мне XS! Оно едва налезет на моего кота."
     },
     {
      "who": "Chloe",
      "en": "Oh no! How much did it cost?",
      "ru": "О нет! Сколько оно стоило?"
     },
     {
      "who": "Emma",
      "en": "It **cost** ninety pounds! And when I **spoke** to customer support, the guy **kept** telling me to check the size chart.",
      "ru": "Оно стоило девяносто фунтов! И когда я поговорила со службой поддержки, парень всё повторял, чтобы я проверила таблицу размеров."
     },
     {
      "who": "Chloe",
      "en": "Come on, that's ridiculous. Did you send it back?",
      "ru": "Да ладно, это абсурд. Ты отправила его обратно?"
     },
     {
      "who": "Emma",
      "en": "Yep, I **put** it straight back in the box and **paid** for express return. At least I **taught** myself a lesson — never buy coats at 2 am!",
      "ru": "Ага, положила прямо обратно в коробку и заплатила за срочный возврат. По крайней мере, я усвоила урок — никогда не покупать пальто в два часа ночи!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ на встрече с друзьями про поездку на выходные.",
    "en": "Last weekend was honestly chaotic, but fun. My friend Leo and I **flew** to Lisbon on Friday night. We **thought** we had plenty of time, so we **drank** coffee at the airport and almost missed boarding — we literally **ran** to the gate! On Saturday morning, I **woke** up early, **bought** fresh pastries, and we walked around the old town for hours. Somehow, Leo **lost** his sunglasses on the tram, and I **broke** my favourite mug that I **brought** from a local market. Still, we **spent** two amazing days by the ocean, **met** super friendly locals, and **understood** why everyone loves Portugal so much.",
    "ru": "Прошлые выходные были, честно говоря, хаотичными, но классными. Мы с другом Лео слетали в Лиссабон в пятницу вечером. Мы думали, что у нас полно времени, поэтому попили кофе в аэропорту и чуть не опоздали на посадку — мы буквально бежали к выходу! В субботу утром я проснулся пораньше, купил свежей выпечки, и мы часами гуляли по старому городу. Каким-то образом Лео потерял солнечные очки в трамвае, а я разбил свою любимую кружку, которую принёс с местного рынка. И всё же мы провели два потрясающих дня у океана, познакомились с суперприветливыми местными и поняли, почему все так любят Португалию."
   }
  }
 },
 {
  "id": "a2-05",
  "level": "A2",
  "title": "Рассказываем историю: связки и порядок событий",
  "goal": "Связно рассказываю историю: first, then, after that, in the end",
  "match": [
   "связки для рассказа",
   "time sequencers",
   "first then after that",
   "как рассказать историю",
   "suddenly in the end",
   "linking words",
   "Рассказываем историю: связки и порядок событий"
  ],
  "tags": [
   "linking words",
   "storytelling",
   "past simple",
   "past continuous"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Ты уже умеешь ставить глаголы в Past Simple и Past Continuous. Но послушай, как звучит история без слов-связок:"
   },
   {
    "type": "examples",
    "story": true,
    "items": [
     {
      "en": "*I woke up. I missed my bus. I called a taxi. It got stuck in traffic. I arrived late.*",
      "audio": "a2-05-01.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Это не рассказ, а телеграмма от робота. Добавим всего несколько коротких «переключателей» — и история оживает:"
   },
   {
    "type": "examples",
    "story": true,
    "items": [
     {
      "en": "***First**, I overslept and missed my bus. **Then** I called a taxi, **but** we got stuck in traffic. **Suddenly**, the driver knew a shortcut, **so** **in the end** I arrived just in time!*",
      "audio": "a2-05-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "На уровне A2 связки (**time sequencers** и базовые **connectors**) — это самый быстрый способ зазвучать связно и естественно: в разговоре с друзьями, в отзыве об отеле, в переписке с коллегами."
   },
   {
    "type": "h",
    "text": "Главный набор рассказчика: таблица связок"
   },
   {
    "type": "table",
    "head": [
     "Функция",
     "Английский",
     "Перевод и оттенок",
     "Позиция и запятая"
    ],
    "rows": [
     [
      "**Старт**",
      "**First** / **At first**",
      "Во-первых, сначала / Поначалу (с контрастом!)",
      "В начале фразы, обычно с запятой"
     ],
     [
      "**Следующий шаг**",
      "**Then** / **Next**",
      "Потом, затем / Далее",
      "В начале или после `and` (после `Then` запятая не обязательна)"
     ],
     [
      "**Через паузу**",
      "**After that** / **Later**",
      "После этого / Позже",
      "В начале фразы, с запятой"
     ],
     [
      "**Поворот сюжета**",
      "**Suddenly**",
      "Вдруг, внезапно",
      "В начале фразы (с запятой) или перед глаголом"
     ],
     [
      "**Финал**",
      "**Finally** / **In the end**",
      "Наконец-то / В конце концов (итог)",
      "В начале фразы, с запятой"
     ],
     [
      "**Причина**",
      "**because**",
      "потому что",
      "В середине (запятая обычно не нужна)"
     ],
     [
      "**Следствие**",
      "**so**",
      "поэтому, так что",
      "В середине, перед результатом (часто с запятой)"
     ],
     [
      "**Контраст**",
      "**but** / **although**",
      "но / хотя",
      "`but` в середине; `although` в начале или середине"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Тонкие пары, на которых спотыкаются почти все"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`First` vs `At first`",
      "ru": "огромная разница!**",
      "audio": "a2-05-03.mp3"
     },
     {
      "en": "**First**",
      "ru": "это шаг №1 в списке действий (за ним идут *then, after that, finally*).",
      "audio": "a2-05-04.mp3"
     },
     {
      "en": "__First__, we checked into the hotel. Then we went to the beach.",
      "ru": "Сначала мы заселились в отель. Потом пошли на пляж.",
      "audio": "a2-05-05.mp3"
     },
     {
      "en": "**At first**",
      "ru": "«поначалу (казалось так, но потом ситуация изменилась!)». Всегда намекает на **но**.",
      "audio": "a2-05-06.mp3"
     },
     {
      "en": "__At first__, I didn't like the job, but now I love it.",
      "ru": "Поначалу мне не нравилась эта работа, но теперь я её обожаю.",
      "audio": "a2-05-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Finally` vs `In the end` vs `At the end`**",
      "audio": "a2-05-08.mp3"
     },
     {
      "en": "**Finally**",
      "ru": "«наконец-то!» (последний шаг списка ИЛИ долгожданный момент после долгого ожидания).",
      "audio": "a2-05-09.mp3"
     },
     {
      "en": "We waited for two hours, and __finally__ the bus arrived.",
      "ru": "Мы ждали два часа, и наконец-то приехал автобус.",
      "audio": "a2-05-10.mp3"
     },
     {
      "en": "**In the end**",
      "ru": "«в конце концов, в итоге» (подводим финальный результат после трудностей или сомнений).",
      "audio": "a2-05-11.mp3"
     },
     {
      "en": "We couldn't decide where to eat, so __in the end__ we just ordered pizza.",
      "ru": "Мы не могли решить, где поесть, так что в итоге просто заказали пиццу.",
      "audio": "a2-05-12.mp3"
     },
     {
      "en": "**At the end (of…)** — «в самом конце чего-то» (физический или временной конец фильма, недели, улицы",
      "ru": "**почти всегда требует `of + что-то`**!).",
      "audio": "a2-05-13.mp3"
     },
     {
      "en": "__At the end of__ the movie, everyone was crying.",
      "ru": "В конце фильма все плакали.",
      "audio": "a2-05-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`After` vs `After that`**",
      "audio": "a2-05-15.mp3"
     },
     {
      "en": "**After**",
      "ru": "не может стоять само по себе с запятой! После него обязательно идёт слово или действие (*after dinner, after we left*).",
      "audio": "a2-05-16.mp3"
     },
     {
      "en": "**After that**",
      "ru": "самостоятельная связка «после этого».",
      "audio": "a2-05-17.mp3"
     },
     {
      "en": "*We had lunch. After, we went for a walk.*",
      "bad": true
     },
     {
      "en": "**We had lunch. __After that__, we went for a walk.**",
      "ru": "Мы пообедали. После этого пошли гулять.",
      "good": true,
      "audio": "a2-05-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`so` vs `because`",
      "ru": "причина и следствие**",
      "audio": "a2-05-19.mp3"
     },
     {
      "en": "`because` смотрит **назад**, на причину: *I stayed home **because** I was tired.*",
      "note": "Я остался дома, потому что устал.",
      "audio": "a2-05-20.mp3"
     },
     {
      "en": "`so` смотрит **вперёд**, на результат: *I was tired, **so** I stayed home.*",
      "note": "Я устал, поэтому остался дома.",
      "audio": "a2-05-21.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "p",
    "text": "В русском мы спокойно говорим: *«Хотя шёл дождь, но мы всё равно пошли гулять»* — то есть ставим **и «хотя», и «но»** в одном предложении. В английском это **грубая ошибка**: выбирай что-то одно — либо `although`, либо `but`, но не оба сразу!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Although it was raining, but we went for a walk.*",
      "bad": true
     },
     {
      "en": "**__Although__ it was raining, we went for a walk.**",
      "ru": "Хотя шёл дождь, мы пошли гулять.",
      "good": true,
      "audio": "a2-05-22.mp3"
     },
     {
      "en": "**It was raining, __but__ we went for a walk.**",
      "ru": "Шёл дождь, но мы пошли гулять.",
      "good": true,
      "audio": "a2-05-23.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "То же самое с «после» (*После мы пошли в кино*): по-русски «после» работает как наречие, а в английском нужно либо **after that**, либо **afterwards**."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в учебниках историю учат строить аккуратно: *First… Then… After that… Finally…*. В живом разговорном английском носители редко выстраивают все четыре слова подряд (это звучит как школьное сочинение) — они часто используют **So…** в самом начале рассказа (*\"So, yesterday I was on the train...\"*), чтобы привлечь внимание, а между действиями вставляют **and then** или разговорное **anyway** («короче говоря / в общем»), чтобы вернуть рассказ в основное русло."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__First__, I checked my pockets, and __then__ I searched my whole backpack.",
      "ru": "Сначала я проверил карманы, а потом обыскал весь рюкзак.",
      "audio": "a2-05-24.mp3"
     },
     {
      "en": "We were driving through the forest when, __suddenly__, a deer ran onto the road.",
      "ru": "Мы ехали через лес, как вдруг на дорогу выбежал олень.",
      "audio": "a2-05-25.mp3"
     },
     {
      "en": "__At first__, she seemed really strict, but she's actually very kind.",
      "ru": "Поначалу она казалась очень строгой, но на самом деле она очень добрая.",
      "audio": "a2-05-26.mp3"
     },
     {
      "en": "It started pouring, __so__ we ran into the nearest café.",
      "ru": "Полил ливень, поэтому мы забежали в ближайшее кафе.",
      "audio": "a2-05-27.mp3"
     },
     {
      "en": "He missed the deadline __because__ his laptop crashed.",
      "ru": "Он пропустил дедлайн, потому что у него сломался ноутбук.",
      "audio": "a2-05-28.mp3"
     },
     {
      "en": "__Although__ the hotel was cheap, the rooms were super clean.",
      "ru": "Хотя отель был дешёвым, номера были очень чистыми.",
      "audio": "a2-05-29.mp3"
     },
     {
      "en": "We tried three different restaurants, and __in the end__ we went home and cooked pasta.",
      "ru": "Мы попробовали три разных ресторана и в итоге пошли домой и сварили пасту.",
      "audio": "a2-05-30.mp3"
     },
     {
      "en": "__After that__, nobody mentioned the incident again.",
      "ru": "После этого никто больше не упоминал этот случай.",
      "audio": "a2-05-31.mp3"
     },
     {
      "en": "__Later__ that evening, he texted me to apologize.",
      "ru": "Позже тем же вечером он написал мне, чтобы извиниться.",
      "audio": "a2-05-32.mp3"
     },
     {
      "en": "__At the end of__ the concert, the singer jumped into the crowd.",
      "ru": "В конце концерта певец прыгнул в толпу.",
      "audio": "a2-05-33.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "We went to the museum. After, we had lunch",
      "good": "**We went to the museum. After that, we had lunch.**",
      "why": "`After` не бывает одиноким: нужно `after that` или `afterwards`."
     },
     {
      "bad": "Although I was tired, but I finished the book",
      "good": "**Although I was tired, I finished the book.**",
      "why": "Не ставь `although` и `but` в одном предложении — это русская калька «хотя…, но…»."
     },
     {
      "bad": "In the end of the film, they got married",
      "good": "**At the end of the film, they got married.**",
      "why": "«В конце чего-то» всегда `at the end of`, а `in the end` означает «в итоге» и не требует `of`."
     },
     {
      "bad": "At first, boil the water. Then add the pasta",
      "good": "**First, boil the water. Then add the pasta.**",
      "why": "Для шага №1 в инструкции или цепочке событий нужен `First`, а `At first` — это «поначалу (а потом изменилось)»."
     },
     {
      "bad": "I was hungry, because I ordered pizza",
      "good": "**I was hungry, so I ordered pizza.**",
      "why": "Не путай `because` (причина) и `so` (следствие)!"
     },
     {
      "bad": "Then we arrived at the airport, we checked in",
      "good": "**When we arrived at the airport, we checked in.**",
      "why": "`Then` значит «потом», а не «когда»! Не путай их в начале предложения."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-05-q01",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "Никакой, они всегда взаимозаменяемы",
     "`First` — первый шаг по порядку, `At first` — «поначалу», с намёком на изменение позже",
     "`First` — только в будущем, `At first` — в прошлом",
     "`At first` — это сленг"
    ],
    "answer": 1,
    "prompt": "В чём разница между `First` и `At first`?",
    "explain": "`At first` всегда противопоставляет начальное впечатление тому, что случилось дальше."
   },
   {
    "id": "a2-05-q02",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "Показывает причину событий",
     "Вводит ироничный контраст после цепи тяжёлых событий",
     "Задаёт условие в будущем",
     "Показывает два параллельных процесса"
    ],
    "answer": 1,
    "prompt": "В цитате из «Человека-паука: Через вселенные» (*\"…I buried Aunt May, my wife and I split up. But I handled it like a champion.\"*) какую роль играет союз `But`?",
    "explain": "`But` противопоставляет череду плохих событий и бравурную реакцию героя."
   },
   {
    "id": "a2-05-q03",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "After",
     "After that",
     "Because",
     "Although"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We watched a movie. ___, we walked home along the river.",
    "explain": "Перед запятой без существительного используется `After that` (или `Afterwards`), но не одинокое `After`."
   },
   {
    "id": "a2-05-q04",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "In",
     "At",
     "On",
     "For"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ the end of the trip, we didn't want to leave.",
    "explain": "Перед `of + существительное` («в конце поездки») всегда используется `at the end of`."
   },
   {
    "id": "a2-05-q05",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение «Хотя билеты были дорогими, мы пошли на концерт»",
    "tiles": [
     "expensive,",
     "we went",
     "Although",
     "to the concert.",
     "the tickets were",
     "but",
     "so"
    ],
    "extra": 2,
    "answer": "Although the tickets were expensive, we went to the concert.",
    "explain": "Если в начале стоит `Although`, союз `but` во второй части не добавляется."
   },
   {
    "id": "a2-05-q06",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение «Мы долго спорили, но в итоге согласились»",
    "tiles": [
     "we argued",
     "for a long time,",
     "in the end",
     "but",
     "we agreed.",
     "at the end"
    ],
    "extra": 1,
    "answer": "We argued for a long time, but in the end we agreed.",
    "explain": "«в итоге / в конце концов» без `of` передаётся выражением `in the end`."
   },
   {
    "id": "a2-05-q07",
    "type": "fix",
    "tag": "linking words",
    "prompt": "Найди ошибку",
    "text": "It was raining heavily, because we took a taxi.",
    "answer": 4,
    "fixed": "It was raining heavily, so we took a taxi.",
    "explain": "Такси — это результат дождя, а не его причина, поэтому нужен союз следствия `so`."
   },
   {
    "id": "a2-05-q08",
    "type": "type",
    "tag": "linking words",
    "prompt": "Переведи на английский: «Поначалу я боялся, но потом мне понравилось.»",
    "answer": "At first, I was scared, but then I liked it.",
    "accept": [
     "At first I was afraid, but then I enjoyed it."
    ],
    "explain": "Контраст «сначала было так, потом иначе» передаётся через `At first ... but then`."
   },
   {
    "id": "a2-05-q09",
    "type": "listen",
    "tag": "linking words",
    "options": [
     "Действие тянулось очень долго",
     "Событие произошло резко и неожиданно",
     "Это было последним действием вечера",
     "Это произошло по расписанию"
    ],
    "answer": 1,
    "audio": "Suddenly, the lights went out and everyone screamed.",
    "prompt": "Что добавляет слово `Suddenly`?",
    "explain": "`suddenly` («вдруг, внезапно») вводит неожиданный поворот сюжета."
   },
   {
    "id": "a2-05-q10",
    "type": "dialog",
    "tag": "linking words",
    "options": [
     "At first, we found a bright place near the park",
     "Finally, we found a bright place near the park",
     "After, we found a bright place near the park",
     "In the end of two months, we found it"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Sam",
      "en": "Did you find a good apartment?"
     },
     {
      "who": "Eva",
      "en": "It took us two months! ___"
     },
     {
      "who": "Sam",
      "en": "Awesome, congratulations!"
     }
    ],
    "explain": "`Finally` передаёт долгожданный финал после долгого поиска."
   }
  ],
  "summary": {
   "text": "Чтобы рассказ звучал живо, связывай события по шагам (`first → then → after that → finally / in the end`), добавляй неожиданные повороты через `suddenly` и не путай пары `first / at first`, `in the end / at the end of` и `so / because`. Никогда не ставь `although` и `but` в одном предложении.",
   "example": {
    "en": "At first, we got lost, but in the end we found the best café in town.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Oh, yeah. 'Ooh, aah,' that's how it always starts. Then later there's running and screaming.",
     "src": "Доктор Иэн Малкольм, «Парк юрского периода 2: Затерянный мир» (1997)",
     "ru": "«О да. „О-о, а-а“ — всё всегда так начинается. А потом позже начинаются беготня и крики».",
     "why": "`Then later` — разговорная связка перехода ко второму, менее радужному этапу событий."
    },
    {
     "en": "…I buried Aunt May, my wife and I split up. But I handled it like a champion.",
     "src": "Питер Б. Паркер, «Человек-паук: Через вселенные» (2018)",
     "ru": "«…я похоронил тётю Мэй, мы с женой расстались. Но я справился с этим как чемпион».",
     "why": "цепочка прошлых событий в Past Simple + `But` для резкого ироничного контраста."
    },
    {
     "en": "So I ran to the end of the road. And when I got there, I thought maybe I'd run to the end of town.",
     "src": "Форрест Гамп, «Форрест Гамп» (1994)",
     "ru": "«Поэтому я добежал до конца дороги. А когда добрался туда, подумал, что, может, добегу до конца города».",
     "why": "`So` задаёт следствие, а `And when` связывает одно событие со следующим шагом истории."
    }
   ],
   "dialogue": {
    "intro": "Ник и Тара болтают за ужином. Ник рассказывает, как вчера застрял в лифте.",
    "lines": [
     {
      "who": "Tara",
      "en": "Wait, you were stuck in an elevator?! Tell me everything!",
      "ru": "Подожди, ты застрял в лифте?! Рассказывай всё!"
     },
     {
      "who": "Nick",
      "en": "**So**, yesterday evening I was carrying two heavy bags of groceries up to my flat. **First**, the elevator made a really weird clicking noise.",
      "ru": "В общем, вчера вечером я тащил два тяжёлых пакета с продуктами к себе в квартиру. Сначала лифт издал очень странный щёлкающий звук."
     },
     {
      "who": "Tara",
      "en": "Uh-oh.",
      "ru": "Ой-ой."
     },
     {
      "who": "Nick",
      "en": "**Then**, right between the fourth and fifth floors, it **suddenly** stopped and the lights flickered!",
      "ru": "Потом, прямо между четвёртым и пятым этажами, он внезапно остановился, и свет замигал!"
     },
     {
      "who": "Tara",
      "en": "No way! Were you terrified?",
      "ru": "Да ладно! Ты был в ужасе?"
     },
     {
      "who": "Nick",
      "en": "**At first**, yes! I pressed the emergency button, **but** nobody answered for like two minutes.",
      "ru": "Поначалу да! Я нажал кнопку вызова диспетчера, но никто не отвечал минуты две."
     },
     {
      "who": "Tara",
      "en": "What did you do **after that**?",
      "ru": "И что ты делал после этого?"
     },
     {
      "who": "Nick",
      "en": "Well, I had zero signal on my phone, **so** I couldn't call anyone. **Although** I tried to stay calm, I was starting to get really hot in there.",
      "ru": "Ну, связи на телефоне вообще не было, поэтому я никому не мог позвонить. Хотя я старался сохранять спокойствие, там начинало становиться очень жарко."
     },
     {
      "who": "Tara",
      "en": "How long were you stuck?",
      "ru": "Сколько ты там просидел?"
     },
     {
      "who": "Nick",
      "en": "About twenty minutes. **Finally**, a technician's voice came through the speaker, and five minutes **later** the doors opened. **In the end**, my ice cream completely melted, **because** of the heat — that was the real tragedy!",
      "ru": "Около двадцати минут. Наконец из динамика послышался голос техника, а через пять минут двери открылись. В итоге моё мороженое полностью растаяло из-за жары — вот где настоящая трагедия!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в подкасте о том, как ведущая впервые выступила на конференции.",
    "en": "I'll never forget my first public talk in English. **At first**, I was sure I was going to faint on stage. **First**, my slides wouldn't open, **so** I had to stand there smiling awkwardly for a whole minute. **Then**, the microphone started making a loud feedback sound! **Although** my hands were shaking, I made a quick joke about technology, and **suddenly** the whole room laughed. **After that**, everything felt much easier. I forgot about my notes and just spoke naturally. **At the end of** the talk, people asked great questions, and **in the end**, it became one of the best moments of my career.",
    "ru": "Я никогда не забуду своё первое публичное выступление на английском. Поначалу я была уверена, что упаду в обморок прямо на сцене. Сначала мои слайды не открывались, поэтому мне пришлось стоять там и неловко улыбаться целую минуту. Потом микрофон начал громко фонить! Хотя у меня тряслись руки, я быстро пошутила про технологии, и вдруг весь зал засмеялся. После этого всё пошло гораздо легче. Я забыла про шпаргалки и просто говорила естественно. В конце выступления люди задавали отличные вопросы, и в итоге это стало одним из лучших моментов в моей карьере."
   }
  }
 },
 {
  "id": "a2-06",
  "level": "A2",
  "title": "Вопросы в прошлом без ошибок: Subject vs Object Questions",
  "goal": "Задаю вопросы о прошлом к подлежащему и к дополнению",
  "match": [
   "вопросы в прошлом",
   "subject and object questions",
   "вопрос к подлежащему",
   "What happened",
   "How long ago",
   "who did vs who",
   "Вопросы в прошлом без ошибок: Subject vs Object Questions"
  ],
  "tags": [
   "questions",
   "past simple",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Ты знаешь, как спросить *Did you see him?* или *Where did you go?* — это база из A1. Но как только доходит до вопросов со словами **Who** и **What** (*«Кто это сделал?», «Кому ты звонил?», «Что случилось?»*), даже у уверенных учеников начинается паника: ставить `did` или нет?!"
   },
   {
    "type": "p",
    "text": "А ещё постоянно нужно спросить, **как давно** что-то было (*How long ago…?*) и **кто именно** был виновником или автором (*Who wrote this? Who called you?*). В этом уроке мы раз и навсегда разберём механику вопросов в прошлом так, чтобы ты собирал их на автомате."
   },
   {
    "type": "h",
    "text": "Главный секрет: вопрос к объекту vs вопрос к подлежащему"
   },
   {
    "type": "p",
    "text": "Представь простую сцену: **Tom called Anna.** (*Том позвонил Анне.*)"
   },
   {
    "type": "p",
    "text": "В этом предложении есть два участника:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Tom**",
      "ru": "подлежащее (**subject**, тот, кто *совершил* действие).",
      "audio": "a2-06-01.mp3"
     },
     {
      "en": "**Anna**",
      "ru": "дополнение (**object**, тот, *на кого* направлено действие).",
      "audio": "a2-06-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Теперь зададим два вопроса с `Who`:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вопрос к дополнению (Object question)** — мы **знаем**, кто звонил (Том), но не знаем **кому**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Wh-слово + did + подлежащее + V1?==",
      "audio": "a2-06-03.mp3"
     },
     {
      "en": "**Who __did Tom call__?**",
      "ru": "*Кому позвонил Том?* → Anna.",
      "audio": "a2-06-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вопрос к подлежащему (Subject question)** — мы **НЕ знаем**, кто совершил действие! Слово `Who` (или `What`) само занимает место подлежащего."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Who / What + V2?==",
      "note": "*без `did`!*",
      "audio": "a2-06-05.mp3"
     },
     {
      "en": "**Who __called__ Anna?**",
      "ru": "*Кто позвонил Анне?* → Tom.",
      "audio": "a2-06-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Посмотри на них рядом — это сразу расставит всё по местам:"
   },
   {
    "type": "table",
    "head": [
     "Тип вопроса",
     "Что неизвестно?",
     "Нужен ли `did`?",
     "Форма глагола",
     "Пример"
    ],
    "rows": [
     [
      "**Object question**",
      "Кому / что / где / когда / почему",
      "**Да (`did`)**",
      "**V1**",
      "Who **did** you **meet**? / What **did** she **buy**?"
     ],
     [
      "**Subject question**",
      "Кто / что совершил действие",
      "**Нет!**",
      "**V2**",
      "Who **met** you? / What **happened**?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Простой тест на 2 секунды:** посмотри, есть ли в твоём вопросе **подлежащее** (*I, you, Tom, she, they*) **после** вопросительного слова?"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Есть (*Кто **ты** встретил?* / *Что **она** сказала?*) → нужен **`did` + V1**: *Who did **you** meet? What did **she** say?*",
     "Нет (*Кто звонил?* / *Что случилось?*) → **`did` запрещён, ставим V2**: *Who called? What happened?*"
    ]
   },
   {
    "type": "h",
    "text": "`What happened?` и другие хиты без `did`"
   },
   {
    "type": "p",
    "text": "Фраза **What happened?** (*Что случилось?*) — королева вопросов к подлежащему. Слово `What` здесь и есть подлежащее, поэтому сказать ~~What did happen?~~ — одна из самых частых ошибок."
   },
   {
    "type": "p",
    "text": "То же правило работает с **Which + существительное** и **How many + существительное**, если они спрашивают про деятеля:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Which team __won__** the match?",
      "ru": "*Какая команда выиграла матч?* (без `did`, потому что `which team` = кто выиграл)",
      "audio": "a2-06-07.mp3"
     },
     {
      "en": "**Which team __did you support__**?",
      "ru": "*За какую команду ты болел?* (с `did`, потому что есть подлежащее `you`)",
      "audio": "a2-06-08.mp3"
     },
     {
      "en": "**How many people __came__** to the party?",
      "ru": "*Сколько человек пришло на вечеринку?* (без `did`)",
      "audio": "a2-06-09.mp3"
     },
     {
      "en": "**How many people __did you invite__**?",
      "ru": "*Сколько человек ты пригласил?* (с `did`)",
      "audio": "a2-06-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Вопросы с предлогом в конце и `How long ago…?`"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Предлог в английском вопросе уезжает в самый конец!**"
    ]
   },
   {
    "type": "p",
    "text": "В русском мы начинаем с предлога (*«С кем ты говорил?», «О чём вы спорили?»*). В живом английском предлог почти всегда стоит **в хвосте**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Who** did you talk **__to__**?",
      "ru": "С кем ты разговаривал?",
      "audio": "a2-06-11.mp3"
     },
     {
      "en": "**What** did you argue **__about__**?",
      "ru": "О чём вы спорили?",
      "audio": "a2-06-12.mp3"
     },
     {
      "en": "**Where** did you get this jacket **__from__**?",
      "ru": "Откуда у тебя эта куртка?",
      "audio": "a2-06-13.mp3"
     },
     {
      "en": "**Who** did you go to Italy **__with__**?",
      "ru": "С кем ты ездил в Италию?",
      "audio": "a2-06-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`How long ago…?`",
      "ru": "«Как давно…?»**",
      "audio": "a2-06-15.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Чтобы спросить, сколько времени прошло с момента события в прошлом, англичане не говорят ~~How long before~~ — они используют формулу:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==How long ago + did + подлежащее + V1?==",
      "audio": "a2-06-16.mp3"
     },
     {
      "en": "**How long ago** __did you move__ to Berlin? — *Как давно ты переехал в Берлин?* — Two years ago.",
      "audio": "a2-06-17.mp3"
     },
     {
      "en": "**How long ago** __did they break up__? — *Как давно они расстались?* — About six months ago.",
      "audio": "a2-06-18.mp3"
     },
     {
      "en": "**How long ago** __was__ that?",
      "ru": "*Как давно это было?* (С глаголом `be` `did` никогда не нужен!)",
      "audio": "a2-06-19.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Падежи против порядка слов.** В русском «Кто видел Тома?» и «Кого видел Том?» различаются окончаниями слов (*кто / кого*). В английском слово **Who** одинаковое для обоих случаев! Единственный способ показать разницу — наличие или отсутствие `did`:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Who __saw__ Tom?**",
      "note": "Кто видел Тома?",
      "audio": "a2-06-20.mp3"
     },
     {
      "en": "**Who __did Tom see__?**",
      "note": "Кого видел Том?",
      "audio": "a2-06-21.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Ловушка `was/were` + `did`.** Если в вопросе нет обычного действия, а есть состояние/место/возраст (`was/were`), `did` категорически запрещён!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Did you were at home?* → ✅ **__Were__ you at home?**",
      "note": "Ты был дома?",
      "bad": true
     },
     {
      "en": "*Why did she was angry?* → ✅ **Why __was__ she angry?**",
      "note": "Почему она злилась?",
      "bad": true
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в строгой письменной речи ты можешь встретить **Whom** (*Whom did you call?* / *With whom did you go?*). В современном разговорном английском (и британском, и американском) `whom` почти вымер — в 99% случаев носители говорят **Who did you call?** и **Who did you go with?**. А ещё ради сильного эмоционального акцента носители иногда всё-таки вставляют ударное `did` в вопрос к подлежащему — *\"Wait, what DID happen?!\"* («Погоди, да что же ТАКИ случилось?!»). Но это именно редкий эмоциональный приём, а базовой нормой остаётся **What happened?**."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Who __broke__** my favourite mug?",
      "ru": "Кто разбил мою любимую кружку?",
      "audio": "a2-06-22.mp3"
     },
     {
      "en": "**Who __did you tell__** about the surprise party?",
      "ru": "Кому ты рассказал про вечеринку-сюрприз?",
      "audio": "a2-06-23.mp3"
     },
     {
      "en": "**What __caused__** the delay?",
      "ru": "Что вызвало задержку?",
      "audio": "a2-06-24.mp3"
     },
     {
      "en": "**What __did you do__** with my keys?",
      "ru": "Что ты сделал с моими ключами?",
      "audio": "a2-06-25.mp3"
     },
     {
      "en": "**Who __sent__** you those flowers?",
      "ru": "Кто прислал тебе эти цветы?",
      "audio": "a2-06-26.mp3"
     },
     {
      "en": "**Who __did you send__** that email **__to__**?",
      "ru": "Кому ты отправил то письмо?",
      "audio": "a2-06-27.mp3"
     },
     {
      "en": "**How long ago __did you graduate__** from university?",
      "ru": "Как давно ты окончил университет?",
      "audio": "a2-06-28.mp3"
     },
     {
      "en": "**What __made__** you change your mind?",
      "ru": "Что заставило тебя передумать?",
      "audio": "a2-06-29.mp3"
     },
     {
      "en": "**Whose phone __rang__** during the exam?",
      "ru": "Чей телефон зазвонил во время экзамена?",
      "audio": "a2-06-30.mp3"
     },
     {
      "en": "**Who __paid__** for the taxi last night?",
      "ru": "Кто заплатил за такси вчера вечером?",
      "audio": "a2-06-31.mp3"
     },
     {
      "en": "**What __were__** you thinking about? — *О чём ты думал?* (Past Continuous",
      "ru": "без `did`!)",
      "audio": "a2-06-32.mp3"
     },
     {
      "en": "**How many emails __did you get__** this morning?",
      "ru": "Сколько писем ты получил сегодня утром?",
      "audio": "a2-06-33.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "What did happen yesterday?",
      "good": "**What happened yesterday?**",
      "why": "Это вопрос к подлежащему (`What` = деятель), поэтому `did` не нужен, глагол ставится в V2."
     },
     {
      "bad": "Who did break the window?",
      "good": "**Who broke the window?**",
      "why": "Мы не знаем, кто разбил, подлежащего после `Who` нет → без `did`, сразу V2."
     },
     {
      "bad": "Who you called last night?",
      "good": "**Who did you call last night?**",
      "why": "Здесь есть подлежащее `you` (вопрос к дополнению), поэтому `did` обязателен!"
     },
     {
      "bad": "With who did you go to the concert?",
      "good": "**Who did you go to the concert with?**",
      "why": "В естественном английском предлог ставится в конце вопроса."
     },
     {
      "bad": "How long before did you buy this car?",
      "good": "**How long ago did you buy this car?**",
      "why": "«Как давно» в прошлом — это всегда `How long ago`, а не `How long before`."
     },
     {
      "bad": "Did you were tired after work?",
      "good": "**Were you tired after work?**",
      "why": "Глагол `be` (`was/were`) сам строит вопросы и никогда не дружит с `did`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-06-q01",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Кому ты написал вчера?",
     "Что она купила в магазине?",
     "Кто написал это письмо?",
     "Когда он приехал?"
    ],
    "answer": 2,
    "prompt": "В каком вопросе **НЕ нужен** вспомогательный глагол `did`?",
    "explain": "«Кто написал?» — вопрос к подлежащему (неизвестен сам деятель), поэтому он строится как `Who + V2` (`Who wrote this email?`)."
   },
   {
    "id": "a2-06-q02",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Потому что `invent` — неправильный глагол",
     "Потому что `Who` здесь подлежащее, и это subject question",
     "Потому что в викторинах опускают `did`",
     "Потому что действие ещё не закончилось"
    ],
    "answer": 1,
    "prompt": "В цитате из фильма «Миллионер из трущоб» (*\"Who invented the revolver?\"*) почему глагол стоит в форме `invented`, а не `did invent`?",
    "explain": "В вопросе к подлежащему вспомогательный глагол `did` не используется, смысловой глагол берёт форму V2."
   },
   {
    "id": "a2-06-q03",
    "type": "fill",
    "tag": "questions",
    "options": [
     "Who did",
     "Who",
     "Whom did",
     "What did"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ told you about our secret plan?",
    "explain": "Вопрос к подлежащему («кто рассказал?»), глагол уже стоит в V2 (`told`), поэтому `did` лишний."
   },
   {
    "id": "a2-06-q04",
    "type": "fill",
    "tag": "questions",
    "options": [
     "before",
     "ago",
     "since",
     "past"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "How long ___ did you start learning English?",
    "explain": "Устойчивая вопросительная фраза «как давно в прошлом» — `How long ago + did + S + V1`."
   },
   {
    "id": "a2-06-q05",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери вопрос «С кем ты вчера ужинал?»",
    "tiles": [
     "have dinner",
     "Who",
     "did",
     "with",
     "you",
     "yesterday?",
     "had"
    ],
    "extra": 1,
    "answer": "Who did you have dinner with yesterday?",
    "explain": "Вопрос к дополнению с `did + V1`, а предлог `with` уходит в конец смысловой группы."
   },
   {
    "id": "a2-06-q06",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери вопрос «Что случилось на встрече?»",
    "tiles": [
     "at the meeting?",
     "happened",
     "What",
     "did",
     "happen"
    ],
    "extra": 2,
    "answer": "What happened at the meeting?",
    "explain": "`What` — подлежащее, поэтому `did` не ставится, а глагол остаётся в V2."
   },
   {
    "id": "a2-06-q07",
    "type": "type",
    "tag": "questions",
    "prompt": "Исправь предложение: «Who did give you my phone number?»",
    "answer": "Who gave you my phone number?",
    "accept": [],
    "explain": "Спрашиваем про того, кто совершил действие (подлежащее), поэтому `did` убираем и ставим V2 `gave`.",
    "wasFix": true
   },
   {
    "id": "a2-06-q08",
    "type": "type",
    "tag": "questions",
    "prompt": "Переведи на английский: «Кто выиграл вчерашнюю игру?»",
    "answer": "Who won yesterday's game?",
    "accept": [
     "Who won the game yesterday?"
    ],
    "explain": "Вопрос к подлежащему — `Who + V2` (`won`), без `did`."
   },
   {
    "id": "a2-06-q09",
    "type": "listen",
    "tag": "questions",
    "options": [
     "Кто пригласил Кейт на свадьбу?",
     "Кого Кейт пригласила на свадьбу?",
     "Была ли Кейт на свадьбе?",
     "Когда Кейт позвала гостей?"
    ],
    "answer": 1,
    "audio": "Who did Kate invite to the wedding?",
    "prompt": "О чём спрашивают в этой фразе?",
    "explain": "После `Who` стоит `did + Kate`, значит, Кейт — подлежащее (она приглашала), а вопрос о гостях."
   },
   {
    "id": "a2-06-q10",
    "type": "dialog",
    "tag": "questions",
    "options": [
     "What did happen?",
     "What happened?",
     "Who did it happened?",
     "How did happen?"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Oh no, the Wi-Fi is down again!"
     },
     {
      "who": "Maya",
      "en": "___"
     },
     {
      "who": "Ben",
      "en": "I don't know, the router just turned red."
     }
    ],
    "explain": "«Что случилось?» — вопрос к подлежащему, всегда без `did` (`What happened?`)."
   }
  ],
  "summary": {
   "text": "Если после `Who / What` есть своё подлежащее («кого *ты* видел?»), используй `did + V1` и убирай предлог в конец вопроса. Если `Who / What` само является подлежащим («кто видел?», «что случилось?»), `did` запрещён — сразу ставь форму V2.",
   "example": {
    "en": "Who called you last night, and what did you talk about?",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Harry, did you put your name in the Goblet of Fire?",
     "src": "Альбус Дамблдор, «Гарри Поттер и Кубок огня» (2005)",
     "ru": "«Гарри, ты бросал своё имя в Кубок огня?»",
     "why": "общий вопрос в Past Simple (`did + you + V1`), глагол `put` остаётся в базовой форме."
    },
    {
     "en": "So how did we end up here?",
     "src": "Доминик Кобб, «Начало» (2010)",
     "ru": "«Итак, как мы здесь оказались?»",
     "why": "специальный вопрос с подлежащим `we` (`Wh-слово + did + we + V1`)."
    },
    {
     "en": "Who invented the revolver?",
     "src": "Прем Кумар, «Миллионер из трущоб» (2008)",
     "ru": "«Кто изобрёл револьвер?»",
     "why": "идеальный вопрос к подлежащему (subject question) — `Who + V2` (`invented`), без `did`."
    }
   ],
   "dialogue": {
    "intro": "Клэр и её младший брат Макс выясняют, откуда вмятина на семейной машине.",
    "lines": [
     {
      "who": "Claire",
      "en": "Max! Come outside for a second. **What happened** to Mom's car?!",
      "ru": "Макс! Выйди на секунду. Что случилось с маминой машиной?!"
     },
     {
      "who": "Max",
      "en": "Wait, what? Is there a scratch?",
      "ru": "Погоди, что? Там царапина?"
     },
     {
      "who": "Claire",
      "en": "A scratch?! The whole bumper is dented! **Who drove** it last night?",
      "ru": "Царапина?! Весь бампер помят! Кто на ней ездил вчера вечером?"
     },
     {
      "who": "Max",
      "en": "Not me! Wait — **how long ago did you check** the garage?",
      "ru": "Не я! Подожди — как давно ты проверяла гараж?"
     },
     {
      "who": "Claire",
      "en": "Five minutes ago! **Who did you lend** the keys **to**?",
      "ru": "Пять минут назад! Кому ты дал ключи?"
     },
     {
      "who": "Max",
      "en": "Nobody! Actually, I wasn't even home. **Who told** you it was me?",
      "ru": "Никому! Вообще-то меня даже дома не было. Кто тебе сказал, что это я?"
     },
     {
      "who": "Claire",
      "en": "Well, you're the only one who parks like a stunt driver! Wait... **where did Dad go** this morning?",
      "ru": "Ну, ты единственный, кто паркуется как каскадёр! Постой... куда папа поехал сегодня утром?"
     },
     {
      "who": "Max",
      "en": "Oh! He went to the hardware store. And he took Mom's car because his wouldn't start.",
      "ru": "О! Он поехал в строительный магазин. И взял мамину машину, потому что его не завелась."
     },
     {
      "who": "Claire",
      "en": "Seriously? **What did he say** before he left?",
      "ru": "Серьёзно? Что он сказал перед уходом?"
     },
     {
      "who": "Max",
      "en": "He said, \"Don't tell your mother, I'll fix the bumper this afternoon.\"",
      "ru": "Он сказал: «Не говорите маме, я починю бампер сегодня днём»."
     },
     {
      "who": "Claire",
      "en": "Haha! Okay, sorry for blaming you. Let's go make coffee before Mom gets home.",
      "ru": "Ха-ха! Ладно, прости, что обвинила тебя. Пошли варить кофе, пока мама не вернулась."
     }
    ]
   },
   "monologue": {
    "intro": "Ведущий подкаста рассказывает о своём самом провальном первом собеседовании.",
    "en": "Have you ever left an interview and thought, **\"What just happened?\"** That was me five years ago. I applied for a junior designer role, and the manager asked the toughest questions. First, she asked, **\"How long ago did you start designing?\"** Easy enough. Then she looked at my portfolio and asked, **\"Who designed this logo — you or a teammate?\"** I panicked and gave a weird two-minute answer. After that, she asked, **\"What inspired your latest project?\"** and my mind went completely blank! When I got home, my roommate asked, **\"Who did you talk to?\"** and **\"How did it go?\"** Honestly, I thought I failed — so imagine my shock when they called me the next day with a job offer!",
    "ru": "У вас когда-нибудь было так, что вы выходите с собеседования и думаете: «Что сейчас вообще произошло?» Это был я пять лет назад. Я подавался на позицию младшего дизайнера, и менеджер задавала самые жёсткие вопросы. Сначала она спросила: «Как давно вы начали заниматься дизайном?» Довольно просто. Потом посмотрела на моё портфолио и спросила: «Кто разработал этот логотип — вы или коллега?» Я запаниковал и выдал странный двухминутный ответ. После этого она спросила: «Что вдохновило ваш последний проект?» — и у меня в голове стало абсолютно пусто! Когда я вернулся домой, сосед спросил: «С кем ты разговаривал?» и «Как всё прошло?» Честно, я думал, что провалился — представьте мой шок, когда на следующий день они позвонили мне с оффером!"
   }
  }
 },
 {
  "id": "a2-07",
  "level": "A2",
  "title": "Present Perfect: форма и жизненный опыт",
  "goal": "Рассказываю о жизненном опыте: Have you ever…?",
  "match": [
   "Present Perfect",
   "настоящее совершенное",
   "have done",
   "опыт в жизни",
   "Have you ever",
   "ever и never",
   "Present Perfect: форма и жизненный опыт"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "word order",
   "irregular verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Познакомься с главным «боссом» уровня A2 — временем **Present Perfect**. Оно пугает русскоязычных только по одной причине: в русском языке его нет. Мы говорим в прошедшем: *«Я был в Японии»*, *«Я никогда не пробовал устриц»*, *«Ты когда-нибудь прыгал с парашютом?»*"
   },
   {
    "type": "p",
    "text": "Но прислушайся, о чём на самом деле все эти фразы. Тебе **не важно**, в каком году и в какой вторник это было. Тебе важно, **есть ли этот опыт в твоём «багаже» прямо сейчас**. Английский мозг делит прошлое на два ящика:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Закрытый архив с датой» (*вчера, в 2019-м, прошлым летом*) → **Past Simple**."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Опыт и результат, которые со мной **сейчас**, без точной даты» → **Present Perfect**."
    ]
   },
   {
    "type": "p",
    "text": "Не зря слово **Present** («настоящее») стоит в его названии первым: это время всегда держит одной рукой прошлое, а другой — настоящий момент."
   },
   {
    "type": "h",
    "text": "Как это устроено: механика и формулы"
   },
   {
    "type": "p",
    "text": "Для сборки Present Perfect нужны два кирпичика: вспомогательный глагол **`have / has`** и **третья форма глагола (`V3`, Past Participle)**."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "У **правильных** глаголов `V3` совпадает с `V2` — просто добавляем **`-ed`**: *work → worked*, *visit → visited*, *try → tried*."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "У **неправильных** глаголов берём третий столбик таблицы (мы не зря учили его в Уроке 4!): *be → been*, *see → seen*, *eat → eaten*, *do → done*, *go → gone*, *have → had*."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ **Утверждение:** Подлежащее + have / has + V3"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➖ **Отрицание:** Подлежащее + haven't / hasn't + V3"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "❓ **Вопрос:** (Wh-слово) + Have / Has + подлежащее + V3?"
    ]
   },
   {
    "type": "table",
    "head": [
     "Лицо",
     "Утверждение ➕",
     "Сокращение (речь)",
     "Отрицание ➖",
     "Вопрос ❓"
    ],
    "rows": [
     [
      "I / you / we / they",
      "**have** tried",
      "**'ve** tried",
      "**haven't** tried",
      "**Have** you tried…?"
     ],
     [
      "he / she / it",
      "**has** tried",
      "**'s** tried",
      "**hasn't** tried",
      "**Has** she tried…?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Краткие ответы строятся строго через `have / has` — `V3` не повторяем:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Have you ever met a celebrity?* — **Yes, I have.** / **No, I haven't.** (*Ты когда-нибудь встречал знаменитость?",
      "ru": "Да. / Нет.*)",
      "audio": "a2-07-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Has Tom seen this film?* — **Yes, he has.** / **No, he hasn't.** (*Том видел этот фильм?",
      "ru": "Да. / Нет.*)",
      "audio": "a2-07-02.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Осторожно с сокращением `'s`!** В английском `He's` может означать и **He is**, и **He has**. Различить их элементарно — смотри на следующее слово:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He's **working*** (V-ing) / *He's **tired*** (прилагательное) → это **He is**.",
      "audio": "a2-07-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He's **finished*** (V3) / *He's **never been*** (`never` + V3) → это **He has**.",
      "audio": "a2-07-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Жизненный опыт: слова-помощники `ever`, `never`, `before`, `twice`"
   },
   {
    "type": "p",
    "text": "Когда мы говорим о жизненном опыте (от рождения до этой секунды), с Present Perfect идеально дружат четыре маркера:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`ever`**",
      "ru": "живёт в **вопросах** и стоит **прямо перед `V3`**.",
      "note": "«когда-либо, когда-нибудь»",
      "audio": "a2-07-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you **ever** eaten Thai street food?",
      "ru": "Ты когда-нибудь ел тайскую уличную еду?",
      "audio": "a2-07-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Has she **ever** worked abroad?",
      "ru": "Она когда-нибудь работала за границей?",
      "audio": "a2-07-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`never`**",
      "ru": "живёт в **утвердительной форме** (двойное отрицание в английском запрещено!) и тоже стоит **прямо перед `V3`**.",
      "note": "«никогда»",
      "audio": "a2-07-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've **never** driven a manual car.",
      "ru": "Я никогда не водил машину на механике.",
      "audio": "a2-07-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's **never** broken a bone.",
      "ru": "Он никогда ничего себе не ломал.",
      "audio": "a2-07-10.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Количество раз (`once, twice, three times, many times`) и `before` / `in my life`** — ставятся обычно в **конце** предложения."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've visited Rome **twice**.",
      "ru": "Мы бывали в Риме дважды.",
      "audio": "a2-07-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've never heard that song **before**.",
      "ru": "Я никогда раньше не слышал эту песню.",
      "audio": "a2-07-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That's the best coffee I've **ever** had!",
      "ru": "*Это лучший кофе, который я когда-либо пил!* (Суперполезная конструкция для комплиментов: превосходная степень + Present Perfect + `ever`!)",
      "audio": "a2-07-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское «Я никогда не…» имеет ДВА отрицания** (*никогда* + *не*). Поэтому русскоязычные автоматически лепят I haven't never been. Запомни: в английском одно отрицание на фразу — либо **I've never been**, либо **I haven't been** (без `never`)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не путай `have` (вспомогательный) и `have` (смысловой «иметь»)!** Во фразе *I've had three dogs* («У меня в жизни было три собаки») первое `'ve` — это помощник времени, а `had` — третья форма глагола «иметь». То же самое с `have done` (*Have you ever done yoga?*)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запрет на прошлую дату!** Как только ты называешь *когда именно* (*в прошлом году, вчера, в 2021-м*), Present Perfect мгновенно выключается и уступает место Past Simple. Об этом подробно поговорим в Уроке 9, но правило №1 запомни уже сегодня: **в Present Perfect прошлой даты нет!**"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи (BrE vs AmE):** в британском английском и на международных экзаменах для вопроса о жизненном опыте используется строго Present Perfect — **Have you ever tried sushi? / I've never seen it.** В разговорном американском английском ты нередко услышишь **Did you ever try sushi?** или **I never saw that movie.** Это допустимо в неформальной речи США, но на уровне A2 сначала закрепи универсальный стандарт **Have you ever + V3** и **I've never + V3** — его одинаково естественно используют и в Лондоне, и в Нью-Йорке."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you **ever** slept in an airport?",
      "ru": "Ты когда-нибудь спал в аэропорту?",
      "audio": "a2-07-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's **never** flown on a helicopter.",
      "ru": "Она никогда не летала на вертолёте.",
      "audio": "a2-07-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've read this book three times, and I still love it.",
      "ru": "Я читал эту книгу три раза, и она мне всё ещё нравится.",
      "audio": "a2-07-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Has your brother **ever** cooked dinner for the whole family?",
      "ru": "Твой брат когда-нибудь готовил ужин для всей семьи?",
      "audio": "a2-07-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've never stayed in a hostel before.",
      "ru": "Мы раньше никогда не останавливались в хостеле.",
      "audio": "a2-07-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's won two marathon medals in his life.",
      "ru": "За свою жизнь он выиграл две медали на марафонах.",
      "audio": "a2-07-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They've never been to South America, but they really want to go.",
      "ru": "Они никогда не были в Южной Америке, но очень хотят поехать.",
      "audio": "a2-07-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you **ever** forgotten your own phone number?",
      "ru": "Ты когда-нибудь забывал свой собственный номер телефона?",
      "audio": "a2-07-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've met a lot of interesting people through my job.",
      "ru": "Благодаря работе я познакомился со множеством интересных людей.",
      "audio": "a2-07-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parents haven't used that app before.",
      "ru": "Мои родители раньше не пользовались этим приложением.",
      "audio": "a2-07-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you **ever** lost your passport while travelling?",
      "ru": "Ты когда-нибудь терял паспорт в путешествии?",
      "audio": "a2-07-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This is the funniest movie I've **ever** seen!",
      "ru": "Это самый смешной фильм, который я когда-либо видел!",
      "audio": "a2-07-25.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Did you ever be to London?",
      "good": "**Have you ever been to London?**",
      "why": "Для вопросов о жизненном опыте нужен Present Perfect (`Have you ever + V3`), а не `Did` + `be`."
     },
     {
      "bad": "I have been in Paris last year",
      "good": "**I went to Paris last year.** (или **I have been to Paris.**",
      "why": "без даты!) — Двойная ловушка: Present Perfect нельзя сочетать с закрытой датой `last year`, а с глаголом `been` используется предлог `to`, а не `in`."
     },
     {
      "bad": "I haven't never tried oysters",
      "good": "**I've never tried oysters.**",
      "why": "В английском не бывает двойного отрицания: с `never` глагол `have/has` остаётся утвердительным."
     },
     {
      "bad": "She have seen this movie twice",
      "good": "**She has seen this movie twice.**",
      "why": "С `he / she / it` всегда используется `has` (`'s`), а не `have`."
     },
     {
      "bad": "Have you ever saw a whale?",
      "good": "**Have you ever seen a whale?**",
      "why": "После `have/has` ставится строго третья форма (`V3`: `seen`), а не вторая (`V2`: `saw`)."
     },
     {
      "bad": "I ever visited Italy",
      "good": "**I have visited Italy.** (или **Have you ever visited Italy?**)",
      "why": "Слово `ever` не используется в обычных утверждениях вместо «когда-то» — его место в вопросах и конструкциях с превосходной степенью (*the best… I've ever…*)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-07-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Did you ever been to Spain?",
     "Have you ever been to Spain?",
     "Are you ever been to Spain?",
     "Have you ever went to Spain?"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически верный вопрос о жизненном опыте:",
    "explain": "Вопрос об опыте строится по схеме `Have + подлежащее + ever + V3` (`been`)."
   },
   {
    "id": "a2-07-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Это опечатка в сценарии",
     "Первое показывает владение, второе — будущее время",
     "Первое `Have` — вспомогательный глагол Present Perfect, а `had` — смысловой глагол в форме V3 («имел/видел сон»)",
     "Это форма Past Simple для усиления"
    ],
    "answer": 2,
    "prompt": "В цитате Морфеуса (*\"Have you ever had a dream, Neo, that you were so sure was real?\"*) почему в вопросе стоят сразу два слова от глагола `have` (`Have` и `had`)?",
    "explain": "Present Perfect требует вспомогательного `have/has` + V3 любого смыслового глагола, даже если это сам глагол `have` (`had`)."
   },
   {
    "id": "a2-07-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have / driven",
     "has / driven",
     "hasn't / driven",
     "has / drove"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My sister ___ never ___ a car in her life.",
    "explain": "С `my sister` (`she`) нужно `has`, с `never` отрицание не дублируется, а глагол `drive` берёт V3 `driven`."
   },
   {
    "id": "a2-07-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "did / eat",
     "have / ate",
     "have / eaten",
     "am / eaten"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "This is the best pizza I ___ ever ___.",
    "explain": "После превосходной степени («самая лучшая пицца в жизни») используется Present Perfect (`have + V3`: `eaten`)."
   },
   {
    "id": "a2-07-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос «Ты когда-нибудь терял ключи?»",
    "tiles": [
     "lost",
     "ever",
     "your keys?",
     "Have",
     "you",
     "did",
     "lose"
    ],
    "extra": 2,
    "answer": "Have you ever lost your keys?",
    "explain": "В вопросе `ever` стоит между подлежащим и третьей формой глагола (`lost`)."
   },
   {
    "id": "a2-07-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Он никогда раньше не пробовал суши»",
    "tiles": [
     "tried",
     "never",
     "before.",
     "He",
     "sushi",
     "has",
     "hasn't"
    ],
    "extra": 1,
    "answer": "He has never tried sushi before.",
    "explain": "С `never` используется утвердительная форма `has`, без `hasn't`."
   },
   {
    "id": "a2-07-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "I haven't never spoken to a famous actor.",
    "answer": 1,
    "fixed": "I have never spoken to a famous actor.",
    "explain": "Двойное отрицание `haven't + never` в английском грамматически неверно."
   },
   {
    "id": "a2-07-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Мы видели этот фильм дважды.»",
    "answer": "We have seen this film twice.",
    "accept": [
     "We've seen this film twice.",
     "We have seen this movie twice.",
     "We've seen this movie twice."
    ],
    "explain": "Опыт без точной даты с `twice` передаётся через Present Perfect (`have + seen`)."
   },
   {
    "id": "a2-07-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "He is",
     "He has",
     "He was",
     "He does"
    ],
    "answer": 1,
    "audio": "He's never broken his phone.",
    "prompt": "Какая полная форма скрывается за сокращением `He's`?",
    "explain": "После `'s` стоит `never` + третья форма `broken`, значит, это сокращение от `He has`."
   },
   {
    "id": "a2-07-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "No, I didn't never met one",
     "No, I haven't — and I don't want to!",
     "No, I'm not",
     "No, I haven't meet one"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Nemo",
      "en": "Have you ever met a shark?"
     },
     {
      "who": "Marlin",
      "en": "___"
     },
     {
      "who": "Nemo",
      "en": "Wow, really?"
     }
    ],
    "explain": "Краткий отрицательный ответ на вопрос `Have you…?` строится через `No, I haven't`."
   }
  ],
  "summary": {
   "text": "Present Perfect (`have/has + V3`) описывает жизненный опыт до настоящего момента, когда точная дата не важна. Ставь `ever` перед `V3` в вопросах, `never` перед `V3` с утвердительным глаголом — и не добавляй в эту фразу слова вроде *yesterday* или *last year*.",
   "example": {
    "en": "Have you ever tried surfing? — No, I've never tried it, but I'd love to!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Have you ever had a dream, Neo, that you were so sure was real?",
     "src": "Морфеус, «Матрица» (1999)",
     "ru": "«Тебе когда-нибудь снился сон, Нео, в реальности которого ты был абсолютно уверен?»",
     "why": "`Have you ever had` — классический вопрос о жизненном опыте, где `have` (помощник) стоит в паре с `had` (V3 смыслового глагола `have`)."
    },
    {
     "en": "Have you ever met a shark?",
     "src": "Немо, «В поисках Немо» (2003)",
     "ru": "«Ты когда-нибудь встречал акулу?»",
     "why": "`Have you ever met` — короткий живой вопрос об опыте без указания времени (`meet → met → met`)."
    }
   ],
   "dialogue": {
    "intro": "Первое свидание в кофейне. Софи и Джек играют в «правду о путешествиях».",
    "lines": [
     {
      "who": "Sophie",
      "en": "So, tell me something random about yourself. **Have you ever done** anything really crazy on holiday?",
      "ru": "Итак, расскажи о себе что-нибудь неожиданное. Ты когда-нибудь делал что-то по-настоящему безумное в отпуске?"
     },
     {
      "who": "Jack",
      "en": "Hmm, let me think. **I've jumped** out of a plane once! Well, with an instructor, obviously.",
      "ru": "Хм, дай подумать. Я однажды прыгал с парашютом из самолёта! Ну, с инструктором, конечно."
     },
     {
      "who": "Sophie",
      "en": "No way! **I've never tried** skydiving. Weren't you terrified?",
      "ru": "Да ладно! Я никогда не пробовала прыжки с парашютом. Тебе не было дико страшно?"
     },
     {
      "who": "Jack",
      "en": "Totally! Honestly, it's the scariest thing **I've ever done**, but the view was unreal. What about you? **Have you ever travelled** completely alone?",
      "ru": "Абсолютно! Честно, это самое страшное, что я когда-либо делал, но вид был нереальный. А ты? Ты когда-нибудь путешествовала совсем одна?"
     },
     {
      "who": "Sophie",
      "en": "Yes, **I have** — twice, actually! Once to Portugal and once to Japan.",
      "ru": "Да — на самом деле, дважды! Один раз в Португалию и один раз в Японию."
     },
     {
      "who": "Jack",
      "en": "Oh, Japan is on my bucket list! **I've never been** to Asia. **Have you ever eaten** real ramen in Tokyo?",
      "ru": "О, Япония в моём списке мечтаний! Я никогда не был в Азии. Ты когда-нибудь ела настоящий рамен в Токио?"
     },
     {
      "who": "Sophie",
      "en": "Oh, you know it! **I've tried** at least ten different kinds. Wait — **have you ever learned** any Japanese?",
      "ru": "Ещё бы! Я перепробовала как минимум десять разных видов. Погоди — а ты когда-нибудь учил японский?"
     },
     {
      "who": "Jack",
      "en": "Well, I know \"arigato\" and \"sushi\". Does that count?",
      "ru": "Ну, я знаю «аригато» и «суши». Это считается?"
     },
     {
      "who": "Sophie",
      "en": "Haha, close enough!",
      "ru": "Ха-ха, почти сойдёт!"
     }
    ]
   },
   "monologue": {
    "intro": "Ведущий тревел-подкаста отвечает на вопрос слушателя о работе удалённо из разных стран.",
    "en": "People often ask me if digital nomad life is as easy as it looks on Instagram. Well, **I've lived** in four different countries and **I've worked** from beaches, tiny cafés, and even airport floors. **I've met** amazing people from all over the world, and **I've learned** how to pack my whole life into one backpack. At the same time, it isn't always glamorous. **I've missed** important family birthdays, and **I've had** terrible Wi-Fi during client calls! Still, **I've never regretted** taking that leap. It's honestly the best adventure **I've ever chosen** for myself.",
    "ru": "Люди часто спрашивают меня, так ли легка жизнь цифрового кочевника, как она выглядит в инстаграме. Ну, я пожил в четырёх разных странах и поработал с пляжей, из крошечных кофеен и даже сидя на полу в аэропорту. Я познакомился с потрясающими людьми со всего мира и научился упаковывать всю свою жизнь в один рюкзак. В то же время это не всегда красиво, как на картинке. Я пропускал важные семейные дни рождения, и у меня бывал ужасный Wi-Fi во время созвонов с клиентами! И всё же я никогда не жалел, что решился на этот шаг. Честно, это лучшее приключение, которое я когда-либо для себя выбирал."
   }
  }
 },
 {
  "id": "a2-08",
  "level": "A2",
  "title": "Present Perfect: результат сейчас — `just / already / yet`",
  "goal": "Говорю о результате сейчас: just, already, yet",
  "match": [
   "Present Perfect результат",
   "just already yet",
   "только что уже ещё не",
   "present perfect adverbs",
   "have just done",
   "Present Perfect: результат сейчас — `just / already / yet`"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "word order",
   "adverbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь три обычные бытовые ситуации:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Ты открываешь дверь, запыхавшийся, с сумками: *«Я **только что** пришёл!»*"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Коллега напоминает про отчёт, а файл уже у него на почте: *«Я **уже** его отправил!»*"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Друг спрашивает про новый сериал: *«Ты **уже** его посмотрел?»* — *«Нет, **ещё не** успел».*"
    ]
   },
   {
    "type": "p",
    "text": "Во всех трёх ситуациях действие произошло в прошлом, но его **результат прямо сейчас перед глазами** (ты уже дома, отчёт уже в ящике, сериал ещё не просмотрен). Вот вторая главная суперсила **Present Perfect** — рассказывать о **свежих новостях и текущем статусе дел**."
   },
   {
    "type": "h",
    "text": "Механика: три главных слова-маркера"
   },
   {
    "type": "p",
    "text": "Слова **`just`**, **`already`** и **`yet`** работают как точные настройки статуса. Главное здесь — не только их значение, но и **строгое место в предложении**!"
   },
   {
    "type": "table",
    "head": [
     "Маркер",
     "Значение",
     "Где используется",
     "Строгое место в фразе",
     "Пример"
    ],
    "rows": [
     [
      "**just**",
      "только что (минуту назад)",
      "➕ Утверждения",
      "have/has + **just** + V3",
      "I've just finished lunch."
     ],
     [
      "**already**",
      "уже (раньше ожидаемого)",
      "➕ Утверждения",
      "have/has + **already** + V3",
      "She's already booked the flights."
     ],
     [
      "**yet**",
      "ещё (не) / уже (в вопросе)",
      "➖ Отрицания и ❓ Вопросы",
      "в самом **конце** предложения",
      "I haven't called him yet. / Have you called him yet?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Посмотри на ритм этих трёх формул:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ Подлежащее + have/has + **just / already** + V3"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➖ Подлежащее + haven't/hasn't + V3 + … + **yet**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "❓ Have/Has + подлежащее + V3 + … + **yet**?",
      "audio": "a2-08-01.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Результат без маркеров — тоже Present Perfect!"
   },
   {
    "type": "p",
    "text": "Даже если слов `just / already / yet` в фразе нет, Present Perfect всё равно включается, когда **главное — последствие прямо сейчас**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Oh no, I've lost my keys!",
      "ru": "*О нет, я потерял ключи!* (Результат сейчас: я стою перед закрытой дверью.)",
      "audio": "a2-08-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Someone has broken the coffee machine.",
      "ru": "*Кто-то сломал кофемашину.* (Результат сейчас: кофе нет!)",
      "audio": "a2-08-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Look, it's stopped raining!",
      "ru": "*Смотри, дождь закончился!* (Результат сейчас: можно идти гулять.)",
      "audio": "a2-08-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's dyed her hair red.",
      "ru": "*Она покрасила волосы в рыжий.* (Результат сейчас: они рыжие!)",
      "audio": "a2-08-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: две главные ловушки"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское «уже» в вопросах!** По-русски мы говорим *«Ты **уже** поел?»* и в утверждении *«Я **уже** поел»* — одним и тем же словом **«уже»**. Поэтому русскоязычные автоматически ставят `already` в обычный вопрос: Have you eaten already?"
    ]
   },
   {
    "type": "p",
    "text": "Запомни переключатель:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В обычном нейтральном вопросе («уже да или ещё нет?») английский выбирает **`yet`** в конце: **Have you eaten yet?**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В утверждении («да, уже!») — **`already`** в середине: **Yes, I've already eaten.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Исключение-оттенок:* `already` в вопросе появляется **только если ты искренне удивлён скоростью!** Например: *Have you finished **already**?! You only started ten minutes ago!* (*Ты что, УЖЕ закончил?! Ты же начал всего десять минут назад!*)"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Порядок слов с `yet`.** По-русски мы говорим *«Я **ещё не** отправил письмо»* — слово «ещё» стоит прямо перед «не». В английском так нельзя (I yet haven't sent)! Слово **`yet`** почти всегда отправляется **в самый хвост предложения**: **I haven't sent the email yet.**"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант (очень важно!):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **британском английском** (и на экзаменах Cambridge A2 Key) со словами `just`, `already`, `yet` **почти всегда используется Present Perfect**: *I've just eaten. / Have you finished yet? / I've already seen it.*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **американском английском** в живой разговорной речи очень часто используют **Past Simple** с теми же самыми словами: **Did you eat yet? / I just ate. / I already saw that movie.**"
    ]
   },
   {
    "type": "p",
    "text": "Оба варианта абсолютно грамотны в своих регионах! Для универсального понимания на слух узнавай американский Past Simple, а в тестах и на письме держи за базу Present Perfect — он считается безупречным везде."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't walk on the floor — I've just washed it! — *Не ходи по полу",
      "ru": "я его только что помыл!*",
      "audio": "a2-08-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Thanks for the offer, but I've already had coffee.",
      "ru": "Спасибо за предложение, но я уже выпил кофе.",
      "audio": "a2-08-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Has the taxi arrived **yet**?",
      "ru": "Такси уже приехало?",
      "audio": "a2-08-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, I haven't read your message **yet**.",
      "ru": "Прости, я ещё не прочитал твоё сообщение.",
      "audio": "a2-08-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've just moved into a new flat, so everything is still in boxes.",
      "ru": "Мы только что переехали в новую квартиру, так что всё ещё в коробках.",
      "audio": "a2-08-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You don't need to buy milk — Tom has already bought some. — *Не нужно покупать молоко",
      "ru": "Том уже купил.*",
      "audio": "a2-08-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have they replied to your email **yet**?",
      "ru": "Они уже ответили на твоё письмо?",
      "audio": "a2-08-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She hasn't decided where to go on holiday **yet**.",
      "ru": "Она ещё не решила, куда поехать в отпуск.",
      "audio": "a2-08-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Wait, has the meeting started **already**?! I'm only two minutes late!",
      "ru": "Погодите, встреча что, уже началась?! Я опоздал всего на две минуты!",
      "audio": "a2-08-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've just heard the news — congratulations on your promotion! — *Я только что услышал новость",
      "ru": "поздравляю с повышением!*",
      "audio": "a2-08-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parcel hasn't arrived **yet**, even though I ordered it a week ago.",
      "ru": "Моя посылка ещё не пришла, хотя я заказал её неделю назад.",
      "audio": "a2-08-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's already watched the whole season in one weekend!",
      "ru": "Он уже посмотрел весь сезон за одни выходные!",
      "audio": "a2-08-17.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I yet haven't finished my report",
      "good": "**I haven't finished my report yet.**",
      "why": "В отличие от русского «ещё не», слово `yet` всегда стоит в самом конце предложения."
     },
     {
      "bad": "*Have you seen the new Batman film already?* (в обычном нейтральном вопросе)",
      "good": "**Have you seen the new Batman film yet?**",
      "why": "В нейтральных вопросах вместо `already` используется `yet` в конце."
     },
     {
      "bad": "I just have arrived at the hotel",
      "good": "**I have just arrived at the hotel.**",
      "why": "`Just` и `already` ставятся **между** `have/has` и `V3`, а не перед `have/has`."
     },
     {
      "bad": "She has already went home",
      "good": "**She has already gone home.**",
      "why": "После `has already` нужна третья форма (`gone`), а не Past Simple (`went`)."
     },
     {
      "bad": "I haven't already called my boss",
      "good": "**I haven't called my boss yet.**",
      "why": "В отрицаниях вместо `already` всегда используется `yet` в конце фразы."
     },
     {
      "bad": "*I've lost my wallet!* — *When have you lost it?*",
      "good": "**When did you lose it?**",
      "why": "Новость-результат идёт в Present Perfect, но вопрос о конкретном времени (`When…?`) сразу требует Past Simple!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-08-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Перед `have/has`",
     "Между `have/has` и `V3`",
     "В самом конце отрицания или вопроса",
     "Только в начале предложения"
    ],
    "answer": 2,
    "prompt": "Где в предложении должно стоять слово `yet`?",
    "explain": "В отличие от `just` и `already`, место `yet` — в конце отрицательных и вопросительных предложений."
   },
   {
    "id": "a2-08-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Ещё не",
     "Уже",
     "Только что",
     "Никогда"
    ],
    "answer": 1,
    "prompt": "В цитате из «Истории игрушек 2» Базз спрашивает: *\"Has anyone found Woody's hat yet?\"* Как переводится слово `yet` в этом вопросе?",
    "explain": "В вопросах `yet` переводится как «уже», а в отрицаниях — как «ещё (не)»."
   },
   {
    "id": "a2-08-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "yet",
     "just",
     "ever",
     "before"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Careful, the paint is wet! I have ___ painted this bench.",
    "explain": "Краска ещё мокрая, значит действие произошло только что — `just` между `have` и `V3`."
   },
   {
    "id": "a2-08-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "yet",
     "already",
     "ever",
     "still"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "You don't need to tell me how the movie ends — I've ___ seen it.",
    "explain": "Для утверждения со значением «уже» используется `already` перед `V3`."
   },
   {
    "id": "a2-08-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Она ещё не ответила на моё сообщение»",
    "tiles": [
     "my message",
     "yet.",
     "replied to",
     "She",
     "hasn't",
     "already",
     "didn't"
    ],
    "extra": 2,
    "answer": "She hasn't replied to my message yet.",
    "explain": "Отрицание в Present Perfect для `she` — `hasn't + V3`, а `yet` ставится в самом конце."
   },
   {
    "id": "a2-08-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Мы только что заказали пиццу»",
    "tiles": [
     "ordered",
     "just",
     "We",
     "pizza.",
     "have",
     "yet"
    ],
    "extra": 1,
    "answer": "We have just ordered pizza.",
    "explain": "`just` встаёт строго между вспомогательным `have` и третьей формой `ordered`."
   },
   {
    "id": "a2-08-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «I yet haven't bought tickets for the concert.»",
    "answer": "I haven't bought tickets for the concert yet.",
    "accept": [],
    "explain": "`yet` не ставится перед `haven't`, его место — в конце фразы.",
    "wasFix": true
   },
   {
    "id": "a2-08-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Ты уже закончил работу?»",
    "answer": "Have you finished work yet?",
    "accept": [
     "Have you finished your work yet?"
    ],
    "explain": "Нейтральный вопрос о результате на текущий момент строится через `Have you + V3 + … + yet?`."
   },
   {
    "id": "a2-08-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Это грубая грамматическая ошибка, так никто не говорит",
     "Это разговорный американский вариант (Past Simple с `yet` и `just` вместо Present Perfect)",
     "Это форма будущего времени",
     "Это устаревший британский стиль"
    ],
    "answer": 1,
    "audio": "Did you eat yet? — Yeah, I just ate.",
    "prompt": "Какая особенность звучит в этом мини-диалоге?",
    "explain": "Носители американского английского часто используют Past Simple со словами `just / already / yet`, хотя британцы и экзамены предпочитают Present Perfect."
   },
   {
    "id": "a2-08-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I already have had two cups",
     "I've already had two cups this morning",
     "I've had two cups yet",
     "I haven't already had tea"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Lisa",
      "en": "Do you want me to make you a cup of tea?"
     },
     {
      "who": "Mark",
      "en": "No, thanks! ___"
     },
     {
      "who": "Lisa",
      "en": "Okay, maybe later then."
     }
    ],
    "explain": "В утверждении `already` стоит между `'ve` и `V3` (`had`)."
   }
  ],
  "summary": {
   "text": "Используй Present Perfect, когда важен свежий результат прямо сейчас. Ставь `just` («только что») и `already` («уже») между `have/has` и `V3`, а `yet` («ещё не» / «уже?» в вопросах) отправляй в самый конец фразы.",
   "example": {
    "en": "I've already packed my bag, but I haven't called a taxi yet.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Okay, Houston, we've had a problem here.\"** / **\"Ah, Houston, we've had a problem.",
     "src": "Джек Суайгерт и Джим Ловелл, реальная запись переговоров NASA, миссия «Аполлон-13» (13 апреля 1970 года, 055:55 полётного времени)",
     "ru": "«Так, Хьюстон, у нас тут случилась проблема» / «А, Хьюстон, у нас возникла проблема».",
     "why": "`we've had` — Present Perfect для свежего события, результат которого критически важен прямо сейчас (в фильме 1995 года реплику заменили на Present Simple *\"we have a problem\"* — мы разберём почему в Уроке 12!)."
    },
    {
     "en": "Has anyone found Woody's hat yet?",
     "src": "Базз Лайтер, «История игрушек 2» (1999)",
     "ru": "«Кто-нибудь уже нашёл шляпу Вуди?»",
     "why": "`Has … found … yet?` — эталонный вопрос в Present Perfect с `yet` в самом конце, чтобы проверить текущий результат поисков."
    }
   ],
   "dialogue": {
    "intro": "Утро перед вылетом в отпуск. Дэвид и Нина в последний раз проверяют список дел.",
    "lines": [
     {
      "who": "Nina",
      "en": "David, the taxi will be here in ten minutes! **Have you packed** your charger **yet**?",
      "ru": "Дэвид, такси будет здесь через десять минут! Ты уже упаковал зарядку?"
     },
     {
      "who": "David",
      "en": "Relax! **I've already put** it in my backpack, right next to the passports.",
      "ru": "Спокойно! Я уже положил её в рюкзак, прямо рядом с паспортами."
     },
     {
      "who": "Nina",
      "en": "Good. Wait — **have you locked** the balcony door **yet**?",
      "ru": "Хорошо. Подожди — ты уже закрыл балконную дверь?"
     },
     {
      "who": "David",
      "en": "Yep, **I've just checked** all the windows and locked the balcony.",
      "ru": "Ага, я только что проверил все окна и закрыл балкон."
     },
     {
      "who": "Nina",
      "en": "Amazing! What about our boarding passes? **Have you printed** them?",
      "ru": "Отлично! А посадочные талоны? Ты их распечатал?"
     },
     {
      "who": "David",
      "en": "Come on, Nina, it's 2026! **I've already downloaded** them onto my phone.",
      "ru": "Да ладно, Нина, на дворе 2026-й! Я уже скачал их на телефон."
     },
     {
      "who": "Nina",
      "en": "Fair enough. Actually, I **haven't watered** the plants **yet**! Can you grab my green suitcase?",
      "ru": "Логично. Вообще-то я ещё не полила цветы! Можешь захватить мой зелёный чемодан?"
     },
     {
      "who": "David",
      "en": "Sure, **I've already taken** it downstairs by the door. Oh, wait — my phone **has just buzzed**. The taxi is outside!",
      "ru": "Конечно, я уже спустил его вниз к двери. О, погоди — у меня только что завибрировал телефон. Такси у подъезда!"
     },
     {
      "who": "Nina",
      "en": "Already?! Give me thirty seconds!",
      "ru": "Уже?! Дай мне тридцать секунд!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение коллеге в пятницу днём.",
    "en": "Hey Alex! Just a quick update before the weekend. **I've already sent** the final design to the client, and they **have just replied** saying they love the new colours! I **haven't updated** the budget spreadsheet **yet**, because Mark **hasn't sent** me the invoice numbers **yet**. Oh, and **I've already booked** the meeting room for Monday morning at ten. **Have you heard** anything from the marketing team **yet**? If not, no worries — we can chase them on Monday. Enjoy your weekend!",
    "ru": "Привет, Алекс! Быстрый апдейт перед выходными. Я уже отправил финальный дизайн клиенту, и они только что ответили, что им очень нравятся новые цвета! Я ещё не обновил таблицу бюджета, потому что Марк ещё не прислал мне номера счетов. О, и я уже забронировал переговорку на утро понедельника на десять. Ты уже слышал что-нибудь от команды маркетинга? Если нет, не переживай — напомним им в понедельник. Хороших выходных!"
   }
  }
 },
 {
  "id": "a2-09",
  "level": "A2",
  "title": "Present Perfect vs Past Simple: «когда?» против «опыт/результат»",
  "goal": "Выбираю между Present Perfect и Past Simple",
  "match": [
   "Present Perfect vs Past Simple",
   "выбор между Past Simple и Present Perfect",
   "have done vs did",
   "маркеры времени",
   "разница прошедших времён",
   "Present Perfect vs Past Simple: «когда?» против «опыт/результат»"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "past simple"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Если спросить преподавателей английского, какая тема вызывает больше всего ступора у русскоязычных на уровне A2, девять из десяти назовут именно эту: **Present Perfect или Past Simple?**"
   },
   {
    "type": "p",
    "text": "На русский обе фразы часто переводятся слово в слово одинаково:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I lost my keys.*",
      "ru": "«Я потерял ключи».",
      "audio": "a2-09-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I've lost my keys.*",
      "ru": "«Я потерял ключи».",
      "audio": "a2-09-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Но для носителя английского это **две разные реальности**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I lost my keys** (Past Simple) — история из закрытого прошлого (может, на прошлой неделе",
      "ru": "и ты их давно нашёл или сделал дубликат).",
      "audio": "a2-09-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I've lost my keys** (Present Perfect)",
      "ru": "проблема **прямо сейчас**: я стою под дождём у двери и не могу попасть домой!",
      "audio": "a2-09-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Главный тест: «Время закрыто или ещё открыто?»"
   },
   {
    "type": "p",
    "text": "Чтобы выбирать без гадания, задай один вопрос: **период времени уже полностью закончился, или он всё ещё связан с настоящим?**"
   },
   {
    "type": "table",
    "head": [
     "Критерий",
     "**Past Simple (`V2 / did`)**",
     "**Present Perfect (`have/has + V3`)**"
    ],
    "rows": [
     [
      "**Главный фокус**",
      "**Когда** это случилось? (история, факт в прошлом)",
      "**Есть ли опыт / результат сейчас?**"
     ],
     [
      "**Связь с настоящим**",
      "Нет — период времени закрыт на замок",
      "Да — важно прямо сейчас"
     ],
     [
      "**Слова-маркеры**",
      "`yesterday`, `last week / month / year`, `... ago`, `in 2020`, `at 5 pm`, `when I was a child`",
      "`ever`, `never`, `just`, `already`, `yet`, `so far`, `recently`, `for / since`"
     ],
     [
      "**Вопрос о времени**",
      "**When** did you…? / **What time** did…?",
      "❌ `When have you…?` — **ЗАПРЕЩЕНО!**"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Тонкость №1: «незаконченное время» (`today`, `this week`, `this morning`)"
   },
   {
    "type": "p",
    "text": "Слова вроде `today`, `this week`, `this month`, `this year` называют **незаконченные периоды** — день или неделя ещё идут! Поэтому с ними обычно работает **Present Perfect**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've drunk three cups of coffee **today**. — *Я выпил три чашки кофе сегодня.* (День не кончился",
      "ru": "может, выпью ещё четвёртую.)",
      "audio": "a2-09-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She hasn't checked her email **this week**.",
      "ru": "Она не проверяла почту на этой неделе.",
      "audio": "a2-09-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "А вот фраза **`this morning`** — настоящий хамелеон!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если сейчас **10 утра** (утро ещё идёт): *I've had two meetings **this morning**.* (Present Perfect)"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если сейчас **7 вечера** (утро давно кончилось!): *I had two meetings **this morning**.* (Past Simple)"
    ]
   },
   {
    "type": "h",
    "text": "Тонкость №2: как строится реальный разговор (золотая связка A2!)"
   },
   {
    "type": "p",
    "text": "В живом диалоге эти два времени **работают эстафетой**:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Старт (тема / новость / опыт без даты)** → **Present Perfect**."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Подробности (когда, где, с кем, как прошло)** → мгновенно переключаемся на **Past Simple**!"
    ]
   },
   {
    "type": "p",
    "text": "Смотри, как это звучит:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**A:** Have you ever been to Istanbul? *(Present Perfect",
      "ru": "общий опыт)*",
      "audio": "a2-09-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**B:** Yes, I went there two years ago. *(Past Simple",
      "ru": "точное время)*",
      "audio": "a2-09-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**A:** Oh nice! Where did you stay? Did you like the food? *(Past Simple",
      "ru": "детали той поездки)*",
      "audio": "a2-09-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Или с новостью:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**A:** Guess what — I've bought a new laptop! *(Present Perfect",
      "ru": "свежая новость)*",
      "audio": "a2-09-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**B:** Awesome! Which model did you choose? How much did it cost? *(Past Simple",
      "ru": "детали покупки)*",
      "audio": "a2-09-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Тонкость №3: люди и эпохи, которых больше нет"
   },
   {
    "type": "p",
    "text": "Если человек умер или период его жизни завершён, его опыт больше не пополнится — значит, это **закрытое прошлое (Past Simple)**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Shakespeare wrote 37 plays.",
      "ru": "Шекспир написал 37 пьес.",
      "note": "Не has written — он умер в 1616 году.",
      "audio": "a2-09-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My favourite living author has written 12 books so far.",
      "ru": "Мой любимый (ныне живущий) автор на данный момент написал 12 книг.",
      "audio": "a2-09-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: почему мы ошибаемся"
   },
   {
    "type": "p",
    "text": "В исследованиях ошибок русскоязычных изучающих английский (включая обзор *Typical Mistakes Speakers of Russian Make When Learning English*) одна из самых частых ошибок называется **«Wrong use of the Present Perfect»**: ученики выучивают красивую конструкцию `have + V3` и начинают пихать её туда, где названо конкретное время в прошлом (*I have visited Paris in 2020*, *I have met him yesterday*)."
   },
   {
    "type": "p",
    "text": "Правило без исключений: **Present Perfect НЕ МОЖЕТ стоять в одном предложении с указателем законченного времени в прошлом** (`yesterday`, `in 2020`, `last night`, `an hour ago`, `When…?`). Увидел такой маркер — автоматически ставь **Past Simple**!"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в американской речи есть ещё одна заметная деталь — третья форма глагола `get`. Британцы говорят **get – got – got** (*This is the closest I've ever **got***), а американцы для «получил / добрался / стал» используют **get – got – gotten** (*This is the closest I've ever **gotten*** — именно так говорит Стив Джобс в цитате ниже!)."
   },
   {
    "type": "h",
    "text": "12+ пар и примеров для сравнения"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've seen that movie. *(опыт есть)* / I saw that movie **last Friday**. *(точная дата)*",
      "audio": "a2-09-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Oh no, I've broken my glasses! *(сейчас сломаны)* / I broke my glasses **yesterday**, so I bought new ones. *(история в прошлом)*",
      "audio": "a2-09-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you finished the project **yet**? / **When** did you finish the project?",
      "audio": "a2-09-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's worked at three different startups. *(жизненный опыт)* / She worked at a bank **from 2018 to 2021**. *(закрытый период)*",
      "audio": "a2-09-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Look, I've cut my finger! *(кровь идёт сейчас)* / I cut my finger **while I was cooking**. *(момент в прошлом)*",
      "audio": "a2-09-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We haven't seen Mark **this week**. *(неделя ещё идёт)* / We didn't see Mark **last week**. *(неделя закончилась)*",
      "audio": "a2-09-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you ever met her parents? — Yes, I met them **at Christmas**.",
      "audio": "a2-09-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My team has won four games **this season**.",
      "ru": "Моя команда выиграла четыре матча в этом сезоне.",
      "audio": "a2-09-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My team won the championship **in 2023**.",
      "ru": "Моя команда выиграла чемпионат в 2023 году.",
      "audio": "a2-09-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've just texted him. — *Я только что ему написал.* / I texted him **ten minutes ago**.",
      "ru": "Я написал ему десять минут назад.",
      "audio": "a2-09-23.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I have visited Paris in 2020",
      "good": "**I visited Paris in 2020.**",
      "why": "Указан конкретный закрытый год (`in 2020`) — Present Perfect с датами в прошлом запрещён."
     },
     {
      "bad": "When have you arrived in Berlin?",
      "good": "**When did you arrive in Berlin?**",
      "why": "Вопрос `When…?` спрашивает о точке в прошлом, поэтому всегда строится в Past Simple."
     },
     {
      "bad": "I've seen him ten minutes ago",
      "good": "**I saw him ten minutes ago.**",
      "why": "Слово `ago` («назад») — железный маркер Past Simple! (Либо убери `ago` и скажи: *I've just seen him.*)"
     },
     {
      "bad": "Mozart has composed over 600 works",
      "good": "**Mozart composed over 600 works.**",
      "why": "Жизнь композитора завершилась в прошлом — для умерших людей и закрытых эпох используется Past Simple."
     },
     {
      "bad": "*Did you ever visit London?* (на экзамене / в BrE)",
      "good": "**Have you ever visited London?**",
      "why": "Для общего жизненного опыта без даты стандартный выбор — Present Perfect."
     },
     {
      "bad": "*I didn't finish my homework yet.* (в BrE / на экзамене)",
      "good": "**I haven't finished my homework yet.**",
      "why": "Результат, актуальный сейчас (работа ещё не готова), в международном стандарте передаётся через Present Perfect."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-09-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I have bought this jacket last week",
     "I bought this jacket last week",
     "I have buy this jacket last week",
     "When have you bought this jacket?"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильное предложение:",
    "explain": "Маркер `last week` называет закрытый период в прошлом, поэтому обязателен Past Simple (`bought`)."
   },
   {
    "id": "a2-09-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Потому что `graduate` не имеет третьей формы",
     "Студенчество — закрытый этап прошлого (Past Simple), а приближение к выпускному — итог всего опыта до этой минуты (Present Perfect)",
     "Потому что Джобс ошибся из-за волнения",
     "Во второй части речь о будущем"
    ],
    "answer": 1,
    "prompt": "В речи Стива Джобса звучат фразы *\"I never graduated from college\"* и *\"this is the closest I've ever gotten to a college graduation\"*. Почему в первой части Past Simple, а во второй Present Perfect?",
    "explain": "Past Simple описывает завершённый факт прошлого, а Present Perfect подводит итог жизненного опыта на момент речи."
   },
   {
    "id": "a2-09-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "Have / spoken",
     "Did / speak",
     "Have / spoke",
     "Did / spoke"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ you ___ to the new boss yesterday?",
    "explain": "Слово `yesterday` требует Past Simple (`Did + подлежащее + V1`)."
   },
   {
    "id": "a2-09-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "drank",
     "have drunk",
     "have drank",
     "drink"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I ___ three coffees today, and it's only noon!",
    "explain": "`today` — незаконченный период времени (ещё только полдень), поэтому используется Present Perfect (`have + V3`: `drunk`)."
   },
   {
    "id": "a2-09-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос «Когда ты переехал в эту квартиру?»",
    "tiles": [
     "did",
     "When",
     "into this flat?",
     "move",
     "you",
     "have",
     "moved"
    ],
    "extra": 2,
    "answer": "When did you move into this flat?",
    "explain": "С вопросительным словом `When` всегда используется Past Simple (`did + V1`), а не Present Perfect."
   },
   {
    "id": "a2-09-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Она работала в Риме в 2019 году»",
    "tiles": [
     "in 2019.",
     "worked",
     "She",
     "in Rome",
     "has"
    ],
    "extra": 1,
    "answer": "She worked in Rome in 2019.",
    "explain": "Точный год в прошлом (`in 2019`) исключает `has` и требует Past Simple."
   },
   {
    "id": "a2-09-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «We have met each other two years ago.»",
    "answer": "We met each other two years ago.",
    "accept": [],
    "explain": "`two years ago` указывает на конкретный момент в прошлом, поэтому нужен Past Simple.",
    "wasFix": true
   },
   {
    "id": "a2-09-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Я потерял телефон вчера, но уже купил новый.»",
    "answer": "I lost my phone yesterday, but I've already bought a new one.",
    "accept": [
     "I lost my phone yesterday, but I have already bought a new one."
    ],
    "explain": "Первая часть с `yesterday` — Past Simple (`lost`), вторая часть с результатом сейчас и `already` — Present Perfect (`have already bought`)."
   },
   {
    "id": "a2-09-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "В 9 часов утра",
     "Днём или вечером (утро уже закончилось)",
     "Вчера ночью",
     "Это план на завтрашнее утро"
    ],
    "answer": 1,
    "audio": "I had two meetings this morning.",
    "prompt": "В какое время суток, скорее всего, говорит этот человек?",
    "explain": "Past Simple с `this morning` означает, что утро уже завершилось; если бы утро ещё шло, он сказал бы `I've had`."
   },
   {
    "id": "a2-09-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I have gone there in 2023",
     "I went there with my friends in 2023",
     "I have visited it in 2023",
     "I was go there in 2023"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Tom",
      "en": "Have you ever visited Prague?"
     },
     {
      "who": "Anna",
      "en": "Yes! ___"
     },
     {
      "who": "Tom",
      "en": "Oh, cool! Did you go in summer?"
     }
    ],
    "explain": "Диалог начинается с Present Perfect (`Have you ever visited…?`), а при переходе к дате (`in 2023`) переключается на Past Simple (`went`)."
   }
  ],
  "summary": {
   "text": "Если в фразе есть закрытое время в прошлом (`yesterday, last week, in 2020, ago, When…?`) — ставь Past Simple. Если времени нет или период ещё не кончился (`ever, never, just, already, yet, today`), и важен опыт или результат сейчас — включай Present Perfect; в разговоре начинай с Present Perfect, а детали рассказывай в Past Simple.",
   "example": {
    "en": "I've tried surfing before — I took a lesson in Bali two years ago.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Truth be told, I never graduated from college.\"** / **\"…this is the closest I've ever gotten to a college graduation.",
     "src": "Стив Джобс, речь перед выпускниками Стэнфорда (2005), YouTube-канал Stanford: <https://www.youtube.com/watch?v=UF8uR6Z6KLc&t=41s>",
     "ru": "«По правде говоря, я так и не окончил колледж». / «…это самое близкое, насколько я когда-либо приближался к выпускному в колледже».",
     "why": "одна мысль — два времени! `never graduated` (Past Simple — его студенческие годы давно в закрытом прошлом) и `I've ever gotten` (Present Perfect — итог всего жизненного опыта до этого момента; `gotten` — американская V3 от `get`)."
    }
   ],
   "dialogue": {
    "intro": "Оля и Бен обсуждают новый ресторан, который недавно открылся в их районе.",
    "lines": [
     {
      "who": "Ben",
      "en": "Hey, **have you tried** that new Georgian restaurant on Oak Street **yet**?",
      "ru": "Слушай, ты уже пробовала тот новый грузинский ресторан на Оук-стрит?"
     },
     {
      "who": "Olya",
      "en": "Yes, I **have**! Actually, I **went** there with my sister **last Saturday**.",
      "ru": "Да! Вообще-то я ходила туда с сестрой в прошлую субботу."
     },
     {
      "who": "Ben",
      "en": "Oh, awesome! What **did you order**?",
      "ru": "О, круто! Что вы заказывали?"
     },
     {
      "who": "Olya",
      "en": "Well, we **ordered** khachapuri and khinkali. Honestly, it's the best dinner **I've had** **this month**!",
      "ru": "Ну, мы заказали хачапури и хинкали. Честно, это лучший ужин, который у меня был в этом месяце!"
     },
     {
      "who": "Ben",
      "en": "You're making me hungry! **Did you book** a table in advance?",
      "ru": "Ты вызываешь у меня аппетит! Вы бронировали столик заранее?"
     },
     {
      "who": "Olya",
      "en": "Yep, we **booked** it on Friday, and I'm glad we **did** — the place was completely packed.",
      "ru": "Ага, мы забронировали в пятницу, и я рада, что мы это сделали — зал был забит битком."
     },
     {
      "who": "Ben",
      "en": "Good tip. I **haven't eaten** Georgian food since my trip to Tbilisi.",
      "ru": "Хороший совет. Я не ел грузинскую еду со времён своей поездки в Тбилиси."
     },
     {
      "who": "Olya",
      "en": "Wait, **have you been** to Tbilisi?!",
      "ru": "Погоди, ты был в Тбилиси?!"
     },
     {
      "who": "Ben",
      "en": "Yeah, I **spent** a week there **in 2022**. **Have you ever visited** Georgia?",
      "ru": "Ага, я провёл там неделю в 2022 году. Ты когда-нибудь бывала в Грузии?"
     },
     {
      "who": "Olya",
      "en": "Not yet, but after Saturday's dinner, I'm definitely going!",
      "ru": "Пока нет, но после субботнего ужина я точно поеду!"
     }
    ]
   },
   "monologue": {
    "intro": "Ответ на собеседовании: кандидат рассказывает о своём опыте и конкретном кейсе.",
    "en": "**I've worked** in customer support and project management for a few years, and **I've led** several small product launches. For example, **last year** my team **launched** a mobile onboarding flow for new users. At first, we **noticed** that too many people **dropped** off on the second screen. So we **interviewed** twenty customers, **redesigned** the form, and **released** the update **in October**. Since then, our completion rate **has grown** by thirty percent! **I've learned** so much from that project, and I'm excited to bring that experience here.",
    "ru": "Я несколько лет проработал в клиентской поддержке и управлении проектами и провёл несколько небольших продуктовых запусков. Например, в прошлом году моя команда запустила мобильный онбординг для новых пользователей. Поначалу мы заметили, что слишком много людей уходят на втором экране. Поэтому мы проинтервьюировали двадцать клиентов, переделали форму и выпустили обновление в октябре. С тех пор процент завершения вырос на тридцать процентов! Я многому научился на том проекте и буду рад принести этот опыт сюда."
   }
  }
 },
 {
  "id": "a2-10",
  "level": "A2",
  "title": "Present Perfect: `for / since` и `How long…?`",
  "goal": "Говорю, как долго что-то длится: for, since, How long…?",
  "match": [
   "for и since",
   "How long have you",
   "Present Perfect длительность",
   "с какого времени",
   "for vs since",
   "Present Perfect: `for / since` и `How long…?`"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "prepositions",
   "questions"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Попробуй перевести на английский самую обычную фразу знакомства:"
   },
   {
    "type": "examples",
    "story": true,
    "items": [
     {
      "en": "*«Я живу в Берлине уже три года»* или *«Мы знаем друг друга с 2019 года»*."
     }
    ]
   },
   {
    "type": "p",
    "text": "95% русскоязычных на автомате выдают Present Simple: I live in Berlin for three years и We know each other since 2019. Это абсолютно логично для русского мозга: мы же *сейчас* живём и *сейчас* знаем!"
   },
   {
    "type": "p",
    "text": "Но английский мозг видит это иначе: ситуация **началась в прошлом и тянется до настоящего момента** (как мост из 2019-го в сегодня). Для такого «моста времени» Present Simple **не подходит** — здесь работает **Present Perfect** со словами **`for`** и **`since`**!"
   },
   {
    "type": "h",
    "text": "Формула «моста из прошлого в сейчас»"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ Подлежащее + have/has + V3 + … + **for / since** …"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "❓ **How long** + have/has + подлежащее + V3?",
      "note": "Как давно / сколько времени ты уже…?",
      "audio": "a2-10-01.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "`for` vs `since`: никогда больше не перепутаешь"
   },
   {
    "type": "p",
    "text": "Запомни простую визуальную картинку:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`for`** = **длина отрезка** (отвечает на вопрос «сколько времени?»: минуты, дни, годы, вечность).",
      "audio": "a2-10-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`since`** = **точка старта на календаре или часах** (отвечает на вопрос «с какого момента?»).",
      "audio": "a2-10-03.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "**for** (период / длительность)",
     "**since** (точка старта)"
    ],
    "rows": [
     [
      "**for** ten minutes *(10 минут)*",
      "**since** 8 o'clock *(с 8 часов)*"
     ],
     [
      "**for** three days *(три дня)*",
      "**since** Monday *(с понедельника)*"
     ],
     [
      "**for** two weeks *(две недели)*",
      "**since** last week *(с прошлой недели)*"
     ],
     [
      "**for** six months *(полгода)*",
      "**since** January *(с января)*"
     ],
     [
      "**for** five years *(пять лет)*",
      "**since** 2021 *(с 2021 года)*"
     ],
     [
      "**for** a long time / **for** ages *(долго / целую вечность)*",
      "**since** I was a child *(с тех пор, как я был ребёнком)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Секретная ловушка после `since`:** если после `since` стоит целое предложение с глаголом (например, «с тех пор как мы переехали / познакомились / я окончил школу»), глагол в этой второй части ставится в **Past Simple**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've known Max **since** we **met** at university.",
      "ru": "Я знаю Макса с тех пор, как мы познакомились в университете.",
      "audio": "a2-10-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's loved Italy **since** she **visited** Rome.",
      "ru": "Она любит Италию с тех пор, как побывала в Риме.",
      "audio": "a2-10-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Какие глаголы используем на уровне A2?"
   },
   {
    "type": "p",
    "text": "В этом уроке мы работаем с **глаголами состояния (state verbs)** — теми, которые не ставятся в Continuous: **`be`**, **`know`**, **`have`**, **`like`**, **`love`**, **`want`**, **`own`**, а также с базовыми «долгожителями» **`live`** и **`work`**, которые прекрасно звучат в Present Perfect Simple!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long have you known** Sarah? — I've known her **for** six years. — *Сколько ты знаешь Сару?",
      "ru": "Я знаю её шесть лет.*",
      "audio": "a2-10-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long have you had** this car? — We've had it **since** 2022. — *Как давно у вас эта машина?",
      "ru": "Она у нас с 2022 года.*",
      "audio": "a2-10-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long has he lived** in London? — He's lived there **for** two months. — *Сколько он живёт в Лондоне?",
      "ru": "Он живёт там два месяца.*",
      "audio": "a2-10-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long have they been** married? — They've been married **since** last June. — *Как давно они женаты?",
      "ru": "Они женаты с прошлого июня.*",
      "audio": "a2-10-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*(А для активных процессов вроде «Я жду автобус уже 20 минут» или «Я учу английский с января» в английском есть Present Perfect Continuous — `have been waiting` — мы красиво разберём его на уровне B1!)*"
   },
   {
    "type": "h",
    "text": "Важное сравнение: `for` в Present Perfect vs `for` в Past Simple!"
   },
   {
    "type": "p",
    "text": "Слово **`for`** умеет жить в двух временах — но смысл меняется кардинально:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I've lived in Prague for three years.** *(Present Perfect)*",
      "ru": "Я живу в Праге три года (и **до сих пор живу** здесь!).",
      "audio": "a2-10-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I lived in Prague for three years.** *(Past Simple)*",
      "ru": "Я прожил в Праге три года (и **уже уехал** оттуда!).",
      "audio": "a2-10-11.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "А вот **`since`** (в значении «с того момента до сейчас») — эксклюзивный друг **Present Perfect**, с Past Simple его не ставят!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: три главные подставы"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское настоящее время вместо Present Perfect.**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*How long do you know him?* → ✅ **How long have you known him?**",
      "note": "Как давно ты его знаешь?",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I am here since 9 am.* → ✅ **I've been here since 9 am.**",
      "note": "Я здесь с 9 утра.",
      "bad": true
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское «уже пять лет» → НЕ переводи слово «уже» как `already`!**"
    ]
   },
   {
    "type": "p",
    "text": "В фразе «Я живу здесь уже пять лет» слово «уже» — просто русский усилитель. В английском достаточно одного **`for`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I've lived here already five years.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I've lived here for five years.**",
      "good": true,
      "audio": "a2-10-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Нельзя смешивать `since` и `ago`!** Русскоязычные иногда переводят «с пятилетней давности» как since five years ago. Выбирай что-то одно: **for five years** или **since 2021**."
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** с фразой *It's been…* («Прошло уже…») в живой речи (особенно в США) вместо `for` часто услышишь **`in`** в отрицаниях: *I haven't seen him **in** years* = *I haven't seen him **for** years* (*Я не видел его много лет*). В утверждениях же **только `for`**: *I've known him **for** years* (никогда не in years!)."
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've been friends **since** high school.",
      "ru": "Мы дружим со старшей школы.",
      "audio": "a2-10-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's had a headache **since** this morning.",
      "ru": "У неё болит голова с самого утра.",
      "audio": "a2-10-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long** have you worked for this company?",
      "ru": "Как давно ты работаешь в этой компании?",
      "audio": "a2-10-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He hasn't eaten meat **for** five years.",
      "ru": "Он не ест мясо уже пять лет.",
      "audio": "a2-10-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've wanted to visit Iceland **for** a long time.",
      "ru": "Я уже давно хочу побывать в Исландии.",
      "audio": "a2-10-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They've owned that little café **since** 2015.",
      "ru": "Они владеют той маленькой кофейней с 2015 года.",
      "audio": "a2-10-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We haven't heard from him **since** Tuesday.",
      "ru": "От него нет вестей со вторника.",
      "audio": "a2-10-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parents have been together **for** thirty years.",
      "ru": "Мои родители вместе уже тридцать лет.",
      "audio": "a2-10-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How long** has this shop been open?",
      "ru": "Как давно открыт этот магазин?",
      "audio": "a2-10-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been awake **since** 5 am!",
      "ru": "Я не сплю с пяти утра!",
      "audio": "a2-10-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's lived in this building **since** he got his first job.",
      "ru": "Он живёт в этом доме с тех пор, как устроился на первую работу.",
      "audio": "a2-10-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I haven't had a proper holiday **for** ages.",
      "ru": "У меня целую вечность не было нормального отпуска.",
      "audio": "a2-10-24.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I live here for five years",
      "good": "**I've lived here for five years.**",
      "why": "По-русски мы говорим в настоящем («живу»), но для действия, начавшегося в прошлом и продолжающегося сейчас, английский требует Present Perfect."
     },
     {
      "bad": "I've known her since five years",
      "good": "**I've known her for five years.**",
      "why": "Пять лет — это длительность (период), а не точка на календаре, поэтому строго `for`, а не `since`."
     },
     {
      "bad": "How long do you know him?",
      "good": "**How long have you known him?**",
      "why": "Вопрос `How long…?` о продолжающемся состоянии всегда строится в Present Perfect, не в Present Simple."
     },
     {
      "bad": "We have this flat since 2020",
      "good": "**We've had this flat since 2020.**",
      "why": "С `since` и владением до настоящего момента нужна форма `have/has + had`, а не просто `have`."
     },
     {
      "bad": "She hasn't called me for Monday",
      "good": "**She hasn't called me since Monday.**",
      "why": "Понедельник — это точка старта, значит нужен предлог `since`."
     },
     {
      "bad": "He's worked here since three years ago",
      "good": "**He's worked here for three years.**",
      "why": "Нельзя соединять `since` и `ago`; для периода бери просто `for + срок`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-10-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "two hours / last week",
     "2018 / I was a child",
     "a long time / Monday",
     "six months / yesterday"
    ],
    "answer": 1,
    "prompt": "В какой паре оба выражения сочетаются с **`since`**?",
    "explain": "`since` употребляется только с точкой старта (`2018`, `I was a child`), а отрезки времени требуют `for`."
   },
   {
    "id": "a2-10-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "It is been (пассивный залог)",
     "It has been — прошло 84 года (от события до настоящего момента)",
     "It was been — было в прошлом",
     "Это сокращение от `It's being`"
    ],
    "answer": 1,
    "prompt": "В цитате Старой Розы из «Титаника» (*\"It's been 84 years, and I can still smell the fresh paint.\"*) что означает `It's been`?",
    "explain": "`It's been` = `It has been` (Present Perfect), связывающий прошлое событие с нынешним моментом."
   },
   {
    "id": "a2-10-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "How much",
     "How long",
     "Since when time",
     "What time"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ have you had that laptop?",
    "explain": "Вопрос о длительности («как давно / сколько времени?») начинается с `How long`."
   },
   {
    "id": "a2-10-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "for",
     "since",
     "from",
     "ago"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I haven't seen my cousin ___ Christmas.",
    "explain": "Рождество — конкретная точка старта на календаре, поэтому нужен предлог `since`."
   },
   {
    "id": "a2-10-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Мы знаем друг друга десять лет»",
    "tiles": [
     "known",
     "for",
     "each other",
     "We",
     "ten years.",
     "have",
     "since",
     "know"
    ],
    "extra": 2,
    "answer": "We have known each other for ten years.",
    "explain": "Для продолжающегося состояния требуется Present Perfect (`have known`) + `for` перед периодом."
   },
   {
    "id": "a2-10-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос «Как давно ты здесь работаешь?»",
    "tiles": [
     "you",
     "worked",
     "here?",
     "How long",
     "have",
     "do"
    ],
    "extra": 1,
    "answer": "How long have you worked here?",
    "explain": "Вопрос к длительности до настоящего момента строится по формуле `How long + have + подлежащее + V3`."
   },
   {
    "id": "a2-10-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "She lives in Madrid since 2022.",
    "answer": 1,
    "fixed": "She has lived in Madrid since 2022.",
    "explain": "Ситуация началась в 2022 и продолжается сейчас — Present Simple не подходит, нужен Present Perfect."
   },
   {
    "id": "a2-10-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Я не видел его с понедельника.»",
    "answer": "I haven't seen him since Monday.",
    "accept": [
     "I have not seen him since Monday."
    ],
    "explain": "Отрицание в Present Perfect (`haven't seen`) + точка старта (`since Monday`)."
   },
   {
    "id": "a2-10-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Да, он всё ещё там живёт",
     "Нет, он жил там раньше и уже уехал",
     "Он собирается переехать туда через два года",
     "Он приехал туда два дня назад"
    ],
    "answer": 1,
    "audio": "I lived in Paris for two years.",
    "prompt": "Живёт ли этот человек в Париже сейчас?",
    "explain": "`for` в сочетании с Past Simple (`lived`) означает завершённый период в прошлом."
   },
   {
    "id": "a2-10-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I have him for two years",
     "We've had him since he was a puppy — for about two years",
     "We've had him since two years",
     "We had him since two years ago"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Emma",
      "en": "Your dog is adorable! How long have you had him?"
     },
     {
      "who": "Jake",
      "en": "___"
     },
     {
      "who": "Emma",
      "en": "Oh, so he's still pretty young!"
     }
    ],
    "explain": "`since` стоит перед точкой старта (`he was a puppy` в Past Simple), а `for` — перед периодом (`two years`)."
   }
  ],
  "summary": {
   "text": "Если состояние началось в прошлом и длится до сих пор, используй Present Perfect (а не Present Simple!): `for` — для длины периода (*for five years*), `since` — для точки старта (*since 2021*, *since we met*). Задавай вопрос о длительности через `How long have you + V3?`.",
   "example": {
    "en": "How long have you known Alex? — I've known him since 2019, so for seven years.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "It's been 84 years, and I can still smell the fresh paint.",
     "src": "Старая Роза, «Титаник» (1997)",
     "ru": "«Прошло 84 года, а я до сих пор чувствую запах свежей краски».",
     "why": "`It's been 84 years` (`It has been…`) — классическая конструкция Present Perfect, которая тянет «мост» от события 1912 года прямо к настоящему моменту."
    }
   ],
   "dialogue": {
    "intro": "Двое новых коллег, Марта и Лео, болтают на кухне в офисе.",
    "lines": [
     {
      "who": "Marta",
      "en": "Hey Leo! Welcome to the team. **How long have you lived** in Amsterdam?",
      "ru": "Привет, Лео! Добро пожаловать в команду. Как давно ты живёшь в Амстердаме?"
     },
     {
      "who": "Leo",
      "en": "Thanks, Marta! **I've lived** here **for** about eight months now. I moved from Dublin last autumn.",
      "ru": "Спасибо, Марта! Я живу здесь уже около восьми месяцев. Переехал из Дублина прошлой осенью."
     },
     {
      "who": "Marta",
      "en": "Nice! Do you like it so far?",
      "ru": "Здорово! Как тебе пока?"
     },
     {
      "who": "Leo",
      "en": "Love it, though I still ride my bike like a tourist. What about you? **How long have you worked** at this company?",
      "ru": "Обожаю, хотя на велосипеде я всё ещё езжу как турист. А ты? Как давно ты работаешь в этой компании?"
     },
     {
      "who": "Marta",
      "en": "Oh, **I've been** here **since** 2021 — so **for** five years!",
      "ru": "О, я здесь с 2021 года — то есть пять лет!"
     },
     {
      "who": "Leo",
      "en": "Wow, five years! You must know everyone.",
      "ru": "Ого, пять лет! Ты, наверное, тут всех знаешь."
     },
     {
      "who": "Marta",
      "en": "Pretty much. Actually, **I've known** our manager, Chris, **since** we **were** at university together.",
      "ru": "Почти всех. Вообще-то я знаю нашего менеджера Криса с тех пор, как мы вместе учились в университете."
     },
     {
      "who": "Leo",
      "en": "No way! Well, I **haven't had** a single boring day **since** I **started** on Monday.",
      "ru": "Да ладно! Ну, у меня не было ни одного скучного дня с тех пор, как я вышел на работу в понедельник."
     },
     {
      "who": "Marta",
      "en": "Wait until Friday afternoon — we **have had** a pizza tradition **for** years. You're going to fit right in!",
      "ru": "Подожди до вечера пятницы — у нас уже много лет есть традиция с пиццей. Ты отлично впишешься!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ в блоге о любимой старой гитаре.",
    "en": "People always ask me why I don't buy a fancy new guitar. Well, **I've had** this acoustic guitar **since** I was sixteen, so **I've owned** it **for** almost fifteen years! It has scratches everywhere, and one tuning peg is a bit loose, but **I've loved** its warm sound **since** day one. **I've been** in three different bands with it, and it **has been** with me in four different flats. Honestly, I **haven't wanted** to replace it **for** a single second. Some things just get better the longer you keep them.",
    "ru": "Меня всегда спрашивают, почему я не куплю какую-нибудь крутую новую гитару. Ну, эта акустическая гитара у меня с шестнадцати лет, то есть я владею ею почти пятнадцать лет! Она вся в царапинах, и один колок немного шатается, но я обожаю её тёплое звучание с самого первого дня. Я поиграл с ней в трёх разных группах, и она переезжала со мной в четыре разные квартиры. Честно, я ни на секунду не хотел её заменить. Некоторые вещи просто становятся лучше, чем дольше они с тобой."
   }
  }
 },
 {
  "id": "a2-11",
  "level": "A2",
  "title": "`been` vs `gone` и переход к деталям 🔄",
  "goal": "Различаю been и gone и перехожу от опыта к деталям",
  "match": [
   "been vs gone",
   "has been to vs has gone to",
   "был и вернулся",
   "уехал и там",
   "Present Perfect в диалоге",
   "`been` vs `gone` и переход к деталям 🔄"
  ],
  "tags": [
   "present perfect",
   "past simple",
   "vocabulary",
   "prepositions"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь: ты звонишь в офис и спрашиваешь, где коллега Том. Секретарь отвечает:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Вариант 1: *Tom **has gone** to Milan.*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Вариант 2: *Tom **has been** to Milan.*"
    ]
   },
   {
    "type": "p",
    "text": "Всего одно слово — а разница космическая! В первом случае Том **сейчас в Милане** (можешь не искать его у кофемашины). Во втором — Том **когда-то бывал в Милане**, но сейчас он вполне может сидеть в соседнем кабинете!"
   },
   {
    "type": "p",
    "text": "В этом уроке мы разберём пару **`been` vs `gone`**, научимся безошибочно ставить предлоги после них — и заодно отточим самый полезный диалоговый навык уровня A2 (🔄): **как естественно перепрыгивать с Present Perfect на Past Simple в живом разговоре**."
   },
   {
    "type": "h",
    "text": "`been to` vs `gone to`: формула наглядной разницы"
   },
   {
    "type": "p",
    "text": "Глагол `go` в Present Perfect хитрее всех остальных — у него на самом деле **две** третьи формы с разным смыслом:"
   },
   {
    "type": "table",
    "head": [
     "Форма",
     "Значение",
     "Где человек сейчас?",
     "Пример"
    ],
    "rows": [
     [
      "have / has **been** to",
      "Был там и **вернулся** (опыт / визит завершён)",
      "**Здесь** (дома / рядом)",
      "Anna **has been to** Tokyo twice. — *Анна бывала в Токио дважды (сейчас она не там).*"
     ],
     [
      "have / has **gone** to",
      "Уехал / ушёл и **всё ещё там** (или в пути туда)",
      "**Там** (его нет здесь)",
      "Anna **has gone to** Tokyo. — *Анна уехала в Токио (сейчас она в Токио / в полёте).*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Посмотри, почему почти никогда не говорят I've gone to Paris: если ты стоишь передо мной и сам об этом рассказываешь, ты **уже вернулся** — значит, только **I've been to Paris**! Единственный случай, когда `I've gone` звучит от первого лица, — **записка на холодильнике или сообщение в мессенджере**: *Hi! I've gone to the supermarket. Back in 20 mins!* (*Привет! Я ушёл в супермаркет. Вернусь через 20 минут!*)"
   },
   {
    "type": "h",
    "text": "Предлоги с `been` и `gone`: коварное `to`!"
   },
   {
    "type": "p",
    "text": "Здесь спотыкаются 8 из 10 русскоязычных учеников, потому что по-русски мы говорим «Я был **в** Париже» и автоматически ставим `in`."
   },
   {
    "type": "p",
    "text": "Запомни чёткое правило:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**С городами, странами и местами — всегда `to` (движение «туда»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you ever **been to** Spain? *(Не in Spain!)*",
      "ru": "Ты когда-нибудь был в Испании?",
      "audio": "a2-11-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's **been to** the dentist today.",
      "ru": "Она сегодня сходила к стоматологу.",
      "audio": "a2-11-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Where's Sam? — He's **gone to** the gym. — *Где Сэм?",
      "ru": "Он ушёл в спортзал.*",
      "audio": "a2-11-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Исключения БЕЗ предлога `to`!** Со словами **`home`**, **`here`**, **`there`**, **`abroad`** предлог `to` **исчезает**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's **gone home**. *(Не gone to home!)*",
      "ru": "Он ушёл домой.",
      "audio": "a2-11-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you ever **been abroad**? *(Не been to abroad!)*",
      "ru": "Ты когда-нибудь был за границей?",
      "audio": "a2-11-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've never **been there**. *(Не been to there!)*",
      "ru": "Я никогда там не был.",
      "audio": "a2-11-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**А когда всё-таки `been in`?** Только когда ты говоришь про **длительность пребывания (`for / since`) — человек всё ещё внутри этого места!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've **been in** Berlin **for** three days.",
      "ru": "*Я нахожусь в Берлине уже три дня.* (Я прямо сейчас здесь!)",
      "audio": "a2-11-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Сравни: *I've **been to** Berlin* (я бывал там раньше) vs *I've **been in** Berlin since Monday* (я здесь с понедельника)."
    ]
   },
   {
    "type": "h",
    "text": "Навык A2 (🔄): «Крючок в Present Perfect → Детали в Past Simple»"
   },
   {
    "type": "p",
    "text": "В реальном общении никто не сидит весь вечер в одном времени. Носители используют двухшаговую схему, как при разговоре о путешествиях, фильмах или ресторанах:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Шаг 1 (Крючок — Present Perfect):** проверяем, есть ли опыт, или делимся новостью."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Have you ever **been to** Lisbon?*",
      "ru": "Ты когда-нибудь был в Лиссабоне?",
      "audio": "a2-11-08.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Шаг 2 (Детали — Past Simple):** как только собеседник сказал «Да!», мы мгновенно переключаемся на **Past Simple**, чтобы обсудить подробности той конкретной поездки (`when, who with, how long, what did you see, did you like it`)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Yes, I have! I **went** there last spring. We **stayed** near the river and **ate** pastel de nata every morning!*",
      "audio": "a2-11-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Потренируйся замечать этот переключатель:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Has Max **been to** the new barber's?* (PP) — *Yes, he **went** yesterday and **loved** it!* (PS)",
      "audio": "a2-11-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Where has Lisa **gone**?* (PP) — *She **went** to pick up her parcel ten minutes ago.* (PS)",
      "audio": "a2-11-11.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в неформальном разговорном английском (особенно американском) ты иногда можешь услышать короткие записки или реплики вроде *\"She's **been** at the shop\"* или *\"Where'd he go?\"* (`Where did he go?` вместо `Where has he gone?`). В британском английском связка **Where's he gone?** (с сокращением `'s` = `has`) — абсолютный хит повседневной речи!"
   },
   {
    "type": "h",
    "text": "Ещё примеры из реальной жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Has** anyone **been to** that new coffee shop around the corner?",
      "ru": "Кто-нибудь уже ходил в ту новую кофейню за углом?",
      "audio": "a2-11-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, Mr. Green isn't in the office — he's gone to a conference in Munich. — *Простите, мистера Грина нет в офисе",
      "ru": "он уехал на конференцию в Мюнхен.*",
      "audio": "a2-11-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Look at your tan! Where have you been?",
      "ru": "*Посмотри на свой загар! Где ты был?* (Человек уже вернулся!)",
      "audio": "a2-11-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My flatmate has gone on holiday, so I have the whole place to myself.",
      "ru": "Мой сосед уехал в отпуск, так что вся квартира в моём распоряжении.",
      "audio": "a2-11-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've been to the supermarket, so the fridge is full again.",
      "ru": "Мы сходили в супермаркет, так что холодильник снова полон.",
      "audio": "a2-11-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Is Kate here? — No, she's gone home early; she had a headache. — *Кейт здесь?",
      "ru": "Нет, она ушла домой пораньше, у неё болела голова.*",
      "audio": "a2-11-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've never been to a live jazz concert before.",
      "ru": "Я никогда раньше не был на живом джазовом концерте.",
      "audio": "a2-11-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Where have my glasses gone?! I put them right here!",
      "ru": "*Куда делись мои очки?! Я положил их прямо сюда!* (Отличная разговорная фраза для пропавших вещей!)",
      "audio": "a2-11-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parents have been to Greece five times — they first went in 2010. — *Мои родители бывали в Греции пять раз",
      "ru": "впервые они поехали в 2010-м.*",
      "audio": "a2-11-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's been in hospital since Friday, so we're visiting him tonight.",
      "ru": "Он в больнице с пятницы, поэтому мы идём его навещать сегодня вечером.",
      "audio": "a2-11-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have your kids ever been abroad?",
      "ru": "Твои дети когда-нибудь бывали за границей?",
      "audio": "a2-11-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They've gone for a walk by the lake, they'll be back around six.",
      "ru": "Они ушли гулять у озера, вернутся около шести.",
      "audio": "a2-11-23.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I've gone to Paris three times",
      "good": "**I've been to Paris three times.**",
      "why": "Ты уже вернулся и рассказываешь об опыте → строго `been to`, а не `gone to`."
     },
     {
      "bad": "Have you ever been in Rome?",
      "good": "**Have you ever been to Rome?**",
      "why": "Для визита / опыта используется предлог `to` (`been to`), а `been in` — только если ты всё ещё там находишься (*I've been in Rome for two days*)."
     },
     {
      "bad": "Where's Sarah? — She's been to the shop, she'll be back soon",
      "good": "**She's gone to the shop, she'll be back soon.**",
      "why": "Её сейчас нет дома, она ещё не вернулась → `gone to`."
     },
     {
      "bad": "He's gone to home",
      "good": "**He's gone home.**",
      "why": "Перед словами `home`, `there`, `here`, `abroad` предлог `to` не ставится!"
     },
     {
      "bad": "I've never been to abroad",
      "good": "**I've never been abroad.**",
      "why": "Слово `abroad` («за границу / за границей») употребляется без `to`."
     },
     {
      "bad": "Have you been to Tokyo? — Yes, I've gone there last year",
      "good": "**Yes, I went there last year.**",
      "why": "Двойная ошибка: при переходе к дате (`last year`) включаем Past Simple (`went`), а не `have gone`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-11-q01",
    "type": "choice",
    "tag": "present perfect",
    "options": [
     "(1) — ошибка, (2) — верно",
     "В (1) Марк бывал в Дубае и вернулся, в (2) Марк сейчас в Дубае (или в пути туда)",
     "В (1) Марк живёт там сейчас, в (2) он уже вернулся",
     "Никакой, они означают одно и то же"
    ],
    "answer": 1,
    "prompt": "В чём разница между *Mark has been to Dubai* (1) и *Mark has gone to Dubai* (2)?",
    "explain": "`has been to` означает завершённый визит (опыт), а `has gone to` — что человек уехал и ещё не вернулся."
   },
   {
    "id": "a2-11-q02",
    "type": "choice",
    "tag": "present perfect",
    "options": [
     "has been",
     "has gone",
     "is gone to",
     "was gone"
    ],
    "answer": 1,
    "prompt": "Ты звонишь в офис, а коллега отвечает: *\"Sorry, Anna isn't here. She ___ to the bank, she'll be back in twenty minutes.\"* Что вставить?",
    "explain": "Анны нет на месте прямо сейчас — она ушла и ещё не вернулась, поэтому `has gone`, а не `has been`."
   },
   {
    "id": "a2-11-q03",
    "type": "fill",
    "tag": "present perfect",
    "options": [
     "gone",
     "been",
     "went",
     "go"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "You look so relaxed! Have you ___ to the spa?",
    "explain": "Собеседник стоит перед нами (уже вернулся), значит нужен `been to`."
   },
   {
    "id": "a2-11-q04",
    "type": "fill",
    "tag": "present perfect",
    "options": [
     "been",
     "gone",
     "went",
     "going"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'm afraid Lisa isn't here today — she has ___ to London for a meeting.",
    "explain": "Лизы нет на месте, она уехала и сейчас там → `has gone to`."
   },
   {
    "id": "a2-11-q05",
    "type": "build",
    "tag": "present perfect",
    "prompt": "Собери предложение «Ты когда-нибудь бывал за границей?»",
    "tiles": [
     "ever",
     "abroad?",
     "Have",
     "been",
     "you",
     "to",
     "gone"
    ],
    "extra": 2,
    "answer": "Have you ever been abroad?",
    "explain": "Опыт — `been`, а перед словом `abroad` предлог `to` не ставится."
   },
   {
    "id": "a2-11-q06",
    "type": "build",
    "tag": "present perfect",
    "prompt": "Собери предложение «Он уже ушёл домой»",
    "tiles": [
     "home.",
     "gone",
     "He",
     "already",
     "has",
     "to",
     "been"
    ],
    "extra": 2,
    "answer": "He has already gone home.",
    "explain": "Человек ушёл (`gone`), `already` стоит между `has` и `V3`, а перед `home` предлог `to` не нужен."
   },
   {
    "id": "a2-11-q07",
    "type": "fix",
    "tag": "present perfect",
    "prompt": "Найди ошибку",
    "text": "Have you ever been in Japan?",
    "answer": 4,
    "fixed": "Have you ever been to Japan?",
    "explain": "С `been` в значении «бывал где-то» используется предлог `to`, а не `in`."
   },
   {
    "id": "a2-11-q08",
    "type": "type",
    "tag": "present perfect",
    "prompt": "Переведи на английский: «Где Том? — Он ушёл в магазин.»",
    "answer": "Where is Tom? — He's gone to the shop.",
    "accept": [
     "Where's Tom? — He has gone to the store",
     "Where's Tom? — He has gone to the shop."
    ],
    "explain": "Тома сейчас нет, он в магазине → `He's gone to`."
   },
   {
    "id": "a2-11-q09",
    "type": "listen",
    "tag": "present perfect",
    "options": [
     "Они уже вернулись домой",
     "Они прямо сейчас находятся в Мадриде",
     "Они только собираются лететь в Мадрид",
     "Они бывали там четыре раза в жизни"
    ],
    "answer": 1,
    "audio": "We've been in Madrid for four days.",
    "prompt": "Где сейчас находятся говорящие?",
    "explain": "Конструкция `have been IN + место + for/since` означает, что человек всё ещё находится в этом месте."
   },
   {
    "id": "a2-11-q10",
    "type": "dialog",
    "tag": "present perfect",
    "options": [
     "I've gone there last summer",
     "I went to Crete last summer and loved it",
     "I've been in Crete last summer",
     "I've been to Crete last summer"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Have you ever been to Greece?"
     },
     {
      "who": "Sara",
      "en": "Yes, I have! ___"
     },
     {
      "who": "Ben",
      "en": "Sounds amazing!"
     }
    ],
    "explain": "После стартового вопроса в Present Perfect при переходе к конкретной дате (`last summer`) диалог переключается на Past Simple (`went`, `loved`)."
   }
  ],
  "summary": {
   "text": "`Has been to` = «сходил / съездил и уже вернулся» (опыт); `has gone to` = «ушёл / уехал и всё ещё там». Ставь предлог `to` с городами и местами (не `in`!), убирай `to` перед `home / here / there / abroad`, а в диалоге после `Have you ever been…?` смело переходи на Past Simple для подробностей.",
   "example": {
    "en": "Anna has gone to Rome for work — I've been there twice, I went in 2022 and 2024.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I remember every wand I've ever sold, Mr. Potter.",
     "src": "Мистер Олливандер, «Гарри Поттер и философский камень» (2001)",
     "ru": "«Я помню каждую палочку, которую когда-либо продал, мистер Поттер».",
     "why": "`I've ever sold` — опыт за всю жизнь до сегодняшнего дня. Сравни с темой урока: о путешествиях тот же опыт звучит как *I've **been** to Paris* (был и вернулся)."
    }
   ],
   "dialogue": {
    "intro": "Офис после обеда. Райан ищет коллегу, а Ханна только что вернулась из командировки.",
    "lines": [
     {
      "who": "Ryan",
      "en": "Hey Hannah, welcome back! Wait — do you know where Paul is? His laptop is still here.",
      "ru": "Привет, Ханна, с возвращением! Погоди — ты не знаешь, где Пол? Его ноутбук всё ещё здесь."
     },
     {
      "who": "Hannah",
      "en": "Oh, he **has gone to** the bank across the street. He left about ten minutes ago.",
      "ru": "О, он ушёл в банк через дорогу. Вышел минут десять назад."
     },
     {
      "who": "Ryan",
      "en": "Got it, thanks! So, how was your trip? You **have been to** Vienna before, right?",
      "ru": "Понял, спасибо! Ну как поездка? Ты же бывала в Вене раньше, да?"
     },
     {
      "who": "Hannah",
      "en": "Actually, no! I **have never been** to Austria before this week.",
      "ru": "Вообще-то нет! Я до этой недели никогда не была в Австрии."
     },
     {
      "who": "Ryan",
      "en": "No way! **Did you have** time to see the city?",
      "ru": "Да ладно! У тебя было время посмотреть город?"
     },
     {
      "who": "Hannah",
      "en": "A little bit! On Wednesday evening, I **walked** around the old centre and **tried** real Viennese strudel.",
      "ru": "Немножко! В среду вечером я прогулялась по старому центру и попробовала настоящий венский штрудель."
     },
     {
      "who": "Ryan",
      "en": "Jealous! I **have been to** Vienna twice — my wife and I **went** there for New Year's in 2023.",
      "ru": "Завидую! Я бывал в Вене дважды — мы с женой ездили туда на Новый год в 2023-м."
     },
     {
      "who": "Hannah",
      "en": "Oh, it must be magical in winter! Wait... **where has** my coffee mug **gone**?",
      "ru": "О, зимой там, наверное, волшебно! Погоди... а куда делась моя кружка для кофе?"
     },
     {
      "who": "Ryan",
      "en": "Haha, check the dishwasher — Paul **put** all the mugs in before he left!",
      "ru": "Ха-ха, проверь посудомойку — Пол сложил туда все кружки перед уходом!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение сестре про семейный вечер.",
    "en": "Hey, are you coming over tonight? Just letting you know who's around: Mum **has gone to** the bakery to pick up a cake, and Dad **has gone** to pick up Grandma from the station — so they'll both be back in about half an hour. I **have already been to** the supermarket and bought everything for dinner! By the way, **have you ever been to** that new board-game shop near the park? I **went** there on my way home and **bought** a super fun game for tonight. Text me when you're on your way!",
    "ru": "Привет, ты придёшь сегодня вечером? Просто сообщаю, кто где: мама ушла в пекарню забрать торт, а папа уехал встречать бабушку на вокзал — так что они оба вернутся примерно через полчаса. Я уже сходила в супермаркет и купила всё для ужина! Кстати, ты когда-нибудь была в том новом магазине настольных игр возле парка? Я зашла туда по дороге домой и купила супервесёлую игру на сегодня. Напиши, когда будешь в пути!"
   }
  }
 },
 {
  "id": "a2-12",
  "level": "A2",
  "title": "🔄 Тренажёр «какое время выбрать»: алгоритм A1 + A2",
  "goal": "Быстро выбираю время по алгоритму A1 + A2",
  "match": [
   "какое время выбрать",
   "все времена A1 A2",
   "сводка времён",
   "алгоритм времён",
   "tenses review",
   "повторение времён",
   "🔄 Тренажёр «какое время выбрать»: алгоритм A1 + A2"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "past simple",
   "past continuous",
   "future",
   "review"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Поздравляю — ты только что закрыл всю базовую систему времён английского уровней A1 и A2! В твоём арсенале уже **семь рабочих инструментов**: Present Simple, Present Continuous, Past Simple, Past Continuous, `used to`, Present Perfect и способы говорить о будущем (`will`, `be going to`, Present Continuous)."
   },
   {
    "type": "p",
    "text": "Но есть классический эффект: в отдельном уроке всё понятно, а в живом разговоре мозг подвисает — *«Стоп, здесь `went`, `was going` или `have been`?!»* Этот урок — твой **навигатор и тренажёр**. Мы соберём чёткий пошаговый алгоритм и прогоним его на 6 реальных бытовых ситуациях."
   },
   {
    "type": "h",
    "text": "Главный алгоритм выбора времени (6 вопросов себе за 2 секунды)"
   },
   {
    "type": "p",
    "text": "```"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это про РЕГУЛЯРНОСТЬ, привычку сейчас, факт или расписание?"
    ]
   },
   {
    "type": "p",
    "text": "└─ ДА → Present Simple (I work / Do you work?)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это ПРОЦЕСС прямо сейчас или временная ситуация в эти дни?"
    ]
   },
   {
    "type": "p",
    "text": "└─ ДА → Present Continuous (I'm working / Are you working?)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это ПРОШЛОЕ с закрытой датой («когда?»: yesterday, in 2020, ago) или цепочка событий?"
    ]
   },
   {
    "type": "p",
    "text": "├─ ДА (короткий факт / цепочка) → Past Simple (I worked / Did you work?)"
   },
   {
    "type": "p",
    "text": "├─ ДА (процесс в момент прошлого / фон) → Past Continuous (I was working when…)"
   },
   {
    "type": "p",
    "text": "└─ ДА (привычка/состояние раньше, сейчас уже нет) → used to (I used to work)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это ПРОШЛОЕ без закрытой даты, но с СВЯЗЬЮ С «СЕЙЧАС» (опыт, свежий результат, длительность for/since)?"
    ]
   },
   {
    "type": "p",
    "text": "└─ ДА → Present Perfect (I've worked / Have you ever…?)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Это БУДУЩЕЕ?"
    ]
   },
   {
    "type": "p",
    "text": "├─ Решение прямо сейчас / обещание / прогноз по мнению → will (I'll help you!)"
   },
   {
    "type": "p",
    "text": "├─ План / намерение / прогноз по фактам → be going to (I'm going to move.)"
   },
   {
    "type": "p",
    "text": "└─ Твёрдая договорённость с датой/местом → Present Continuous (I'm meeting Sam at 6.)"
   },
   {
    "type": "p",
    "text": "```"
   },
   {
    "type": "h",
    "text": "Один глагол во всех временах A1 + A2 (глагол `watch` / `live`)"
   },
   {
    "type": "p",
    "text": "Посмотри, как меняется смысл одной и той же ситуации в зависимости от выбора:"
   },
   {
    "type": "table",
    "head": [
     "Время",
     "Пример",
     "Скрытый смысл для носителя"
    ],
    "rows": [
     [
      "**Present Simple**",
      "I watch the news every morning.",
      "Привычка, повторяется регулярно"
     ],
     [
      "**Present Continuous**",
      "Shh! I'm watching the match right now.",
      "Процесс в эту секунду"
     ],
     [
      "**Past Simple**",
      "I watched that film last night.",
      "Закрытое прошлое, известна дата"
     ],
     [
      "**Past Continuous**",
      "I was watching TV when you called.",
      "Длительный фон, который прервали"
     ],
     [
      "**`used to`**",
      "I used to watch cartoons after school.",
      "Старая привычка, сейчас уже нет"
     ],
     [
      "**Present Perfect**",
      "I've already watched this episode!",
      "Результат сейчас (спойлеры не страшны!)"
     ],
     [
      "**Future (`going to`)**",
      "I'm going to watch it tonight.",
      "Готовый план на вечер"
     ],
     [
      "**Future (`will`)**",
      "Sounds cool — I'll watch it tonight!",
      "Спонтанное решение прямо сейчас"
     ]
    ]
   },
   {
    "type": "h",
    "text": "6 мини-ситуаций: тренируем алгоритм на практике"
   },
   {
    "type": "p",
    "text": "Попробуй мысленно выбрать время до того, как прочитаешь разбор:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**☕ В кофейне: бариста предлагает чизкейк, а ты только что пообедал.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* результат важен сейчас («я сытый»), точное время не называем → **Present Perfect**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*No thanks, I've just had lunch!*",
      "note": "Но если хочешь добавить «час назад» → *I had lunch an hour ago* — Past Simple!",
      "good": true,
      "audio": "a2-12-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**✈️ В аэропорту: ты звонишь другу и объясняешь, почему не ответил в такси 20 минут назад.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* в момент звонка я был в процессе, плюс короткое прерывающее событие → **Past Continuous + Past Simple**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sorry! I was talking to the taxi driver when you called.*",
      "good": true,
      "audio": "a2-12-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**💼 На собеседовании: спрашивают, как давно ты знаешь Python / работаешь в маркетинге.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* началось в прошлом и длится до сих пор (`for/since`) → **Present Perfect** (НЕ Present Simple!)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I've worked in marketing for four years.*",
      "good": true,
      "audio": "a2-12-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**🌧️ Смотришь в окно: чёрные тучи, а друг забыл зонт.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* прогноз по очевидным фактам прямо перед глазами → **`be going to`**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Take an umbrella! Look at those clouds — it's going to rain!*",
      "good": true,
      "audio": "a2-12-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**📱 В чате с другом: он просит помочь перетащить диван в субботу, ты соглашаешься прямо сейчас.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* спонтанное решение / обещание в момент речи → **`will`**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sure, no problem! I'll help you on Saturday.*",
      "note": "А если ты уже договорился с врачом на субботу в 11:00 → *Sorry, I'm seeing my dentist at 11* — **Present Continuous**!",
      "good": true,
      "audio": "a2-12-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**🏡 Встречаешь старого соседа: вспоминаешь, каким был ваш район 10 лет назад.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Мысль:* состояние в прошлом с контрастом «сейчас уже не так» → **`used to`**."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*There used to be a little bookshop here, remember?*",
      "good": true,
      "audio": "a2-12-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: главная причина путаницы"
   },
   {
    "type": "p",
    "text": "В русском языке всего **три** времени (прошлое, настоящее, будущее), и всё остальное мы докручиваем интонацией или словами «уже», «раньше», «прямо сейчас». В английском **само время глагола несёт половину смысла**! Поэтому, прежде чем переводить русское «Я работал», «Я иду» или «Я посмотрю», всегда задавай себе вопрос: **«Что я хочу сообщить слушателю — регулярность, процесс, закрытый факт, результат сейчас или план?»**"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Интересный факт про ошибку самого сценариста Голливуда:** посмотри на цитату ниже — даже оскароносные носители языка иногда путают *названия* времён, но при этом безошибочно чувствуют их *драматический эффект*! В реальном полёте «Аполлона-13» астронавты сказали **we've had a problem** (Present Perfect: «у нас только что случилась проблема — и мы видим её последствия»). В фильме 1995 года реплику поменяли на **we have a problem** (Present Simple: «у нас прямо сейчас проблема!»), чтобы зритель сильнее вжался в кресло."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I work in this office since 2022",
      "good": "**I've worked in this office since 2022.**",
      "why": "С `since/for` для ситуации до настоящего момента нужен Present Perfect, а не Present Simple."
     },
     {
      "bad": "I've met him when I was walking the dog",
      "good": "**I met him when I was walking the dog.**",
      "why": "Событие привязано к конкретному моменту прошлого (`when I was walking`) → Past Simple, не Present Perfect."
     },
     {
      "bad": "Look at the phone — I'm going to answer it!",
      "good": "**I'll answer it!**",
      "why": "Спонтанное решение в момент речи (телефон звонит прямо сейчас) → `will`, а не заранее обдуманный план `be going to`."
     },
     {
      "bad": "*Tomorrow at 6 pm I will meet my dentist.* (запись уже есть)",
      "good": "**Tomorrow at 6 pm I'm seeing / meeting my dentist.**",
      "why": "Твёрдая личная договорённость с точным временем звучит естественнее в Present Continuous."
     },
     {
      "bad": "I used to go to Paris in 2021",
      "good": "**I went to Paris in 2021.**",
      "why": "Разовая поездка с датой → Past Simple, а не `used to`."
     },
     {
      "bad": "I'm knowing him for ten years",
      "good": "**I've known him for ten years.**",
      "why": "Двойная ловушка: `know` не ставится в Continuous, а длительность до сейчас требует Present Perfect."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-12-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Past Simple",
     "Present Perfect (`have + V3`)",
     "Past Continuous",
     "Present Simple"
    ],
    "answer": 1,
    "prompt": "Сценарист «Аполлона-13» назвал реальную фразу *\"Houston, we've had a problem\"* временем Past Perfect. Какое это время на самом деле?",
    "explain": "`'ve had` расшифровывается как `have had`, то есть Present Perfect (Past Perfect выглядел бы как `we had had`)."
   },
   {
    "id": "a2-12-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Present Perfect + Past Simple",
     "Past Continuous + Past Simple",
     "`used to` + Past Simple",
     "Present Continuous + Past Simple"
    ],
    "answer": 1,
    "prompt": "Какое время подходит для фразы «Вчера в 8 вечера я ужинал, когда погас свет»?",
    "explain": "Длительный фон в момент прошлого (`was having dinner`) прерывается коротким событием (`when the lights went out`)."
   },
   {
    "id": "a2-12-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "am paying",
     "'ll",
     "have",
     "was"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Oh, you forgot your wallet? Don't worry, I ___ pay for your coffee!",
    "explain": "Это спонтанное решение, принятое прямо в момент разговора → `will` (`'ll`)."
   },
   {
    "id": "a2-12-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "live",
     "lived",
     "have lived",
     "were living"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "My parents ___ in that house for twenty years, and they still love it.",
    "explain": "Действие началось 20 лет назад и продолжается до сих пор (`still love it`) → Present Perfect."
   },
   {
    "id": "a2-12-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «В субботу вечером мы встречаемся с друзьями»",
    "tiles": [
     "friends",
     "We",
     "are meeting",
     "on Saturday evening.",
     "our",
     "will meet"
    ],
    "extra": 1,
    "answer": "We are meeting our friends on Saturday evening.",
    "explain": "Твёрдая договорённость на конкретный вечер передаётся через Present Continuous (`are meeting`)."
   },
   {
    "id": "a2-12-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение «Раньше я не пил чай, но теперь пью каждый день»",
    "tiles": [
     "drink",
     "I",
     "didn't",
     "use to",
     "tea,",
     "but now I do every day.",
     "used to"
    ],
    "extra": 1,
    "answer": "I didn't use to drink tea, but now I do every day.",
    "explain": "Контраст прошлой привычки с настоящим — `didn't use to` (без `-d`)."
   },
   {
    "id": "a2-12-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «When have you bought your new bike?»",
    "answer": "When did you buy your new bike?",
    "accept": [],
    "explain": "Вопрос `When…?` спрашивает о точке в прошлом и всегда требует Past Simple.",
    "wasFix": true
   },
   {
    "id": "a2-12-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Смотри на эти чёрные тучи — сейчас пойдёт дождь!»",
    "answer": "Look at those dark clouds — it's going to rain!",
    "accept": [
     "Look at these black clouds — it is going to rain!"
    ],
    "explain": "Прогноз на основе очевидных признаков прямо сейчас строится через `be going to`."
   },
   {
    "id": "a2-12-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Present Simple и Present Simple",
     "Present Perfect и Past Simple",
     "Past Simple и Past Continuous",
     "Present Perfect и Present Perfect"
    ],
    "answer": 1,
    "audio": "Have you read this book? — Yes, I read it last summer.",
    "prompt": "Какие два времени прозвучали в этом мини-диалоге?",
    "explain": "Вопрос об опыте без даты — `Have you read` (`/red/`, V3), ответ с датой `last summer` — `read` (`/red/`, V2 Past Simple)."
   },
   {
    "id": "a2-12-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I talk to a client",
     "I'm talking to a client at the moment",
     "I've talked to a client right now",
     "I was talking to a client right now"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Max",
      "en": "Hey, can we talk for five minutes?"
     },
     {
      "who": "Eva",
      "en": "Sorry, not right now! ___"
     },
     {
      "who": "Max",
      "en": "No worries, I'll call you later."
     }
    ],
    "explain": "Действие происходит прямо в эту секунду (`right now / at the moment`) → Present Continuous."
   }
  ],
  "summary": {
   "text": "Не переводи русское время дословно — определяй задачу: регулярность (`Present Simple`), процесс сейчас (`Present Continuous`), закрытое прошлое с датой (`Past Simple`), фон в прошлом (`Past Continuous`), прежняя привычка (`used to`), связь с «сейчас» без даты (`Present Perfect`), план (`be going to`), договорённость (`Present Continuous`) или решение на месте (`will`).",
   "example": {
    "en": "I used to hate running, I started last year, I've already run two 10K races, and next month I'm running a half-marathon!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Пара для разбора:"
    }
   ],
   "dialogue": {
    "intro": "Субботнее утро. Кира и Сэм планируют выходные и заодно обсуждают вчерашний вечер.",
    "lines": [
     {
      "who": "Sam",
      "en": "Morning! You look tired. What time **did you get** home last night?",
      "ru": "Доброе утро! Выглядишь уставшей. Во сколько ты вчера пришла домой?"
     },
     {
      "who": "Kira",
      "en": "Around midnight. While I **was waiting** for the last bus, it **started** pouring, so I **took** a taxi.",
      "ru": "Около полуночи. Пока я ждала последний автобус, полил ливень, так что я взяла такси."
     },
     {
      "who": "Sam",
      "en": "Ouch! Well, **I've just made** fresh pancakes. Want some?",
      "ru": "Ой! Ну, я только что нажарил свежих панкейков. Хочешь?"
     },
     {
      "who": "Kira",
      "en": "Yes, please! Honestly, I **haven't had** pancakes **for** months. Wait — **didn't you use to** hate cooking in the morning?",
      "ru": "Да, пожалуйста! Честно, я не ела панкейки уже несколько месяцев. Погоди — ты разве раньше не ненавидел готовить по утрам?"
     },
     {
      "who": "Sam",
      "en": "Haha, I **used to**, yeah! Now I actually **enjoy** it on weekends. So, what **are you doing** this afternoon?",
      "ru": "Ха-ха, раньше да! А теперь мне это реально нравится по выходным. Итак, что ты делаешь сегодня днём?"
     },
     {
      "who": "Kira",
      "en": "**I'm meeting** Maya at two o'clock to look at a flat she wants to rent.",
      "ru": "Я встречаюсь с Майей в два часа, чтобы посмотреть квартиру, которую она хочет снять."
     },
     {
      "who": "Sam",
      "en": "Nice! **Has she found** a good place **yet**?",
      "ru": "Круто! Она уже нашла хороший вариант?"
     },
     {
      "who": "Kira",
      "en": "Not quite, she **has seen** four flats this week already. Look, the sky is clearing up — it **isn't going to rain** today!",
      "ru": "Не совсем, она на этой неделе посмотрела уже четыре квартиры. Смотри, небо проясняется — сегодня дождя не будет!"
     },
     {
      "who": "Sam",
      "en": "Awesome! Then **I'll go** for a run in the park after breakfast.",
      "ru": "Супер! Тогда я схожу на пробежку в парк после завтрака."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое другу перед переездом в другой город.",
    "en": "Hey! Big news — **I'm moving** to Lisbon next month! **I've wanted** to live near the ocean **for** years, and **last week** my company finally **approved** my transfer. When my boss **called** me with the news, I **was sitting** in a noisy café and literally **jumped** out of my chair! **I've already found** a tiny flat near the centre, though I **haven't packed** a single box **yet**. I **used to think** moving abroad was impossible, and now it **is actually happening**! I **promise I'll send** you photos as soon as I arrive — and you definitely **have to** come visit!",
    "ru": "Привет! Большие новости — в следующем месяце я переезжаю в Лиссабон! Я годами мечтал жить у океана, и на прошлой неделе моя компания наконец одобрила мой перевод. Когда босс позвонил мне с этой новостью, я сидел в шумной кофейне и буквально подпрыгнул на стуле! Я уже нашёл крошечную квартиру недалеко от центра, хотя ещё не упаковал ни одной коробки. Раньше я думал, что переехать за границу невозможно, а теперь это реально происходит! Обещаю, я пришлю тебе фотки, как только приеду — и ты точно должен приехать в гости!"
   }
  }
 },
 {
  "id": "a2-13",
  "level": "A2",
  "title": "Сравнительная и превосходная степень прилагательных",
  "goal": "Сравниваю: bigger, more expensive, the best",
  "match": [
   "степени сравнения",
   "comparatives and superlatives",
   "bigger and the biggest",
   "more и most",
   "good better best",
   "сравнение прилагательных",
   "Сравнительная и превосходная степень прилагательных"
  ],
  "tags": [
   "comparatives",
   "superlatives",
   "adjectives",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Каждый день мы что-то сравниваем: выбираем отель подешевле, телефон с камерой получше, дорогу покороче или рассказываем другу про *самый вкусный* кофе в городе. Без степеней сравнения твоя речь застревает на уровне «этот хороший, а тот хороший ещё сильнее»."
   },
   {
    "type": "p",
    "text": "В английском система сравнений удивительно логичная — почти математическая. Тебе нужно запомнить всего два пути (короткие слова против длинных) и горстку главных исключений, которые и так постоянно на слуху."
   },
   {
    "type": "h",
    "text": "Как это устроено: короткие vs длинные прилагательные"
   },
   {
    "type": "p",
    "text": "Английский смотрит на **длину слова в слогах** (как оно звучит, а не сколько букв на письме!)."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Сравнительная степень (Comparative)** — сравниваем **два** объекта: «больше, дешевле, интереснее». После неё почти всегда идёт слово **==than==** («чем»).",
     "**Превосходная степень (Superlative)** — выбираем **одного чемпиона из трёх и более**: «самый большой, самый дешёвый». Перед ней почти всегда стоит артикль **==the==** (или притяжательное слово вроде *my, our, his*: *my **best** friend*)."
    ]
   },
   {
    "type": "table",
    "head": [
     "Тип прилагательного",
     "Правило",
     "Базовая форма",
     "Сравнительная (+ `than`)",
     "Превосходная (`the` + …)"
    ],
    "rows": [
     [
      "**1 слог** (обычные)",
      "==+ -er / + -est==",
      "cheap, fast, tall",
      "cheap__er__, fast__er__",
      "**the** cheap__est__, **the** fast__est__"
     ],
     [
      "**1 слог на `-e`**",
      "==+ -r / + -st==",
      "nice, safe, large",
      "nice__r__, safe__r__",
      "**the** nice__st__, **the** safe__st__"
     ],
     [
      "**1 слог: согласн. + 1 гласн. + 1 согласн.**",
      "Удваиваем последнюю согласную + `-er / -est`",
      "big, hot, thin",
      "bi__gger__, ho__tter__",
      "**the** bi__ggest__, **the** ho__ttest__"
     ],
     [
      "**2 слога на `-y`**",
      "Меняем `y` → `i` + `-er / -est`",
      "easy, busy, happy",
      "eas__ier__, bus__ier__",
      "**the** eas__iest__, **the** bus__iest__"
     ],
     [
      "**2+ слога** (длинные)",
      "==more / the most + прилаг.==",
      "expensive, modern, crowded",
      "**more** expensive, **more** modern",
      "**the most** expensive, **the most** modern"
     ],
     [
      "**Исключения**",
      "Учим наизусть!",
      "**good, bad, far**",
      "**better, worse, farther / further**",
      "**the best, the worst, the farthest / furthest**"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Важные тонкости и исключения"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Тройка чемпионов-исключений:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**good → better → the best** (*хороший — лучше",
      "ru": "самый лучший*)",
      "audio": "a2-13-01.mp3"
     },
     {
      "en": "**bad → worse → the worst** (*плохой — хуже",
      "ru": "самый худший*)",
      "audio": "a2-13-02.mp3"
     },
     {
      "en": "**far → farther / further → the farthest / the furthest** (*далёкий — дальше",
      "ru": "самый далёкий*)",
      "audio": "a2-13-03.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "*В чём разница между `farther` и `further`?* Для **физического расстояния** подходят оба (*My office is farther/further than yours*), но в значении **«дополнительный, дальнейший»** работает **только `further`**: *Call us for __further__ information* (*Позвоните нам для получения дополнительной информации*)."
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Двусложные «хамелеоны».** Несколько коротких двусложных прилагательных (*quiet, clever, simple, narrow, gentle*) дружат **с обоими способами**: можно сказать и *quieter / the quietest*, и *more quiet / the most quiet*. На слух вариант с `-er / -est` обычно звучит живее.",
     "**Предлоги `in` и `of` после превосходной степени:**",
     "Перед **местами и группами людей** (город, страна, мир, компания, команда) ставь **==in==**, а НЕ `of`!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It's **the best** ramen shop __in__ the city.",
      "ru": "Это лучший рамен в городе.",
      "audio": "a2-13-04.mp3"
     },
     {
      "en": "She's **the youngest** manager __in__ our team.",
      "ru": "Она самый молодой менеджер в нашей команде.",
      "audio": "a2-13-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Перед **периодами времени** и **множественным числом** ставь **==of==**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That was **the happiest** day __of__ my life!",
      "ru": "Это был самый счастливый день в моей жизни!",
      "audio": "a2-13-06.mp3"
     },
     {
      "en": "August is **the hottest** month __of__ the year. — *Август",
      "ru": "самый жаркий месяц в году.*",
      "audio": "a2-13-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Золотая связка с Блоком 2:** превосходная степень обожает Present Perfect + `ever`:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This is **the worst** coffee I've __ever__ had!",
      "ru": "Это худший кофе, который я когда-либо пил!",
      "audio": "a2-13-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запрет на двойное сравнение!** По-русски мы иногда эмоционально говорим «более лучший» или «самый наилучший». В английском ==more better==, ==more cheaper== и ==the most biggest== — грубейшая ошибка. Либо хвост `-er / -est`, либо `more / most`, **никогда оба сразу!**",
     "**Артикль `the` перед превосходной степенью.** В русском артиклей нет, поэтому ученики массово его теряют: ~~It is cheapest hotel~~ → ✅ **It is __the__ cheapest hotel.** (Исключение: если уже стоит притяжательное местоимение *my/your/his/our*, артикль `the` не нужен: *my best friend*, НЕ ~~my the best friend~~!)",
     "**Слово `than` vs `that` / `then`.** После сравнительной степени всегда пишется **`than`** через **`a`** (*faster than*), а не `then` («потом») и не `that` («что/тот»)."
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** старые учебники требуют писать *He is taller than **I** (am)*, уверяя, что *than me* — ошибка. В реальной жизни (и в британском, и в американском английском) **99% носителей говорят `than me / than him / than her`** (*My sister is two years older than me*). Вариант *than I* без глагола звучит сегодня чересчур книжно и старомодно; если хочешь звучать аккуратно в формальном письме, просто добавь глагол: *He is taller than I **am***."
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This train is __faster than__ the bus, and it's __more comfortable__ too.",
      "ru": "Этот поезд быстрее автобуса, да и удобнее тоже.",
      "audio": "a2-13-09.mp3"
     },
     {
      "en": "My new flat is __smaller than__ my old one, but the location is __better__.",
      "ru": "Моя новая квартира меньше старой, но расположение лучше.",
      "audio": "a2-13-10.mp3"
     },
     {
      "en": "Today is __hotter than__ yesterday — let's go to the beach! — *Сегодня жарче, чем вчера",
      "ru": "поехали на пляж!*",
      "audio": "a2-13-11.mp3"
     },
     {
      "en": "Learning Spanish was __easier than__ I expected.",
      "ru": "Учить испанский оказалось проще, чем я ожидал.",
      "audio": "a2-13-12.mp3"
     },
     {
      "en": "Which phone has __the best__ camera for night photos?",
      "ru": "У какого телефона лучшая камера для ночных фото?",
      "audio": "a2-13-13.mp3"
     },
     {
      "en": "That flight delay was __the worst__ part __of__ our trip.",
      "ru": "Та задержка рейса была худшей частью нашей поездки.",
      "audio": "a2-13-14.mp3"
     },
     {
      "en": "Is Tokyo __more expensive than__ London?",
      "ru": "Токио дороже Лондона?",
      "audio": "a2-13-15.mp3"
     },
     {
      "en": "He's __the funniest__ guy __in__ the office, everyone loves his stories.",
      "ru": "Он самый весёлый парень в офисе, все обожают его истории.",
      "audio": "a2-13-16.mp3"
     },
     {
      "en": "The traffic gets __busier__ after five o'clock.",
      "ru": "Движение становится плотнее после пяти часов.",
      "audio": "a2-13-17.mp3"
     },
     {
      "en": "Let's move to a __quieter__ table — I can't hear you here. — *Давай пересядем за столик потише",
      "ru": "я тебя здесь не слышу.*",
      "audio": "a2-13-18.mp3"
     },
     {
      "en": "That's __the most boring__ presentation I've ever seen.",
      "ru": "Это самая скучная презентация, которую я когда-либо видел.",
      "audio": "a2-13-19.mp3"
     },
     {
      "en": "Our hotel was __farther__ from the sea __than__ the map showed.",
      "ru": "Наш отель оказался дальше от моря, чем показывала карта.",
      "audio": "a2-13-20.mp3"
     },
     {
      "en": "Please email us if you need any __further__ details.",
      "ru": "Пожалуйста, напишите нам, если вам понадобятся дополнительные детали.",
      "audio": "a2-13-21.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "This laptop is more better than my old one",
      "good": "**This laptop is better than my old one.**",
      "why": "`Better` уже в сравнительной степени; слово `more` перед `-er` и исключениями запрещено."
     },
     {
      "bad": "That's the most cheap café on this street",
      "good": "**That's the cheapest café on this street.**",
      "why": "`Cheap` — короткое односложное слово, оно берёт `-est`, а не `most`."
     },
     {
      "bad": "He is taller then me",
      "good": "**He is taller than me.**",
      "why": "Для сравнения всегда пишется `than` (через `a`), а `then` значит «потом»."
     },
     {
      "bad": "She is smartest student in our class",
      "good": "**She is the smartest student in our class.**",
      "why": "Перед превосходной степенью обязательно нужен артикль `the`."
     },
     {
      "bad": "It's the best restaurant of the city",
      "good": "**It's the best restaurant in the city.**",
      "why": "С местами и группами после превосходной степени используется предлог `in`, а не `of`."
     },
     {
      "bad": "Today the weather is badder than yesterday",
      "good": "**Today the weather is worse than yesterday.**",
      "why": "`Bad` — неправильное прилагательное (`bad – worse – the worst`), формы `badder` не существует."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-13-q01",
    "type": "choice",
    "tag": "comparatives",
    "options": [
     "big → biger, easy → easyer, bad → badder",
     "hot → hotter, busy → busier, bad → worse",
     "nice → more nice, good → better, far → farer",
     "cheap → the most cheap, thin → thinner, good → the best"
    ],
    "answer": 1,
    "prompt": "В какой строке **все три** формы степеней сравнения образованы правильно?",
    "explain": "В `hotter` удваивается `t`, в `busier` `y` меняется на `i`, а `bad` — исключение (`worse`)."
   },
   {
    "id": "a2-13-q02",
    "type": "choice",
    "tag": "comparatives",
    "options": [
     "Так пишется только в американском варианте",
     "Односложное прилагательное с одной краткой гласной и одной согласной на конце удваивает согласную перед `-er`",
     "Это неправильное исключение",
     "Потому что перед ним стоит артикль `a`"
    ],
    "answer": 1,
    "prompt": "В знаменитой цитате из фильма «Челюсти» (*\"You're gonna need a bigger boat.\"*) почему в слове `bigger` две буквы `g`?",
    "explain": "По правилу CVC (согласная-гласная-согласная) в односложных прилагательных конечная согласная удваивается (`big → bigger`)."
   },
   {
    "id": "a2-13-q03",
    "type": "fill",
    "tag": "comparatives",
    "options": [
     "worse",
     "the baddest",
     "the worst",
     "most worst"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "This is ___ movie I have ever watched in my entire life!",
    "explain": "Превосходная степень исключения `bad` — строго `the worst`."
   },
   {
    "id": "a2-13-q04",
    "type": "fill",
    "tag": "comparatives",
    "options": [
     "of",
     "in",
     "at",
     "from"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Prague is probably the most beautiful city ___ Europe.",
    "explain": "После превосходной степени с географическими местами используется предлог `in`."
   },
   {
    "id": "a2-13-q05",
    "type": "build",
    "tag": "comparatives",
    "prompt": "Собери предложение «Мой новый офис ближе к дому, чем старый»",
    "tiles": [
     "my old one.",
     "closer",
     "My new office",
     "than",
     "to home",
     "is",
     "more",
     "then"
    ],
    "extra": 2,
    "answer": "My new office is closer to home than my old one.",
    "explain": "`close` — односложное прилагательное на `-e` (`closer`), а для сравнения используется `than`."
   },
   {
    "id": "a2-13-q06",
    "type": "build",
    "tag": "comparatives",
    "prompt": "Собери предложение «Этот вопрос проще, чем я думал»",
    "tiles": [
     "I thought.",
     "This question",
     "easier",
     "is",
     "than",
     "more",
     "easyer"
    ],
    "extra": 2,
    "answer": "This question is easier than I thought.",
    "explain": "Двусложное прилагательное на `-y` меняет `y` на `ier` (`easier`) без `more`."
   },
   {
    "id": "a2-13-q07",
    "type": "type",
    "tag": "comparatives",
    "prompt": "Исправь предложение: «Who is the most tall person in your family?»",
    "answer": "Who is the tallest person in your family?",
    "accept": [],
    "explain": "`tall` состоит из одного слога, поэтому его превосходная степень образуется через `-est`, а не `most`.",
    "wasFix": true
   },
   {
    "id": "a2-13-q08",
    "type": "type",
    "tag": "comparatives",
    "prompt": "Переведи на английский: «Самолёт быстрее, но поезд дешевле.»",
    "answer": "A plane is faster, but a train is cheaper.",
    "accept": [
     "The plane is faster, but the train is cheaper.",
     "Planes are faster, but trains are cheaper."
    ],
    "explain": "Оба прилагательных короткие односложные — добавляем `-er` (`faster`, `cheaper`)."
   },
   {
    "id": "a2-13-q09",
    "type": "listen",
    "tag": "comparatives",
    "options": [
     "Это грубая ошибка, так никто не говорит",
     "Это абсолютно нормальный стандарт живой разговорной речи",
     "Так говорят только дети",
     "Здесь перепутали `than` и `then`"
    ],
    "answer": 1,
    "audio": "My brother is three years younger than me.",
    "prompt": "Как носители оценивают конструкцию `than me` в этой фразе?",
    "explain": "В современном разговорном английском `than me / him / her` — естественная норма."
   },
   {
    "id": "a2-13-q10",
    "type": "dialog",
    "tag": "comparatives",
    "options": [
     "It's more quiet and has the most good pasta of the town",
     "It's quieter and has the best pasta in town",
     "It's more quieter and has better pasta in town",
     "It's quietest and has the goodest pasta in town"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Should we go to the Italian place or the burger bar?"
     },
     {
      "who": "Maya",
      "en": "Let's go to the Italian place! ___"
     },
     {
      "who": "Ben",
      "en": "Sold! Let's go."
     }
    ],
    "explain": "Сравнительная степень `quieter`, превосходная степень исключения `the best`, и предлог `in` с местом (`in town`)."
   }
  ],
  "summary": {
   "text": "Короткие прилагательные (1 слог и 2 слога на `-y`) берут `-er / the -est`, длинные — `more / the most`, а главные исключения — `good–better–best`, `bad–worse–worst`, `far–farther/further–farthest/furthest`. Никогда не ставь `more` и `-er` вместе, пиши `than` через `a` и ставь `in` перед местами после превосходной степени.",
   "example": {
    "en": "The train is slower than the plane, but it's the most relaxing way to travel in Europe.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You're gonna need a bigger boat.",
     "src": "Шеф Мартин Броди, «Челюсти» (1975), 1:21:27",
     "ru": "«Вам понадобится лодка побольше».",
     "why": "`bigger` — сравнительная степень короткого прилагательного `big` с удвоением согласной (`g → gg`). Соавтор сценария Карл Готтлиб рассказал *The Hollywood Reporter* (2016), что актёр Рой Шайдер сымпровизировал эту реплику из шутки, ходившей на съёмочной площадке. В списке 100 лучших киноцитат AFI она занимает 35-е место — и её постоянно ошибочно цитируют как *\"We're gonna…\"*."
    }
   ],
   "dialogue": {
    "intro": "Лена и Пол выбирают отель для поездки на выходные в Барселону.",
    "lines": [
     {
      "who": "Lena",
      "en": "Okay, I've narrowed it down to two hotels. Hotel Sol is **cheaper than** Hotel Marina — it's eighty euros a night.",
      "ru": "Так, я сузила выбор до двух отелей. Отель «Соль» дешевле отеля «Марина» — восемьдесят евро за ночь."
     },
     {
      "who": "Paul",
      "en": "Nice! Is it **closer** to the city centre?",
      "ru": "Неплохо! Он ближе к центру города?"
     },
     {
      "who": "Lena",
      "en": "Actually, no. Hotel Marina is in a much **better** area, right next to the beach. Hotel Sol is **farther** from the sea, near the train station.",
      "ru": "Вообще-то нет. Отель «Марина» в гораздо более хорошем районе, прямо рядом с пляжем. «Соль» дальше от моря, около вокзала."
     },
     {
      "who": "Paul",
      "en": "Hmm. What do the reviews say? Which one is **cleaner**?",
      "ru": "Хм. Что говорят отзывы? Какой из них чище?"
     },
     {
      "who": "Lena",
      "en": "Hotel Marina has **the highest** rating — 9.4! People say the rooms are **bigger** and **quieter than** at Hotel Sol.",
      "ru": "У отеля «Марина» самый высокий рейтинг — 9,4! Люди пишут, что номера там больше и тише, чем в «Соль»."
     },
     {
      "who": "Paul",
      "en": "Wait, how much **more expensive** is it?",
      "ru": "Погоди, а насколько он дороже?"
     },
     {
      "who": "Lena",
      "en": "About thirty euros more per night. Oh, and Hotel Marina includes breakfast — apparently it's **the best** hotel breakfast **in** the neighbourhood!",
      "ru": "Примерно на тридцать евро за ночь. О, и в «Марине» включён завтрак — судя по всему, это лучший отельный завтрак в округе!"
     },
     {
      "who": "Paul",
      "en": "Well, you know me: I get grumpy when I'm hungry. Plus, it's only two nights, right? Let's pick **the nicer** one!",
      "ru": "Ну, ты меня знаешь: я становлюсь ворчливым, когда голоден. Плюс это всего две ночи, верно? Давай выберем тот, что получше!"
     },
     {
      "who": "Lena",
      "en": "Deal! Booking Hotel Marina right now.",
      "ru": "Договорились! Бронирую «Марину» прямо сейчас."
     }
    ]
   },
   "monologue": {
    "intro": "Отзыв в подкасте о переходе с большого телефона на компактный.",
    "en": "Last month I finally switched from a giant phone to a **smaller** model, and honestly, it's **the best** tech decision I've made this year. My old phone had a **bigger** screen and slightly **better** battery life, sure, but it was **heavier than** a brick! This new one is **lighter**, **easier** to hold with one hand, and fits into every jacket pocket. The camera is actually **sharper than** my old one, especially in low light. Sure, watching movies on a train is **less comfortable** on a tiny screen, and it wasn't **the cheapest** phone **in** the store — but for daily life, smaller really is **better**!",
    "ru": "В прошлом месяце я наконец перешёл с гигантского телефона на модель поменьше, и, честно говоря, это лучшее техническое решение за весь год. У моего старого телефона был экран побольше и батарея чуть лучше, конечно, но он был тяжелее кирпича! Этот новый легче, его проще держать одной рукой, и он помещается в любой карман куртки. Камера на самом деле чётче, чем у старого, особенно при слабом освещении. Конечно, смотреть фильмы в поезде менее удобно на маленьком экране, да и это был не самый дешёвый телефон в магазине — но для повседневной жизни компактный вариант реально лучше!"
   }
  }
 },
 {
  "id": "a2-14",
  "level": "A2",
  "title": "Тонкие сравнения: `as…as`, `too / enough`, `much + comparative`",
  "goal": "Сравниваю тоньше: as…as, too, enough, much better",
  "match": [
   "as as",
   "too и enough",
   "much cheaper",
   "сравнение равенства",
   "not as as",
   "усиление сравнения",
   "Тонкие сравнения: `as…as`, `too / enough`, `much + comparative`"
  ],
  "tags": [
   "comparatives",
   "adjectives",
   "quantifiers",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Сравнения в духе «А больше Б» быстро надоедают — реальная жизнь тоньше. Тебе нужно сказать:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Этот телефон **такой же хороший, как** тот, но **не такой дорогой**» (`as…as`, `not as…as`);",
     "«Куртка **слишком** тесная, а я **недостаточно** высокий для этой полки» (`too` и `enough`);",
     "«Новый ноутбук **намного** быстрее, но **чуть** тяжелее» (`much / a bit` + сравнительная степень)."
    ]
   },
   {
    "type": "p",
    "text": "Эти три конструкции сразу переводят твой английский с «школьного» на живой и гибкий."
   },
   {
    "type": "h",
    "text": "1. Равенство и мягкое сравнение: `(not) as … as`"
   },
   {
    "type": "p",
    "text": "Схема максимально простая — и **главная ловушка**: внутрь `as … as` всегда ставится **обычная (базовая) форма** прилагательного, без `-er` и без `more`!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ **Равенство:** ==as + прилагательное + as== (*такой же …, как*)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My coffee is __as hot as__ yours.",
      "ru": "Мой кофе такой же горячий, как твой.",
      "audio": "a2-14-01.mp3"
     },
     {
      "en": "She's __as tall as__ her older brother now.",
      "ru": "Она сейчас такого же роста, как её старший брат.",
      "audio": "a2-14-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➖ **Неравенство:** ==not as + прилагательное + as== (*не такой …, как*)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This café is __not as expensive as__ the one next door.",
      "ru": "Это кафе не такое дорогое, как соседнее.",
      "audio": "a2-14-03.mp3"
     },
     {
      "en": "The film was__n't as good as__ the book.",
      "ru": "Фильм оказался не таким хорошим, как книга.",
      "audio": "a2-14-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Лайфхак вежливости:** англичане обожают `not as … as`, чтобы смягчить критику! Вместо резкого *Your hotel is worse than mine* («Твой отель хуже моего») скажи *It's **not as nice as** the one we stayed in last year* — звучит в десять раз мягче."
   },
   {
    "type": "h",
    "text": "2. Избыток и достаточность: `too` vs `enough`"
   },
   {
    "type": "p",
    "text": "Здесь **90% ошибок случаются из-за порядка слов**. Запомни жёсткое правило расстановки!"
   },
   {
    "type": "table",
    "head": [
     "Слово",
     "Значение",
     "Железное место в фразе",
     "Пример"
    ],
    "rows": [
     [
      "**too**",
      "слишком (всегда **минус**, проблема!)",
      "==too + прилагательное (+ to V1)==",
      "This bag is **__too heavy__** (to carry)."
     ],
     [
      "**enough** с прилагательным",
      "достаточно …",
      "==прилагательное + enough (+ to V1)==",
      "He isn't **__old enough__** to drive."
     ],
     [
      "**enough** с существительным",
      "достаточно (чего?)",
      "==enough + существительное==",
      "We don't have **__enough time__**."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Посмотри на зеркальное поведение **`enough`**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**ПОСЛЕ** прилагательного / наречия: *warm __enough__*, *fast __enough__*, *big __enough__*, *well __enough__*.",
     "**ПЕРЕД** существительным: *__enough__ money*, *__enough__ chairs*, *__enough__ sleep*."
    ]
   },
   {
    "type": "p",
    "text": "А ещё `too` и `enough` часто добавляют связку **`for + человек + to V1`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The water is **too cold __for me to swim__**.",
      "ru": "Вода слишком холодная, чтобы я плавал.",
      "audio": "a2-14-05.mp3"
     },
     {
      "en": "The instructions were **simple enough __for a child to understand__**.",
      "ru": "Инструкция была достаточно простой, чтобы её понял ребёнок.",
      "audio": "a2-14-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Усиливаем и смягчаем сравнение: `much / a lot / a bit`"
   },
   {
    "type": "p",
    "text": "Как сказать **«намного дешевле»** или **«чуть-чуть лучше»**?"
   },
   {
    "type": "p",
    "text": "В русском мы говорим *«гораздо дешевле»*, а в английском ученики часто лепят ~~very cheaper~~. **СТОП!** Слово `very` ставится только перед обычным прилагательным (*very cheap*), а перед сравнительной степенью (`-er / more`) работают специальные усилители:"
   },
   {
    "type": "table",
    "head": [
     "Оттенок",
     "Слова-модификаторы",
     "Формула",
     "Пример"
    ],
    "rows": [
     [
      "**Большая разница** («намного, гораздо»)",
      "**much**, **a lot**, **far**",
      "==much / a lot + comparative==",
      "Flying is **__much faster__** than driving."
     ],
     [
      "**Маленькая разница** («чуть, немного»)",
      "**a bit**, **a little**, **slightly**",
      "==a bit / a little + comparative==",
      "Today is **__a bit warmer__** than yesterday."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: три главные подставы"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Достаточно старый» → `old enough`, НЕ ~~enough old~~!** По-русски «достаточно» всегда стоит *перед* прилагательным (*достаточно тёплый, достаточно быстрый*). В английском с прилагательными и наречиями `enough` **всегда уезжает вправо**: *warm enough, fast enough*.",
     "**«Слишком дорогой» → `too expensive`, НЕ ~~too much expensive~~!** Слово `too much` работает с неисчисляемыми существительными (*too much sugar, too much work*). Перед прилагательным стоит **одно одинокое `too`** (*too expensive, too loud*). (Но внимание: перед **сравнительной** степенью `much` как раз нужен — *too much* нет, а вот **much too expensive** = «ну уж слишком дорогой» возможно!)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`too` ≠ `very`!** Русское «Он слишком добрый» иногда говорят с восхищением. В английском **`too` почти всегда означает проблему** («больше, чем нужно, и это мешает»). Если ты хочешь просто похвалить кофе — скажи *This coffee is **very** good*, а НЕ ~~too good~~ (если только не имеешь в виду ироничное *too good to be true*",
      "ru": "«слишком хорошо, чтобы быть правдой»).",
      "audio": "a2-14-07.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в разговорном английском ты часто услышишь **way + comparative** (*This route is **way** faster!* — «Этот маршрут в разы быстрее!») — особенно в американском английском, но сейчас и в Британии тоже. А ещё в неформальной речи при равенстве часто опускают первое `as` в коротких устойчивых выражениях (*cold as ice*), но в полной фразе обязательно держи оба `as` (*as cold as ice*)."
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My suitcase isn't __as heavy as__ yours.",
      "ru": "Мой чемодан не такой тяжёлый, как твой.",
      "audio": "a2-14-08.mp3"
     },
     {
      "en": "Is the room __warm enough__, or should I turn on the heater?",
      "ru": "В комнате достаточно тепло, или мне включить обогреватель?",
      "audio": "a2-14-09.mp3"
     },
     {
      "en": "Sorry, I'm __too tired to go__ out tonight.",
      "ru": "Прости, я слишком устал, чтобы куда-то идти сегодня вечером.",
      "audio": "a2-14-10.mp3"
     },
     {
      "en": "We didn't have __enough chairs__ for all the guests.",
      "ru": "У нас не хватило стульев на всех гостей.",
      "audio": "a2-14-11.mp3"
     },
     {
      "en": "Taking the subway is __much cheaper__ than taking a taxi.",
      "ru": "Ехать на метро намного дешевле, чем на такси.",
      "audio": "a2-14-12.mp3"
     },
     {
      "en": "Could you speak __a bit more slowly__, please?",
      "ru": "Не могли бы вы говорить чуть помедленнее, пожалуйста?",
      "audio": "a2-14-13.mp3"
     },
     {
      "en": "This jacket is __a lot warmer__ than it looks!",
      "ru": "Эта куртка намного теплее, чем кажется!",
      "audio": "a2-14-14.mp3"
     },
     {
      "en": "Are you __tall enough__ to reach the top shelf?",
      "ru": "Тебе хватает роста, чтобы достать до верхней полки?",
      "audio": "a2-14-15.mp3"
     },
     {
      "en": "The music was __too loud for us to talk__.",
      "ru": "Музыка была слишком громкой, чтобы мы могли разговаривать.",
      "audio": "a2-14-16.mp3"
     },
     {
      "en": "She works __as hard as__ anyone in the company.",
      "ru": "Она работает так же усердно, как кто бы то ни было в компании.",
      "audio": "a2-14-17.mp3"
     },
     {
      "en": "The exam was __a little harder__ than I thought, but I still passed.",
      "ru": "Экзамен оказался чуть сложнее, чем я думал, но я всё равно сдал.",
      "audio": "a2-14-18.mp3"
     },
     {
      "en": "Don't rush — we have __enough time__ to grab a coffee before boarding. — *Не спеши",
      "ru": "у нас достаточно времени, чтобы взять кофе перед посадкой.*",
      "audio": "a2-14-19.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He isn't enough old to rent a car",
      "good": "**He isn't old enough to rent a car.**",
      "why": "С прилагательными слово `enough` всегда ставится **после** прилагательного, а не перед ним."
     },
     {
      "bad": "This watch is too much expensive",
      "good": "**This watch is too expensive.**",
      "why": "Перед прилагательным ставится просто `too` (без `much`)."
     },
     {
      "bad": "Train tickets are very cheaper if you book early",
      "good": "**Train tickets are much cheaper if you book early.**",
      "why": "Перед сравнительной степенью (`cheaper`) вместо `very` используются `much / a lot / far`."
     },
     {
      "bad": "My phone isn't as faster as yours",
      "good": "**My phone isn't as fast as yours.**",
      "why": "Внутри конструкции `as … as` всегда стоит базовая форма прилагательного, без `-er` и `more`."
     },
     {
      "bad": "We don't have time enough to finish",
      "good": "**We don't have enough time to finish.**",
      "why": "С существительным (`time`) слово `enough` стоит **перед** ним!"
     },
     {
      "bad": "Thanks for dinner, the soup was too delicious!",
      "good": "**Thanks for dinner, the soup was very / really delicious!**",
      "why": "`Too` выражает избыточность и проблему, для искреннего комплимента используй `very / really / so`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-14-q01",
    "type": "choice",
    "tag": "comparatives",
    "options": [
     "Is the tea enough sweet?",
     "Is the tea sweet enough?",
     "Is the tea too much sweet?",
     "We don't have sugar enough"
    ],
    "answer": 1,
    "prompt": "Выбери предложение с **правильным** порядком слов:",
    "explain": "С прилагательными `enough` ставится строго после них (`sweet enough`), а с существительными — перед ними (`enough sugar`)."
   },
   {
    "id": "a2-14-q02",
    "type": "choice",
    "tag": "comparatives",
    "options": [
     "`enough + наречие` и `прилагательное + too`",
     "`наречие + enough + to V1` и `too + прилагательное + to V1`",
     "Оба слова стоят после `to V1`",
     "Оба слова стоят перед глаголом `be`"
    ],
    "answer": 1,
    "prompt": "В цитате из «Тёмного рыцаря» (*\"…you live long enough to see yourself become the villain\"*) и цитате из «Друзей» (*\"No, it's too wrinkly to be a mole.\"*) какой порядок слов используют оба героя?",
    "explain": "`too` всегда стоит перед прилагательным (`too wrinkly`), а `enough` — после прилагательного/наречия (`long enough`), и обе конструкции продолжаются через `to + V1`."
   },
   {
    "id": "a2-14-q03",
    "type": "fill",
    "tag": "comparatives",
    "options": [
     "very",
     "much",
     "too much",
     "enough"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "This laptop is ___ faster than my old one — it opens apps in one second!",
    "explain": "Перед сравнительной степенью (`faster`) для усиления используется `much` (или `a lot`), но не `very`."
   },
   {
    "id": "a2-14-q04",
    "type": "fill",
    "tag": "comparatives",
    "options": [
     "better",
     "best",
     "good",
     "more good"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "That café isn't as ___ as it used to be.",
    "explain": "В конструкции `not as … as` всегда ставится начальная форма прилагательного (`good`)."
   },
   {
    "id": "a2-14-q05",
    "type": "build",
    "tag": "comparatives",
    "prompt": "Собери предложение «Этот кофе слишком горячий, чтобы его пить»",
    "tiles": [
     "to drink.",
     "too",
     "This coffee",
     "hot",
     "is",
     "much",
     "enough"
    ],
    "extra": 2,
    "answer": "This coffee is too hot to drink.",
    "explain": "Для избыточного качества, мешающего действию, используется схема `too + прилагательное + to V1`."
   },
   {
    "id": "a2-14-q06",
    "type": "build",
    "tag": "comparatives",
    "prompt": "Собери предложение «У нас недостаточно времени для прогулки»",
    "tiles": [
     "enough",
     "We",
     "for a walk.",
     "time",
     "don't have",
     "too"
    ],
    "extra": 1,
    "answer": "We don't have enough time for a walk.",
    "explain": "Перед существительным (`time`) слово `enough` ставится слева."
   },
   {
    "id": "a2-14-q07",
    "type": "fix",
    "tag": "comparatives",
    "prompt": "Найди ошибку",
    "text": "My sister is very taller than me.",
    "answer": 3,
    "fixed": "My sister is much taller than me.",
    "explain": "Слово `very` не сочетается со сравнительной степенью (`taller`), здесь нужно `much` или `a lot`."
   },
   {
    "id": "a2-14-q08",
    "type": "type",
    "tag": "comparatives",
    "prompt": "Переведи на английский: «Эта сумка не такая тяжёлая, как твоя.»",
    "answer": "This bag isn't as heavy as yours.",
    "accept": [
     "This bag is not as heavy as yours.",
     "This bag isn't as heavy as your bag."
    ],
    "explain": "Неравенство строится по формуле `not as + базовая форма прилагательного + as`."
   },
   {
    "id": "a2-14-q09",
    "type": "listen",
    "tag": "comparatives",
    "options": [
     "Намного холоднее",
     "Немного, чуть-чуть холоднее",
     "Так же, как вчера",
     "Слишком холодно, чтобы выходить"
    ],
    "answer": 1,
    "audio": "It's a bit colder today than yesterday.",
    "prompt": "Насколько сегодня холоднее по словам говорящего?",
    "explain": "Модификатор `a bit` перед сравнительной степенью означает небольшую разницу."
   },
   {
    "id": "a2-14-q10",
    "type": "dialog",
    "tag": "comparatives",
    "options": [
     "they're too much expensive for me",
     "they're too expensive, and they aren't comfortable enough",
     "they're very cheaper online",
     "they're not enough comfortable"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Alex",
      "en": "Do you want to buy those sneakers?"
     },
     {
      "who": "Kate",
      "en": "I love them, but ___"
     },
     {
      "who": "Alex",
      "en": "Fair enough, let's check another shop."
     }
    ],
    "explain": "Правильная расстановка — `too + прилагательное` (`too expensive`) и `прилагательное + enough` (`comfortable enough`)."
   }
  ],
  "summary": {
   "text": "Для равенства используй `(not) as + базовое прилагательное + as`, для усиления сравнения — `much / a lot / a bit + comparative` (но никогда не `very`!). И запомни зеркало `too / enough`: `too` всегда стоит **перед** прилагательным (`too cold`), а `enough` — **после** прилагательного (`warm enough`), но **перед** существительным (`enough time`).",
   "example": {
    "en": "This flat isn't as cheap as the other one, but it's much quieter and big enough for both of us.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You either die a hero or you live long enough to see yourself become the villain.",
     "src": "Харви Дент, «Тёмный рыцарь» (2008)",
     "ru": "«Ты либо умираешь героем, либо живёшь достаточно долго, чтобы увидеть, как сам становишься злодеем».",
     "why": "`long enough to see` — образцовый порядок слов `наречие + enough + to V1` (не ~~enough long~~!)."
    },
    {
     "en": "No, it's too wrinkly to be a mole.",
     "src": "Джоуи Триббиани, «Друзья», сезон 3, серия 23 (1997)",
     "ru": "«Нет, для родинки оно слишком морщинистое».",
     "why": "`too + прилагательное + to V1` (`too wrinkly to be`) — избыток качества делает действие/состояние невозможным."
    }
   ],
   "dialogue": {
    "intro": "Макс и Зои выбирают новую квартиру в аренду после просмотра двух вариантов.",
    "lines": [
     {
      "who": "Max",
      "en": "Okay, let's compare them. The first flat was **much brighter** than the second one, right?",
      "ru": "Так, давай их сравним. Первая квартира была намного светлее второй, верно?"
     },
     {
      "who": "Zoe",
      "en": "Definitely! And the living room was **big enough** for my desk and a proper sofa.",
      "ru": "Определённо! И гостиная была достаточно большой для моего рабочего стола и нормального дивана."
     },
     {
      "who": "Max",
      "en": "True, but the kitchen wasn't **as modern as** the second flat's kitchen.",
      "ru": "Правда, но кухня была не такой современной, как во второй квартире."
     },
     {
      "who": "Zoe",
      "en": "Well, honestly, I don't cook that much! Plus, the second flat was **too noisy** — did you hear those trams outside?",
      "ru": "Ну, честно говоря, я не так уж много готовлю! Плюс вторая квартира была слишком шумной — ты слышал те трамваи за окном?"
     },
     {
      "who": "Max",
      "en": "Yeah, that street was **a lot busier** than I expected. What about the price?",
      "ru": "Да, та улица оказалась намного оживлённее, чем я ожидал. А что с ценой?"
     },
     {
      "who": "Zoe",
      "en": "The first one is **a bit more expensive** — fifty euros more a month. Do we have **enough money** in our budget for that?",
      "ru": "Первая чуть дороже — на пятьдесят евро в месяц. У нас достаточно денег в бюджете на это?"
     },
     {
      "who": "Max",
      "en": "Let me check... yes, easily! And it's **close enough** to the subway **to walk** in five minutes.",
      "ru": "Дай гляну... да, спокойно! И она достаточно близко к метро, чтобы дойти за пять минут."
     },
     {
      "who": "Zoe",
      "en": "Come on, then it's an easy choice! Let's call the landlord before it's **too late**!",
      "ru": "Да ладно, тогда выбор очевидный! Давай звонить хозяину, пока не слишком поздно!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ друга о первом походе в горы.",
    "en": "Last weekend I went hiking with my friends, and let's just say I wasn't **fit enough** for that trail! On the map, the route looked **easy enough** for beginners, and it wasn't **as long as** our previous hike. Well, it turned out to be **much steeper** than anyone expected! After an hour, my backpack felt **too heavy to carry**, and I had to stop every ten minutes to catch my breath. Thankfully, the weather wasn't **too hot** — in fact, it was **a bit cooler** at the top. When we finally reached the view, it was **a lot more impressive** than any photo could show. Next time, though, I'm bringing **enough water** and **much lighter** boots!",
    "ru": "На прошлых выходных я пошёл в поход с друзьями, и, скажем так, я оказался недостаточно в форме для той тропы! На карте маршрут выглядел достаточно простым для новичков, и он был не таким длинным, как наш прошлый поход. Ну, он оказался намного круче, чем кто-либо ожидал! Через час мой рюкзак казался слишком тяжёлым, чтобы его нести, и мне приходилось останавливаться каждые десять минут, чтобы перевести дух. К счастью, погода была не слишком жаркой — на самом деле наверху было чуть прохладнее. Когда мы наконец добрались до смотровой точки, вид оказался намного впечатляюще, чем может передать любое фото. Но в следующий раз я возьму достаточно воды и намного более лёгкие ботинки!"
   }
  }
 },
 {
  "id": "a2-15",
  "level": "A2",
  "title": "Наречия образа действия и прилагательные `-ed / -ing`",
  "goal": "Описываю, как делают, и различаю bored и boring",
  "match": [
   "наречия образа действия",
   "adverbs of manner",
   "прилагательные на ed и ing",
   "bored vs boring",
   "good vs well",
   "hard vs hardly",
   "Наречия образа действия и прилагательные `-ed / -ing`"
  ],
  "tags": [
   "adverbs",
   "adjectives",
   "word order",
   "vocabulary"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В этом уроке спрятаны сразу две классические ловушки, в которые русскоязычные попадают годами и даже не замечают, почему собеседник странно улыбается:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Ты хочешь сказать *«Он хорошо водит машину»* — и говоришь ~~He drives good~~ вместо **He drives well**.",
     "Ты хочешь сказать *«Мне скучно»* — и говоришь ~~I'm boring~~. А носитель слышит: **«Я — жуткий зануда!»**"
    ]
   },
   {
    "type": "p",
    "text": "Разберём обе темы чётко и навсегда: как описывать **КАК** происходит действие (наречия) и как не перепутать **своё чувство** с **причиной этого чувства** (`-ed / -ing`)."
   },
   {
    "type": "h",
    "text": "Часть 1. Наречия образа действия (Adverbs of manner)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Прилагательное** описывает **существительное** (какой человек/предмет?): *He is a __careful__ driver.*",
     "**Наречие** описывает **глагол** (КАК совершается действие?): *He drives __carefully__.*"
    ]
   },
   {
    "type": "p",
    "text": "Как сделать наречие из прилагательного:"
   },
   {
    "type": "table",
    "head": [
     "Правило",
     "Прилагательное",
     "Наречие"
    ],
    "rows": [
     [
      "Обычное правило: ==+ -ly==",
      "quick, slow, quiet, polite, careful",
      "quick__ly__, slow__ly__, quiet__ly__, polite__ly__, careful__ly__"
     ],
     [
      "Заканчивается на `-y`: ==y → ily==",
      "easy, happy, angry, heavy",
      "eas__ily__, happ__ily__, angr__ily__, heav__ily__"
     ],
     [
      "Заканчивается на `-le`: ==-le → -ly==",
      "simple, terrible, comfortable",
      "simp__ly__, terrib__ly__, comfortab__ly__"
     ],
     [
      "Заканчивается на `-ic`: ==+ -ally==",
      "automatic, dramatic, basic",
      "automatic__ally__, dramatic__ally__, basic__ally__"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Четыре главных исключения (зубрим железно!)"
   },
   {
    "type": "table",
    "head": [
     "Прилагательное",
     "Наречие",
     "Ловушка!"
    ],
    "rows": [
     [
      "**good** (*хороший*)",
      "**well** (*хорошо*)",
      "❌ Не ~~He speaks good~~ (в стандарте!)"
     ],
     [
      "**fast** (*быстрый*)",
      "**fast** (*быстро*)",
      "❌ Слова ~~fastly~~ в английском НЕ существует!"
     ],
     [
      "**hard** (*усердный, тяжёлый*)",
      "**hard** (*усердно, сильно*)",
      "⚠️ **`hardly`** значит **«едва, почти не»**! (*He works hard* = пашет; *He hardly works* = почти не работает!)"
     ],
     [
      "**late** (*поздний*)",
      "**late** (*поздно*)",
      "⚠️ **`lately`** значит **«в последнее время»**! (*I arrived late* = опоздал; *I've been busy lately* = в последнее время.)"
     ]
    ]
   },
   {
    "type": "p",
    "text": "*Сюда же относится **`early`** («ранний / рано») — форма не меняется!*"
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Два правила порядка слов и глаголов-связок:**"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не разрывай глагол и дополнение!** Наречие уходит **после объекта**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She speaks very well English.*",
      "bad": true
     },
     {
      "en": "**She speaks English __very well__.**",
      "ru": "Она очень хорошо говорит по-английски.",
      "good": true,
      "audio": "a2-15-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**После глаголов-связок (`be, look, feel, sound, smell, taste, seem`) ставится ПРИЛАГАТЕЛЬНОЕ, а не наречие!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That idea **sounds __great__**! *(Не ~~greatly~~!)*",
      "ru": "Эта идея звучит отлично!",
      "audio": "a2-15-02.mp3"
     },
     {
      "en": "This soup **tastes __amazing__**! *(Не ~~amazingly~~!)*",
      "ru": "Этот суп потрясающий на вкус!",
      "audio": "a2-15-03.mp3"
     },
     {
      "en": "You **look __tired__** today.",
      "ru": "Ты сегодня выглядишь уставшим.",
      "audio": "a2-15-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Часть 2. Прилагательные на `-ed` и `-ing`: чувство vs причина"
   },
   {
    "type": "p",
    "text": "Запомни формулу за три секунды:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==-ed = эмоция ВНУТРИ человека== (как я себя чувствую: *уставший, заинтересованный, раздражённый*).",
      "audio": "a2-15-05.mp3"
     },
     {
      "en": "==-ing = качество ВЕЩИ, события или человека, которое ВЫЗЫВАЕТ эту эмоцию== (утомительный, интересный, раздражающий).",
      "audio": "a2-15-06.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Причина / свойство (`-ing`)",
     "Чувство человека (`-ed`)",
     "Живая пара"
    ],
    "rows": [
     [
      "**boring** *(скучный)*",
      "**bored** *(скучающий)*",
      "The lecture was **boring**, so I was **bored**."
     ],
     [
      "**tiring** *(утомительный)*",
      "**tired** *(уставший)*",
      "That flight was **tiring** — I'm so **tired**!"
     ],
     [
      "**interesting** *(интересный)*",
      "**interested** *(заинтересованный)*",
      "This book is **interesting**. Are you **interested** in history?"
     ],
     [
      "**annoying** *(раздражающий)*",
      "**annoyed** *(раздражённый)*",
      "That buzzing noise is **annoying**! I'm really **annoyed**."
     ],
     [
      "**exciting** *(захватывающий)*",
      "**excited** *(в восторге, взволнованный)*",
      "What an **exciting** trip! I'm so **excited** about it!"
     ],
     [
      "**confusing** *(запутанный)*",
      "**confused** *(растерянный)*",
      "The map is **confusing** — I'm completely **confused**."
     ],
     [
      "**disappointing** *(разочаровывающий)*",
      "**disappointed** *(разочарованный)*",
      "The ending was **disappointing**, we felt **disappointed**."
     ],
     [
      "**surprising** *(удивительный)*",
      "**surprised** *(удивлённый)*",
      "It's **surprising** news! Everyone was **surprised**."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Важно:** человек **может** быть `-ing`, но только если он **сам является источником эмоции** для других!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Mark is **bored**.*",
      "ru": "*Марку скучно.* (Его чувство.)",
      "audio": "a2-15-07.mp3"
     },
     {
      "en": "*Mark is **boring**.* — *Марк",
      "ru": "зануда.* (От него всем скучно!)",
      "audio": "a2-15-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в разговорном американском английском ты постоянно услышишь прилагательные вместо наречий в коротких живых фразах: *\"Drive **safe**!\"* («Доедь аккуратно!»), *\"You did **good**!\"* («Молодец, хорошо справился!»), *\"Come **quick**!\"* («Иди скорее!»). Носители США так говорят ежедневно, но на международных экзаменах (A2 Key) и в грамотном деловом общении держи стандарт: **drive safely, did well, come quickly**. И ещё: *How are you?* — *I'm **good*** (состояние/настроение) и *I'm **well*** (особенно про здоровье) — оба варианта сегодня абсолютно нормальны!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Please read the contract __carefully__ before signing.",
      "ru": "Пожалуйста, внимательно прочитай договор перед подписанием.",
      "audio": "a2-15-09.mp3"
     },
     {
      "en": "She passed the driving test __easily__ on her first try.",
      "ru": "Она легко сдала экзамен по вождению с первой попытки.",
      "audio": "a2-15-10.mp3"
     },
     {
      "en": "He works really __hard__, so he definitely deserves a break.",
      "ru": "Он правда усердно работает, так что точно заслужил отдых.",
      "audio": "a2-15-11.mp3"
     },
     {
      "en": "I __hardly__ slept last night because of the thunderstorm.",
      "ru": "Я почти не спал прошлой ночью из-за грозы.",
      "audio": "a2-15-12.mp3"
     },
     {
      "en": "Why did you arrive so __late__? Have you been stressed __lately__?",
      "ru": "Почему ты приехал так поздно? У тебя в последнее время стресс?",
      "audio": "a2-15-13.mp3"
     },
     {
      "en": "Don't drive too __fast__ — the road is wet! — *Не гони слишком быстро",
      "ru": "дорога мокрая!*",
      "audio": "a2-15-14.mp3"
     },
     {
      "en": "Your new song sounds __fantastic__!",
      "ru": "Твоя новая песня звучит фантастически!",
      "audio": "a2-15-15.mp3"
     },
     {
      "en": "I'm really __excited__ about starting my new job next Monday.",
      "ru": "Я в полном восторге от того, что выхожу на новую работу в следующий понедельник.",
      "audio": "a2-15-16.mp3"
     },
     {
      "en": "The museum audio guide was super __boring__, so we turned it off.",
      "ru": "Аудиогид в музее был суперскучным, поэтому мы его выключили.",
      "audio": "a2-15-17.mp3"
     },
     {
      "en": "Sorry, I'm a bit __confused__ — which gate do we need? — *Простите, я немного запутался",
      "ru": "какой выход нам нужен?*",
      "audio": "a2-15-18.mp3"
     },
     {
      "en": "Waiting in line for two hours was so __tiring__!",
      "ru": "Стоять в очереди два часа было так утомительно!",
      "audio": "a2-15-19.mp3"
     },
     {
      "en": "We were __disappointed__ when the outdoor concert got cancelled.",
      "ru": "Мы расстроились, когда концерт на открытом воздухе отменили.",
      "audio": "a2-15-20.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I'm so boring at home alone",
      "good": "**I'm so bored at home alone.**",
      "why": "`I'm boring` означает «я зануда»; про своё чувство скуки всегда говори `bored`!"
     },
     {
      "bad": "He drives very good",
      "good": "**He drives very well.**",
      "why": "Наречие от `good` — исключение `well` (отвечает на вопрос «как водит?»)."
     },
     {
      "bad": "She works hardly every day to pass the exam",
      "good": "**She works hard every day to pass the exam.**",
      "why": "`Hardly` означает «едва / почти не» (противоположный смысл!). «Усердно» — это `hard`."
     },
     {
      "bad": "Don't run so fastly!",
      "good": "**Don't run so fast!**",
      "why": "Слова `fastly` не существует; наречие совпадает с прилагательным `fast`."
     },
     {
      "bad": "He speaks fluently English",
      "good": "**He speaks English fluently.**",
      "why": "Не вставляй наречие образа действия между глаголом и прямым дополнением."
     },
     {
      "bad": "Your idea sounds wonderfully!",
      "good": "**Your idea sounds wonderful!**",
      "why": "После глаголов восприятия (`sound, look, smell, taste, feel`) ставится прилагательное, а не наречие."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-15-q01",
    "type": "choice",
    "tag": "adverbs",
    "options": [
     "The movie was bored, and I was boring",
     "The movie was boring, and I was bored",
     "The movie was boring, and I was boring",
     "The movie was bored, and I was bored"
    ],
    "answer": 1,
    "prompt": "Выбери правильное предложение, если ты хочешь сказать «Этот фильм был скучным, и мне было скучно»:",
    "explain": "Причина эмоции (фильм) берёт `-ing` (`boring`), а чувство человека (`I`) — `-ed` (`bored`)."
   },
   {
    "id": "a2-15-q02",
    "type": "choice",
    "tag": "adverbs",
    "options": [
     "Потому что это наречие образа действия",
     "Потому что она описывает саму раздражающую ситуацию (`that`), а не чувство человека",
     "Потому что это Past Continuous",
     "Потому что слова `annoyed` не существует"
    ],
    "answer": 1,
    "prompt": "В цитате Фионы из «Шрека» (*\"Man, that was annoying!\"*) почему использовано слово `annoying`, а не `annoyed`?",
    "explain": "`-ing` описывает источник/причину эмоции (раздражающая ситуация), тогда как `annoyed` описывает того, кто разозлился."
   },
   {
    "id": "a2-15-q03",
    "type": "fill",
    "tag": "adverbs",
    "options": [
     "good",
     "well",
     "goodly",
     "nicely well"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "She plays the piano really ___.",
    "explain": "Глагол действия `play` требует наречия, а наречие от `good` — исключение `well`."
   },
   {
    "id": "a2-15-q04",
    "type": "fill",
    "tag": "adverbs",
    "options": [
     "hard",
     "hardly",
     "fastly",
     "lately"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I was so tired that I could ___ keep my eyes open.",
    "explain": "Здесь нужно значение «едва, почти не» — именно это означает слово `hardly`."
   },
   {
    "id": "a2-15-q05",
    "type": "build",
    "tag": "adverbs",
    "prompt": "Собери предложение «Он свободно говорит по-французски»",
    "tiles": [
     "speaks",
     "fluently.",
     "He",
     "French",
     "fluent."
    ],
    "extra": 1,
    "answer": "He speaks French fluently.",
    "explain": "Наречие образа действия (`fluently`) ставится после глагола и его дополнения (`French`)."
   },
   {
    "id": "a2-15-q06",
    "type": "build",
    "tag": "adverbs",
    "prompt": "Собери предложение «Этот суп потрясающий на вкус»",
    "tiles": [
     "soup",
     "amazing!",
     "This",
     "tastes",
     "amazingly!"
    ],
    "extra": 1,
    "answer": "This soup tastes amazing!",
    "explain": "После глагола-связки `taste` ставится прилагательное (`amazing`), а не наречие."
   },
   {
    "id": "a2-15-q07",
    "type": "fix",
    "tag": "adverbs",
    "prompt": "Найди ошибку",
    "text": "We were very disappointing with the hotel service.",
    "answer": 3,
    "fixed": "We were very disappointed with the hotel service.",
    "explain": "Здесь речь о чувстве людей (`we`), поэтому нужно окончание `-ed` (`disappointed`)."
   },
   {
    "id": "a2-15-q08",
    "type": "type",
    "tag": "adverbs",
    "prompt": "Переведи на английский: «Пожалуйста, веди машину осторожно.»",
    "answer": "Please drive carefully.",
    "accept": [
     "Drive carefully, please."
    ],
    "explain": "«как вести?» — наречие образа действия `careful → carefully`."
   },
   {
    "id": "a2-15-q09",
    "type": "listen",
    "tag": "adverbs",
    "options": [
     "Марк",
     "Том",
     "Оба работают одинаково усердно",
     "Никто из них не работает"
    ],
    "answer": 1,
    "audio": "Tom works hard, but Mark hardly works.",
    "prompt": "Кто из парней настоящий трудоголик?",
    "explain": "`work hard` — «усердно работать», а `hardly work` — «почти не работать»."
   },
   {
    "id": "a2-15-q10",
    "type": "dialog",
    "tag": "adverbs",
    "options": [
     "It was really interested, and I'm exciting to go back",
     "It was really interesting, and I was surprised by how huge it was",
     "It was really interesting, and I was surprising",
     "It was really interested, and I was surprised"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Lisa",
      "en": "Have you seen the new exhibition at the gallery?"
     },
     {
      "who": "Dan",
      "en": "Yeah, I went yesterday! ___"
     },
     {
      "who": "Lisa",
      "en": "Great, I'll definitely go this weekend then!"
     }
    ],
    "explain": "Выставка (причина) — `interesting`, а чувство Дэна — `surprised`."
   }
  ],
  "summary": {
   "text": "Наречия образа действия описывают глагол и обычно берут `-ly`, но запомни исключения `good → well`, `fast → fast`, `hard → hard` (`hardly` = «едва!») и `late → late` (`lately` = «в последнее время!»). А в паре `-ed / -ing` всё просто: `-ed` — то, что чувствует человек (*I'm bored*), `-ing` — то, что вызывает это чувство (*the film is boring*).",
   "example": {
    "en": "She explained the confusing rules clearly, so nobody felt confused anymore.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Man, that was annoying!",
     "src": "Принцесса Фиона, «Шрек» (2001)",
     "ru": "«Ну и ну, это было раздражающе!» (в дубляже: «Фу, как же они достали!»)",
     "why": "`annoying` с окончанием `-ing`, потому что речь о событии/ситуации (`that`), которая **вызвала** раздражение (а про своё чувство Фиона сказала бы `I was annoyed`)."
    }
   ],
   "dialogue": {
    "intro": "Соседи по квартире Тим и Клэр обсуждают поход в новый квест-рум.",
    "lines": [
     {
      "who": "Claire",
      "en": "So, how was the escape room? You look pretty **tired**!",
      "ru": "Ну как прошёл квест? Ты выглядишь довольно уставшим!"
     },
     {
      "who": "Tim",
      "en": "Honestly, it was super **tiring**, but also really **exciting**!",
      "ru": "Честно, это было суперутомительно, но и правда захватывающе!"
     },
     {
      "who": "Claire",
      "en": "Did you solve all the puzzles **easily**?",
      "ru": "Вы легко решили все загадки?"
     },
     {
      "who": "Tim",
      "en": "Ha, not at all! The first room was so **confusing** that we stood there for ten minutes feeling completely **confused**.",
      "ru": "Ха, вообще нет! Первая комната была такой запутанной, что мы стояли там десять минут в полной растерянности."
     },
     {
      "who": "Claire",
      "en": "Oh no! What happened next?",
      "ru": "О нет! И что было дальше?"
     },
     {
      "who": "Tim",
      "en": "Well, Sarah thinks really **quickly**, and she noticed a hidden key under the rug. After that, we worked **hard** together and got out with two minutes left!",
      "ru": "Ну, Сара соображает очень быстро, и она заметила спрятанный ключ под ковром. После этого мы усердно поработали вместе и выбрались за две минуты до конца!"
     },
     {
      "who": "Claire",
      "en": "Nice! Did everyone play **well** as a team?",
      "ru": "Класс! Все хорошо сыграли в команде?"
     },
     {
      "who": "Tim",
      "en": "Mostly, yeah — except Jake kept shouting hints really **loudly**, which was a bit **annoying**.",
      "ru": "В основном да — кроме Джейка, который всё время очень громко кричал подсказки, что немного раздражало."
     },
     {
      "who": "Claire",
      "en": "Classic Jake! Sounds **great**, though — I'm really **interested** in trying it next weekend!",
      "ru": "Типичный Джейк! Но звучит отлично — мне правда интересно попробовать в следующие выходные!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое подруге после просмотра громкой кинопремьеры.",
    "en": "Hey! So I just got back from that new sci-fi movie everyone's been talking about, and honestly, I'm a little **disappointed**. Don't get me wrong — the actors played **brilliantly**, and the visuals looked **amazing**. The first half moved **fast** and felt genuinely **exciting**. But then the plot became really **confusing**, and the last hour dragged on so **slowly** that I actually got **bored**! People around me were checking their phones **quietly**, which was super **annoying** too. I **hardly** remember the ending, to be honest. Wait until it's on streaming — it's not worth paying twenty euros!",
    "ru": "Привет! В общем, я только что вернулась с того нового научно-фантастического фильма, о котором все говорят, и, честно говоря, я немного разочарована. Не пойми меня неправильно — актёры сыграли блестяще, и картинка выглядела потрясающе. Первая половина шла быстро и ощущалась по-настоящему захватывающей. Но потом сюжет стал очень запутанным, а последний час тянулся так медленно, что мне реально стало скучно! Люди вокруг меня тихо проверяли телефоны, что тоже ужасно раздражало. Я, честно говоря, едва помню концовку. Подожди, пока выйдет на стриминге — оно не стоит двадцати евро!"
   }
  }
 },
 {
  "id": "a2-16",
  "level": "A2",
  "title": "Обязанность, запрет, совет: `must / have to / don't have to / mustn't / should`",
  "goal": "Говорю об обязанностях, запретах и даю советы",
  "match": [
   "модальные глаголы",
   "must и have to",
   "mustn't vs don't have to",
   "should совет",
   "обязанность и запрет",
   "Обязанность, запрет, совет: `must / have to / don't have to / mustn't / should`"
  ],
  "tags": [
   "modals",
   "obligation",
   "advice",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь, ты прилетаешь в новую страну, устраиваешься на работу или просто общаешься с друзьями. Тебе нужно понимать тонкую грань между четырьмя разными сигналами:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "«Ты **обязан** это сделать» (`must / have to`).",
     "«Тебе **строго запрещено** это делать!» (`mustn't`).",
     "«Тебе **не обязательно** это делать — хочешь делай, хочешь нет» (`don't have to`).",
     "«Тебе **стоит** это сделать — дружеский совет» (`should`)."
    ]
   },
   {
    "type": "p",
    "text": "Путаница между пунктами 2 и 3 — **самая опасная ловушка уровня A2**. Если сказать коллеге *You mustn't come to the meeting* вместо *You don't have to come*, он подумает, что его выгнали с проекта, хотя ты просто хотел отпустить его пораньше!"
   },
   {
    "type": "h",
    "text": "Механика и таблица форм"
   },
   {
    "type": "p",
    "text": "Здесь живут два разных типа глаголов:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`must / mustn't / should / shouldn't`**",
      "ru": "**чистые модальные глаголы** (как `can` из A1). Они не меняются по лицам (никаких `-s`!), после них идёт **голый глагол без `to`**, и они сами строят вопросы и отрицания (без `do/does`).",
      "audio": "a2-16-01.mp3"
     },
     {
      "en": "**`have to / has to`**",
      "ru": "**обычный глагол по грамматике**: меняет форму для `he/she/it` (**has to**), а вопросы и отрицания строит через **`do / does / did`**!",
      "audio": "a2-16-02.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Задача",
     "Формула",
     "Пример",
     "Значение"
    ],
    "rows": [
     [
      "**Личное решение / строгое правило**",
      "==must + V1==",
      "I **__must__** call my mum tonight.",
      "Внутреннее «надо!» или официальное правило"
     ],
     [
      "**Внешняя необходимость**",
      "==have / has to + V1==",
      "I **__have to__** wear a badge at work.",
      "Обстоятельства / закон / график заставляют"
     ],
     [
      "**Строгий запрет (НЕЛЬЗЯ!)**",
      "==mustn't + V1==",
      "You **__mustn't__** park here!",
      "Запрещено, штраф / опасно!"
     ],
     [
      "**Нет необходимости (НЕ ОБЯЗАТЕЛЬНО)**",
      "==don't / doesn't have to + V1==",
      "You **__don't have to__** wear a tie.",
      "Можно, но не обязательно (свобода выбора)"
     ],
     [
      "**Совет (СТОИТ / НЕ СТОИТ)**",
      "==should / shouldn't + V1==",
      "You **__should__** get some rest.",
      "Рекомендация, личное мнение"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Главная дуэль урока: `mustn't` vs `don't have to`"
   },
   {
    "type": "p",
    "text": "Положи эти два примера рядом и запомни навсегда:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**You __mustn't__ tell anyone!** — *Тебе **нельзя** никому рассказывать!* (Это секрет",
      "ru": "запрет!)",
      "audio": "a2-16-03.mp3"
     },
     {
      "en": "**You __don't have to__ tell anyone.** — *Тебе **не обязательно** кому-то рассказывать.* (Но если захочешь",
      "ru": "пожалуйста!)",
      "audio": "a2-16-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё пара из жизни:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**You __mustn't__ smoke in the airport.**",
      "ru": "В аэропорту курить **запрещено**.",
      "audio": "a2-16-05.mp3"
     },
     {
      "en": "**You __don't have to__ pay — the museum is free today!** — *Платить **не нужно**",
      "ru": "музей сегодня бесплатный!*",
      "audio": "a2-16-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "`must` vs `have to` — и что делать в прошлом и будущем?"
   },
   {
    "type": "p",
    "text": "В настоящем времени оттенки такие:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`must`**",
      "ru": "это **ты сам** себе приказал (*I must stop scrolling before bed!*), или это горячая рекомендация другу (*You must try this cheesecake!*), или табличка с правилами (*Passengers must fasten their seatbelts*).",
      "audio": "a2-16-07.mp3"
     },
     {
      "en": "**`have to`**",
      "ru": "это **внешние правила, начальник, расписание** (*I have to wake up at 6 am for my flight*, *She has to finish the report by Friday*).",
      "audio": "a2-16-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Суперважно про прошлое и будущее:** у глагола **`must` НЕТ прошедшего и будущего времени** для обязанности! В прошлом и будущем `must` полностью уступает место **`have to`**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Прошлое:** Yesterday I **__had to__** stay late at work. *(Не ~~musted~~ и не ~~must stayed~~!)* — *Вчера мне пришлось задержаться на работе.*",
     "**Отрицание в прошлом:** We **__didn't have to__** wait long. — *Нам не пришлось долго ждать.*",
     "**Вопрос в прошлом:** **__Did__** you **__have to__** pay extra? — *Тебе пришлось доплачивать?*",
     "**Будущее:** Tomorrow I'**__ll have to__** take a taxi. — *Завтра мне придётся взять такси.*"
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское «не должен» = «нельзя» ИЛИ «не обязан»!** По-русски мы говорим *«Ты не должен опаздывать»* (запрет) и *«Ты не должен мыть посуду, я сам помою»* (не обязательно) — одной фразой. В английском эти смыслы жёстко разведены: запрет = **`mustn't`** (или **`can't`**), отсутствие обязанности = **`don't have to`**.",
     "**Лишнее `to` после `must` и `should`.** Из-за привычки к `have to` и `want to` ученики лепят ~~I must to go~~ и ~~You should to see~~. Запомни: **`to` есть только у `have to`**, после `must` и `should` глагол всегда голый!"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант (живая речь):** в современном **американском** разговорном английском **`have to`** (в быстрой речи звучит как *hafta* `/ˈhæftə/`) почти полностью вытеснил `must` даже для личных решений (*\"I really have to call my mom\"*). А вместо строгого британского `mustn't` американцы в быту чаще говорят **`can't`** или **`shouldn't`** (*\"You can't park here\"*). Кроме того, в разговорной речи обеих стран обожают **`have got to`** (`'ve gotta` — *\"I've gotta go!\"*), что значит то же самое, что `have to`."
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Passengers __must__ show their passports at the gate.",
      "ru": "Пассажиры обязаны предъявить паспорта на посадке.",
      "audio": "a2-16-09.mp3"
     },
     {
      "en": "I __have to__ take this medicine twice a day after meals.",
      "ru": "Мне нужно принимать это лекарство дважды в день после еды.",
      "audio": "a2-16-10.mp3"
     },
     {
      "en": "You __mustn't__ touch that wire — it's dangerous! — *Тебе нельзя трогать тот провод",
      "ru": "это опасно!*",
      "audio": "a2-16-11.mp3"
     },
     {
      "en": "We __don't have to__ wake up early tomorrow; it's Sunday! — *Нам не обязательно вставать рано завтра",
      "ru": "ведь воскресенье!*",
      "audio": "a2-16-12.mp3"
     },
     {
      "en": "You __should__ back up your files before updating your laptop.",
      "ru": "Тебе стоит сделать резервную копию файлов перед обновлением ноутбука.",
      "audio": "a2-16-13.mp3"
     },
     {
      "en": "You __shouldn't__ drink espresso at 10 pm if you want to sleep.",
      "ru": "Тебе не стоит пить эспрессо в 10 вечера, если хочешь уснуть.",
      "audio": "a2-16-14.mp3"
     },
     {
      "en": "__Does__ he __have to__ work on Saturdays?",
      "ru": "Ему приходится работать по субботам?",
      "audio": "a2-16-15.mp3"
     },
     {
      "en": "Oh, you __must__ try their pistachio gelato — it's unreal! — *О, ты обязательно должен попробовать их фисташковое мороженое",
      "ru": "оно нереальное!*",
      "audio": "a2-16-16.mp3"
     },
     {
      "en": "Sorry I'm late — I __had to__ wait twenty minutes for the bus. — *Прости за опоздание",
      "ru": "мне пришлось двадцать минут ждать автобус.*",
      "audio": "a2-16-17.mp3"
     },
     {
      "en": "__Should__ I bring anything to the dinner party?",
      "ru": "Мне стоит что-нибудь принести на званый ужин?",
      "audio": "a2-16-18.mp3"
     },
     {
      "en": "Employees __mustn't__ share client passwords with anyone.",
      "ru": "Сотрудникам запрещено передавать кому-либо пароли клиентов.",
      "audio": "a2-16-19.mp3"
     },
     {
      "en": "She __doesn't have to__ commute anymore since she works remotely.",
      "ru": "Ей больше не нужно ездить в офис, так как она работает удалённо.",
      "audio": "a2-16-20.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "*You don't have to smoke in the hospital!* (когда имеешь в виду «нельзя!»)",
      "good": "**You mustn't smoke in the hospital!**",
      "why": "`Don't have to` значит «не обязательно, но если хочешь — кури»; для запрета нужно `mustn't`."
     },
     {
      "bad": "You mustn't come to the party if you're tired",
      "good": "**You don't have to come to the party if you're tired.**",
      "why": "Ты не запрещаешь другу приходить, а снимаешь обязанность → `don't have to`."
     },
     {
      "bad": "I must to finish this report today",
      "good": "**I must finish this report today.**",
      "why": "После чистых модальных глаголов (`must, should, can`) частица `to` никогда не ставится."
     },
     {
      "bad": "You should to see a doctor",
      "good": "**You should see a doctor.**",
      "why": "Та же ошибка: после `should` сразу идёт голый глагол `V1`."
     },
     {
      "bad": "Yesterday I must wake up at 5 am",
      "good": "**Yesterday I had to wake up at 5 am.**",
      "why": "У `must` нет прошедшего времени для обязанности; в прошлом всегда используем `had to`."
     },
     {
      "bad": "Must I to pay now?",
      "good": "**Do I have to pay now?** (или **Must I pay now?**",
      "why": "более формально) — Чаще в вопросах об обязанности используют `Do I have to…?`, и без лишнего `to` после `must`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-16-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "Никакой, это синонимы",
     "В (1) тебе запрещено идти, в (2) идти не обязательно, но можно",
     "В (1) дружеский совет, в (2) строгий закон",
     "В (1) речь о прошлом, в (2) о будущем"
    ],
    "answer": 1,
    "prompt": "В чём главная разница между *You mustn't go* (1) и *You don't have to go* (2)?",
    "explain": "`mustn't` выражает строгий запрет, а `don't have to` — отсутствие необходимости."
   },
   {
    "id": "a2-16-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "You musted do",
     "You had to do",
     "You have to did",
     "You did have do"
    ],
    "answer": 1,
    "prompt": "В цитате миссис Гамп из «Форреста Гампа» (*\"You have to do the best with what God gave you.\"*) как изменилась бы эта фраза, если бы речь шла о **прошлом** («Тебе пришлось сделать всё лучшее»)?",
    "explain": "Прошедшее время для `have to` (и для обязанности в целом) строится через `had to + V1`."
   },
   {
    "id": "a2-16-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "mustn't",
     "don't have to",
     "shouldn't",
     "haven't to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Entrance is free on Sundays, so you ___ buy a ticket.",
    "explain": "Билет покупать не запрещено, а просто не нужно — `don't have to`."
   },
   {
    "id": "a2-16-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "don't have to",
     "mustn't",
     "haven't to",
     "must to not"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "You ___ drive without a seatbelt — it's against the law!",
    "explain": "Езда без ремня запрещена законом — строгий запрет передаётся через `mustn't`."
   },
   {
    "id": "a2-16-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение «Тебе стоит проверить прогноз погоды»",
    "tiles": [
     "the weather",
     "should",
     "forecast.",
     "check",
     "You",
     "to",
     "mustn't"
    ],
    "extra": 2,
    "answer": "You should check the weather forecast.",
    "explain": "Для совета используется `should + V1` без частицы `to`."
   },
   {
    "id": "a2-16-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери вопрос «Ей нужно работать по выходным?»",
    "tiles": [
     "to",
     "Does",
     "work",
     "on weekends?",
     "she",
     "have",
     "has"
    ],
    "extra": 1,
    "answer": "Does she have to work on weekends?",
    "explain": "Вопрос с `have to` строится через `Does + she + have to` (глагол `have` возвращается в начальную форму)."
   },
   {
    "id": "a2-16-q07",
    "type": "type",
    "tag": "modals",
    "prompt": "Исправь предложение: «You must to turn off your phone during the flight.»",
    "answer": "You must turn off your phone during the flight.",
    "accept": [],
    "explain": "После модального глагола `must` частица `to` не ставится.",
    "wasFix": true
   },
   {
    "id": "a2-16-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский: «Вчера мне пришлось пойти к врачу.»",
    "answer": "Yesterday I had to go to the doctor.",
    "accept": [
     "I had to go to the doctor yesterday.",
     "Yesterday I had to see a doctor."
    ],
    "explain": "Обязанность в прошлом всегда выражается через `had to + V1`."
   },
   {
    "id": "a2-16-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Строгий юридический запрет",
     "Дружеский совет — так делать не стоит",
     "Отсутствие обязанности",
     "Уверенность в будущем"
    ],
    "answer": 1,
    "audio": "You shouldn't skip breakfast before an exam.",
    "prompt": "Какой оттенок несёт эта фраза?",
    "explain": "`shouldn't` передаёт рекомендацию или мягкий совет."
   },
   {
    "id": "a2-16-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "You mustn't to bring it",
     "You don't have to work today — just relax!",
     "You haven't to work today",
     "You had to relax today"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Sam",
      "en": "Should I bring my laptop to the team picnic?"
     },
     {
      "who": "Eva",
      "en": "No way! ___"
     },
     {
      "who": "Sam",
      "en": "Music to my ears!"
     }
    ],
    "explain": "Ева снимает обязанность работать — `don't have to + V1`."
   }
  ],
  "summary": {
   "text": "`Must / have to` — обязанность (в прошлом всегда `had to`), `should / shouldn't` — совет. Главное — никогда не путай `mustn't` («строго нельзя!») и `don't have to` («не обязательно, выбор за тобой»), и не ставь частицу `to` после `must` и `should`.",
   "example": {
    "en": "You don't have to bring a gift, you should just wear warm shoes, and you mustn't be late!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You have to do the best with what God gave you.",
     "src": "Миссис Гамп, «Форрест Гамп» (1994)",
     "ru": "«Нужно делать всё лучшее из того, что дал тебе Бог».",
     "why": "`You have to do` — внешняя жизненная необходимость, и типичный американский выбор `have to` вместо `must`."
    }
   ],
   "dialogue": {
    "intro": "Первый день новичка Димы в новом офисе. Коллега Рейчел проводит мини-инструктаж.",
    "lines": [
     {
      "who": "Dima",
      "en": "Thanks for showing me around, Rachel! Quick question — **do I have to** wear a shirt and tie every day?",
      "ru": "Спасибо, что провела экскурсию, Рейчел! Быстрый вопрос — мне нужно каждый день носить рубашку и галстук?"
     },
     {
      "who": "Rachel",
      "en": "Haha, no! You **don't have to** dress formally at all. Jeans and sneakers are totally fine unless you have a client meeting.",
      "ru": "Ха-ха, нет! Тебе вообще не обязательно одеваться официально. Джинсы и кроссовки вполне подходят, если нет встречи с клиентом."
     },
     {
      "who": "Dima",
      "en": "Awesome! What about office hours? **Do we have to** be at our desks by nine?",
      "ru": "Супер! А что с рабочими часами? Мы должны быть за столами к девяти?"
     },
     {
      "who": "Rachel",
      "en": "Well, we **have to** attend the team stand-up at 9:30, so you **should** be online or in the office by then.",
      "ru": "Ну, мы обязаны присутствовать на командном созвоне в 9:30, так что к этому времени тебе стоит быть онлайн или в офисе."
     },
     {
      "who": "Dima",
      "en": "Got it. Are there any strict rules I **should** know about?",
      "ru": "Понял. Есть какие-то строгие правила, о которых мне стоит знать?"
     },
     {
      "who": "Rachel",
      "en": "Just two big ones: you **mustn't** leave your laptop unlocked when you step away, and you **mustn't** bring guests into the server room without IT approval.",
      "ru": "Всего два главных: нельзя оставлять ноутбук незаблокированным, когда отходишь, и нельзя приводить гостей в серверную без разрешения IT."
     },
     {
      "who": "Dima",
      "en": "Fair enough! What about lunch?",
      "ru": "Логично! А что с обедом?"
     },
     {
      "who": "Rachel",
      "en": "Oh, you **must** try the Thai place across the street — their pad thai is amazing! And you **don't have to** book a table; it's super quick.",
      "ru": "О, ты обязательно должен попробовать тайское место через дорогу — их пад-тай потрясающий! И бронировать столик не нужно — там всё супербыстро."
     },
     {
      "who": "Dima",
      "en": "Amazing, thank you! Yesterday at my old job I **had to** fill out five forms just to borrow a charger, so this already feels way better!",
      "ru": "Потрясающе, спасибо! Вчера на прошлой работе мне пришлось заполнить пять бланков, просто чтобы одолжить зарядку, так что здесь уже ощущается в разы лучше!"
     }
    ]
   },
   "monologue": {
    "intro": "Советы тревел-блогера в сторис перед поездкой в Японию.",
    "en": "If you're planning your first trip to Japan, here are a few things you **should** know. First, you **mustn't** talk loudly on the phone on trains — it's considered really rude! You **should** also carry a bit of cash, because some small ramen shops still don't take cards. The good news is you **don't have to** tip anywhere — in fact, you **shouldn't** leave tips, because staff might chase you down the street to give your money back! Also, if you want to visit the Ghibli Museum, you **have to** book tickets a month in advance. Last year I forgot and **had to** skip it — don't make my mistake!",
    "ru": "Если вы планируете первую поездку в Японию, вот несколько вещей, которые вам стоит знать. Во-первых, нельзя громко разговаривать по телефону в поездах — это считается очень грубым! Вам также стоит носить с собой немного наличных, потому что некоторые маленькие раменные до сих пор не принимают карты. Хорошая новость: вам не нужно нигде оставлять чаевые — более того, их и не стоит оставлять, потому что сотрудники могут догнать вас на улице, чтобы вернуть деньги! А ещё, если вы хотите попасть в музей студии Ghibli, билеты нужно бронировать за месяц. В прошлом году я забыл, и мне пришлось пропустить его — не повторяйте мою ошибку!"
   }
  }
 },
 {
  "id": "a2-17",
  "level": "A2",
  "title": "Возможность и прогнозы: `might / may / could`; `will probably / definitely`",
  "goal": "Говорю о возможном и прогнозирую: might, may, probably",
  "match": [
   "might may could",
   "возможность и вероятность",
   "will probably definitely",
   "probably won't",
   "модальные глаголы вероятности",
   "Возможность и прогнозы: `might / may / could`; `will probably / definitely`"
  ],
  "tags": [
   "modals",
   "future",
   "probability",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Редко кто уверен в будущем на 100%. Обычно мы прикидываем: *«Он **точно** придёт»*, *«Мы, **скорее всего**, опоздаем»*, *«Завтра, **может быть**, пойдёт дождь»*, *«Я, **наверное, не** успею»*."
   },
   {
    "type": "p",
    "text": "Русскоязычные на уровне A1 на все эти случаи клеят одно слово `maybe` (*Maybe it will rain, maybe I will go, maybe I will not*). Это понятно, но звучит плоско. В этом уроке у тебя появится **точная шкала вероятности** — от 100% до 0%, с правильным порядком слов и живыми модальными глаголами."
   },
   {
    "type": "h",
    "text": "Шкала уверенности: от «точно да» до «точно нет»"
   },
   {
    "type": "table",
    "head": [
     "Уверенность",
     "Конструкция",
     "Пример",
     "Перевод"
    ],
    "rows": [
     [
      "**~100% (Точно да)**",
      "==will definitely + V1==",
      "I'**ll __definitely__** call you tonight.",
      "Я **точно** позвоню тебе вечером."
     ],
     [
      "**~75% (Скорее всего да)**",
      "==will probably + V1==",
      "She'**ll __probably__** arrive around six.",
      "Она, **скорее всего**, приедет около шести."
     ],
     [
      "**~30–50% (Возможно / может быть)**",
      "==might / may / could + V1==",
      "It **__might__** rain later.",
      "Позже **может** пойти дождь."
     ],
     [
      "**~30–50% (Возможно, НЕ)**",
      "==might not / may not + V1==",
      "He **__might not__** come to the party.",
      "Он **может не** прийти на вечеринку."
     ],
     [
      "**~75% (Скорее всего НЕТ)**",
      "==probably won't + V1==",
      "They **__probably won't__** finish today.",
      "Они, **скорее всего, не** закончат сегодня."
     ],
     [
      "**~100% (Точно нет)**",
      "==definitely won't + V1==",
      "I **__definitely won't__** forget!",
      "Я **точно не** забуду!"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Механика №1: `might`, `may`, `could` — три брата возможности"
   },
   {
    "type": "p",
    "text": "Все три — чистые модальные глаголы: **без `-s` у `he/she/it`**, **без `to`** после них, и **без `will`** рядом!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ ==Подлежащее + might / may / could + V1=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Take a jacket — it **__might__ be** cold tonight. — *Возьми куртку",
      "ru": "вечером может быть холодно.*",
      "audio": "a2-17-01.mp3"
     },
     {
      "en": "She **__may__ need** some help with those boxes.",
      "ru": "Ей может понадобиться помощь с теми коробками.",
      "audio": "a2-17-02.mp3"
     },
     {
      "en": "This café **__could__ be** closed on Mondays.",
      "ru": "Это кафе может быть закрыто по понедельникам.",
      "audio": "a2-17-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➖ **ОСТОРОЖНО с отрицанием!**"
    ]
   },
   {
    "type": "p",
    "text": "Для «может не случиться» работают **ТОЛЬКО `might not` и `may not`**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He **might not** answer — he's in a meeting.* — *Он может не ответить",
      "ru": "он на встрече.*",
      "good": true,
      "audio": "a2-17-04.mp3"
     },
     {
      "en": "*We **may not** have enough time.*",
      "ru": "У нас может не хватить времени.",
      "good": true,
      "audio": "a2-17-05.mp3"
     },
     {
      "en": "**`couldn't` здесь НЕ подходит!** *He couldn't be at home* означает **«Не может быть, чтобы он был дома»** (уверенность, что это невозможно), а не «возможно, его нет дома»!",
      "bad": true
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "И запомни: `may not` **не сокращается** (формы ~~mayn't~~ в современном языке нет), а `mightn't` звучит редко и старомодно — говори полные **`might not`** и **`may not`**."
    ]
   },
   {
    "type": "h",
    "text": "Механика №2: хитрый порядок слов с `probably` и `definitely`"
   },
   {
    "type": "p",
    "text": "Посмотри на место этих наречий в утверждении и в отрицании — они **перепрыгивают** через глагол!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➕ **ПОСЛЕ `will`:** ==Подлежащее + will + probably / definitely + V1=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'll **__probably__** stay in tonight. *(Не ~~I probably will~~ в нейтральной речи!)*",
      "ru": "Я, наверное, останусь дома сегодня вечером.",
      "audio": "a2-17-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "➖ **ПЕРЕД `won't`:** ==Подлежащее + probably / definitely + won't + V1=="
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **__probably__** won't go out tonight. *(Никогда не ~~I won't probably~~!)*",
      "ru": "Я, наверное, не пойду никуда сегодня вечером.",
      "audio": "a2-17-07.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "*Маленький секрет:* если `will` стоит без сокращения с эмоциональным ударением (*I definitely WILL do it!*), наречие иногда выносят вперёд. Но в 95% обычных фраз железный стандарт: **`will definitely / probably`**, но **`definitely / probably won't`**!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: три главные подставы"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запрет на ~~maybe I will can~~!** В русском спокойно стыкуются два модальных глагола: *«Может, я смогу прийти»*. В английском `will` и `can` **несовместимы в одной паре**! Выбирай один из двух правильных вариантов:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I __might be able to__ come.**",
      "ru": "Я, возможно, смогу прийти.",
      "good": true,
      "audio": "a2-17-08.mp3"
     },
     {
      "en": "**Maybe I'll __be able to__ come.**",
      "note": "или просто **I __might__ come.**",
      "good": true,
      "audio": "a2-17-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не дублируй `maybe` и `might`!** Русскоязычные часто переводят «Может быть, пойдёт дождь» как ~~Maybe it might rain~~. Это масло масляное: либо **Maybe it'll rain**, либо **It might rain** — выбери что-то одно!",
     "**Не ставь `to` после `might / may / could`!** ~~I might to buy~~ → ✅ **I might buy.**"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** многие старые учебники рисуют точную шкалу «`may` = 50%, `might` = 30%». В реальной разговорной речи (по данным корпусов COCA и BNC) **`might` используется в разы чаще, чем `may`**, и означает просто «возможно, есть шанс», без всяких процентов! А `may` сегодня звучит чуть более официально — его чаще встретишь в прогнозе погоды (*\"Temperatures may drop overnight\"*), инструкциях или торжественных речах."
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't wait for me — I __might be__ ten minutes late. — *Не жди меня",
      "ru": "я могу опоздать минут на десять.*",
      "audio": "a2-17-10.mp3"
     },
     {
      "en": "Where's Anna? — She __could be__ on the balcony. — *Где Анна?",
      "ru": "Возможно, она на балконе.*",
      "audio": "a2-17-11.mp3"
     },
     {
      "en": "We __might not__ go to the beach if it's too windy.",
      "ru": "Мы можем не поехать на пляж, если будет слишком ветрено.",
      "audio": "a2-17-12.mp3"
     },
     {
      "en": "He'll __probably__ forget his umbrella again!",
      "ru": "Он, скорее всего, снова забудет зонт!",
      "audio": "a2-17-13.mp3"
     },
     {
      "en": "I __definitely won't__ buy those shoes — they're way too expensive. — *Я точно не куплю эти туфли",
      "ru": "они чересчур дорогие.*",
      "audio": "a2-17-14.mp3"
     },
     {
      "en": "She __may not__ know about the change of plans yet.",
      "ru": "Она может ещё не знать об изменении планов.",
      "audio": "a2-17-15.mp3"
     },
     {
      "en": "This app __might__ save us a lot of time.",
      "ru": "Это приложение может сэкономить нам кучу времени.",
      "audio": "a2-17-16.mp3"
     },
     {
      "en": "They'll __definitely__ love the surprise!",
      "ru": "Им точно понравится сюрприз!",
      "audio": "a2-17-17.mp3"
     },
     {
      "en": "It __probably won't__ snow until December.",
      "ru": "Снег, скорее всего, не пойдёт до декабря.",
      "audio": "a2-17-18.mp3"
     },
     {
      "en": "Try restarting your router — that __could__ fix the Wi-Fi. — *Попробуй перезагрузить роутер",
      "ru": "это может починить Wi-Fi.*",
      "audio": "a2-17-19.mp3"
     },
     {
      "en": "I __might__ change jobs next year, I haven't decided yet.",
      "ru": "Я, возможно, сменю работу в следующем году, ещё не решил.",
      "audio": "a2-17-20.mp3"
     },
     {
      "en": "Let's book now — there __might not__ be any seats left tomorrow. — *Давай забронируем сейчас",
      "ru": "завтра может уже не остаться мест.*",
      "audio": "a2-17-21.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Maybe I will can come tonight",
      "good": "**I might be able to come tonight.** (или **Maybe I'll be able to come tonight.**)",
      "why": "Нельзя ставить `will` и `can` подряд; для будущего с «смочь» используется `be able to`."
     },
     {
      "bad": "I might to buy a new bike this spring",
      "good": "**I might buy a new bike this spring.**",
      "why": "После модальных глаголов `might / may / could` частица `to` не ставится."
     },
     {
      "bad": "He won't probably pass the test",
      "good": "**He probably won't pass the test.**",
      "why": "В отрицаниях `probably` и `definitely` всегда ставятся **перед `won't`**, а не после него!"
     },
     {
      "bad": "Maybe she might be busy right now",
      "good": "**She might be busy right now.** (или **Maybe she is busy right now.**)",
      "why": "Не дублируй `maybe` и `might` в одном предложении — они передают один и тот же смысл."
     },
     {
      "bad": "*Take a coat, it could not be warm.* (в значении «может быть не тепло»)",
      "good": "**Take a coat, it might not / may not be warm.**",
      "why": "Для «возможно, нет» используй только `might not` или `may not`, но не `couldn't`."
     },
     {
      "bad": "She mights call us later",
      "good": "**She might call us later.**",
      "why": "Модальные глаголы никогда не берут окончание `-s` в 3-м лице."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-17-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "I won't definitely go there again",
     "I definitely won't go there again",
     "I won't go definitely there again",
     "Definitely I won't to go there again"
    ],
    "answer": 1,
    "prompt": "Выбери предложение с **правильным** порядком слов в отрицательном прогнозе:",
    "explain": "В отрицаниях с `won't` наречия `definitely` и `probably` всегда стоят перед `won't`."
   },
   {
    "id": "a2-17-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "`May` — название месяца",
     "После модального глагола возможности `may` ставится голый инфинитив без `to` (`die`)",
     "`May` здесь означает разрешение",
     "Это прошедшее время"
    ],
    "answer": 1,
    "prompt": "В цитате лорда Фаркуада из «Шрека» (*\"Some of you may die, but it's a sacrifice I am willing to make.\"*) какую грамматическую особенность показывает связка `may die`?",
    "explain": "Модальный глагол вероятности `may` всегда требует базовой формы глагола (`V1`) без `to`."
   },
   {
    "id": "a2-17-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "might to",
     "might",
     "maybe",
     "will can"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Let's leave early — the traffic ___ be terrible at five o'clock.",
    "explain": "Модальный глагол `might` стоит прямо перед голым `be` без частицы `to`."
   },
   {
    "id": "a2-17-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "won't probably",
     "probably won't",
     "couldn't probably",
     "mightn't to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Don't wait up for Tom; he ___ arrive before midnight.",
    "explain": "Правильный порядок в отрицательном прогнозе — `probably + won't + V1`."
   },
   {
    "id": "a2-17-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение «Она может не знать твой новый адрес»",
    "tiles": [
     "know",
     "She",
     "your new address.",
     "might",
     "not",
     "to",
     "couldn't"
    ],
    "extra": 2,
    "answer": "She might not know your new address.",
    "explain": "Для отрицательной возможности («возможно, не знает») используется `might not + V1`, а не `couldn't`."
   },
   {
    "id": "a2-17-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение «Мы точно закажем пиццу сегодня вечером»",
    "tiles": [
     "tonight.",
     "definitely",
     "We",
     "will",
     "order",
     "pizza",
     "to"
    ],
    "extra": 1,
    "answer": "We will definitely order pizza tonight.",
    "explain": "В утвердительном прогнозе `definitely` стоит после `will` и перед смысловым глаголом."
   },
   {
    "id": "a2-17-q07",
    "type": "type",
    "tag": "modals",
    "prompt": "Исправь предложение: «Maybe we might go to Italy in July.»",
    "answer": "We might go to Italy in July.",
    "accept": [
     "Maybe we'll go to Italy in July."
    ],
    "explain": "Одновременное использование `maybe` и `might` создаёт избыточное дублирование смысла.",
    "wasFix": true
   },
   {
    "id": "a2-17-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский: «Я, скорее всего, не приду на вечеринку.»",
    "answer": "I probably won't come to the party.",
    "accept": [
     "I probably won't go to the party."
    ],
    "explain": "Отрицательный прогноз со «скорее всего» строится строго как `probably won't + V1`."
   },
   {
    "id": "a2-17-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "На 100% в получении работы, на 75% в праздновании",
     "На 75% в получении работы (`probably`), на 100% в праздновании (`definitely`)",
     "Он вообще ни в чём не уверен",
     "Она уже получила работу"
    ],
    "answer": 1,
    "audio": "She'll probably get the job, and she'll definitely celebrate!",
    "prompt": "В чём говорящий уверен на 100%, а в чём примерно на 75%?",
    "explain": "`probably` — высокая вероятность («скорее всего»), `definitely` — полная уверенность («точно»)."
   },
   {
    "id": "a2-17-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "I might to go if I finish work early",
     "I might go, or I might just stay home and rest",
     "Maybe I will can go",
     "I won't probably go to it"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Are you going to the concert tomorrow?"
     },
     {
      "who": "Sara",
      "en": "I'm not sure yet. ___"
     },
     {
      "who": "Ben",
      "en": "Okay, text me if you decide to go!"
     }
    ],
    "explain": "Колебание (шанс 50/50) естественно передаётся через `might + V1` без `to`."
   }
  ],
  "summary": {
   "text": "Для шанса «может быть» используй `might / may / could + V1` без `to` (в отрицании — только `might not / may not`, без `couldn't`!). Для более уверенных прогнозов помни прыжок наречий: `will probably / definitely`, но `probably / definitely won't`.",
   "example": {
    "en": "It might rain later, so we probably won't walk — we'll definitely take the metro.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Some of you may die, but it's a sacrifice I am willing to make.",
     "src": "Лорд Фаркуад, «Шрек» (2001)",
     "ru": "«Некоторые из вас могут погибнуть, но это жертва, на которую я готов пойти».",
     "why": "`may die` — официальный, слегка напыщенный вариант модального глагола возможности (`may + голый V1`), идеально подходящий под высокопарный тон лорда Фаркуада."
    }
   ],
   "dialogue": {
    "intro": "Оливер и Майя обсуждают планы на пикник в субботу, поглядывая на прогноз погоды.",
    "lines": [
     {
      "who": "Maya",
      "en": "Hey, are we still doing the park picnic on Saturday?",
      "ru": "Слушай, наш пикник в парке в субботу всё ещё в силе?"
     },
     {
      "who": "Oliver",
      "en": "Well, I just checked the forecast. It **might** rain in the afternoon, so we **might not** be able to sit on the grass.",
      "ru": "Ну, я только что проверил прогноз. Днём может пойти дождь, так что мы, возможно, не сможем сидеть на траве."
     },
     {
      "who": "Maya",
      "en": "Oh, seriously? Well, the forecast is wrong half the time — it **probably won't** rain all day!",
      "ru": "О, серьёзно? Ну, прогноз ошибается в половине случаев — дождь, скорее всего, не будет идти весь день!"
     },
     {
      "who": "Oliver",
      "en": "True, it **could** just be a short shower. Still, I'**ll definitely** bring a big umbrella just in case.",
      "ru": "Правда, это может быть просто короткий ливень. И всё же я точно возьму большой зонт на всякий случай."
     },
     {
      "who": "Maya",
      "en": "Smart! What about Sam and Kate? Are they coming?",
      "ru": "Умно! А как насчёт Сэма и Кейт? Они придут?"
     },
     {
      "who": "Oliver",
      "en": "Kate **will definitely** come — she's already making sandwiches! Sam **might not** make it, though; he **may** have to work a half-day.",
      "ru": "Кейт точно придёт — она уже делает сэндвичи! А вот Сэм может не успеть; ему, возможно, придётся поработать полдня."
     },
     {
      "who": "Maya",
      "en": "Okay, no problem. If the weather gets really bad, we **could** move the picnic to my living room!",
      "ru": "Ладно, не проблема. Если погода совсем испортится, мы могли бы перенести пикник ко мне в гостиную!"
     },
     {
      "who": "Oliver",
      "en": "Haha, indoor picnic with board games? That **will probably** be even better!",
      "ru": "Ха-ха, домашний пикник с настолками? Это, скорее всего, будет даже лучше!"
     }
    ]
   },
   "monologue": {
    "intro": "Мысли вслух в голосовом другу о планах на следующий год.",
    "en": "Honestly, I'm still figuring out my plans for next year. I'**ll definitely** stay in this flat until June because of my lease, and I **probably won't** change companies before the summer. After that, who knows! I **might** apply for a remote role in another city, or I **could** take a whole month off to travel around Asia. My brother **may** move to Spain in autumn, so I **might** even visit him for a few weeks. One thing is for sure: I **definitely won't** spend another winter without taking a proper holiday!",
    "ru": "Честно говоря, я всё ещё разбираюсь со своими планами на следующий год. Я точно останусь в этой квартире до июня из-за договора аренды и, скорее всего, не буду менять компанию до лета. А потом — кто знает! Я, возможно, подамся на удалённую позицию в другом городе или смогу взять целый месяц отдыха, чтобы поездить по Азии. Мой брат, возможно, переедет в Испанию осенью, так что я, может быть, даже съезжу к нему на пару недель. Одно ясно наверняка: я точно не проведу ещё одну зиму без нормального отпуска!"
   }
  }
 },
 {
  "id": "a2-18",
  "level": "A2",
  "title": "First Conditional и будущее во временных придаточных",
  "goal": "Говорю о реальных условиях: If it rains, we will…",
  "match": [
   "First Conditional",
   "первое условное наклонение",
   "If it rains I will",
   "when as soon as в будущем",
   "временные придаточные",
   "First Conditional и будущее во временных придаточных"
  ],
  "tags": [
   "conditionals",
   "future",
   "linking words",
   "tenses"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Половина наших планов на будущее зависит от условий и момента:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*«**Если** завтра пойдёт дождь, мы останемся дома».*",
     "*«Я напишу тебе, **как только** приземлюсь».*",
     "*«Позвони мне, **прежде чем** выйдешь из офиса».*"
    ]
   },
   {
    "type": "p",
    "text": "Именно здесь русскоязычных подстерегает одна из самых живучих ошибок во всём английском языке. По-русски мы ставим **будущее время в обеих частях** (*«Если **пойдёт** дождь, я **останусь** дома»*, *«Когда я **приеду**, я **позвоню**»*). И рука сама тянется написать ~~If it will rain~~ и ~~When I will arrive~~."
   },
   {
    "type": "p",
    "text": "Английский работает иначе — и правило здесь железное, простое и одно на две темы сразу!"
   },
   {
    "type": "h",
    "text": "Золотое правило урока: «никакого `will` внутри условия и времени!»"
   },
   {
    "type": "p",
    "text": "##### 1. First Conditional — реальное условие в будущем"
   },
   {
    "type": "p",
    "text": "Мы говорим о **вполне реальной ситуации**, которая может случиться в будущем, и о её последствии:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ ==If + Present Simple, подлежащее + will / won't + V1==",
      "audio": "a2-18-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Или меняем части местами (и запятая исчезает!):*"
    ]
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Подлежащее",
       "will / won't",
       "V1",
       "if",
       "Present Simple"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Часть с условием (`If`-clause)",
     "Главная часть (результат)",
     "Перевод"
    ],
    "rows": [
     [
      "**If** it __rains__,",
      "I'**ll stay** home.",
      "*Если пойдёт дождь, я останусь дома.*"
     ],
     [
      "**If** you __don't hurry__,",
      "we'**ll miss** the train!",
      "*Если ты не поторопишься, мы опоздаем на поезд!*"
     ],
     [
      "**If** she __passes__ the interview,",
      "she'**ll move** to Berlin.",
      "*Если она пройдёт собеседование, она переедет в Берлин.*"
     ],
     [
      "What **will** you **do**",
      "**if** you __lose__ your phone?",
      "*Что ты будешь делать, если потеряешь телефон?*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**В главной части вместо `will` могут стоять `can`, `might`, `should` или повелительное наклонение!**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If we finish early, we **__might__ go** to the cinema.",
      "ru": "Если закончим пораньше, может, сходим в кино.",
      "audio": "a2-18-02.mp3"
     },
     {
      "en": "If you see Max, **__tell__** him to call me!",
      "ru": "Если увидишь Макса, скажи ему позвонить мне!",
      "audio": "a2-18-03.mp3"
     },
     {
      "en": "If you're hungry, you **__can__ grab** some pizza from the fridge.",
      "ru": "Если ты голоден, можешь взять пиццу из холодильника.",
      "audio": "a2-18-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "##### 2. Временные придаточные о будущем (`when / as soon as / before / after / until`)"
   },
   {
    "type": "p",
    "text": "Точно тот же самый запрет на `will` работает после пяти союзов времени, даже если речь идёт о завтрашнем дне или следующем годе!"
   },
   {
    "type": "table",
    "head": [
     "Союз",
     "Значение",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "**when**",
      "когда",
      "==when + Present Simple==",
      "I'll text you **when** I __get__ home."
     ],
     [
      "**as soon as**",
      "как только",
      "==as soon as + Present Simple==",
      "Call me **as soon as** you __land__!"
     ],
     [
      "**before**",
      "до того как, прежде чем",
      "==before + Present Simple==",
      "Lock the door **before** you __leave__."
     ],
     [
      "**after**",
      "после того как",
      "==after + Present Simple==",
      "We'll grab coffee **after** the meeting __ends__."
     ],
     [
      "**until**",
      "до тех пор, пока не",
      "==until + Present Simple==",
      "Wait here **until** the rain __stops__."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Тонкости смысла: `if` vs `when` и бонус `unless`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`if` vs `when`:**",
      "audio": "a2-18-05.mp3"
     },
     {
      "en": "**If** I see Tom, I'll say hi.",
      "ru": "Если увижу Тома (а может, и не увижу!), передам привет.",
      "audio": "a2-18-06.mp3"
     },
     {
      "en": "**When** I see Tom tonight, I'll say hi.",
      "ru": "Когда увижу Тома вечером (мы точно встретимся!), передам привет.",
      "audio": "a2-18-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Знак запятой:** если предложение **начинается** с `If / When / As soon as / Before`, в середине **ставим запятую**. Если союз стоит **в середине** — запятая не нужна!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**If** you book early**,** tickets will be cheaper. *(с запятой)*",
      "audio": "a2-18-08.mp3"
     },
     {
      "en": "Tickets will be cheaper **if** you book early. *(без запятой)*",
      "audio": "a2-18-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Бонус A2+: слово `unless` («если не»).** Полезно узнавать на слух: `unless` заменяет `if … not`, и после него глагол остаётся **утвердительным**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We'll have a picnic **unless** it __rains__. (= *if it doesn't rain*)",
      "ru": "Мы устроим пикник, если не пойдёт дождь.",
      "audio": "a2-18-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: почему эта ошибка №1 в корпусах"
   },
   {
    "type": "p",
    "text": "Корпусные исследования ошибок русскоязычных учащихся прямо фиксируют, что лишний `will` после `if` и `when` — одна из самых частых и стойких ошибок именно у носителей русского (и испанского) языков. Причина простая: в русском языке мы буквально слышим в голове будущее время (*«если он **придёт**», «когда я **закончу**»*)."
   },
   {
    "type": "p",
    "text": "Выработай автоматический рефлекс: **увидел `if / when / as soon as / before / after / until` → замок на `will`! Ставь Present Simple (и не забывай `-s` для `he / she / it`!)**."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** изредка ты всё-таки услышишь `will` после `if` у носителей — например, на ресепшене отеля: *\"If you **will** just wait a moment, I'll call the manager.\"* Это НЕ будущее время! Здесь `will` означает вежливое «если вы будете так любезны / согласитесь». Для обычных условий в будущем правило остаётся 100% незыблемым: **после `if / when / as soon as` — только Present Simple!**"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__If__ you __don't take__ a coat, you'll freeze!",
      "ru": "Если не возьмёшь пальто, ты замёрзнешь!",
      "audio": "a2-18-11.mp3"
     },
     {
      "en": "I'll send you the photos __as soon as__ I __get__ Wi-Fi.",
      "ru": "Я пришлю тебе фотки, как только поймаю Wi-Fi.",
      "audio": "a2-18-12.mp3"
     },
     {
      "en": "__If__ she __gets__ this promotion, we'll throw a huge party.",
      "ru": "Если она получит это повышение, мы закатим огромную вечеринку.",
      "audio": "a2-18-13.mp3"
     },
     {
      "en": "Please save your document __before__ you __close__ the laptop.",
      "ru": "Пожалуйста, сохрани документ, прежде чем закроешь ноутбук.",
      "audio": "a2-18-14.mp3"
     },
     {
      "en": "We won't start dinner __until__ Dad __gets__ home.",
      "ru": "Мы не начнём ужинать, пока папа не вернётся домой.",
      "audio": "a2-18-15.mp3"
     },
     {
      "en": "__When__ I __have__ enough money, I'll buy an electric bike.",
      "ru": "Когда у меня будет достаточно денег, я куплю электровелосипед.",
      "audio": "a2-18-16.mp3"
     },
     {
      "en": "__If__ the flight __is__ delayed, they'll give us meal vouchers.",
      "ru": "Если рейс задержат, нам дадут ваучеры на еду.",
      "audio": "a2-18-17.mp3"
     },
     {
      "en": "Call me __if__ you __need__ a ride from the station!",
      "ru": "Позвони мне, если тебя нужно будет подбросить со станции!",
      "audio": "a2-18-18.mp3"
     },
     {
      "en": "__After__ we __finish__ this project, we'll take two days off.",
      "ru": "После того как мы закончим этот проект, мы возьмём два выходных.",
      "audio": "a2-18-19.mp3"
     },
     {
      "en": "What will happen __if__ nobody __answers__ the door?",
      "ru": "Что будет, если никто не откроет дверь?",
      "audio": "a2-18-20.mp3"
     },
     {
      "en": "You won't improve __unless__ you __practise__ speaking regularly.",
      "ru": "У тебя не будет прогресса, если не будешь регулярно практиковать речь.",
      "audio": "a2-18-21.mp3"
     },
     {
      "en": "__As soon as__ the ticket sales __open__, I'll grab two front-row seats.",
      "ru": "Как только откроются продажи билетов, я схвачу два места в первом ряду.",
      "audio": "a2-18-22.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "If it will rain tomorrow, we will stay at home",
      "good": "**If it rains tomorrow, we'll stay at home.**",
      "why": "Главная ловушка уровня: после `if` нельзя ставить `will` — только Present Simple (с окончанием `-s` для `it`!)."
     },
     {
      "bad": "I'll call you when I will arrive",
      "good": "**I'll call you when I arrive.**",
      "why": "После `when` для будущего времени тоже работает запрет на `will` → Present Simple."
     },
     {
      "bad": "As soon as she will finish, she'll join us",
      "good": "**As soon as she finishes, she'll join us.**",
      "why": "После `as soon as` ставим Present Simple (и не забываем `-es` для `she`!)."
     },
     {
      "bad": "Wait here until the bus will come",
      "good": "**Wait here until the bus comes.**",
      "why": "`Until` подчиняется тому же правилу — после него Present Simple, без `will`."
     },
     {
      "bad": "If he doesn't hurry, he misses the flight",
      "good": "**If he doesn't hurry, he'll miss the flight.**",
      "why": "В главной части (результат в будущем) не забывай `will` (`'ll`)!"
     },
     {
      "bad": "Unless it doesn't rain, we'll go for a walk",
      "good": "**Unless it rains, we'll go for a walk.**",
      "why": "`Unless` уже содержит отрицание («если не»), поэтому `doesn't` после него создаёт лишнее двойное отрицание."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-18-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If you will study hard, you will pass",
     "If you study hard, you'll pass",
     "If you study hard, you pass tomorrow",
     "If you studied hard, you'll pass"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильное предложение в First Conditional:",
    "explain": "Формула First Conditional — `If + Present Simple`, затем `will + V1`."
   },
   {
    "id": "a2-18-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Потому что `build` относится к прошлому",
     "В условии после `if` всегда используется Present Simple, а `will` ставится только в главной части-результате",
     "Потому что `you` нельзя использовать с `will`",
     "Потому что действие повторяется каждый день"
    ],
    "answer": 1,
    "prompt": "В знаменитой цитате из фильма «Поле его мечты» (*\"If you build it, he will come.\"*) почему в первой части `build`, а во второй `will come`?",
    "explain": "Английский запрещает ставить `will` внутри придаточного условия с `if`."
   },
   {
    "id": "a2-18-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "will get",
     "get",
     "got",
     "am getting"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'll send you the link as soon as I ___ to the office.",
    "explain": "После временного союза `as soon as` для будущего используется Present Simple (`get`), без `will`."
   },
   {
    "id": "a2-18-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "will be",
     "is",
     "was",
     "be"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "What will you do if the train ___ late?",
    "explain": "После `if` глагол `be` ставится в Present Simple (`is`), а не `will be`."
   },
   {
    "id": "a2-18-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение «Если завтра пойдёт дождь, мы останемся дома»",
    "tiles": [
     "at home.",
     "rains",
     "If",
     "tomorrow,",
     "we'll stay",
     "it",
     "will rain"
    ],
    "extra": 1,
    "answer": "If it rains tomorrow, we'll stay at home.",
    "explain": "После `If` — Present Simple с `-s` (`it rains`), после запятой — результат с `will`."
   },
   {
    "id": "a2-18-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение «Позвони мне, прежде чем выйдешь из дома»",
    "tiles": [
     "you",
     "Call me",
     "before",
     "leave",
     "the house.",
     "will"
    ],
    "extra": 1,
    "answer": "Call me before you leave the house.",
    "explain": "После `before` для будущего ставится Present Simple (`leave`), а в главной части стоит повелительное наклонение."
   },
   {
    "id": "a2-18-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «When I will have time, I'll help you fix the chair.»",
    "answer": "When I have time, I'll help you fix the chair.",
    "accept": [],
    "explain": "После `when` в значении будущего времени `will` запрещён — нужен Present Simple.",
    "wasFix": true
   },
   {
    "id": "a2-18-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Я напишу тебе, как только приеду.»",
    "answer": "I'll text you as soon as I arrive.",
    "accept": [
     "I will write to you as soon as I arrive.",
     "I'll message you as soon as I arrive."
    ],
    "explain": "Главная часть с `will`, а после `as soon as` — Present Simple (`arrive`)."
   },
   {
    "id": "a2-18-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "`When` — про прошлое, `if` — про будущее",
     "`When` — говорящий уверен, что это случится; `if` — это условие, которое может и не выполниться",
     "Никакой разницы нет",
     "После `when` нужен `will`"
    ],
    "answer": 1,
    "audio": "When I get home, I'll cook dinner.",
    "prompt": "vs *\"If I get home early, I'll cook dinner.\"* В чём смысловая разница между `when` и `if`?",
    "explain": "`when` используется для неизбежных будущих событий, а `if` — для возможных условий."
   },
   {
    "id": "a2-18-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "I'll check it before I will leave",
     "I'll check all the doors before I leave",
     "I check all the doors before I'll leave",
     "I'll check it until I will leave"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Max",
      "en": "Don't forget to lock the back door!"
     },
     {
      "who": "Lena",
      "en": "Don't worry! ___"
     },
     {
      "who": "Max",
      "en": "Thanks, see you tonight!"
     }
    ],
    "explain": "В главной части стоит `will` (`I'll check`), а во временном придаточном после `before` — Present Simple (`I leave`)."
   }
  ],
  "summary": {
   "text": "В реальных условиях будущего (First Conditional) и после временных союзов (`when, as soon as, before, after, until`) работает железный запрет на `will`: внутри придаточного всегда ставь **Present Simple**, а `will` (или `can / might / повелительное`) оставляй для главной части.",
   "example": {
    "en": "If the traffic isn't bad, I'll call you as soon as I arrive at the hotel.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "If you build it, he will come.",
     "src": "Голос, «Поле его мечты» (1989)",
     "ru": "«Если ты построишь его, он придёт».",
     "why": "эталонная формула First Conditional — `If` + Present Simple (`build`), запятая, затем `will + V1` (`will come`). ⚠️ Любопытный факт: эту знаменитую фразу по всему миру часто искажают в *\"they will come\"*, но в оригинальном фильме звучит именно *\"he will come\"*."
    }
   ],
   "dialogue": {
    "intro": "Соня собирается в аэропорт; её парень Марк проверяет, всё ли под контролем.",
    "lines": [
     {
      "who": "Mark",
      "en": "Do you have everything? **If you forget** your charger again, **you'll have to** buy another overpriced one at the airport!",
      "ru": "Ты всё взяла? Если снова забудешь зарядку, тебе придётся покупать ещё одну втридорога в аэропорту!"
     },
     {
      "who": "Sonya",
      "en": "Relax, it's right here! Look, **I'll text** you **as soon as I pass** security.",
      "ru": "Спокойно, она прямо здесь! Слушай, я напишу тебе, как только пройду контроль безопасности."
     },
     {
      "who": "Mark",
      "en": "Awesome. And **call** me **before you board** the plane, okay?",
      "ru": "Отлично. И позвони мне, прежде чем сядешь в самолёт, ладно?"
     },
     {
      "who": "Sonya",
      "en": "Of course! Wait — what **will we do if my flight is** delayed?",
      "ru": "Конечно! Погоди — а что мы будем делать, если мой рейс задержат?"
     },
     {
      "who": "Mark",
      "en": "**If it's** only an hour, no big deal — I'll still pick you up. **If it takes** longer, just send me the new arrival time **when you know** it.",
      "ru": "Если всего на час, ничего страшного — я всё равно тебя встречу. Если дольше, просто пришли мне новое время прилёта, когда узнаешь его."
     },
     {
      "who": "Sonya",
      "en": "Deal! Oh, and please don't forget to feed the cat **before you go** to bed!",
      "ru": "Договорились! О, и, пожалуйста, не забудь покормить кота, прежде чем ляжешь спать!"
     },
     {
      "who": "Mark",
      "en": "Come on, **I won't forget**! I'll stay awake **until you text** me from the hotel.",
      "ru": "Да ладно, не забуду! Я не лягу спать, пока ты не напишешь мне из отеля."
     },
     {
      "who": "Sonya",
      "en": "You're the best. See you on Friday!",
      "ru": "Ты лучший. Увидимся в пятницу!"
     }
    ]
   },
   "monologue": {
    "intro": "Запись в планировщике / голосовая заметка себе перед сложной рабочей неделей.",
    "en": "Okay, here is the game plan for tomorrow. **If I wake up** at seven, **I'll have** enough time for a quick run **before I start** work. **As soon as I open** my laptop, **I'll reply** to the client emails first — **if I leave** them until the afternoon, **I'll get** completely stressed. **When the team meeting finishes** at noon, **I'll take** a real lunch break away from my screen. **If I finish** the whole presentation by five, **I'll treat** myself to ramen at that new place downtown. And I **won't check** Slack again **until** Tuesday morning **comes**!",
    "ru": "Итак, вот план действий на завтра. Если я проснусь в семь, у меня хватит времени на короткую пробежку, прежде чем я начну работать. Как только я открою ноутбук, сначала отвечу на письма клиентов — если я оставлю их на вторую половину дня, я полностью изведусь от стресса. Когда командная встреча закончится в полдень, я сделаю настоящий обеденный перерыв вдали от экрана. Если я закончу всю презентацию к пяти, я побалую себя раменом в том новом месте в центре. И я не буду снова проверять Slack, пока не наступит утро вторника!"
   }
  }
 },
 {
  "id": "a2-19",
  "level": "A2",
  "title": "Глагол + `-ing` или + `to`: `enjoy / want / decide / like / would like`",
  "goal": "Выбираю после глагола -ing или to: enjoy doing, want to do",
  "match": [
   "глагол с ing или to",
   "gerund vs infinitive",
   "want to vs enjoy doing",
   "like doing vs would like to",
   "инфинитив цели",
   "Глагол + `-ing` или + `to`: `enjoy / want / decide / like / would like`"
  ],
  "tags": [
   "gerund/infinitive",
   "verbs",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В русском языке склеить два глагола элементарно: *хочу **поехать***, *люблю **готовить***, *решил **сменить** работу*, *закончил **читать***. Второй глагол всегда стоит в одной и той же форме (инфинитив на «-ть»)."
   },
   {
    "type": "p",
    "text": "В английском так не выйдет. Когда два глагола встают паровозиком, **первый глагол командует, какую форму наденет второй**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "либо **инфинитив с `to`** (`to + V1`): *I want **to travel**.*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "либо **герундий с `-ing`** (`V-ing`): *I enjoy **travelling**.*"
    ]
   },
   {
    "type": "p",
    "text": "Это не случайный каприз языка — у этих двух групп есть довольно понятная внутренняя логика, и на уровне A2 достаточно освоить базовый «костяк» самых частых глаголов."
   },
   {
    "type": "h",
    "text": "Механика: три главных корзины глаголов"
   },
   {
    "type": "table",
    "head": [
     "Корзина",
     "Формула",
     "Главные глаголы A2",
     "Примеры"
    ],
    "rows": [
     [
      "**1. Только `to + V1`** *(планы, желания, цели — смотрим вперёд!)*",
      "Глагол + to + V1",
      "**want, need, decide, hope, plan, promise, learn, forget, offer, agree, would like / would love**",
      "I **want to learn** Spanish. / She **decided to stay**."
     ],
     [
      "**2. Только `V-ing`** *(процесс, отношение к занятию, завершение)*",
      "Глагол + V-ing",
      "**enjoy, finish, mind, avoid, suggest, keep, practise, stop** *(бросить)*, **miss**",
      "I **enjoy cooking**. / Do you **mind opening** the window?"
     ],
     [
      "**3. Оба варианта!** *(предпочтения и старт)*",
      "Глагол + V-ing / to + V1",
      "**like, love, hate, prefer, start, begin, continue**",
      "I **like running** / I **like to run**."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Золотое правило для предлогов:** если перед глаголом стоит **любой предлог** (`about, of, at, in, for, without, before, after`), после него **ВСЕГДА идёт `-ing`**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm good **at** **cooking**. *(Не at to cook!)*",
      "ru": "Я хорошо готовлю.",
      "audio": "a2-19-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Thanks **for** **helping** me!",
      "ru": "Спасибо, что помог мне!",
      "audio": "a2-19-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's thinking **about** **moving** to Madrid.",
      "ru": "Она подумывает переехать в Мадрид.",
      "audio": "a2-19-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He left **without** **saying** goodbye.",
      "ru": "Он ушёл, не попрощавшись.",
      "audio": "a2-19-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Два суперважных отличия, на которых все горят"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`like` vs `would like` (`'d like`)",
      "ru": "день и ночь!**",
      "audio": "a2-19-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I like drinking coffee.** = мне это нравится *вообще* (привычка, вкус).",
      "audio": "a2-19-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I'd like to drink coffee (right now).** = я *хотел бы* прямо сейчас (вежливое «хочу»!).",
      "audio": "a2-19-07.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "После **`would like / would love / would prefer`** — **ТОЛЬКО `to + V1`**, никогда `-ing`!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I would like visiting Rome.* → ✅ **I would like to visit Rome.**",
      "ru": "Я бы хотел побывать в Риме.",
      "bad": true
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Отрицание второго глагола:** слово **`not`** всегда ставится **прямо перед `to`** или **прямо перед `V-ing`**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We **decided not to buy** that car.",
      "ru": "Мы решили не покупать ту машину.",
      "audio": "a2-19-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **promise not to be** late.",
      "ru": "Обещаю не опоздать.",
      "audio": "a2-19-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **don't mind not going** out tonight.",
      "ru": "Я не против никуда не идти сегодня вечером.",
      "audio": "a2-19-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Бонус уровня A2: инфинитив цели (`to + V1` = «чтобы»)"
   },
   {
    "type": "p",
    "text": "Чтобы ответить на вопрос «зачем?», русскоязычные часто лепят for to buy или for buy. В английском для цели действия достаточно одного короткого **`to + V1`** (никакого `for` перед глаголом!):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I went to the shop **to buy** milk. *(Не for buy milk!)*",
      "ru": "Я пошёл в магазин, чтобы купить молока.",
      "audio": "a2-19-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's learning English **to get** a better job.",
      "ru": "Она учит английский, чтобы получить работу получше.",
      "audio": "a2-19-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Press this button **to turn** on the light.",
      "ru": "Нажми эту кнопку, чтобы включить свет.",
      "audio": "a2-19-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*(А вот перед **существительным** `for` как раз нужен: I went to the shop **for** milk.)*"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: две главные кальки"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Я хочу, чтобы ты пришёл» → НЕ `I want that you come`!**"
    ]
   },
   {
    "type": "p",
    "text": "В русском мы используем союз «чтобы» и придаточное предложение. В английском глагол `want` (а также `need`, `would like`, `ask`, `tell`) строит компактную формулу:"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Глагол + кого (`me / you / him / her / us / them`) + `to + V1`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I want that you help me.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I want you to help me.**",
      "ru": "Я хочу, чтобы ты мне помог.",
      "good": true,
      "audio": "a2-19-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**She'd like us to arrive early.**",
      "ru": "Она хотела бы, чтобы мы пришли пораньше.",
      "good": true,
      "audio": "a2-19-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`mind` («возражать / быть против»):**",
      "audio": "a2-19-16.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Вопрос **Do you mind waiting five minutes?** означает *«Ты не против подождать пять минут?»*. Если ты **согласен** подождать, не говори машинально *Yes!* (это значит «Да, я против!»). Говори: **No, not at all!** или **Of course not!** (*«Нет, совсем не против!»*)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант:** с глаголами предпочтений **`like / love / hate`** грамматически верны оба варианта, но есть реальная частотная разница! **Британцы** заметно чаще говорят **`like + -ing`** для удовольствия (*I like swimming*, *I love cooking*), а **`like + to V1`** оставляют для полезных привычек (*I like to check my emails first thing in the morning*). **Американцы** в повседневной речи очень часто ставят **`like + to V1`** для всего подряд (*I like to swim*, *I love to cook*). Ты можешь смело использовать оба, но с `enjoy` и `would like` исключений нет нигде: только `enjoy + -ing` и `would like + to`!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I really **enjoy working** from a quiet café.",
      "ru": "Мне очень нравится работать из тихой кофейни.",
      "audio": "a2-19-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you **finished reading** that article yet?",
      "ru": "Ты уже закончил читать ту статью?",
      "audio": "a2-19-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We **decided to rent** a small car for the weekend.",
      "ru": "Мы решили арендовать маленькую машину на выходные.",
      "audio": "a2-19-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She **hopes to visit** Japan next spring.",
      "ru": "Она надеется поехать в Японию следующей весной.",
      "audio": "a2-19-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Would you **mind turning** the music down a bit?",
      "ru": "Ты не против немного убавить музыку?",
      "audio": "a2-19-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **need to buy** a new charger before my trip.",
      "ru": "Мне нужно купить новую зарядку перед поездкой.",
      "audio": "a2-19-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My brother **wants me to help** him move house on Sunday.",
      "ru": "Мой брат хочет, чтобы я помог ему с переездом в воскресенье.",
      "audio": "a2-19-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He **promised not to tell** anyone about the surprise.",
      "ru": "Он пообещал никому не рассказывать о сюрпризе.",
      "audio": "a2-19-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'd **love to see** that new exhibition with you!",
      "ru": "Я бы с огромным удовольствием сходил с тобой на эту новую выставку!",
      "audio": "a2-19-25.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She **stopped checking** her work email after 7 pm.",
      "ru": "Она перестала проверять рабочую почту после семи вечера.",
      "audio": "a2-19-26.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm **thinking of taking** a photography course this autumn.",
      "ru": "Я подумываю пойти на курс фотографии этой осенью.",
      "audio": "a2-19-27.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They woke up at five **to catch** the sunrise on the beach.",
      "ru": "Они проснулись в пять, чтобы встретить рассвет на пляже.",
      "audio": "a2-19-28.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I really enjoy to travel by train",
      "good": "**I really enjoy travelling by train.**",
      "why": "После `enjoy` всегда ставится только `-ing`, инфинитив с `to` запрещён!"
     },
     {
      "bad": "I want that you come to my birthday",
      "good": "**I want you to come to my birthday.**",
      "why": "В английском после `want` нельзя ставить `that` — только `want + местоимение + to V1`."
     },
     {
      "bad": "I would like visiting Lisbon next year",
      "good": "**I would like to visit Lisbon next year.**",
      "why": "После `would like / would love` всегда требуется `to + V1`, не `-ing`!"
     },
     {
      "bad": "I went to the pharmacy for buy some vitamins",
      "good": "**I went to the pharmacy to buy some vitamins.**",
      "why": "Для выражения цели («чтобы купить») перед глаголом используется `to`, а не `for`."
     },
     {
      "bad": "*She decided to not take the job.* (неестественно на A2)",
      "good": "**She decided not to take the job.**",
      "why": "В отрицательном инфинитиве слово `not` ставится **перед `to`**."
     },
     {
      "bad": "Did you finish to write the email?",
      "good": "**Did you finish writing the email?**",
      "why": "После `finish` всегда используется форма `-ing`."
     },
     {
      "bad": "Thanks for help me!",
      "good": "**Thanks for helping me!**",
      "why": "После любого предлога (`for, about, at, without`) глагол всегда надевает окончание `-ing`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-19-q01",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "want, decide, hope",
     "enjoy, finish, mind",
     "need, would like, promise",
     "learn, agree, plan"
    ],
    "answer": 1,
    "prompt": "В какой строке **все три** глагола требуют после себя строго **`-ing`**?",
    "explain": "`enjoy`, `finish` и `mind` всегда сочетаются с герундием (`V-ing`), а остальные группы требуют `to + V1`."
   },
   {
    "id": "a2-19-q02",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "Потому что перед `learn` стоит `can`",
     "Потому что глагол `learn` относится к группе, требующей инфинитива `to + V1`",
     "Потому что это британский вариант",
     "Потому что после `learn` ставится `to` только в вопросах"
    ],
    "answer": 1,
    "prompt": "В цитате Томаса Уэйна из фильма «Бэтмен: Начало» (*\"So we can learn to pick ourselves up\"*) почему после `learn` стоит `to pick`, а не `picking`?",
    "explain": "`learn` (как `want, decide, hope, plan`) всегда требует форму `to + V1`."
   },
   {
    "id": "a2-19-q03",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "to open",
     "opening",
     "open",
     "opened"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Would you mind ___ the window? It's a bit hot in here.",
    "explain": "Глагол `mind` («быть против») всегда требует после себя глагол с `-ing`."
   },
   {
    "id": "a2-19-q04",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "for confirm",
     "confirming",
     "to confirm",
     "for to confirm"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'm calling ___ my appointment for tomorrow.",
    "explain": "Цель действия («чтобы подтвердить») передаётся через инфинитив цели `to + V1` без `for`."
   },
   {
    "id": "a2-19-q05",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение «Она хочет, чтобы я позвонил ей вечером»",
    "tiles": [
     "to call",
     "me",
     "She",
     "her tonight.",
     "wants",
     "that",
     "calling"
    ],
    "extra": 2,
    "answer": "She wants me to call her tonight.",
    "explain": "Конструкция `want + человек + to V1` заменяет русское «хотеть, чтобы кто-то сделал»."
   },
   {
    "id": "a2-19-q06",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение «Мы решили не покупать эту машину»",
    "tiles": [
     "that car.",
     "decided",
     "We",
     "to buy",
     "not",
     "buying"
    ],
    "extra": 1,
    "answer": "We decided not to buy that car.",
    "explain": "После `decide` нужен инфинитив с `to`, а отрицание `not` ставится перед `to`."
   },
   {
    "id": "a2-19-q07",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Исправь предложение: «I really enjoy to cook pasta on Sundays.»",
    "answer": "I really enjoy cooking pasta on Sundays.",
    "accept": [],
    "explain": "После `enjoy` всегда используется только форма `-ing`.",
    "wasFix": true
   },
   {
    "id": "a2-19-q08",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Переведи на английский: «Я бы хотел заказать чашку чая.»",
    "answer": "I'd like to order a cup of tea.",
    "accept": [
     "I would like to order a cup of tea."
    ],
    "explain": "После `would like` всегда ставится инфинитив с `to` (`to order`)."
   },
   {
    "id": "a2-19-q09",
    "type": "listen",
    "tag": "gerund/infinitive",
    "options": [
     "Нет, он категорически против",
     "Да, он совершенно не против",
     "Он не расслышал вопрос",
     "Он хочет поменять место"
    ],
    "answer": 1,
    "audio": "Do you mind sitting by the window? — No, not at all!",
    "prompt": "Согласен ли собеседник сесть у окна?",
    "explain": "`Do you mind…?` буквально значит «Ты против?», поэтому `No, not at all!` означает вежливое согласие."
   },
   {
    "id": "a2-19-q10",
    "type": "dialog",
    "tag": "gerund/infinitive",
    "options": [
     "I need finishing my report and I promised calling my mum",
     "I need to finish my report, and I'm really tired of working late!",
     "I need to finish my report for send it tonight",
     "I enjoy to finish reports at night"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Are you free this evening?"
     },
     {
      "who": "Sara",
      "en": "Sorry, I can't! ___"
     },
     {
      "who": "Ben",
      "en": "Good luck with it!"
     }
    ],
    "explain": "После `need` идёт `to + V1` (`to finish`), а после предлога `of` — герундий (`working`)."
   }
  ],
  "summary": {
   "text": "Запомни три опоры: планы и желания (`want, need, decide, hope, plan, learn, would like`) берут **`to + V1`**; процессы и предлоги (`enjoy, finish, mind`, а также `at/for/about/without`) берут **`-ing`**; а цель («чтобы») передаётся коротким **`to + V1`**, без `for`. И никогда не переводи «хочу, чтобы ты…» через `that` — только `want you to…`.",
   "example": {
    "en": "I enjoy learning languages, and I want to travel to Spain next year to practise speaking.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "And why do we fall, Bruce? So we can learn to pick ourselves up.",
     "src": "Томас Уэйн, «Бэтмен: Начало» (2005)",
     "ru": "«И зачем мы падаем, Брюс? Чтобы научиться подниматься».",
     "why": "`learn to pick` — глагол `learn` относится к первой корзине и всегда требует инфинитива с `to` (`learn to + V1`)."
    }
   ],
   "dialogue": {
    "intro": "Субботнее утро. Аня и Крис обсуждают планы на день и отпуск.",
    "lines": [
     {
      "who": "Chris",
      "en": "Morning! Would you **like to go** to that new street-food market today?",
      "ru": "Доброе утро! Хочешь сходить сегодня на тот новый рынок уличной еды?"
     },
     {
      "who": "Anya",
      "en": "Oh, I'd **love to go**! Just give me twenty minutes **to finish getting** ready.",
      "ru": "О, я бы с удовольствием пошла! Только дай мне двадцать минут, чтобы закончить собираться."
     },
     {
      "who": "Chris",
      "en": "No rush at all! Actually, I **don't mind waiting** — I **need to answer** two quick emails anyway.",
      "ru": "Вообще не спеши! На самом деле я не против подождать — мне всё равно нужно ответить на два быстрых письма."
     },
     {
      "who": "Anya",
      "en": "Awesome. Hey, have you **decided where to go** for our summer holiday yet?",
      "ru": "Супер. Слушай, ты уже решил, куда поедем в летний отпуск?"
     },
     {
      "who": "Chris",
      "en": "Well, I **really enjoy exploring** small towns, so I'm thinking about **booking** a week in northern Italy.",
      "ru": "Ну, мне очень нравится исследовать маленькие городки, поэтому я подумываю забронировать неделю на севере Италии."
     },
     {
      "who": "Anya",
      "en": "Sounds amazing! I **hope to practise** my Italian there. Do you **want me to look** for flights tonight?",
      "ru": "Звучит потрясающе! Я надеюсь попрактиковать там свой итальянский. Хочешь, чтобы я посмотрела авиабилеты сегодня вечером?"
     },
     {
      "who": "Chris",
      "en": "Yes, please! Let's **try to find** a direct flight — I **hate waiting** four hours at airports!",
      "ru": "Да, пожалуйста! Давай постараемся найти прямой рейс — я ненавижу ждать по четыре часа в аэропортах!"
     },
     {
      "who": "Anya",
      "en": "Agreed! And I **promise not to pack** three pairs of shoes this time.",
      "ru": "Согласна! И я обещаю не паковать три пары обуви в этот раз."
     },
     {
      "who": "Chris",
      "en": "Haha, I'll believe it when I see it!",
      "ru": "Ха-ха, поверю, когда увижу!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в подкасте о том, как ведущий сменил профессию в 30 лет.",
    "en": "Three years ago, I **decided to quit** my office job in sales. Honestly, I didn't **enjoy sitting** in meetings all day, and I **wanted to build** something with my own hands. At first, I **planned to study** UX design in the evenings after work. I **started taking** an online course **to learn** the basics, and I **practised designing** fake apps every weekend! My friends **offered to test** my prototypes, which helped a lot. After eight months, I **finished building** my portfolio and **managed to land** my first junior role. I'm still **learning to be** a better designer every day, and I'd **never want to go** back!",
    "ru": "Три года назад я решил уйти со своей офисной работы в продажах. Честно, мне не нравилось сидеть на совещаниях целый день, и я хотел создавать что-то своими руками. Поначалу я планировал учить UX-дизайн по вечерам после работы. Я начал проходить онлайн-курс, чтобы выучить основы, и практиковался делать учебные приложения каждые выходные! Друзья предложили протестировать мои прототипы, и это очень помогло. Через восемь месяцев я закончил собирать портфолио и сумел получить первую джуниор-позицию. Я до сих пор каждый день учусь быть лучшим дизайнером, и я бы никогда не захотел вернуться назад!"
   }
  }
 },
 {
  "id": "a2-20",
  "level": "A2",
  "title": "Относительные придаточные (defining): `who / which / that / where`",
  "goal": "Уточняю, о ком речь: who, which, that, where",
  "match": [
   "относительные придаточные",
   "relative clauses",
   "who which that where",
   "который на английском",
   "defining relative clauses",
   "Относительные придаточные (defining): `who / which / that / where`"
  ],
  "tags": [
   "relative clauses",
   "word order",
   "pronouns"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Что делать, если ты забыл нужное английское слово прямо посреди разговора — например, «штопор», «бухгалтер» или «прачечная»? На уровне A1 человек замолкает и лезет в словарь. На уровне A2 он **легко выкручивается через относительное придаточное**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It's a thing **that** you use to open wine!*",
      "note": "Штука, которой открывают вино!",
      "audio": "a2-20-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She's the person **who** checks our company's finances.*",
      "note": "Человек, который проверяет финансы компании.",
      "audio": "a2-20-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It's the place **where** I wash my clothes.*",
      "note": "Место, где я стираю одежду.",
      "audio": "a2-20-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Относительные придаточные (defining relative clauses) — это клей, который превращает два коротких «рубленых» предложения в одну плавную, взрослую фразу."
   },
   {
    "type": "h",
    "text": "Механика: четыре главных слова-мостика"
   },
   {
    "type": "table",
    "head": [
     "О чём речь?",
     "Союз",
     "Пример",
     "Перевод"
    ],
    "rows": [
     [
      "**Люди**",
      "**who** или **that**",
      "That's the colleague **who / that** helped me yesterday.",
      "*Вот коллега, который помог мне вчера.*"
     ],
     [
      "**Вещи, животные, идеи**",
      "**which** или **that**",
      "I lost the charger **which / that** I bought in Rome.",
      "*Я потерял зарядку, которую купил в Риме.*"
     ],
     [
      "**Места** *(что происходит внутри)*",
      "**where**",
      "This is the café **where** we first met.",
      "*Это кафе, где мы впервые познакомились.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Обрати внимание:** `that` — суперуниверсальный союз! В определяющих придаточных (без запятых) `that` заменяет и `who` (для людей), и `which` (для вещей). В живой разговорной речи носители используют **`that`** чаще всего!"
   },
   {
    "type": "h",
    "text": "Тонкость №1: когда `who / which / that` можно вообще выкинуть!"
   },
   {
    "type": "p",
    "text": "Это секрет, который сразу объясняет, почему речь носителей в сериалах звучит так быстро и компактно. Посмотри на два предложения:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The woman `who` lives upstairs is a doctor.** *(Женщина, которая живёт наверху,",
      "ru": "врач.)*",
      "audio": "a2-20-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "После `who` сразу идёт **глагол** (`lives`) → `who` является **подлежащим**. **Убрать его НЕЛЬЗЯ!**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The woman `(who / that)` I met yesterday is a doctor.** *(Женщина, которую я встретил вчера,",
      "ru": "врач.)*",
      "audio": "a2-20-05.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "После `who / that` стоит **другое подлежащее** (`I`) → `who / that` является **дополнением**. **Его МОЖНО опустить!**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The woman I met yesterday is a doctor.**",
      "good": true,
      "audio": "a2-20-06.mp3"
     },
     {
      "en": "**The movie we watched last night was awesome!** *(опущено `that/which`)*",
      "good": true,
      "audio": "a2-20-07.mp3"
     },
     {
      "en": "**Is this the book you were looking for?** *(опущено `that/which`)*",
      "good": true,
      "audio": "a2-20-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Проверка за 1 секунду:** стоит ли сразу после `who / which / that` новое лицо (`I, you, we, Tom, the company`)?"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Да** → союз можно смело убрать (*the flat we rented*)!"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Нет** (сразу идёт глагол) → союз оставляем на месте (*the flat **that** has a balcony*)!"
    ]
   },
   {
    "type": "h",
    "text": "Тонкость №2: ловушка с `where` vs `which / that`!"
   },
   {
    "type": "p",
    "text": "Даже если речь идёт о городе, ресторане или квартире, **`where` подходит НЕ всегда!** Смотри разницу:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**This is the hotel `where` we stayed.** — *Это отель, **где** мы останавливались.* (Мы делали что-то *внутри* этого места",
      "ru": "в конце **нет предлога**!)",
      "audio": "a2-20-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**This is the hotel `which / that` has a rooftop pool.** — *Это отель, **у которого** есть бассейн на крыше.* (Описываем сам отель как объект",
      "ru": "`where` НЕЛЬЗЯ!)",
      "audio": "a2-20-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**This is the city `which / that` I visited last year.** — *Это город, **который** я посетил в прошлом году.* (Глагол `visit` требует «что?», а не «где?»",
      "ru": "`where` НЕЛЬЗЯ!)",
      "audio": "a2-20-11.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "И главная ловушка: **с `where` никогда не ставь лишний предлог `in / at` в конце!** Либо `the city **where** I live`, либо `the city **that** I live **in**` — никогда не оба вместе!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: три главные подставы"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запятые!** В русском перед словом «который» мы ставим запятую на автомате (*«Человек, который позвонил…»*). В английском в определяющих придаточных (defining — тех, без которых непонятно, *о каком именно* человеке или предмете идёт речь) **ЗАПЯТЫХ НЕТ!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The jacket, that I bought, was cheap.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The jacket that I bought was cheap.**",
      "good": true,
      "audio": "a2-20-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Лишнее местоимение-дублёр!** По-русски так не говорят, но при переводе длинных фраз ученики часто «теряют нить» и вставляют второе местоимение: The girl who she works with me или The phone which I bought it. Слово `who / which / that` **уже** взяло на себя роль `she / it` — дублировать его нельзя!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`which` для людей запрещён!** По-русски «который» подходит и человеку, и столу. В английском человек",
      "ru": "**только `who` или `that`**, никогда не the man which!",
      "audio": "a2-20-13.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** в строгой письменной речи (особенно в учебниках и деловых письмах) для людей советуют ставить **`who`**, а не `that` (*the manager who hired me*). Но в живом разговорном английском — и в США, и в Британии — носители сплошь и рядом говорят **`that`** про людей (*\"She's the friend that lent me her car\"*) и вообще **опускают союз**, когда он является дополнением (*\"That's the guy I told you about!\"*). Оба варианта абсолютно естественны; для экзаменов просто помни: `who` для людей безопасно всегда и везде!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Do you know the guy **who** sits next to Lisa?",
      "ru": "Ты знаешь парня, который сидит рядом с Лизой?",
      "audio": "a2-20-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That's the app **that** helps me track my spending.",
      "ru": "Вот приложение, которое помогает мне отслеживать расходы.",
      "audio": "a2-20-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This is the bakery **where** they make the best cinnamon rolls!",
      "ru": "Это пекарня, где делают лучшие булочки с корицей!",
      "audio": "a2-20-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The laptop **(that)** I ordered finally arrived this morning.",
      "ru": "Ноутбук, который я заказал, наконец приехал сегодня утром.",
      "audio": "a2-20-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I need a backpack **which** is waterproof and light.",
      "ru": "Мне нужен рюкзак, который будет водонепроницаемым и лёгким.",
      "audio": "a2-20-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "A barista is someone **who** makes coffee in a café. — *Бариста",
      "ru": "это человек, который варит кофе в кофейне.*",
      "audio": "a2-20-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What's the name of the restaurant **where** we had dinner on Friday?",
      "ru": "Как называется ресторан, в котором мы ужинали в пятницу?",
      "audio": "a2-20-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Did you like the podcast **(that)** I sent you?",
      "ru": "Тебе понравился подкаст, который я тебе прислал?",
      "audio": "a2-20-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's looking for a flat **that** is close to the metro.",
      "ru": "Она ищет квартиру, которая находится рядом с метро.",
      "audio": "a2-20-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That's the doctor **who** treated my knee last winter.",
      "ru": "Вот врач, который лечил моё колено прошлой зимой.",
      "audio": "a2-20-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I love cities **where** you can walk everywhere.",
      "ru": "Я люблю города, где везде можно ходить пешком.",
      "audio": "a2-20-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The photos **(which)** you took in Lisbon look incredible!",
      "ru": "Фотографии, которые ты сделал в Лиссабоне, выглядят невероятно!",
      "audio": "a2-20-25.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He is the man which helped us at the station",
      "good": "**He is the man who / that helped us at the station.**",
      "why": "Слово `which` никогда не используется для людей!"
     },
     {
      "bad": "That's the city where I live in",
      "good": "**That's the city where I live.** (или **That's the city that I live in.**)",
      "why": "`Where` уже включает в себя значение «в котором», поэтому лишний предлог `in` в конце — ошибка."
     },
     {
      "bad": "I know a girl who she speaks five languages",
      "good": "**I know a girl who speaks five languages.**",
      "why": "Не дублируй подлежащее: слово `who` уже заменяет `she`."
     },
     {
      "bad": "Where is the book that I lent it to you?",
      "good": "**Where is the book that I lent you?**",
      "why": "Не повторяй объект `it` в конце — его уже заменяет `that`."
     },
     {
      "bad": "This is the museum where has free tickets on Fridays",
      "good": "**This is the museum which / that has free tickets on Fridays.**",
      "why": "После `where` не может сразу идти глагол: если мы описываем само место как объект, берём `which / that`."
     },
     {
      "bad": "The phone, that I lost, was brand new",
      "good": "**The phone that I lost was brand new.**",
      "why": "В определяющих придаточных запятые не ставятся (в отличие от русского!)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-20-q01",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "The man that called you is my uncle",
     "I need a laptop that works fast",
     "The jacket that I bought yesterday is too small",
     "Look at the dog that is running towards us!"
    ],
    "answer": 2,
    "prompt": "В каком предложении слово `that` **МОЖНО опустить** без потери грамматической правильности?",
    "explain": "В (c) после `that` стоит новое подлежащее (`I`), значит `that` — дополнение, и его можно смело опустить (`The jacket I bought yesterday…`)."
   },
   {
    "id": "a2-20-q02",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "who",
     "which",
     "where",
     "what"
    ],
    "answer": 1,
    "prompt": "В цитате Морфеуса из «Матрицы» (*\"Have you ever had a dream, Neo, that you were so sure was real?\"*) каким другим относительным местоимением можно было бы заменить `that`?",
    "explain": "Придаточное относится к неодушевлённому слову `dream`, поэтому в формальном стиле вместо `that` подошло бы `which`."
   },
   {
    "id": "a2-20-q03",
    "type": "fill",
    "tag": "relative clauses",
    "options": [
     "which",
     "who",
     "where",
     "what"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "A mechanic is a person ___ repairs cars.",
    "explain": "Речь о человеке (`a person`), поэтому нужен союз `who` (или `that`), но не `which`."
   },
   {
    "id": "a2-20-q04",
    "type": "fill",
    "tag": "relative clauses",
    "options": [
     "which",
     "who",
     "where",
     "what"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "This is the quiet little park ___ I usually go jogging.",
    "explain": "Описывается действие, происходящее *внутри* места (без предлога в конце), поэтому выбираем `where`."
   },
   {
    "id": "a2-20-q05",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери предложение «Вот отель, в котором мы останавливались в прошлом году»",
    "tiles": [
     "we",
     "the hotel",
     "last year.",
     "where",
     "stayed",
     "That's",
     "in",
     "who"
    ],
    "extra": 2,
    "answer": "That's the hotel where we stayed last year.",
    "explain": "`where` уже несёт смысл «в котором», поэтому предлог `in` не добавляется."
   },
   {
    "id": "a2-20-q06",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери предложение «Где ключи, которые я оставил на столе?»",
    "tiles": [
     "left",
     "the keys",
     "on the table?",
     "that",
     "Where are",
     "I",
     "them"
    ],
    "extra": 1,
    "answer": "Where are the keys that I left on the table?",
    "explain": "Слово `that` уже заменяет `them`, дублировать местоимение нельзя."
   },
   {
    "id": "a2-20-q07",
    "type": "fix",
    "tag": "relative clauses",
    "prompt": "Найди ошибку",
    "text": "She is the colleague which showed me around the office.",
    "answer": 4,
    "fixed": "She is the colleague who showed me around the office.",
    "explain": "Для людей используется `who` или `that`, но никогда не `which`."
   },
   {
    "id": "a2-20-q08",
    "type": "type",
    "tag": "relative clauses",
    "prompt": "Переведи на английский: «Это кафе, где варят отличный кофе.»",
    "answer": "This is the café where they make great coffee.",
    "accept": [
     "This is a café where they make great coffee.",
     "This is the café that makes great coffee."
    ],
    "explain": "Для действия внутри места используется `where`, а если «кафе само варит» — `that / which`."
   },
   {
    "id": "a2-20-q09",
    "type": "listen",
    "tag": "relative clauses",
    "options": [
     "`who`",
     "`that` или `which`",
     "`where`",
     "`what`"
    ],
    "answer": 1,
    "audio": "The flat we rented has a huge balcony.",
    "prompt": "Какое слово носитель опустил в этой фразе?",
    "explain": "Перед новым подлежащим `we` опущено относительное местоимение-дополнение `that / which` (`The flat that we rented…`)."
   },
   {
    "id": "a2-20-q10",
    "type": "dialog",
    "tag": "relative clauses",
    "options": [
     "where has blue chairs outside?",
     "that has blue chairs outside?",
     "who has blue chairs outside?",
     "which it has blue chairs outside?"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Max",
      "en": "I can't remember the name of that Italian place near the river."
     },
     {
      "who": "Lena",
      "en": "Oh, do you mean the one ___"
     },
     {
      "who": "Max",
      "en": "Yes, that's it!"
     }
    ],
    "explain": "Описываем сам ресторан (перед глаголом `has`), поэтому нужен `that` или `which` — без `where` и без лишнего `it`."
   }
  ],
  "summary": {
   "text": "Используй `who / that` для людей, `which / that` для вещей и `where` для мест (без лишнего `in / at` в конце!). Не ставь запятых в определяющих придаточных, не дублируй местоимения (`who she` ❌) и смело опускай `who / which / that`, если сразу после него идёт новое подлежащее (`the movie I saw`).",
   "example": {
    "en": "That's the café where I met the designer who created our logo!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Have you ever had a dream, Neo, that you were so sure was real?",
     "src": "Морфеус, «Матрица» (1999)",
     "ru": "«Тебе когда-нибудь снился сон, Нео, в реальности которого ты был абсолютно уверен?»",
     "why": "`that` вводит определяющее относительное придаточное к слову `a dream` («сон, который…»); заметь, что в разговорной речи для неодушевлённого существительного выбрано именно `that`, а не более книжное `which`."
    }
   ],
   "dialogue": {
    "intro": "В кофейне. Нина и Том пытаются вспомнить название фильма и место, где они встречались раньше.",
    "lines": [
     {
      "who": "Nina",
      "en": "Hey, do you remember the guy **who** fixed your bike last summer?",
      "ru": "Слушай, ты помнишь парня, который чинил твой велосипед прошлым летом?"
     },
     {
      "who": "Tom",
      "en": "Oh, Marco! Yeah, he owns that tiny workshop **where** you can also grab great espresso. Why?",
      "ru": "О, Марко! Да, он владеет той крошечной мастерской, где заодно можно выпить отличный эспрессо. А что?"
     },
     {
      "who": "Nina",
      "en": "My brakes are making a weird noise, and I lost the business card **that** he gave me!",
      "ru": "Мои тормоза издают странный звук, а я потеряла визитку, которую он мне дал!"
     },
     {
      "who": "Tom",
      "en": "No worries, I have his number! Wait — is this the bike **you bought** in Berlin?",
      "ru": "Не переживай, у меня есть его номер! Погоди — это тот велосипед, который ты купила в Берлине?"
     },
     {
      "who": "Nina",
      "en": "Yep, the green one **which** has the brown leather seat.",
      "ru": "Ага, зелёный, у которого коричневое кожаное сиденье."
     },
     {
      "who": "Tom",
      "en": "Right! I'll text you Marco's number. By the way, did you watch that documentary **I recommended** last week?",
      "ru": "Точно! Я пришлю тебе номер Марко. Кстати, ты посмотрела ту документалку, которую я советовал на прошлой неделе?"
     },
     {
      "who": "Nina",
      "en": "The one **that** is about free-diving? Yes! Honestly, it's the most intense thing **I've watched** all year.",
      "ru": "Ту, которая про фридайвинг? Да! Честно, это самая напряжённая вещь, которую я смотрела за весь год."
     },
     {
      "who": "Tom",
      "en": "I know, right?! And the beach **where** they filmed the ending looks unreal — I really want to go there!",
      "ru": "Правда ведь?! А пляж, где они снимали концовку, выглядит нереально — я очень хочу туда съездить!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в тревел-блоге о любимом районе родного города.",
    "en": "Whenever friends visit my city, I always take them to the old river district. It's the neighbourhood **where** I grew up, and it still has the best atmosphere. There's a little bookshop on the corner **that** sells vintage postcards and plays jazz all day. Right next to it is the bakery **where** my grandma used to buy fresh bread every Sunday! The chef **who** runs the café across the street is an old school friend of mine — he makes a lemon tart **you will never forget**. Honestly, it's the kind of place **that** makes you slow down and actually enjoy the afternoon.",
    "ru": "Всякий раз, когда друзья приезжают в мой город, я всегда веду их в старый район у реки. Это район, где я вырос, и там до сих пор лучшая атмосфера. На углу есть маленький книжный, который продаёт винтажные открытки и целый день крутит джаз. Прямо рядом с ним — пекарня, где моя бабушка раньше покупала свежий хлеб каждое воскресенье! Шеф-повар, который управляет кафе через дорогу, — мой старый школьный друг; он делает лимонный тарт, который вы никогда не забудете. Честно, это именно такое место, которое заставляет замедлиться и по-настоящему насладиться днём."
   }
  }
 },
 {
  "id": "a2-21",
  "level": "A2",
  "title": "Неопределённые местоимения и квантификаторы: `somebody / nobody` + `a few / a little / too much`",
  "goal": "Говорю «кто-то, никто» и «немного, слишком много»",
  "match": [
   "неопределённые местоимения",
   "somebody anybody nobody",
   "indefinite pronouns",
   "a few и a little",
   "few vs a few",
   "too much too many",
   "Неопределённые местоимения и квантификаторы: `somebody / nobody` + `a few / a little / too much`"
  ],
  "tags": [
   "pronouns",
   "quantifiers",
   "word order",
   "negatives"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A1 ты уже подружился с базовой тройкой `some / any / no` и `much / many`. Теперь мы делаем следующий шаг — учимся говорить точно и естественно о людях, вещах, местах и небольшом количестве:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*«**Кто-нибудь** видел мои очки?»* — *«Нет, **никто** не видел, я искал **везде**!»*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*«У меня есть **несколько** идей и **немного** времени»* (`a few` / `a little`)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*«В этом кофе **слишком много** сахара и **слишком мало** молока!»* (`too much`)."
    ]
   },
   {
    "type": "p",
    "text": "В этих двух темах скрыто огромное число «автоматических» ошибок русскоязычных — особенно с двойным отрицанием и единственным числом. Разберём всё по полочкам."
   },
   {
    "type": "h",
    "text": "Часть 1. Неопределённые местоимения (`some- / any- / no- / every-`)"
   },
   {
    "type": "p",
    "text": "Конструктор невероятно стройный: 4 приставки × 3 корня (`-body / -one` для людей, `-thing` для вещей, `-where` для мест)."
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "**Люди** (`-body` = `-one`)",
     "**Вещи**",
     "**Места**",
     "Где живёт?"
    ],
    "rows": [
     [
      "**some-**",
      "somebody / someone",
      "something",
      "somewhere",
      "➕ Утверждения (+ вежливые просьбы/предложения!)"
     ],
     [
      "**any-**",
      "anybody / anyone",
      "anything",
      "anywhere",
      "❓ Вопросы и ➖ отрицания (`not + any-`); в ➕ значит **«любой / кто угодно»**!"
     ],
     [
      "**no-**",
      "nobody / no one",
      "nothing",
      "nowhere",
      "➕ **ТОЛЬКО с утвердительным глаголом!**"
     ],
     [
      "**every-**",
      "everybody / everyone",
      "everything",
      "everywhere",
      "➕ / ➖ / ❓ — и **ВСЕГДА единственное число глагола!**"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Четыре железных правила, без которых никуда:**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`nobody / nothing / nowhere` = НЕТ второму отрицанию!**",
      "audio": "a2-21-01.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "По-русски мы говорим *«**Никто не** пришёл»* (два отрицания). В английском так нельзя — выбирай **один** из двух правильных способов:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Nobody came.** = **I didn't see anybody.** *(Никто не пришёл / Я никого не видел.)*",
      "good": true,
      "audio": "a2-21-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Nothing happened.** = **I didn't do anything.** *(Ничего не случилось / Я ничего не делал.)*",
      "good": true,
      "audio": "a2-21-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Nobody didn't come.* / ❌ *I didn't buy nothing.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`everybody / everyone / everything / nobody / somebody` → глагол в ЕДИНСТВЕННОМ числе!**",
      "audio": "a2-21-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Даже если по смыслу «все» — это сто человек, грамматически `everyone` = `he / she / it`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Everybody is** ready! *(Не are!)*",
      "ru": "Все готовы!",
      "audio": "a2-21-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Everything tastes** great here.",
      "ru": "Здесь всё очень вкусное.",
      "audio": "a2-21-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Nobody knows** the password.",
      "ru": "Никто не знает пароль.",
      "audio": "a2-21-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Прилагательное ставится ПОСЛЕ `something / anything / nothing`!**"
    ]
   },
   {
    "type": "p",
    "text": "В обычных фразах прилагательное стоит слева (*an interesting film*), но после этих местоимений оно переезжает **вправо**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Let's watch **something funny**. *(Не funny something!)*",
      "ru": "Давай посмотрим что-нибудь смешное.",
      "audio": "a2-21-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Did you meet **anyone interesting** at the party?",
      "ru": "Ты познакомился с кем-нибудь интересным на вечеринке?",
      "audio": "a2-21-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There's **nothing wrong** with your laptop.",
      "ru": "С твоим ноутбуком всё в порядке (ничего плохого).",
      "audio": "a2-21-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`any-` в утверждении = «кто угодно / что угодно / куда угодно»:**",
      "audio": "a2-21-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Anyone** can learn to cook basic pasta!",
      "ru": "Кто угодно может научиться готовить базовую пасту!",
      "audio": "a2-21-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Call me **anytime** — we can meet **anywhere**. — *Звони в любое время",
      "ru": "можем встретиться где угодно.*",
      "audio": "a2-21-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Часть 2. Квантификаторы: `a few / a little`, `few / little`, `too much / too many`"
   },
   {
    "type": "p",
    "text": "Здесь всё зависит от того, можно ли предмет **посчитать поштучно** (исчисляемое: *friends, emails, euros*) или нет (неисчисляемое: *water, time, money, advice, sugar*)."
   },
   {
    "type": "table",
    "head": [
     "Смысл",
     "Исчисляемые (мн. ч.)",
     "Неисчисляемые (ед. ч.)",
     "Оттенок"
    ],
    "rows": [
     [
      "**Немного, несколько** *(хватает — ➕ позитив!)*",
      "**a few** (*a few friends*)",
      "**a little** (*a little time*)",
      "«Есть чуть-чуть — и это хорошо!»"
     ],
     [
      "**Мало** *(почти нет — ➖ негатив!)*",
      "**few** (*few friends*)",
      "**little** (*little time*)",
      "«Слишком мало, не хватает!»"
     ],
     [
      "**Слишком много** *(проблема!)*",
      "**too many** (*too many emails*)",
      "**too much** (*too much traffic*)",
      "Избыток, мешает!"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Смотри, как одна маленькая буква **`a`** меняет всё настроение предложения:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I have **a few** close friends in Berlin.",
      "ru": "*У меня есть несколько близких друзей в Берлине.* (Я не одинок, всё здорово!)",
      "audio": "a2-21-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I have **few** friends here, so I feel lonely.",
      "ru": "*У меня здесь мало друзей, поэтому мне одиноко.* (Проблема!)",
      "audio": "a2-21-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't worry, we still have **a little** time before the train!",
      "ru": "*Не волнуйся, у нас ещё есть немного времени до поезда!* (Успеем!)",
      "audio": "a2-21-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Hurry up, we have **little** time left!",
      "ru": "*Поторопись, у нас осталось совсем мало времени!* (Почти нет!)",
      "audio": "a2-21-17.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Запоминалка для `too much / too many`:** и ещё есть просто **`too much`** без существительного — после глагола!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You work **too much**!",
      "ru": "Ты слишком много работаешь!",
      "audio": "a2-21-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There are **too many** people on this bus.",
      "ru": "В этом автобусе слишком много людей.",
      "audio": "a2-21-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There's **too much** noise in this room.",
      "ru": "В этой комнате слишком много шума.",
      "audio": "a2-21-20.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: главные подставы"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Двойное отрицание (`Nobody didn't…`)** — ошибка №1 у русскоязычных. Помни: один «минус» на предложение!"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**«Все здесь» → `Everybody is here`**, а НЕ Everybody are here."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**«Несколько» vs «немного»:** русское «немного» подходит и к деньгам, и к яблокам, а английский жёстко делит на `a little` (неисчисляемые: *a little money, a little water*) и `a few` (исчисляемые: *a few apples, a few minutes*)."
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`somebody` vs `someone` (и `nobody` vs `no one`):** по значению они на 100% идентичны! Разница крошечная: `-one` чуть чаще встречается на письме (и `no one` всегда пишется **раздельно** в два слова!), а `-body` чуть разговорнее.",
      "audio": "a2-21-21.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Единственное число + `they`»!** Когда носители продолжают мысль про `everybody / someone / nobody`, они используют глагол в единственном числе, но местоимение — **во множественном (`they / their`)**, чтобы не гадать «он или она»: *\"Somebody **left** **their** umbrella here!\"* / *\"Everyone **needs** **their** own space.\"* Это официальная современная норма!"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В быстрой живой речи вместо книжного `few / little` (без `a`) носители гораздо чаще говорят **very few / very little** или **not many / not much** (*\"We don't have much time left\"* звучит естественнее, чем *\"We have little time left\"*)."
    ]
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Someone** left a parcel for you at the reception desk.",
      "ru": "Кто-то оставил для тебя посылку на ресепшене.",
      "audio": "a2-21-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Did **anyone** call while I was out?",
      "ru": "Кто-нибудь звонил, пока меня не было?",
      "audio": "a2-21-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Nobody** knows why the Wi-Fi stopped working.",
      "ru": "Никто не знает, почему перестал работать Wi-Fi.",
      "audio": "a2-21-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Everything** in this shop is handmade.",
      "ru": "Всё в этом магазине сделано вручную.",
      "audio": "a2-21-25.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Let's go **somewhere** warm for New Year's!",
      "ru": "Давай поедем куда-нибудь в тёплое место на Новый год!",
      "audio": "a2-21-26.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I have **nothing** to wear to the wedding!",
      "ru": "Мне нечего надеть на свадьбу!",
      "audio": "a2-21-27.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Would you like **something** to drink?",
      "ru": "*Хотите что-нибудь выпить?* (В вежливом предложении используем `something`, не `anything`!)",
      "audio": "a2-21-28.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I only need **a few** minutes to finish this email.",
      "ru": "Мне нужно всего несколько минут, чтобы закончить это письмо.",
      "audio": "a2-21-29.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Add just **a little** salt — the sauce is already quite salty. — *Добавь совсем немного соли",
      "ru": "соус уже довольно солёный.*",
      "audio": "a2-21-30.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There are **too many** tabs open on my laptop!",
      "ru": "На моём ноутбуке открыто слишком много вкладок!",
      "audio": "a2-21-31.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't drink **too much** coffee after four o'clock.",
      "ru": "Не пей слишком много кофе после четырёх часов.",
      "audio": "a2-21-32.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Very **few** people actually read the terms and conditions.",
      "ru": "Очень мало людей на самом деле читают пользовательское соглашение.",
      "audio": "a2-21-33.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Nobody didn't answer the phone",
      "good": "**Nobody answered the phone.** (или **Anybody → Nobody**; **I didn't see anybody.**)",
      "why": "Двойное отрицание запрещено: после `nobody / nothing / nowhere` глагол всегда утвердительный!"
     },
     {
      "bad": "Everybody are waiting for you",
      "good": "**Everybody is waiting for you.**",
      "why": "Местоимения `everybody, everyone, everything, somebody, nobody` всегда требуют глагол в **единственном числе**."
     },
     {
      "bad": "Can I have a few water, please?",
      "good": "**Can I have a little water, please?**",
      "why": "Вода неисчисляемая, поэтому с ней используется `a little`, а `a few` — только с исчисляемыми во множественном числе (`a few glasses`)."
     },
     {
      "bad": "There is too many traffic on Friday evenings",
      "good": "**There is too much traffic on Friday evenings.**",
      "why": "`Traffic` (как и `money, time, information, advice, luggage`) в английском неисчисляемое → `too much`."
     },
     {
      "bad": "Let's do interesting something tonight!",
      "good": "**Let's do something interesting tonight!**",
      "why": "Прилагательное всегда ставится **после** `something / anything / nothing / someone`."
     },
     {
      "bad": "I don't know nothing about it",
      "good": "**I don't know anything about it.** (или **I know nothing about it.**)",
      "why": "Одно отрицание на предложение!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-21-q01",
    "type": "choice",
    "tag": "pronouns",
    "options": [
     "Everyone are happy with the new schedule",
     "Nobody didn't tell me about the change",
     "Everything is ready, and nobody is late!",
     "I didn't buy nothing at the mall"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильное предложение:",
    "explain": "`everything` и `nobody` требуют глагол в единственном числе (`is`), а с `nobody` не ставится второе отрицание."
   },
   {
    "id": "a2-21-q02",
    "type": "choice",
    "tag": "pronouns",
    "options": [
     "`nobody's` = `nobody has`, а `anywhere` ставится только в вопросах",
     "`nobody's` = `nobody is` (ед. ч. и без второго отрицания), а `anywhere` в утверждении означает «откуда угодно»",
     "Это устаревшие исключения",
     "`nobody` требует множественного числа"
    ],
    "answer": 1,
    "prompt": "В финальной реплике фильма «В джазе только девушки» (*\"Well, nobody's perfect.\"*) и цитате из «Рататуя» (*\"a great artist can come from anywhere\"*) какие два правила работают?",
    "explain": "`nobody` всегда берёт утвердительный глагол в единственном числе (`is`), а `any-` в утверждениях даёт значение «любой / угодно»."
   },
   {
    "id": "a2-21-q03",
    "type": "fill",
    "tag": "pronouns",
    "options": [
     "a few",
     "a little",
     "many",
     "few"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Could you give me ___ advice about renting a flat?",
    "explain": "`advice` в английском — неисчисляемое существительное, поэтому с ним используется `a little`."
   },
   {
    "id": "a2-21-q04",
    "type": "fill",
    "tag": "pronouns",
    "options": [
     "too much",
     "a little",
     "too many",
     "much"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "There are ___ tourists in the centre in August — you can barely walk!",
    "explain": "`tourists` — исчисляемое во множественном числе, избыток передаётся через `too many`."
   },
   {
    "id": "a2-21-q05",
    "type": "build",
    "tag": "pronouns",
    "prompt": "Собери предложение «Давай посмотрим что-нибудь смешное сегодня вечером»",
    "tiles": [
     "tonight.",
     "funny",
     "Let's",
     "something",
     "watch",
     "anything"
    ],
    "extra": 1,
    "answer": "Let's watch something funny tonight.",
    "explain": "В утвердительном предложении берём `something`, а прилагательное `funny` ставится после него."
   },
   {
    "id": "a2-21-q06",
    "type": "build",
    "tag": "pronouns",
    "prompt": "Собери предложение «Никто не знал правильного ответа»",
    "tiles": [
     "answer.",
     "Nobody",
     "the right",
     "knew",
     "didn't",
     "know"
    ],
    "extra": 2,
    "answer": "Nobody knew the right answer.",
    "explain": "С `Nobody` глагол стоит в утвердительной форме (`knew`), без `didn't`."
   },
   {
    "id": "a2-21-q07",
    "type": "fix",
    "tag": "pronouns",
    "prompt": "Найди ошибку",
    "text": "Everybody in my team have a laptop.",
    "answer": 4,
    "fixed": "Everybody in my team has a laptop.",
    "explain": "`everybody` всегда согласуется с глаголом в единственном числе (`has`)."
   },
   {
    "id": "a2-21-q08",
    "type": "type",
    "tag": "pronouns",
    "prompt": "Переведи на английский: «У меня есть несколько вопросов.»",
    "answer": "I have a few questions.",
    "accept": [
     "I've got a few questions."
    ],
    "explain": "`questions` — исчисляемое во множественном числе, позитивное «несколько» — `a few`."
   },
   {
    "id": "a2-21-q09",
    "type": "listen",
    "tag": "pronouns",
    "options": [
     "В первом (`little time`)",
     "Во втором (`a little time`)",
     "В обоих случаях мы уже опоздали",
     "Фразы абсолютно одинаковы по смыслу"
    ],
    "answer": 1,
    "audio": "We have little time before the flight",
    "prompt": "vs *\"We have a little time before the flight\"*. В каком случае нам **не** нужно бежать сломя голову?",
    "explain": "`a little` означает «немного есть, хватит», а `little` без артикля `a` — «почти нет, слишком мало»."
   },
   {
    "id": "a2-21-q10",
    "type": "dialog",
    "tag": "pronouns",
    "options": [
     "I looked somewhere, and nobody didn't see them",
     "I've looked everywhere, and I can't find them anywhere!",
     "I've looked everywhere, and I can't find them nowhere!",
     "Everyone are helping me look"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Sam",
      "en": "Did you find your keys?"
     },
     {
      "who": "Eva",
      "en": "Not yet! ___"
     },
     {
      "who": "Sam",
      "en": "Check your coat pockets!"
     }
    ],
    "explain": "«везде» — `everywhere`, а с отрицанием `can't` используется `anywhere` (без двойного отрицания)."
   }
  ],
  "summary": {
   "text": "Слова `everybody / somebody / nobody / everything` всегда берут глагол в единственном числе, с `no-` второе отрицание запрещено (`Nobody came`), а прилагательное ставится после `something / anything / nothing` (`something nice`). Для количества держи пару: исчисляемые — `a few / few / too many`, неисчисляемые — `a little / little / too much`.",
   "example": {
    "en": "Everybody is tired because we have too much work and very little time, so let's do something fun tonight!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Not everyone can become a great artist, but a great artist can come from anywhere.",
     "src": "Антон Эго, «Рататуй» (2007)",
     "ru": "«Не каждый может стать великим художником, но великий художник может прийти откуда угодно».",
     "why": "`everyone` («каждый / все») + `anywhere` в утвердительном предложении со значением «откуда угодно / любое место»."
    },
    {
     "en": "Well, nobody's perfect.",
     "src": "Осгуд Филдинг III, «В джазе только девушки» (1959) *(финальная реплика фильма)*",
     "ru": "«Ну, никто не идеален».",
     "why": "`nobody's` = `nobody is` — двойное правило в двух словах: утвердительный глагол (без `isn't`!) + единственное число (`is`)."
    }
   ],
   "dialogue": {
    "intro": "Офисная кухня перед вечерним тимбилдингом. Майк и Кейт проверяют закуски.",
    "lines": [
     {
      "who": "Kate",
      "en": "Okay, **everyone is** arriving at six. Did **anyone** remember to pick up the drinks?",
      "ru": "Так, все приходят в шесть. Кто-нибудь не забыл забрать напитки?"
     },
     {
      "who": "Mike",
      "en": "Yep, **everything is** in the fridge! Actually, I think we bought **too much** cola and **too many** chips.",
      "ru": "Ага, всё в холодильнике! Вообще-то, думаю, мы купили слишком много колы и слишком много чипсов."
     },
     {
      "who": "Kate",
      "en": "Better too much than **nothing**! Wait — is there **anything** vegetarian?",
      "ru": "Лучше слишком много, чем ничего! Погоди — а есть что-нибудь вегетарианское?"
     },
     {
      "who": "Mike",
      "en": "Of course! I ordered **a few** veggie pizzas and **a little** hummus with pita bread.",
      "ru": "Конечно! Я заказал несколько овощных пицц и немного хумуса с питой."
     },
     {
      "who": "Kate",
      "en": "Awesome! Wait, where did all the paper cups go? I looked **everywhere**!",
      "ru": "Супер! Постой, а куда делись все бумажные стаканчики? Я искала везде!"
     },
     {
      "who": "Mike",
      "en": "Hmm, **nobody** moved them... oh, check **somewhere** on the top shelf!",
      "ru": "Хм, никто их не трогал... о, посмотри где-нибудь на верхней полке!"
     },
     {
      "who": "Kate",
      "en": "Found them! Well, there are very **few** left — only like ten cups.",
      "ru": "Нашла! Ну, их осталось совсем мало — штук десять всего."
     },
     {
      "who": "Mike",
      "en": "No problem, **I've got a few** minutes before six, so I'll run across the street and grab some more.",
      "ru": "Не проблема, у меня есть несколько минут до шести, так что я сбегаю через дорогу и возьму ещё."
     },
     {
      "who": "Kate",
      "en": "You're a lifesaver! Oh, and bring **something sweet** for Sarah — it's her birthday!",
      "ru": "Ты спаситель! О, и захвати что-нибудь сладкое для Сары — у неё день рождения!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое другу после первой недели в новом городе.",
    "en": "So my first week in Valencia is almost over, and honestly, **everybody** here **is** so friendly! At first I knew **nobody** and felt **a little** nervous, because I speak very **little** Spanish. On Monday I tried to order **something** quick for lunch, and I ended up with **too much** food for one person — I couldn't finish half of it! Since then, I've met **a few** great people at a coworking space, and **someone** even invited me to a beach volleyball game on Sunday. **Nothing** beats walking **anywhere** in twenty-degree sunshine in November!",
    "ru": "В общем, моя первая неделя в Валенсии почти закончилась, и, честно говоря, все здесь такие дружелюбные! Поначалу я никого не знал и немного нервничал, потому что совсем мало говорю по-испански. В понедельник я попытался заказать что-нибудь быстрое на обед и в итоге получил слишком много еды на одного — не смог доесть и половины! С тех пор я познакомился с несколькими классными людьми в коворкинге, и кто-то даже позвал меня на пляжный волейбол в воскресенье. Ничто не сравнится с возможностью гулять где угодно под солнцем в плюс двадцать в ноябре!"
   }
  }
 },
 {
  "id": "a2-22",
  "level": "A2",
  "title": "Предлоги движения и глаголы с предлогами",
  "goal": "Описываю движение и правильно ставлю предлоги после глаголов",
  "match": [
   "предлоги движения",
   "глаголы с предлогами",
   "into out of across through",
   "get on vs get in",
   "listen to wait for depend on",
   "look at for after",
   "Предлоги движения и глаголы с предлогами"
  ],
  "tags": [
   "prepositions",
   "verbs",
   "vocabulary",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Предлоги — самая мелкая, но самая коварная часть речи. Ты можешь знать 3000 слов, но сказать *«Я жду тебя»* как I'm waiting you или *«Это зависит от погоды»* как It depends from the weather — и сразу выдать русскую кальку."
   },
   {
    "type": "p",
    "text": "В этом уроке мы закрываем сразу два критически важных блока уровня A2:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Предлоги движения** — чтобы точно объяснить дорогу, описать поездку и без ошибок заходить в автобус и машину."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Топ глаголов со «своими» предлогами** — пары, в которых русская и английская логика расходятся сильнее всего!"
    ]
   },
   {
    "type": "h",
    "text": "Часть 1. Предлоги движения (Prepositions of movement)"
   },
   {
    "type": "p",
    "text": "Визуальная шпаргалка — представляй движение в 3D:"
   },
   {
    "type": "table",
    "head": [
     "Предлог",
     "Картинка движения",
     "Пример",
     "Перевод"
    ],
    "rows": [
     [
      "**into** / **out of**",
      "Внутрь закрытого пространства / наружу из него",
      "Walk **into** the room / Get **out of** the car",
      "Войти в комнату / Выйти из машины"
     ],
     [
      "**onto** / **off**",
      "На поверхность / с поверхности",
      "Jump **onto** the stage / Get **off** the bus",
      "Запрыгнуть на сцену / Выйти из автобуса"
     ],
     [
      "**across**",
      "Поперёк плоской поверхности (улица, мост, река)",
      "Walk **across** the street",
      "Перейти через улицу"
     ],
     [
      "**through**",
      "Сквозь 3D-объект (туннель, лес, парк, толпа, дверь)",
      "Drive **through** the tunnel / Walk **through** the park",
      "Проехать через туннель / Пройти через парк"
     ],
     [
      "**along**",
      "Вдоль линии (улица, берег, река)",
      "Walk **along** the river",
      "Идти вдоль реки"
     ],
     [
      "**past**",
      "Мимо чего-то",
      "Go **past** the bank",
      "Пройти мимо банка"
     ],
     [
      "**over** / **under**",
      "Над (перелезая/переходя сверху) / под",
      "Walk **over** the bridge / Go **under** the bridge",
      "Перейти по мосту / Пройти под мостом"
     ],
     [
      "**towards**",
      "По направлению к (не обязательно дойти до конца)",
      "Walk **towards** the station",
      "Идти в сторону станции"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Главный лайфхак про транспорт: `get on/off` vs `get in/out of`"
   },
   {
    "type": "p",
    "text": "Почему в автобус мы «залезаем НА» (`get on`), а в машину «внутрь» (`get in`)?"
   },
   {
    "type": "p",
    "text": "Запомни простую проверку: **можешь ли ты встать внутри в полный рост и пройтись (или сесть верхом)?**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**ДА** (автобус, поезд, метро, самолёт, корабль, велосипед, мотоцикл) → **get on / get off**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Get **on** the bus at the corner and get **off** at Central Station.*",
      "ru": "Сядь на автобус на углу и выйди на Центральном вокзале.",
      "audio": "a2-22-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**НЕТ** (легковая машина, такси, фургон — ты сгибаешься и садишься внутрь!) → **get in / get out of**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Get **in** the car, we're late!* / *She got **out of** the taxi.*",
      "ru": "Садись в машину, мы опаздываем!* / *Она вышла из такси.",
      "audio": "a2-22-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Часть 2. Глаголы с предлогами, где русский язык подставляет подножку"
   },
   {
    "type": "p",
    "text": "Не учи эти глаголы поодиночке — учи их **сразу склеенным блоком с предлогом!**"
   },
   {
    "type": "table",
    "head": [
     "Английская связка",
     "Перевод",
     "Почему русскоязычные ошибаются?",
     "Живой пример"
    ],
    "rows": [
     [
      "**listen to**",
      "слушать (кого/что)",
      "В русском нет предлога! (Не listen music!)",
      "I love **listening to** podcasts."
     ],
     [
      "**wait for**",
      "ждать (кого/что)",
      "В русском нет предлога! (Не wait him!)",
      "Who are you **waiting for**?"
     ],
     [
      "**depend on**",
      "зависеть от",
      "По-русски «от», хочется `from`! (Не depend from!)",
      "It **depends on** the weather."
     ],
     [
      "**pay for**",
      "платить за",
      "Часто забывают `for` перед вещью!",
      "Let me **pay for** dinner! *(Но: pay the bill!)*"
     ],
     [
      "**ask for**",
      "просить (о чём-то)",
      "В русском часто без предлога",
      "She **asked for** a glass of water."
     ],
     [
      "**explain (something) to (someone)**",
      "объяснять кому-то",
      "Нельзя сказать explain me! Только **explain to me**!",
      "Can you **explain** this rule **to me**?"
     ],
     [
      "**agree with** *(человек)* / **on** *(тема)*",
      "соглашаться с",
      "Часто ставят лишнее `am` (I'm agree ❌!)",
      "I totally **agree with** you."
     ],
     [
      "**think about** / **think of**",
      "думать о / иметь мнение о",
      "`about` = размышлять; `of` = мнение / вспоминать",
      "What do you **think of** this jacket? / I'm **thinking about** moving."
     ],
     [
      "**spend (money/time) on**",
      "тратить на",
      "Иногда ставят `for` вместо `on`",
      "Don't **spend** all your money **on** snacks!"
     ],
     [
      "**apologize to** *(кому)* **for** *(за что)*",
      "извиняться перед … за",
      "Два предлога сразу",
      "He **apologized to** me **for** being late."
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### Суперсемья глагола `look` (четыре разных смысла!)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**look at**",
      "ru": "смотреть на: *Look **at** that sunset!*",
      "audio": "a2-22-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**look for**",
      "ru": "искать: *I'm **looking for** my keys.* (Без лишнего `at`!)",
      "audio": "a2-22-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**look after**",
      "ru": "присматривать за, заботиться о: *Can you **look after** my cat this weekend?*",
      "audio": "a2-22-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**look forward to (+ `-ing` / сущ.)**",
      "ru": "с нетерпением ждать: *I'm **looking forward to seeing** you!*",
      "audio": "a2-22-06.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Не забывай правило Урока 6:** в вопросах эти предлоги почти всегда остаются **в конце предложения**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*What are you **listening to**?*",
      "ru": "Что ты слушаешь?",
      "audio": "a2-22-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*What are you **looking for**?*",
      "ru": "Что ты ищешь?",
      "audio": "a2-22-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Who are you **waiting for**?*",
      "ru": "Кого ты ждёшь?",
      "audio": "a2-22-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник против живой речи:** с глаголом **`look after`** британцы почти всегда используют именно `look after` (*\"Can you look after my dog?\"*), а американцы в быту чаще заменяют его на **`take care of`** (*\"Can you take care of my dog?\"*). А в паре `towards / toward` британцы предпочитают `towards` с `-s`, а американцы чаще пишут `toward` без `-s` — оба варианта абсолютно правильны!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Walk **across** the square, then go **through** the big arch.",
      "ru": "Пройди через площадь, а потом сквозь большую арку.",
      "audio": "a2-22-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We walked **along** the beach until sunset.",
      "ru": "Мы шли вдоль пляжа до самого заката.",
      "audio": "a2-22-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't forget to **get off** the train at the third stop!",
      "ru": "Не забудь выйти из поезда на третьей остановке!",
      "audio": "a2-22-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He **got into** the taxi and told the driver the address.",
      "ru": "Он сел в такси и назвал водителю адрес.",
      "audio": "a2-22-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Are you still **waiting for** the bus?",
      "ru": "Ты всё ещё ждёшь автобус?",
      "audio": "a2-22-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, I wasn't **listening to** you — I was thinking **about** work. — *Прости, я тебя не слушал",
      "ru": "я думал о работе.*",
      "audio": "a2-22-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Our picnic **depends on** the weather forecast.",
      "ru": "Наш пикник зависит от прогноза погоды.",
      "audio": "a2-22-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Could you **explain** this form **to** me? I'm a bit confused.",
      "ru": "Не могли бы вы объяснить мне эту анкету? Я немного запутался.",
      "audio": "a2-22-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She **looks after** her little brother every Thursday afternoon.",
      "ru": "Она присматривает за младшим братом каждый четверг днём.",
      "audio": "a2-22-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Excuse me, I'm **looking for** the nearest pharmacy.",
      "ru": "Извините, я ищу ближайшую аптеку.",
      "audio": "a2-22-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What do you **think of** our new office?",
      "ru": "Что ты думаешь о нашем новом офисе?",
      "audio": "a2-22-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We **spent** way too much money **on** airport coffee!",
      "ru": "Мы потратили чересчур много денег на кофе в аэропорту!",
      "audio": "a2-22-21.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I'm waiting you near the entrance",
      "good": "**I'm waiting for you near the entrance.**",
      "why": "После `wait` перед человеком или предметом обязательно нужен предлог `for`!"
     },
     {
      "bad": "I love listening jazz in the evening",
      "good": "**I love listening to jazz in the evening.**",
      "why": "После `listen` перед тем, что ты слушаешь, всегда стоит `to`."
     },
     {
      "bad": "It depends from the price",
      "good": "**It depends on the price.**",
      "why": "Английская связка — строго `depend on` (калька с русского «от» → `from` неверна!)."
     },
     {
      "bad": "Can you explain me this word?",
      "good": "**Can you explain this word to me?**",
      "why": "Нельзя ставить `me` сразу после `explain`! Правильно: `explain + что + to + кому` (или `explain to me + что`)."
     },
     {
      "bad": "Get on the taxi, it's raining!",
      "good": "**Get in / into the taxi, it's raining!**",
      "why": "В легковую машину и такси мы садимся внутрь (`get in / into`), а `get on` — для автобусов, поездов, самолётов и велосипедов."
     },
     {
      "bad": "The train went across the tunnel",
      "good": "**The train went through the tunnel.**",
      "why": "Туннель — трёхмерное пространство «сквозь», поэтому `through`, а `across` — по плоской поверхности (улица, река)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-22-q01",
    "type": "choice",
    "tag": "prepositions",
    "options": [
     "get in the bus / get on the car",
     "get on the train / get out of the taxi",
     "get off the car / get out of the plane",
     "get in the bike / get off the taxi"
    ],
    "answer": 1,
    "prompt": "В какой паре оба предлога с транспортом выбраны **правильно**?",
    "explain": "Для поезда, автобуса и самолёта используется `get on / off`, а для легковой машины и такси — `get in / out of`."
   },
   {
    "id": "a2-22-q02",
    "type": "choice",
    "tag": "prepositions",
    "options": [
     "Внутрь помещения",
     "Вдоль дороги",
     "Наружу из пространства",
     "Поперёк улицы"
    ],
    "answer": 2,
    "prompt": "В цитате из «Шрека» (*\"All right, get out of here.\"*) какое направление движения передаёт `out of`?",
    "explain": "`out of` обозначает выход наружу из закрытого или ограниченного пространства (противоположность `into`)."
   },
   {
    "id": "a2-22-q03",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "from",
     "of",
     "on",
     "about"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Our weekend trip totally depends ___ the weather.",
    "explain": "Устойчивая глагольная связка — строго `depend on`."
   },
   {
    "id": "a2-22-q04",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "at",
     "for",
     "after",
     "on"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Could you look ___ my plants while I'm on holiday?",
    "explain": "`look after` означает «присматривать, заботиться о ком-то/чём-то»."
   },
   {
    "id": "a2-22-q05",
    "type": "build",
    "tag": "prepositions",
    "prompt": "Собери вопрос «Какую музыку ты слушаешь?»",
    "tiles": [
     "listening",
     "What music",
     "you",
     "to?",
     "are",
     "at?"
    ],
    "extra": 1,
    "answer": "What music are you listening to?",
    "explain": "Глагол `listen` требует предлога `to`, который в вопросе уходит в конец."
   },
   {
    "id": "a2-22-q06",
    "type": "build",
    "tag": "prepositions",
    "prompt": "Собери предложение «Можешь объяснить мне это правило?»",
    "tiles": [
     "this rule",
     "to me?",
     "Can you",
     "explain",
     "me"
    ],
    "extra": 1,
    "answer": "Can you explain this rule to me?",
    "explain": "После `explain` адресат всегда вводится с предлогом `to` (`explain something to someone`)."
   },
   {
    "id": "a2-22-q07",
    "type": "type",
    "tag": "prepositions",
    "prompt": "Исправь предложение: «Who are you waiting?»",
    "answer": "Who are you waiting for?",
    "accept": [],
    "explain": "Глагол `wait` всегда требует предлога `for` перед тем, кого или что ждут.",
    "wasFix": true
   },
   {
    "id": "a2-22-q08",
    "type": "type",
    "tag": "prepositions",
    "prompt": "Переведи на английский: «Я ищу свои очки.»",
    "answer": "I'm looking for my glasses.",
    "accept": [
     "I am looking for my glasses."
    ],
    "explain": "«искать» — это связка `look for` (в процессе сейчас → Present Continuous)."
   },
   {
    "id": "a2-22-q09",
    "type": "listen",
    "tag": "prepositions",
    "options": [
     "Пройти мимо банка",
     "Перейти по мосту",
     "Пройти сквозь парк",
     "Зайти внутрь банка"
    ],
    "answer": 2,
    "audio": "Walk past the bank, go across the bridge, and walk through the park.",
    "prompt": "Какое действие нужно сделать **последним**?",
    "explain": "`walk through the park` стоит третьим в цепочке и означает «пройти через (сквозь) парк»."
   },
   {
    "id": "a2-22-q10",
    "type": "dialog",
    "tag": "prepositions",
    "options": [
     "I'm really looking forward to see the show!",
     "I'm really looking forward to seeing the show!",
     "I depend from my boss to get Friday off",
     "Let me explain you how I found them"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Alex",
      "en": "How much did you pay for those tickets?"
     },
     {
      "who": "Mia",
      "en": "Only thirty euros each! ___"
     },
     {
      "who": "Alex",
      "en": "Nice! I'll definitely go with you!"
     }
    ],
    "explain": "После `look forward to` слово `to` является предлогом, поэтому глагол после него ставится с `-ing` (`seeing`)."
   }
  ],
  "summary": {
   "text": "Предлоги движения рисуют 3D-картинку (`into/out of`, `across` по плоскости, `through` сквозь объём; `get on/off` автобус/поезд, но `get in/out of` машина/такси). А главные глаголы учи сразу с их предлогами: `listen to`, `wait for`, `depend on`, `pay for`, `explain to`, `look at / for / after`.",
   "example": {
    "en": "I got off the bus, walked through the park, and waited for my friend while listening to music.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "All right, get out of here.",
     "src": "Шрек, «Шрек» (2001)",
     "ru": "«Ладно, убирайтесь отсюда». (букв. «выходите отсюда»)",
     "why": "`get out of` — предлог движения наружу из пространства (и очень частотная живая разговорная фраза!)."
    }
   ],
   "dialogue": {
    "intro": "Разговор по телефону: Лара объясняет другу Бену, как добраться до её новой квартиры.",
    "lines": [
     {
      "who": "Ben",
      "en": "Hey Lara! I just **got off** the metro at River Park. Which way do I go now?",
      "ru": "Привет, Лара! Я только что вышел из метро на «Ривер-Парк». Куда мне идти теперь?"
     },
     {
      "who": "Lara",
      "en": "Awesome! Okay, walk **out of** the station and turn right. Then go **across** the main street at the traffic lights.",
      "ru": "Супер! Так, выходи из станции и поверни направо. Потом перейди главную улицу на светофоре."
     },
     {
      "who": "Ben",
      "en": "Got it. I'm walking **past** a big green supermarket right now.",
      "ru": "Понял. Я прямо сейчас прохожу мимо большого зелёного супермаркета."
     },
     {
      "who": "Lara",
      "en": "Perfect! Keep going **along** that street for two minutes, and then walk **through** the little park on your left.",
      "ru": "Идеально! Иди вдоль этой улицы две минуты, а затем пройди через маленький парк слева от тебя."
     },
     {
      "who": "Ben",
      "en": "Wait — is it the park with the fountain?",
      "ru": "Погоди — это тот парк с фонтаном?"
     },
     {
      "who": "Lara",
      "en": "Yep! Once you're out of the park, **look for** a yellow building with a red door. I'm **waiting for** you right outside!",
      "ru": "Ага! Как выйдешь из парка, ищи жёлтый дом с красной дверью. Я жду тебя прямо снаружи!"
     },
     {
      "who": "Ben",
      "en": "Haha, thanks for **explaining** it **to** me — my phone map completely froze!",
      "ru": "Ха-ха, спасибо, что объяснила мне — карта на телефоне намертво зависла!"
     },
     {
      "who": "Lara",
      "en": "No worries! Oh, and are you still **looking after** your sister's dog, or did you come alone?",
      "ru": "Не за что! О, а ты всё ещё присматриваешь за собакой сестры или пришёл один?"
     },
     {
      "who": "Ben",
      "en": "Alone! Actually, I'm really **looking forward to seeing** your new place!",
      "ru": "Один! Вообще-то я правда с нетерпением жду момента, когда увижу твою новую квартиру!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ коллеге о безумном утреннем пути на работу.",
    "en": "My commute this morning felt like an obstacle course! First, I ran **out of** my building and **across** the road just in time to **get on** the 8:15 bus. While I was **listening to** a podcast, the driver suddenly stopped because a truck was blocking the street! So everyone **got off** the bus and walked **through** the rain **towards** the subway station. When I finally arrived at the office, I was **looking for** my badge for five minutes before realizing it was in my jeans pocket! Honestly, whether I have a good day totally **depends on** my morning coffee — so I'm going to **pay for** the biggest latte they make right now!",
    "ru": "Моя дорога на работу сегодня утром ощущалась как полоса препятствий! Сначала я выбежал из своего дома и перебежал через дорогу как раз вовремя, чтобы запрыгнуть на автобус в 8:15. Пока я слушал подкаст, водитель внезапно остановился, потому что грузовик перегородил улицу! Поэтому все вышли из автобуса и пошли под дождём в сторону станции метро. Когда я наконец добрался до офиса, я пять минут искал свой пропуск, прежде чем понял, что он в кармане джинсов! Честно, будет ли у меня хороший день, полностью зависит от утреннего кофе — так что я прямо сейчас пойду заплачу за самый большой латте, какой у них есть!"
   }
  }
 },
 {
  "id": "a2-23",
  "level": "A2",
  "title": "Фразовые глаголы: первые 25 самых частотных и как их учить",
  "goal": "Понимаю и использую 25 частых фразовых глаголов",
  "match": [
   "фразовые глаголы",
   "phrasal verbs A2",
   "топ 25 фразовых глаголов",
   "turn on pick up give up",
   "порядок слов во фразовых глаголах",
   "Фразовые глаголы: первые 25 самых частотных и как их учить"
  ],
  "tags": [
   "phrasal verbs",
   "vocabulary",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Если ты когда-нибудь включал сериал в оригинале и думал: *«Я знаю каждое слово по отдельности — `give`, `up`, `find`, `out`, `run`, `out`, — но вместе не понимаю вообще ничего!»* — поздравляю, ты встретил **фразовые глаголы (phrasal verbs)**."
   },
   {
    "type": "p",
    "text": "Фразовый глагол — это **обычный глагол + короткая частица** (`up, off, on, out, back, down, away`), которые вместе дают **новое значение**. Для носителей это основа живой речи: вместо книжного *discover* они скажут **find out**, вместо *cancel* — **call off**, вместо *continue* — **go on**, вместо *quit* — **give up**."
   },
   {
    "type": "h",
    "text": "Как учить фразовые глаголы, чтобы не сойти с ума"
   },
   {
    "type": "p",
    "text": "Главная ошибка — учить их списками от одного глагола (*get up, get in, get off, get over, get through, get by…*). Через час всё превращается в кашу!"
   },
   {
    "type": "p",
    "text": "Учи их **по жизненным темам и короткими фразами-примерами** (а ещё лучше — парами антонимов: *turn on / turn off*, *put on / take off*, *check in / check out*)."
   },
   {
    "type": "h",
    "text": "Твоя золотая 25-ка уровня A2 (по темам!)"
   },
   {
    "type": "p",
    "text": "##### 1. Утро, дом и вещи (9 глаголов)"
   },
   {
    "type": "table",
    "head": [
     "Фразовый глагол",
     "Значение",
     "Живой пример"
    ],
    "rows": [
     [
      "**wake up**",
      "просыпаться",
      "I **woke up** at 7 am today."
     ],
     [
      "**get up**",
      "вставать с кровати",
      "I woke up at 7, but I didn't **get up** until 7:30!"
     ],
     [
      "**put on**",
      "надевать",
      "**Put on** your coat, it's freezing!"
     ],
     [
      "**take off**",
      "снимать (одежду) / взлетать (самолёт)",
      "Please **take off** your shoes. / The plane **took off** on time."
     ],
     [
      "**try on**",
      "примерять",
      "Can I **try on** these jeans?"
     ],
     [
      "**turn on** / **turn off**",
      "включать / выключать (прибор, свет)",
      "**Turn on** the AC / **Turn off** the TV, please."
     ],
     [
      "**pick up**",
      "поднимать с пола / забирать (кого-то/посылку)",
      "I'll **pick** you **up** at the station at six!"
     ],
     [
      "**throw away**",
      "выбрасывать",
      "Don't **throw away** that receipt!"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### 2. Движение и поездки (6 глаголов)"
   },
   {
    "type": "table",
    "head": [
     "Фразовый глагол",
     "Значение",
     "Живой пример"
    ],
    "rows": [
     [
      "**sit down** / **stand up**",
      "садиться / вставать",
      "Please **sit down** and make yourself comfortable."
     ],
     [
      "**go out**",
      "выходить погулять / в бар, кафе",
      "Do you want to **go out** for dinner tonight?"
     ],
     [
      "**come back**",
      "возвращаться",
      "What time did you **come back** last night?"
     ],
     [
      "**check in** / **check out**",
      "заселяться / выселяться (отель); регистрироваться (рейс)",
      "We **checked in** at 3 pm and **checked out** at noon."
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### 3. Работа, учёба и повседневные задачи (5 глаголов)"
   },
   {
    "type": "table",
    "head": [
     "Фразовый глагол",
     "Значение",
     "Живой пример"
    ],
    "rows": [
     [
      "**find out**",
      "узнать, выяснить (информацию)",
      "Let's **find out** what time the museum closes."
     ],
     [
      "**fill in** *(BrE)* / **fill out** *(AmE)*",
      "заполнить (анкету, форму)",
      "Please **fill in** this form in capital letters."
     ],
     [
      "**write down**",
      "записать (на бумагу/в заметки)",
      "Wait, let me **write down** your address!"
     ],
     [
      "**look up**",
      "посмотреть (слово/информацию в словаре/сети)",
      "If you don't know a word, **look** it **up**!"
     ],
     [
      "**break down**",
      "сломаться (о машине/технике)",
      "Our car **broke down** on the motorway!"
     ]
    ]
   },
   {
    "type": "p",
    "text": "##### 4. Отношения, привычки и жизнь (5 глаголов)"
   },
   {
    "type": "table",
    "head": [
     "Фразовый глагол",
     "Значение",
     "Живой пример"
    ],
    "rows": [
     [
      "**give up** (+ `-ing` / сущ.)",
      "сдаться / бросить (привычку)",
      "He **gave up** smoking two years ago. / Don't **give up**!"
     ],
     [
      "**grow up**",
      "вырасти (про детей/место детства)",
      "Where did you **grow up**?"
     ],
     [
      "**get on (with)** *(BrE)* / **get along (with)** *(AmE)*",
      "хорошо ладить с кем-то",
      "I really **get on** with my new flatmate."
     ],
     [
      "**run out of**",
      "закончиться (о запасах: молоко, время, заряд)",
      "Oh no, we've **run out of** coffee!"
     ],
     [
      "**look after** *(из Урока 22 — для счёта)* / **call back**",
      "перезвонить",
      "Sorry, I'm in a meeting — can I **call** you **back**?"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Главное грамматическое правило: куда прятать местоимение!"
   },
   {
    "type": "p",
    "text": "Многие фразовые глаголы с объектом (`turn on, turn off, pick up, put on, take off, try on, throw away, write down, look up, call back`) — **разделяемые (separable)**."
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Если объект — **существительное**, его можно поставить **и в конец, и в середину** — оба варианта верны!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Turn off** the light. = ✅ **Turn** the light **off**.",
      "good": true,
      "audio": "a2-23-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Pick up** the parcel. = ✅ **Pick** the parcel **up**.",
      "good": true,
      "audio": "a2-23-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Но если объект — **местоимение** (`it, them, him, her, me, you`), оно **ОБЯЗАТЕЛЬНО встаёт В СЕРЕДИНУ**, между глаголом и частицей!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Turn it off!** *(❌ Никогда не Turn off it!)*",
      "good": true,
      "audio": "a2-23-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Pick them up!** *(❌ Никогда не Pick up them!)*",
      "good": true,
      "audio": "a2-23-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I'll call you back!** *(❌ Никогда не call back you!)*",
      "good": true,
      "audio": "a2-23-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Try it on!** *(❌ Никогда не Try on it!)*",
      "good": true,
      "audio": "a2-23-06.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**А как с `look for`, `look after`, `run out of`, `get on with`?** Они **неразделяемые** — местоимение остаётся в конце: *I'm looking for **it***, *She looks after **them***, *We ran out of **it***."
   },
   {
    "type": "h",
    "text": "Второе важное правило: после фразового глагола — `-ing`!"
   },
   {
    "type": "p",
    "text": "Так как частицы (`up, on, of, after`) ведут себя как предлоги, следующий глагол после них ставится с **`-ing`**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He **gave up smoking**. *(❌ Не gave up to smoke!)*",
      "ru": "Он бросил курить.",
      "audio": "a2-23-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Keep **on trying**!",
      "ru": "Продолжай пытаться!",
      "audio": "a2-23-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант:** в нашей 25-ке есть две знаменитые пары-близнецы:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "заполнить анкету: **fill in** a form *(BrE)* vs **fill out** a form *(AmE)*;"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "ладить с кем-то: **get on (well) with** *(BrE)* vs **get along (well) with** *(AmE)*."
    ]
   },
   {
    "type": "p",
    "text": "Обе пары прекрасно понимают по обе стороны океана — просто узнавай обе на слух!"
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Can you **turn on** the kettle? Let's make tea!",
      "ru": "Можешь включить чайник? Давай сделаем чаю!",
      "audio": "a2-23-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My alarm went off at 6:30, so I **woke up**, but I **got up** at 7.",
      "ru": "Будильник прозвенел в 6:30, так что я проснулся, но встал в 7.",
      "audio": "a2-23-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't forget to **take off** your jacket — it's really warm inside. — *Не забудь снять куртку",
      "ru": "внутри очень тепло.*",
      "audio": "a2-23-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I love these boots — I'm going to **try them on**! — *Обожаю эти ботинки",
      "ru": "пойду их примерю!*",
      "audio": "a2-23-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've **run out of** milk again — can you grab some on your way home? — *У нас снова закончилось молоко",
      "ru": "захватишь по дороге домой?*",
      "audio": "a2-23-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Where did you **find out** about this concert?",
      "ru": "Откуда ты узнал об этом концерте?",
      "audio": "a2-23-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, I missed your call! I'll **call you back** in ten minutes.",
      "ru": "Прости, я пропустил твой звонок! Перезвоню тебе через десять минут.",
      "audio": "a2-23-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Please **write it down** before you forget!",
      "ru": "Пожалуйста, запиши это, пока не забыл!",
      "audio": "a2-23-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parents **grew up** in a tiny town by the sea.",
      "ru": "Мои родители выросли в крошечном городке у моря.",
      "audio": "a2-23-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't **throw that box away** — we might need it if we return the printer! — *Не выбрасывай ту коробку",
      "ru": "она может понадобиться, если будем возвращать принтер!*",
      "audio": "a2-23-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I really **get along with** everyone on my new team.",
      "ru": "Я отлично лажу со всеми в моей новой команде.",
      "audio": "a2-23-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Learning phrasal verbs feels hard at first, so don't **give up**!",
      "ru": "Учить фразовые глаголы поначалу кажется сложным, так что не сдавайся!",
      "audio": "a2-23-20.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Your pen fell on the floor — pick up it!",
      "good": "**Pick it up!**",
      "why": "В разделяемых фразовых глаголах местоимение (`it, them, him, her, you, me`) **всегда** ставится в середину!"
     },
     {
      "bad": "I'll call back you in five minutes",
      "good": "**I'll call you back in five minutes.**",
      "why": "Местоимение `you` обязательно встаёт между `call` и `back`."
     },
     {
      "bad": "He gave up to smoke last year",
      "good": "**He gave up smoking last year.**",
      "why": "После фразового глагола `give up` следующий глагол всегда берёт `-ing`, а не `to`."
     },
     {
      "bad": "We ran out milk",
      "good": "**We ran out of milk.**",
      "why": "Не теряй второй «хвостик» `of`, когда называешь, *что именно* закончилось!"
     },
     {
      "bad": "*Please turn off the shoes.* / *Put out your coat.*",
      "good": "**Take off your shoes. / Put on your coat.**",
      "why": "Не путай пары: одежда — `put on / take off`, техника и свет — `turn on / turn off`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-23-q01",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "Turn off it, please!",
     "Turn it off, please!",
     "Put on them now!",
     "Call back me later!"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильную фразу с местоимением:",
    "explain": "В разделяемых фразовых глаголах личное местоимение (`it, them, me`) обязано стоять между глаголом и частицей."
   },
   {
    "id": "a2-23-q02",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "Поднять кого-то вверх",
     "Подарить подарок",
     "Сдаться, перестать верить в кого-то / махнуть рукой",
     "Перезвонить кому-то"
    ],
    "answer": 2,
    "prompt": "В цитате Брюса Уэйна из «Бэтмен: Начало» (*\"You still haven't given up on me?\"*) что означает фразовый глагол `give up (on someone)`?",
    "explain": "`give up` значит «сдаться / бросить», а `give up on someone` — «потерять надежду / махнуть рукой на человека»."
   },
   {
    "id": "a2-23-q03",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "away from",
     "out of",
     "off",
     "up"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Oh no, we've run ___ coffee! Can you buy some on your way back?",
    "explain": "Устойчивый фразовый глагол «закончиться (о запасах)» — `run out of`."
   },
   {
    "id": "a2-23-q04",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "to put",
     "put",
     "putting",
     "puts"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "My dad finally gave up ___ sugar in his tea.",
    "explain": "После `give up` (как после предлога) смысловой глагол всегда ставится в форме `-ing` (`putting`)."
   },
   {
    "id": "a2-23-q05",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери предложение «Я заберу тебя из аэропорта в шесть»",
    "tiles": [
     "at six.",
     "pick",
     "from the airport",
     "I'll",
     "up",
     "you",
     "out"
    ],
    "extra": 1,
    "answer": "I'll pick you up from the airport at six.",
    "explain": "`pick up` — разделяемый глагол, поэтому местоимение `you` встаёт в середину (`pick you up`)."
   },
   {
    "id": "a2-23-q06",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери предложение «Пожалуйста, заполни эту форму и запиши свой номер»",
    "tiles": [
     "and",
     "fill in",
     "write down",
     "this form",
     "Please",
     "your number.",
     "up"
    ],
    "extra": 1,
    "answer": "Please fill in this form and write down your number.",
    "explain": "`fill in` — «заполнить анкету», `write down` — «записать»."
   },
   {
    "id": "a2-23-q07",
    "type": "type",
    "tag": "phrasal verbs",
    "prompt": "Исправь предложение: «Those jeans look great — why don't you try on them?»",
    "answer": "Why don't you try them on?",
    "accept": [],
    "explain": "Местоимение `them` должно стоять между глаголом `try` и частицей `on`.",
    "wasFix": true
   },
   {
    "id": "a2-23-q08",
    "type": "type",
    "tag": "phrasal verbs",
    "prompt": "Переведи на английский: «Не выбрасывай это!»",
    "answer": "Don't throw it away!",
    "accept": [
     "Do not throw it away!"
    ],
    "explain": "`throw away` — разделяемый глагол, местоимение `it` обязательно ставится в середину."
   },
   {
    "id": "a2-23-q09",
    "type": "listen",
    "tag": "phrasal verbs",
    "options": [
     "Машина ехала слишком быстро",
     "Машина сломалась",
     "Мы забыли ключи в машине",
     "Мы не смогли найти отель"
    ],
    "answer": 1,
    "audio": "Our car broke down on the way to the hotel, so we checked in at midnight.",
    "prompt": "Что случилось по дороге в отель?",
    "explain": "`break down` о машине или технике означает «сломаться»."
   },
   {
    "id": "a2-23-q10",
    "type": "dialog",
    "tag": "phrasal verbs",
    "options": [
     "I'll look up it on my phone right now",
     "let me look it up online and find out!",
     "I'll give it up right now",
     "I'll fill out it on my phone"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Ben",
      "en": "Do you know what time the gallery opens tomorrow?"
     },
     {
      "who": "Maya",
      "en": "Not sure, ___"
     },
     {
      "who": "Ben",
      "en": "Thanks!"
     }
    ],
    "explain": "`look it up` («посмотреть информацию», с местоимением `it` в середине!) + `find out` («выяснить»)."
   }
  ],
  "summary": {
   "text": "Учи фразовые глаголы не по алфавиту, а короткими бытовыми блоками и парами антонимов (`put on / take off`, `turn on / turn off`, `check in / check out`). Запомни два железных правила: в разделяемых глаголах местоимение всегда прыгает в середину (`turn it off`, `pick me up`), а следующий глагол после частицы берёт `-ing` (`give up smoking`).",
   "example": {
    "en": "I woke up late, put on my jacket, ran out of coffee, and called my boss back to tell him I'd be ten minutes late!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You still haven't given up on me?",
     "src": "Брюс Уэйн, «Бэтмен: Начало» (2005)",
     "ru": "«Ты всё ещё не махнул на меня рукой?» (букв. «не сдался насчёт меня»)",
     "why": "`given up on me` — фразовый глагол `give up` в Present Perfect (`haven't given up`) + предлог `on` («поставить крест на ком-то / бросить верить в кого-то»)."
    }
   ],
   "dialogue": {
    "intro": "Утро субботы перед переездом. Макс помогает сестре Софи собрать вещи и подготовиться к приёму гостей.",
    "lines": [
     {
      "who": "Sophie",
      "en": "Max, thanks for **getting up** so early to help me! Have we **run out of** packing tape yet?",
      "ru": "Макс, спасибо, что встал так рано, чтобы мне помочь! У нас ещё не закончился скотч для коробок?"
     },
     {
      "who": "Max",
      "en": "Almost! Wait — should I **throw away** these old magazines, or do you want to keep them?",
      "ru": "Почти! Погоди — мне выбросить эти старые журналы или ты хочешь их оставить?"
     },
     {
      "who": "Sophie",
      "en": "Definitely **throw them away**! I haven't read them in years.",
      "ru": "Однозначно выброси их! Я не читала их годами."
     },
     {
      "who": "Max",
      "en": "Got it. Hey, where's the box with the router? I want to **turn on** the Wi-Fi at the new place first!",
      "ru": "Понял. Слушай, а где коробка с роутером? Я хочу сначала включить Wi-Fi на новом месте!"
     },
     {
      "who": "Sophie",
      "en": "Oh, I **wrote down** the Wi-Fi password on a sticky note — let me **find** it!",
      "ru": "О, я записала пароль от Wi-Fi на стикере — дай мне его найти!"
     },
     {
      "who": "Max",
      "en": "Wait, my phone's ringing... oh, it's the delivery driver! I'll **call him back** in a second once we're downstairs.",
      "ru": "Погоди, телефон звонит... о, это водитель доставки! Я перезвоню ему через секунду, как спустимся вниз."
     },
     {
      "who": "Sophie",
      "en": "Wait, can you also **pick up** the keys from the landlord's office at noon?",
      "ru": "Постой, а ты сможешь ещё забрать ключи из офиса арендодателя в полдень?"
     },
     {
      "who": "Max",
      "en": "Sure! Do I need to **fill in** any paperwork?",
      "ru": "Конечно! Мне нужно заполнять какие-нибудь бумаги?"
     },
     {
      "who": "Sophie",
      "en": "No, I already did! Oh, and **put on** a warm hoodie — it's windy outside.",
      "ru": "Нет, я уже заполнила! О, и надень тёплое худи — на улице ветрено."
     },
     {
      "who": "Max",
      "en": "Cool. Once we finish moving, let's **go out** for giant burgers — I'm starving!",
      "ru": "Класс. Как закончим с переездом, давай сходим куда-нибудь за огромными бургерами — я умираю с голоду!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в подкасте о том, как ведущая впервые осталась без интернета в поездке.",
    "en": "Last summer I went on a road trip through Scotland, and it was a total adventure. On day two, our rental car **broke down** in the middle of nowhere — and right at that moment, my phone **ran out of** battery! We couldn't **look up** a mechanic online or **call** the rental office, so we had to walk two miles to a tiny village. Luckily, the owner of a local café let us **sit down**, **turn on** his spare charger, and **find out** where the nearest garage was. A super friendly mechanic **picked** the car **up** an hour later and fixed it in twenty minutes! We **checked into** our hotel way past midnight, exhausted — but honestly, I'm so glad we didn't **give up** on the trip!",
    "ru": "Прошлым летом я отправилась в автопутешествие по Шотландии, и это было настоящее приключение. На второй день наша арендованная машина сломалась посреди глуши — и ровно в этот момент у моего телефона села батарея! Мы не могли найти механика онлайн или позвонить в прокат, поэтому пришлось идти две мили пешком до крошечной деревушки. К счастью, хозяин местного кафе разрешил нам присесть, включить его запасную зарядку и выяснить, где ближайшая мастерская. Суперприветливый механик забрал машину через час и починил её за двадцать минут! Мы заселились в отель далеко за полночь, выжатые как лимон — но, честно говоря, я так рада, что мы не отказались от этой поездки!"
   }
  }
 },
 {
  "id": "a2-24",
  "level": "A2",
  "title": "Живой английский A2: приглашения, телефон, врач, отель и описание человека",
  "goal": "Приглашаю, звоню, записываюсь к врачу и описываю людей",
  "match": [
   "живой английский A2",
   "приглашения и предложения",
   "Let's Shall we Why don't we How about",
   "у врача в отеле по телефону",
   "What is she like vs What does she look like",
   "Живой английский A2: приглашения, телефон, врач, отель и описание человека"
  ],
  "tags": [
   "real-life phrases",
   "vocabulary",
   "questions",
   "modals"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Финальный урок уровня A2 — это твой **разговорный «швейцарский нож»**. Ты уже знаешь всю грамматику уровня, а теперь соберёшь её в самые частые реальные сценарии: как позвать друзей куда-нибудь (и вежливо отказаться), как говорить по телефону, заселиться в отель, объяснить симптомы врачу и описать человека, не перепутав его внешность с характером!"
   },
   {
    "type": "h",
    "text": "1. Приглашения, предложения, согласие и отказ"
   },
   {
    "type": "p",
    "text": "Посмотри на четыре главные формулы, как предложить что-то сделать — и **следи за формой глагола после каждой!**"
   },
   {
    "type": "table",
    "head": [
     "Формула",
     "Что идёт дальше?",
     "Пример",
     "Оттенок"
    ],
    "rows": [
     [
      "**Let's** + V1",
      "голый глагол `V1` (без `to`!)",
      "**Let's grab** a coffee!",
      "Бодрое «Давай(те)…!» (не вопрос!)"
     ],
     [
      "**Shall we** + V1?",
      "голый глагол `V1`",
      "**Shall we order** pizza?",
      "Вежливое «Может, закажем…?» *(чаще BrE)*"
     ],
     [
      "**Why don't we** + V1?",
      "голый глагол `V1`",
      "**Why don't we go** to the beach?",
      "Живое, дружеское «А почему бы нам не…?»"
     ],
     [
      "**How about / What about** + V-ing?",
      "**глагол с `-ing`** (или сущ.)!",
      "**How about watching** a movie?",
      "Суперразговорное «Как насчёт того, чтобы…?»"
     ]
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Как согласиться живо:** *Sounds great! / I'd love to! / Good idea! / Sure, why not! / Count me in!* (И никогда не говори I'm agree — только **I agree!**)"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Как вежливо отказать (формула «извини + причина + альтернатива»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'd love to, **but** I have to work late tonight. **How about** tomorrow?*",
      "ru": "Я бы с радостью, но мне нужно задержаться на работе. Как насчёт завтра?",
      "audio": "a2-24-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sorry, I can't make it tonight — I'm seeing my parents.* — *Прости, сегодня не смогу",
      "ru": "я встречаюсь с родителями.*",
      "audio": "a2-24-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Описание человека: главная пара вопросов A2!"
   },
   {
    "type": "p",
    "text": "Два вопроса выглядят почти как близнецы, но спрашивают о **совершенно разном**:"
   },
   {
    "type": "table",
    "head": [
     "Вопрос",
     "О чём спрашиваем?",
     "Как отвечать?"
    ],
    "rows": [
     [
      "**What is she like?**",
      "**Характер** (какая она как человек?)",
      "*She's really friendly, funny, and easy-going.* (Здесь `like` = предлог «как / на что похожа», его **НЕ** повторяют в ответе!)"
     ],
     [
      "**What does she look like?**",
      "**Внешность** (как она выглядит?)",
      "*She's tall with long curly dark hair and glasses.*"
     ],
     [
      "**What does she like (doing)?**",
      "**Хобби и вкусы** (что она любит?)",
      "*She likes hiking, jazz, and Italian food.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "🎯",
    "text": "**Мини-ловушка:** когда отвечаешь на *What is she like?*, **не вставляй `like` в ответ**!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She is like very kind.* → ✅ **She is very kind.** (А слово `like` подходит, только если сравниваешь: *She looks **like** her mum*",
      "ru": "«Она похожа на маму».)",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Три бытовых мини-набора на случай поездки и жизни"
   },
   {
    "type": "p",
    "text": "##### 🏨 В отеле (At a hotel)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Hi, I have a reservation under the name…*",
      "ru": "Здравствуйте, у меня бронь на имя…",
      "audio": "a2-24-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Is breakfast included? / What time is check-out?*",
      "ru": "Завтрак включён? / Во сколько выезд?",
      "audio": "a2-24-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Could I have a quiet room on a higher floor, please?*",
      "ru": "Можно, пожалуйста, тихий номер этажом повыше?",
      "audio": "a2-24-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Excuse me, the air conditioning / Wi-Fi isn't working in room 304.*",
      "ru": "Извините, в номере 304 не работает кондиционер / Wi-Fi.",
      "audio": "a2-24-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "##### 🩺 У врача / в аптеке (At the doctor's)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I've got a terrible headache / sore throat / cough / temperature.*",
      "ru": "У меня ужасная головная боль / болит горло / кашель / температура.",
      "audio": "a2-24-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*My back hurts. / I feel dizzy and exhausted.*",
      "ru": "У меня болит спина. / У меня кружится голова и нет сил.",
      "audio": "a2-24-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*How long have you had these symptoms?*",
      "ru": "*Как давно у вас эти симптомы?* (Привет, Урок 10!)",
      "audio": "a2-24-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Take two pills twice a day after meals.*",
      "ru": "Принимайте по две таблетки дважды в день после еды.",
      "audio": "a2-24-10.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "##### 📞 Телефонный звонок (On the phone)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Hi, **this is** Alex speaking.* *(❌ Не I am Alex — по телефону англичане представляют себя через `This is` или `It's`!)*",
      "ru": "Привет, это говорит Алекс.",
      "audio": "a2-24-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Could I speak to Maria, please?*",
      "ru": "Могу я поговорить с Марией, пожалуйста?",
      "audio": "a2-24-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Hold on a second, I'll put you through.*",
      "ru": "Подождите секунду, я вас соединю.",
      "audio": "a2-24-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sorry, you're breaking up — could you say that again?* — *Извините, связь прерывается",
      "ru": "не могли бы вы повторить?*",
      "audio": "a2-24-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Can I leave a message? / Could you ask her to call me back?*",
      "ru": "Могу я оставить сообщение? / Не могли бы вы попросить её перезвонить мне?",
      "audio": "a2-24-15.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский vs американский вариант:**"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Для предложений **Shall we…?** — обожаемая фраза британцев (*\"Shall we get the bill?\"*). Американцы почти не используют `Shall we` в обычной речи — они гораздо чаще говорят **Should we…?** или **Why don't we…?** (*\"Should we get the check?\"*)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В отеле и у врача: британцы скажут **lift** (лифт) и **chemist's / pharmacy** (аптека), **temperature** (температура), а американцы — **elevator**, **drugstore / pharmacy** и **fever** (*\"I have a fever\"*)."
    ]
   },
   {
    "type": "h",
    "text": "12+ живых примеров с переводом"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Let's** take a break — we've been working for three hours! — *Давай сделаем перерыв",
      "ru": "мы работаем уже три часа!*",
      "audio": "a2-24-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Why don't we** try that new ramen place after work?",
      "ru": "Почему бы нам не попробовать ту новую раменную после работы?",
      "audio": "a2-24-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**How about going** for a bike ride on Sunday morning?",
      "ru": "Как насчёт того, чтобы покататься на велосипеде в воскресенье утром?",
      "audio": "a2-24-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Shall we** book the train tickets now before they get more expensive?",
      "ru": "Может, забронируем билеты на поезд сейчас, пока они не подорожали?",
      "audio": "a2-24-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'd love to come, **but** I'm feeling a bit under the weather today.",
      "ru": "Я бы с радостью пришёл, но сегодня что-то неважно себя чувствую.",
      "audio": "a2-24-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**What is** your new manager **like**? — She's super organized and really supportive! — *Какой твой новый менеджер (по характеру)?",
      "ru": "Она суперорганизованная и очень поддерживает!*",
      "audio": "a2-24-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**What does** your brother **look like**? — He's tall, has short red hair and a beard. — *Как выглядит твой брат?",
      "ru": "Он высокий, с короткими рыжими волосами и бородой.*",
      "audio": "a2-24-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Hello, **this is** Elena calling about my hotel booking for next Friday.",
      "ru": "Здравствуйте, это Елена, звоню насчёт моей брони в отеле на следующую пятницу.",
      "audio": "a2-24-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, the signal is bad and you're **breaking up** — let me call you right back! — *Прости, плохая связь, ты прерываешься",
      "ru": "давай я тебе прямо сейчас перезвоню!*",
      "audio": "a2-24-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Excuse me, **could we check in** an hour early, or leave our bags here?",
      "ru": "Извините, мы могли бы заселиться на час пораньше или оставить здесь сумки?",
      "audio": "a2-24-25.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've had a **sore throat** and a **fever** since yesterday evening.",
      "ru": "У меня болит горло и температура со вчерашнего вечера.",
      "audio": "a2-24-26.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I totally **agree** with you — that hotel looks much cleaner! — *Я полностью с тобой согласен",
      "ru": "тот отель выглядит намного чище!*",
      "audio": "a2-24-27.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "How about to go to the cinema tonight?",
      "good": "**How about going to the cinema tonight?**",
      "why": "`About` — предлог, поэтому после `How about / What about` глагол всегда стоит с **`-ing`**!"
     },
     {
      "bad": "Let's to order some sushi!",
      "good": "**Let's order some sushi!**",
      "why": "После `Let's`, `Shall we` и `Why don't we` всегда идёт голый глагол `V1`, без `to`."
     },
     {
      "bad": "I'm agree with you!",
      "good": "**I agree with you!**",
      "why": "`Agree` — обычный глагол действия (не прилагательное!), ему не нужен `am / is / are`."
     },
     {
      "bad": "What does she look like? — She is very friendly and smart",
      "good": "**What is she like? — She is very friendly and smart.**",
      "why": "Не путай: `What does she look like?` спрашивает про **внешность**, а про **характер** спрашивают `What is she like?`!"
     },
     {
      "bad": "*Hello, I am Anna.* (по телефону)",
      "good": "**Hello, this is Anna (speaking).**",
      "why": "По телефону на английском себя представляют через `This is…` (или `It's…` для друзей)."
     },
     {
      "bad": "*I have a pain in my throat.* (звучит неестественно)",
      "good": "**I have a sore throat.**",
      "why": "В английском про горло говорят устойчивым выражением `a sore throat` (а про голову/живот/зуб — `a headache / stomachache / toothache`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a2-24-q01",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "What does he look like?",
     "What does he like?",
     "What is he like?",
     "How does he look like?"
    ],
    "answer": 2,
    "prompt": "Тебе нужно спросить про **характер** нового соседа по квартире. Какой вопрос ты задашь?",
    "explain": "`What is he like?` спрашивает о характере и личных качествах, `look like` — о внешности, а `does he like` — о вкусах и хобби."
   },
   {
    "id": "a2-24-q02",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "Герундий с `-ing` (`breaking up`)",
     "Инфинитив с `to` (`to break up`)",
     "Голый инфинитив `V1` (`break up`)",
     "Третья форма `V3` (`broken up`)"
    ],
    "answer": 2,
    "prompt": "В реплике Рэйчел из сериала «Друзья» (*\"Well honey, then why don't you break up with one of them?\"*) какая форма глагола стоит после `why don't you`?",
    "explain": "После `Why don't we / Why don't you` (как и после `Let's` и `Shall we`) всегда ставится базовая форма глагола без `to`."
   },
   {
    "id": "a2-24-q03",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "to book",
     "book",
     "booking",
     "booked"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "How about ___ a table at that Thai restaurant?",
    "explain": "После предлога `about` в конструкции `How about…?` глагол всегда берёт окончание `-ing`."
   },
   {
    "id": "a2-24-q04",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "am agree",
     "agree",
     "agreeing",
     "am agreeing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I totally ___ with you — this hotel is much better!",
    "explain": "`agree` — смысловой глагол состояния, с ним не используется `am` и не ставится `-ing`."
   },
   {
    "id": "a2-24-q05",
    "type": "build",
    "tag": "real-life phrases",
    "prompt": "Собери предложение «Давай встретимся после работы и поужинаем»",
    "tiles": [
     "after work",
     "Let's",
     "have dinner.",
     "and",
     "meet",
     "to",
     "meeting"
    ],
    "extra": 2,
    "answer": "Let's meet after work and have dinner.",
    "explain": "После `Let's` идут голые глаголы `V1` (`meet`, `have`), без `to` и `-ing`."
   },
   {
    "id": "a2-24-q06",
    "type": "build",
    "tag": "real-life phrases",
    "prompt": "Собери фразу для отеля «Извините, завтрак включён в стоимость?»",
    "tiles": [
     "included",
     "Excuse me,",
     "breakfast",
     "in the price?",
     "is",
     "are"
    ],
    "extra": 1,
    "answer": "Excuse me, is breakfast included in the price?",
    "explain": "Слово `breakfast` — единственное число, стандартный вопрос на ресепшене — `Is breakfast included?`."
   },
   {
    "id": "a2-24-q07",
    "type": "type",
    "tag": "real-life phrases",
    "prompt": "Исправь предложение: «What about to take the morning train instead?»",
    "answer": "What about taking the morning train instead?",
    "accept": [],
    "explain": "После `What about / How about` всегда используется глагол с `-ing`, а не `to + V1`.",
    "wasFix": true
   },
   {
    "id": "a2-24-q08",
    "type": "type",
    "tag": "real-life phrases",
    "prompt": "Переведи на английский: «Как выглядит твой новый коллега?»",
    "answer": "What does your new colleague look like?",
    "accept": [
     "What does your new coworker look like?"
    ],
    "explain": "Вопрос о внешности всегда строится по формуле `What + do/does + подлежащее + look like?`."
   },
   {
    "id": "a2-24-q09",
    "type": "listen",
    "tag": "real-life phrases",
    "options": [
     "Марк расстаётся с собеседником",
     "Плохая связь, голос прерывается",
     "Марк сломал телефон",
     "Марк ошибся номером"
    ],
    "answer": 1,
    "audio": "Hi, this is Mark calling. Sorry, you're breaking up — could I call you back?",
    "prompt": "Что случилось во время звонка?",
    "explain": "В телефонном разговоре фразовый глагол `you're breaking up` означает «связь прерывается, тебя плохо слышно»."
   },
   {
    "id": "a2-24-q10",
    "type": "dialog",
    "tag": "real-life phrases",
    "options": [
     "I'm agree, I feel bad",
     "I've had a sore throat and a terrible cough since Tuesday",
     "I have a pain throat for Tuesday",
     "I am looking like sick since Tuesday"
    ],
    "answer": 1,
    "prompt": "Выбери реплику на место пропуска:",
    "lines": [
     {
      "who": "Doctor",
      "en": "Good morning! What seems to be the problem?"
     },
     {
      "who": "Patient",
      "en": "___"
     },
     {
      "who": "Doctor",
      "en": "Let me check your temperature and listen to your lungs."
     }
    ],
    "explain": "Правильная бытовая лексика (`a sore throat`, `a cough`) + Present Perfect с `since` из Урока 10."
   }
  ],
  "summary": {
   "text": "Для предложений запомни формы: `Let's / Shall we / Why don't we + V1`, но `How about / What about + V-ing`, и говори `I agree!` (без `am`). И никогда не путай три вопроса про человека: `What is she like?` (характер), `What does she look like?` (внешность) и `What does she like?` (вкусы и хобби).",
   "example": {
    "en": "Why don't we invite Anna too? — What is she like? — She's super fun, you'll really like her!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Well honey, then why don't you break up with one of them?",
     "src": "Рэйчел Грин, «Друзья», сезон 3, серия 23 (1997)",
     "ru": "«Ну, милая, тогда почему бы тебе не расстаться с одним из них?»",
     "why": "`why don't you + V1` (`break up`) — живая разговорная формула предложения/совета с голым инфинитивом и фразовым глаголом из Урока 23."
    }
   ],
   "dialogue": {
    "intro": "Телефонный звонок: Оля звонит подруге Джесс, чтобы договориться о встрече и обсудить нового коллегу.",
    "lines": [
     {
      "who": "Jess",
      "en": "Hello?",
      "ru": "Алло?"
     },
     {
      "who": "Olya",
      "en": "Hey Jess, **this is** Olya! How are you feeling? Is your **sore throat** any better?",
      "ru": "Привет, Джесс, это Оля! Как ты себя чувствуешь? Твоему горлу хоть немного лучше?"
     },
     {
      "who": "Jess",
      "en": "Much better, thanks! The doctor told me to rest for two days, so I'm finally back to normal.",
      "ru": "Намного лучше, спасибо! Врач велел мне отдохнуть два дня, так что я наконец пришла в норму."
     },
     {
      "who": "Olya",
      "en": "Yay! Listen, **why don't we meet** for brunch tomorrow?",
      "ru": "Ура! Слушай, почему бы нам не встретиться на бранч завтра?"
     },
     {
      "who": "Jess",
      "en": "I'd **love to**, **but** I have to pick up my cousin from the airport at eleven. **How about meeting** around two instead?",
      "ru": "Я бы с радостью, но мне нужно забрать двоюродного брата из аэропорта в одиннадцать. Как насчёт того, чтобы встретиться около двух вместо этого?"
     },
     {
      "who": "Olya",
      "en": "**Sounds great!** **Shall we go** to that sunny place near the park?",
      "ru": "Звучит отлично! Может, пойдём в то солнечное место возле парка?"
     },
     {
      "who": "Jess",
      "en": "Count me in! Oh, by the way, I heard you have a new teammate — **what is he like**?",
      "ru": "Я в деле! О, кстати, я слышала, у тебя новый коллега — какой он?"
     },
     {
      "who": "Olya",
      "en": "Oh, Leo? He's super funny and really patient — everyone already loves him.",
      "ru": "О, Лео? Он супервесёлый и очень терпеливый — его уже все обожают."
     },
     {
      "who": "Jess",
      "en": "Nice! And **what does he look like**? Just in case I run into him!",
      "ru": "Классно! А как он выглядит? Просто на случай, если столкнусь с ним!"
     },
     {
      "who": "Olya",
      "en": "Haha, he's tall with curly brown hair, and he always wears vintage sneakers. Wait — you're **breaking up** a little!",
      "ru": "Ха-ха, он высокий, с кудрявыми каштановыми волосами и всегда носит винтажные кроссовки. Погоди — связь немного прерывается!"
     },
     {
      "who": "Jess",
      "en": "Oops, I just walked into the elevator! **Let's text** the details — see you at two tomorrow!",
      "ru": "Ой, я только что зашла в лифт! Давай спишемся по деталям — увидимся завтра в два!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение другу о том, как прошёл заезд в отель и поход в аптеку в поездке.",
    "en": "Hey! Just landed in Milan and finally made it to my hotel. At reception, I said, \"Hi, **I have a reservation** under my name,\" and they actually gave me a free upgrade to a quiet room on the fifth floor! The only problem is I caught a tiny cold on the plane — I've got a **sore throat** and a bit of a **cough**. So I walked to the nearest **pharmacy** and asked for something mild. The pharmacist was super helpful — honestly, if you asked me **what she was like**, I'd say the kindest person in Italy! Anyway, I'm going to drink hot tea and sleep early tonight. **How about calling** me tomorrow morning when I'm feeling better?",
    "ru": "Привет! Только что приземлился в Милане и наконец добрался до отеля. На ресепшене я сказал: «Здравствуйте, у меня бронь на моё имя», и они реально бесплатно проапгрейдили меня до тихого номера на пятом этаже! Единственная проблема — я слегка простудился в самолёте: у меня болит горло и небольшой кашель. Так что я дошёл до ближайшей аптеки и попросил что-нибудь мягкое. Фармацевт оказалась суперполезной — честно, если бы ты спросил, какая она как человек, я бы сказал, что самый добрый человек в Италии! В общем, я сегодня попью горячего чаю и лягу спать пораньше. Как насчёт того, чтобы позвонить мне завтра утром, когда мне станет получше?"
   }
  }
 }
]);
