/*
   Библиотека уроков школы: английский B1, уроков: 30.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LESSONS_EN = (window.LESSONS_EN || []).concat([
 {
  "id": "b1-01",
  "level": "B1",
  "title": "Present Perfect Continuous: процесс до сих пор и видимый след",
  "goal": "Говорю о процессе, который идёт до сих пор: have been doing",
  "match": [
   "Present Perfect Continuous",
   "have been doing",
   "настоящее совершённое длительное",
   "how long",
   "процесс до сих пор",
   "видимый результат",
   "Present Perfect Continuous: процесс до сих пор и видимый след"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "continuous"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это время нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь две житейские сцены. Первая: ты заходишь в комнату, а твой друг сидит весь красный, мокрый и тяжело дышит. Ты спрашиваешь: *«Ты что, бегал?»* Вторая: ты стоишь под дождём у метро и пишешь другу: *«Я жду тебя уже сорок минут!»*"
   },
   {
    "type": "p",
    "text": "В обоих случаях в русском мы обходимся обычным прошедшим (*бегал*) или настоящим (*жду*). А вот в английском для этих двух ситуаций есть отдельное, очень выразительное время — **Present Perfect Continuous**. Его главная задача — **подсветить сам процесс**, который начался в прошлом и либо тянется прямо до этой секунды, либо только что оборвался, оставив **видимый след** в настоящем."
   },
   {
    "type": "p",
    "text": "Без этого времени твоя речь звучит сухо и местами странно: если сказать *I am waiting for you for 40 minutes*, носитель сразу услышит акцент «из учебника для начинающих», потому что Present Continuous не умеет считать время назад."
   },
   {
    "type": "h",
    "text": "Механика: как это устроено"
   },
   {
    "type": "p",
    "text": "В формуле склеены два смысла, которые ты уже знаешь с уровня A2:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**have / has + been**",
      "ru": "привязывает действие к прошлому и тянет ниточку к «сейчас»;",
      "note": "кусочек Perfect",
      "audio": "b1-01-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**V-ing**",
      "ru": "включает «режим видеозаписи», показывая длительность, непрерывность или повторяемость процесса.",
      "note": "кусочек Continuous",
      "audio": "b1-01-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Подлежащее + have / has + been + V-ing"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "`I / you / we / they + have ('ve) been + V-ing`    `he / she / it + has ('s) been + V-ing`",
      "She's been working here since May."
     ],
     [
      "➖ Отрицание",
      "`haven't / hasn't + been + V-ing`",
      "I haven't been sleeping well lately."
     ],
     [
      "❓ Вопрос",
      "`Have / Has + подлежащее + been + V-ing?`",
      "Have you been crying?"
     ],
     [
      "❓ Спец. вопрос",
      "`How long + have / has + подлежащее + been + V-ing?`",
      "How long have you been learning English?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "В живой речи `have been` почти всегда сжимается до `'ve been` (произносится быстро: */v bɪn/*, а не «бииин»), а `has been` — до `'s been` (*/z bɪn/* или */s bɪn/*). Не путай `'s` в `He's been working` (`has`) с `He's working` (`is`)!"
   },
   {
    "type": "h",
    "text": "Три главных сценария использования"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Действие началось в прошлом и продолжается прямо сейчас (фокус на длительности)"
   },
   {
    "type": "p",
    "text": "Здесь почти всегда рядом живут маркеры времени: **for** (как долго: *for two hours, for years*), **since** (с какой точки: *since 2022, since Monday, since I moved here*), **all day / all morning**, **how long**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been sitting at this desk for six hours.",
      "ru": "Я сижу за этим столом уже шесть часов.",
      "audio": "b1-01-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "How long have you been learning to play the guitar?",
      "ru": "Как давно ты учишься играть на гитаре?",
      "audio": "b1-01-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It's been raining since early morning.",
      "ru": "Дождь идёт с самого утра.",
      "audio": "b1-01-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They've been renovating the apartment upstairs all week, and I'm losing my mind.",
      "ru": "Они ремонтируют квартиру наверху всю неделю, и я уже схожу с ума.",
      "audio": "b1-01-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Недавний процесс с видимым (или слышимым/ощутимым) следом прямо сейчас"
   },
   {
    "type": "p",
    "text": "Действие могло только что закончиться, но его «улики» налицо: потная футболка, запах кофе, грязные руки, красные глаза, мокрый асфальт. Маркеров *for/since* тут часто вообще нет — за них говорит сама ситуация."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You're out of breath — have you been running? — *Ты запыхался",
      "ru": "ты бегал?*",
      "audio": "b1-01-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Why are your hands covered in paint? — I've been fixing the balcony. — *Почему у тебя руки в краске?",
      "ru": "Я чинил балкон.*",
      "audio": "b1-01-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Look at the streets — it's been snowing! — *Посмотри на улицы",
      "ru": "шёл снег!*",
      "audio": "b1-01-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The kitchen smells amazing. What have you been cooking?",
      "ru": "На кухне потрясающе пахнет. Что ты готовил?",
      "audio": "b1-01-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Повторяющееся действие за последний период (не обязательно прямо в эту секунду)"
   },
   {
    "type": "p",
    "text": "С маркерами **lately, recently, this week, these days**. Ты можешь говорить это за обедом, не бегая прямо сейчас, но имея в виду регулярный процесс в последнее время."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been going to the gym three times a week lately.",
      "ru": "В последнее время я хожу в зал три раза в неделю.",
      "audio": "b1-01-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's been calling me every evening this week.",
      "ru": "Она звонит мне каждый вечер на этой неделе.",
      "audio": "b1-01-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We've been trying to reach support all morning, but nobody picks up.",
      "ru": "Мы всё утро пытаемся дозвониться в поддержку, но никто не берёт трубку.",
      "audio": "b1-01-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He's been watching a lot of British shows recently to improve his accent.",
      "ru": "В последнее время он смотрит много британских сериалов, чтобы подтянуть акцент.",
      "audio": "b1-01-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: где логика подводит"
   },
   {
    "type": "p",
    "text": "В русском языке нет разницы между «я сейчас жду» и «я жду уже час» — в обоих случаях звучит **настоящее время** (*жду*). Из-за этого русскоязычные машинально строят фразы через Present Continuous (*I am waiting for an hour* ❌) или Present Simple (*I work here for three years* ❌). Запомни железное правило английского: **как только в фразе про «сейчас» появляется длительность (`for`, `since`, `how long`, `all day`), Present Continuous ломается — включай Perfect**."
   },
   {
    "type": "p",
    "text": "А во втором сценарии (*Why are your eyes red? — I've been chopping onions*) в русском звучит **прошедшее время** (*я резал лук*), поэтому мозг тянется к Past Simple (*I chopped onions*). Но Past Simple отрезает действие от настоящего: оно просто было когда-то в прошлом. А `have been chopping` прямо указывает: «вот причина, почему у меня сейчас текут слёзы»."
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (live и work):** С глаголами `live` и `work` носители часто используют и Present Perfect Simple (*I've lived here for 5 years*), и Present Perfect Continuous (*I've been living here for 5 years*) почти без разницы. Но оттенок всё же есть: Continuous чаще звучит для **временной** ситуации (*I've been living with my cousin while my flat is being painted*), а Simple — для постоянной."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Стативные глаголы сюда не пускают!** Глаголы состояния (`know`, `have` в значении владеть, `believe`, `like`, `understand`, `own`) не любят `-ing`. Нельзя сказать *I've been knowing him for ten years* ❌ — только *I've known him for ten years* ✅. Подробно разберём эту границу в следующем уроке."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I am learning English for two years",
      "good": "**I've been learning English for two years.**",
      "why": "Как только указана длительность (`for two years`), Present Continuous запрещён; нужен Present Perfect Continuous."
     },
     {
      "bad": "How long do you live in this city?",
      "good": "**How long have you been living in this city?** (или *How long have you lived…*)",
      "why": "В русском «как долго ты живёшь» — настоящее время, но в английском вопрос `How long` про период до сих пор требует Perfect."
     },
     {
      "bad": "She has been working here since three years",
      "good": "**She has been working here for three years.**",
      "why": "`for` = отрезок времени (3 года), `since` = стартовая точка (2023 год, май, понедельник)."
     },
     {
      "bad": "I've been knowing Alex since university",
      "good": "**I've known Alex since university.**",
      "why": "`know` — глагол состояния, он не употребляется в Continuous."
     },
     {
      "bad": "Why are you dirty? — I worked in the garden",
      "good": "**I've been working in the garden.**",
      "why": "Если объясняешь видимый след прямо сейчас, нужен Present Perfect Continuous, а не Past Simple."
     },
     {
      "bad": "He been waiting for an hour",
      "good": "**He's been waiting for an hour.**",
      "why": "В устной речи `'s` едва слышно, но на письме и в грамматике пропускать `has / have` нельзя (это грубая ошибка даже в разговорной норме)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-01-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Did you bake?",
     "Have you been baking?",
     "Are you baking since morning?",
     "Do you bake?"
    ],
    "answer": 1,
    "prompt": "Ты заходишь домой и чувствуешь запах свежей выпечки. Как естественно спросить у соседа?",
    "explain": "Видимый (ощутимый) след недавнего процесса прямо сейчас выражается через Present Perfect Continuous."
   },
   {
    "id": "b1-01-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "am answering",
     "answered",
     "have been answering",
     "answer"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'm exhausted. I ___ emails since 9 a.m., and my inbox is still full.",
    "explain": "Маркер `since 9 a.m.` показывает процесс, который начался в прошлом и длится до сих пор."
   },
   {
    "id": "b1-01-q03",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос: «Как давно ты ждёшь автобус?»",
    "tiles": [
     "How long",
     "have",
     "you",
     "been",
     "waiting",
     "for",
     "the bus?",
     "are",
     "did"
    ],
    "extra": 2,
    "answer": "How long have you been waiting for the bus?",
    "explain": "Схема специального вопроса в Present Perfect Continuous — `How long + have/has + подлежащее + been + V-ing`."
   },
   {
    "id": "b1-01-q04",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "She has been studying Spanish since five months, and she already speaks well.",
    "answer": 5,
    "fixed": "She has been studying Spanish for five months, and she already speaks well.",
    "explain": "`five months` — это длительность (отрезок), а не точка начала, поэтому нужен предлог `for`."
   },
   {
    "id": "b1-01-q05",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «В последнее время он плохо спит». (Допустимы полная и краткая формы.)",
    "answer": "He hasn't been sleeping well lately.",
    "accept": [
     "He has not been sleeping well lately.",
     "He hasn't been sleeping well recently."
    ],
    "explain": "Повторяющаяся ситуация за последний период с маркером `lately / recently` передаётся через Present Perfect Continuous."
   },
   {
    "id": "b1-01-q06",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Что Нео жил там один раз в прошлом и давно уехал",
     "Что Нео жил в иллюзии непрерывно вплоть до этого момента",
     "Что Нео только планирует переехать туда",
     "Что Нео живёт там по расписанию каждый вторник"
    ],
    "answer": 1,
    "audio": "You've been living in a dream world, Neo.",
    "prompt": "(цитата из «Матрицы»). Что подчёркивает форма `You've been living`?",
    "explain": "Present Perfect Continuous связывает длительный процесс из прошлого с настоящим моментом."
   },
   {
    "id": "b1-01-q07",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I repair",
     "I'm repairing for an hour",
     "I've been trying to fix",
     "I have been know how to fix"
    ],
    "answer": 2,
    "prompt": "Дополни реплику в диалоге:",
    "lines": [
     {
      "who": "Mia",
      "en": "Why is the floor all wet?"
     },
     {
      "who": "Leo",
      "en": "Sorry! ___ the pipes under the sink."
     },
     {
      "who": "Mia",
      "en": "Should we call a plumber?"
     }
    ],
    "explain": "Мокрый пол — видимый результат недавнего процесса, для которого нужен Present Perfect Continuous."
   },
   {
    "id": "b1-01-q08",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "am teaching",
     "'ve been teaching",
     "teach",
     "was teaching"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Келли Макгонигал *\"something I ___ for the last ten years is doing more harm than good\"* какой вариант грамматически верный?",
    "explain": "Отрезок `for the last ten years`, привязанный к настоящему (`is doing`), требует Present Perfect Continuous."
   },
   {
    "id": "b1-01-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «У неё красные глаза, потому что она плакала».",
    "tiles": [
     "Her eyes",
     "are red",
     "because",
     "she",
     "has been",
     "crying.",
     "was",
     "cried"
    ],
    "extra": 2,
    "answer": "Her eyes are red because she has been crying.",
    "explain": "Причина видимого состояния в настоящем (`are red`) объясняется недавним процессом в Present Perfect Continuous."
   },
   {
    "id": "b1-01-q10",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "We've been waiting for the results all week",
     "I've been owning this laptop since 2023",
     "He's been going to the gym a lot lately",
     "Have you been running? You look tired"
    ],
    "answer": 1,
    "prompt": "В каком предложении Present Perfect Continuous употреблён **неверно**?",
    "explain": "`own` (владеть) — глагол состояния, он не используется в форме Continuous (нужно `I've owned`)."
   }
  ],
  "summary": {
   "text": "Используй **Present Perfect Continuous** (`have/has been + V-ing`), когда важен сам процесс: действие началось в прошлом и тянется до сих пор (`for`, `since`, `how long`, `lately`) или только что закончилось, оставив видимый след. Никогда не ставь сюда глаголы состояния (`know`, `own`, `believe`) и не путай с Present Continuous, если в предложении есть длительность.",
   "example": {
    "en": "Sorry I'm late — have you been waiting long?",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I fear that something I've been teaching for the last ten years is doing more harm than good.",
     "src": "Келли Макгонигал, TED Talk *How to Make Stress Your Friend* (2013) ▶️ https://youtu.be/RcGyVTAoXEU?t=53",
     "ru": "«Я боюсь, что то, чему я учу последние десять лет, приносит больше вреда, чем пользы».",
     "why": "`I've been teaching for the last ten years` — действие началось 10 лет назад и тянется до настоящего момента; фокус на длительном процессе."
    },
    {
     "en": "Business schools have been struggling with this gender grade gap.",
     "src": "Эми Кадди, TED Talk *Your Body Language May Shape Who You Are* (2012) ▶️ https://youtu.be/Ks-\\_Mh1QhMc?t=392",
     "ru": "«Бизнес-школы уже давно борются с этим гендерным разрывом в оценках».",
     "why": "`have been struggling` — повторяющийся, затяжной процесс, актуальный вплоть до сегодняшнего дня (даже без явного *for/since*)."
    },
    {
     "en": "You've been living in a dream world, Neo.",
     "src": "Морфеус, «Матрица» (*The Matrix*, 1999)",
     "ru": "«Ты всё это время жил в мире грёз, Нео».",
     "why": "`You've been living` — длительное состояние/процесс с прошлого до самого момента пробуждения."
    }
   ],
   "dialogue": {
    "intro": "Лена открывает дверь и видит на пороге промокшего Диму с коробкой инструментов.",
    "lines": [
     {
      "who": "Lena",
      "en": "Whoa, you're soaking wet! **Have you been standing** outside in the rain?",
      "ru": "Ого, ты промок насквозь! Ты что, стоял на улице под дождём?"
     },
     {
      "who": "Dima",
      "en": "Worse. **I've been trying** to start my car for forty minutes. The battery is completely dead.",
      "ru": "Хуже. Я сорок минут пытался завести машину. Аккумулятор полностью сдох."
     },
     {
      "who": "Lena",
      "en": "Oh no! Come in, I'll make you some tea. Why didn't you call me earlier?",
      "ru": "О нет! Заходи, я сделаю тебе чаю. Почему ты не позвонил мне раньше?"
     },
     {
      "who": "Dima",
      "en": "I tried, actually, but my phone died too. **I've been having** one of those Mondays.",
      "ru": "Вообще-то я пытался, но телефон тоже сел. У меня сегодня один из тех самых понедельников."
     },
     {
      "who": "Lena",
      "en": "Well, sit down and warm up. Wait — why do you have grease on your cheek?",
      "ru": "Ну, садись и грейся. Погоди — а откуда у тебя машинное масло на щеке?"
     },
     {
      "who": "Dima",
      "en": "Because **I've been poking** around under the hood like I actually know how cars work.",
      "ru": "Потому что я ковырялся под капотом с таким видом, будто реально разбираюсь в машинах."
     },
     {
      "who": "Lena",
      "en": "Classic. Remember last winter when you tried to fix the sink?",
      "ru": "Классика. Помнишь прошлую зиму, когда ты пытался починить раковину?"
     },
     {
      "who": "Dima",
      "en": "Hey, that wasn't my fault! Anyway, **have you been working** on the client presentation all afternoon?",
      "ru": "Эй, это была не моя вина! Кстати, ты весь день работаешь над презентацией для клиента?"
     },
     {
      "who": "Lena",
      "en": "Pretty much. **I've been staring** at spreadsheets since two o'clock, so honestly, your car drama is a welcome break.",
      "ru": "Почти. Я пялюсь в таблицы с двух часов, так что, честно говоря, твоя драма с машиной — приятная передышка."
     },
     {
      "who": "Dima",
      "en": "Glad my misery is entertaining.",
      "ru": "Рад, что мои страдания тебя развлекают."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение подруге после первой недели удалённой работы из нового города.",
    "en": "Hey! Sorry I disappeared for a few days. **I've been settling** into the new apartment and honestly, it's been chaos. **I've been unpacking** boxes since Monday, and somehow there are still ten of them in the hallway. On top of that, **I've been trying** to figure out the local public transport without getting lost every morning. The good news is that **I've been sleeping** much better here because the street is super quiet at night. Also, **I've been practicing** my English with the guy at the corner coffee shop — he's from Ireland, so half the time I just smile and nod. Anyway, let's catch up on Sunday!",
    "ru": "Привет! Извини, что пропала на пару дней. Я обустраивалась в новой квартире, и, честно говоря, это был полный хаос. Я разбираю коробки с понедельника, а их почему-то всё ещё десять в коридоре. Вдобавок я пытаюсь разобраться в местном транспорте и не теряться каждое утро. Хорошая новость: я стала спать здесь намного лучше, потому что улица по ночам очень тихая. Ещё я практикую английский с парнем из кофейни на углу — он из Ирландии, так что половину времени я просто улыбаюсь и киваю. В общем, давай созвонимся в воскресенье!"
   }
  }
 },
 {
  "id": "b1-02",
  "level": "B1",
  "title": "Present Perfect vs Present Perfect Continuous: результат, процесс и стативные глаголы",
  "goal": "Выбираю между результатом и процессом в Present Perfect",
  "match": [
   "Present Perfect vs Continuous",
   "результат или процесс",
   "have done vs have been doing",
   "стативные глаголы",
   "how much vs how long",
   "Present Perfect vs Present Perfect Continuous: результат, процесс и стативные глаголы"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "continuous",
   "stative verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем различать эти два времени"
   },
   {
    "type": "p",
    "text": "Оба времени — и **Present Perfect Simple** (`have/has + V3`), и **Present Perfect Continuous** (`have/has been + V-ing`) — соединяют прошлое с настоящим. Поэтому на уровне B1 у многих начинается каша: кажется, что можно кинуть монетку и выбрать любое."
   },
   {
    "type": "p",
    "text": "На самом деле разница между ними работает как переключение камеры в кино:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Present Perfect Simple**",
      "ru": "это **фотография финиша**. Нам важен **итог, факт завершения, количество**: *что сделано? сколько?*",
      "audio": "b1-02-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Present Perfect Continuous**",
      "ru": "это **видео самого забега**. Нам важен **процесс, длительность, усилия**: *чем ты занимался? как долго?*",
      "audio": "b1-02-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Почувствуй разницу на одной паре:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've painted the kitchen. — *Я покрасил кухню.* (Всё готово, стены сухие, можно звать гостей",
      "ru": "**результат**.)",
      "audio": "b1-02-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been painting the kitchen. — *Я красил кухню.* (Я весь в краске, я этим занимался, но закончил ли",
      "ru": "не факт, главное сам **процесс**.)",
      "audio": "b1-02-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Механика и сравнительная таблица"
   },
   {
    "type": "p",
    "text": "Simple (have/has + V3) = Результат / Сколько раз / Стативные глаголы"
   },
   {
    "type": "p",
    "text": "Continuous (have/has been + V-ing) = Процесс / Как долго / Временное действие"
   },
   {
    "type": "table",
    "head": [
     "Критерий",
     "Present Perfect Simple",
     "Present Perfect Continuous"
    ],
    "rows": [
     [
      "**Главный вопрос**",
      "How much? How many? How many times?",
      "How long? What have you been doing?"
     ],
     [
      "**Фокус**",
      "Завершённый результат, факт",
      "Длительность, процесс, видимый след"
     ],
     [
      "**Закончено ли?**",
      "Обычно да (или факт к этому моменту)",
      "Часто ещё идёт или только что прервалось"
     ],
     [
      "**Количество / цифры**",
      "✅ Да (*three emails, twice*)",
      "❌ Нет (с точным количеством не дружит!)"
     ],
     [
      "**Стативные глаголы**",
      "✅ Да (*have known, have had*)",
      "❌ Нет"
     ],
     [
      "**Постоянное vs временное**",
      "Чаще постоянное (*I've lived here all my life*)",
      "Чаще временное (*I've been staying at a hostel*)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Пары примеров: почувствуй сдвиг смысла"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Результат vs Процесс (закончено или ещё в работе)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've read the book you recommended — the ending blew my mind! — *Я прочитал книгу, которую ты советовал",
      "ru": "финал снёс мне крышу!* (Дочитал до конца.)",
      "audio": "b1-02-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been reading the book you recommended — I'm on chapter four. — *Я читаю книгу, которую ты советовал",
      "ru": "я на четвёртой главе.* (Процесс в разгаре.)",
      "audio": "b1-02-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's fixed the printer, so you can print your boarding pass now.",
      "ru": "*Она починила принтер, можешь печатать посадочный.* (Результат готов.)",
      "audio": "b1-02-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's been fixing the printer all morning, and she's about to throw it out the window.",
      "ru": "*Она чинит принтер всё утро и вот-вот выкинет его в окно.* (Процесс и раздражение от длительности.)",
      "audio": "b1-02-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Количество (`How many / How much`) vs Длительность (`How long`)"
   },
   {
    "type": "p",
    "text": "Как только ты называешь конкретное число сделанного (3 чашки, 5 писем, 100 страниц, дважды) — **автоматически включается Simple**, даже если действие было процессом!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've sent twelve applications this week.",
      "ru": "*Я отправил двенадцать откликов на этой неделе.* (Количество → Simple.)",
      "audio": "b1-02-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been applying for jobs all week.",
      "ru": "*Я откликаюсь на вакансии всю неделю.* (Длительность → Continuous.)",
      "audio": "b1-02-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "How many cups of coffee have you had today?",
      "ru": "*Сколько чашек кофе ты сегодня выпил?* (Количество → Simple.)",
      "audio": "b1-02-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Have you been drinking coffee again? Your hands are shaking!",
      "ru": "*Ты опять пил кофе? У тебя руки трясутся!* (След процесса → Continuous.)",
      "audio": "b1-02-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Постоянная ситуация vs Временная ситуация"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My parents have lived in Kazan for thirty years.",
      "ru": "*Мои родители живут в Казани тридцать лет.* (Постоянно.)",
      "audio": "b1-02-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've been living with my brother while they renovate my place.",
      "ru": "*Я временно живу у брата, пока у меня делают ремонт.* (Временно.)",
      "audio": "b1-02-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Глаголы состояния (Stative verbs) — железный запрет на Continuous"
   },
   {
    "type": "p",
    "text": "Даже если есть `how long`, `for`, `since`, глаголы состояния не переваривают `-ing`. Главный список для B1:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**мысль и знание:** `know`, `understand`, `believe`, `remember`, `realize`, `mean`"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**чувства и предпочтения:** `like`, `love`, `hate`, `want`, `need`, `prefer`"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**владение и бытие:** `have` (владеть), `own`, `belong`, `be`, `seem`, `cost`"
    ]
   },
   {
    "type": "p",
    "text": "Примеры:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "How long have you known each other?",
      "ru": "*Как давно вы знакомы?* (❌ *have you been knowing*)",
      "audio": "b1-02-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I've had this jacket for six years, and it still looks new.",
      "ru": "*Эта куртка у меня уже шесть лет, а всё как новая.* (❌ *I've been having*)",
      "audio": "b1-02-16.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Хитрость с глаголами-хамелеонами!** Если глагол описывает **действие**, а не состояние, Continuous разрешён:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*have* (владеть) → `I've had a car for 2 years` (Simple), НО *have trouble / have dinner / have fun* (процесс) → `We've been having issues with Wi-Fi all day` (Continuous).",
      "audio": "b1-02-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*think* (иметь мнение) → `I've always thought he's honest` (Simple), НО *think about* (размышлять) → `I've been thinking about changing jobs` (Continuous).",
      "audio": "b1-02-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском языке выбор между результатом и процессом часто решается **видом глагола** (совершенный — *прочитал*, несовершенный — *читал/читаю*). Это неплохая подсказка! Если в русском ты хочешь сказать «уже доделал / успел / сделал N штук» — бери **Simple**. Если «делаю уже столько-то / возился с этим» — бери **Continuous**. Но будь осторожен со стативными глаголами: по-русски «я знаю его пять лет» — несовершенный вид, длится прямо сейчас, а по-английски всё равно **только Simple** (`I've known him for five years`)."
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Короткие одномоментные действия** (`break`, `drop`, `lose`, `find`, `start`, `finish`, `decide`) в Continuous почти не идут, если речь об одном событии: нельзя сказать *I've been losing my keys* ❌ — только *I've lost my keys* ✅. Исключение — если действие **повторялось много раз**: *I've been losing my keys a lot lately* (я в последнее время постоянно теряю ключи — повторяющийся тренд!)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Всегда с `ever / never / already / yet / just`:** с этими маркерами в 99% случаев используется **Present Perfect Simple** (*Have you ever tried surfing? I've already finished*)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I've been writing five emails this morning",
      "good": "**I've written five emails this morning.**",
      "why": "Как только появилось точное количество (`five emails`), нужен Simple, а не Continuous."
     },
     {
      "bad": "How long have you been having this phone?",
      "good": "**How long have you had this phone?**",
      "why": "`have` в значении «владеть» — стативный глагол, в Continuous он не ставится."
     },
     {
      "bad": "I've read your book all week, I'm on page 80",
      "good": "**I've been reading your book all week, I'm on page 80.**",
      "why": "Книга ещё не дочитана, важен процесс чтения, а не завершённый результат."
     },
     {
      "bad": "He's been breaking his leg!",
      "good": "**He's broken his leg!**",
      "why": "Однократное мгновенное событие с фактом-результатом — только Simple."
     },
     {
      "bad": "Have you ever been visiting Japan?",
      "good": "**Have you ever visited Japan?**",
      "why": "С маркером жизненного опыта `ever` (и `never`) всегда используется Present Perfect Simple."
     },
     {
      "bad": "I've been believing you since day one",
      "good": "**I've believed you since day one.**",
      "why": "`believe` — глагол состояния, форма с `-ing` невозможна."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-02-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "We've been painting the kitchen",
     "We've painted the kitchen",
     "We've been painting the kitchen all weekend",
     "We are painting the kitchen"
    ],
    "answer": 1,
    "prompt": "Выбери предложение, которое точно означает, что ремонт кухни **полностью завершён**.",
    "explain": "Present Perfect Simple фокусируется на готовом, завершённом результате."
   },
   {
    "id": "b1-02-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have you been writing",
     "are you writing",
     "have you written",
     "did you been writing"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "How many pages of the report ___ so far?",
    "explain": "Вопрос про количество (`How many pages`) всегда требует Present Perfect Simple."
   },
   {
    "id": "b1-02-q03",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «Я знаю её больше десяти лет».",
    "tiles": [
     "I",
     "have",
     "known",
     "her",
     "for",
     "over",
     "ten years.",
     "been",
     "knowing"
    ],
    "extra": 2,
    "answer": "I have known her for over ten years.",
    "explain": "`know` — стативный глагол, поэтому даже с длительностью `for over ten years` используется только Simple."
   },
   {
    "id": "b1-02-q04",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «She has been calling me three times today, and I missed every single call.»",
    "answer": "She has called me three times today, and I missed every single call.",
    "accept": [],
    "explain": "Указано точное количество повторений (`three times`), что требует Present Perfect Simple.",
    "wasFix": true
   },
   {
    "id": "b1-02-q05",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Я подумываю о смене работы в последнее время».",
    "answer": "I've been thinking about changing jobs lately.",
    "accept": [
     "I have been thinking about changing my job recently.",
     "I've been thinking of changing jobs lately."
    ],
    "explain": "Здесь `think about` означает процесс размышления (динамическое действие), а не статичное мнение, поэтому с `lately` нужен Continuous."
   },
   {
    "id": "b1-02-q06",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Потому что `change` нельзя ставить в Continuous",
     "Потому что сначала она описывает долгий процесс (`been telling`), а затем — совершившиеся итоги (`turned`, `changed`)",
     "Потому что второе действие произошло в прошлом году",
     "Потому что в американском английском нельзя использовать Continuous дважды подряд"
    ],
    "answer": 1,
    "audio": "For years, I've been telling people stress makes you sick... Basically, I've turned stress into the enemy, but I've changed my mind.",
    "prompt": "(цитата Келли Макгонигал). Почему во второй части она переключается с Continuous на Simple?",
    "explain": "Present Perfect Continuous подчёркивает многолетний процесс, а Simple фиксирует готовый результат и принятое решение."
   },
   {
    "id": "b1-02-q07",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I've made",
     "I made",
     "I've been making",
     "I've been made"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Sam",
      "en": "Your hands are covered in flour!"
     },
     {
      "who": "Nina",
      "en": "Yeah, ___ bread. Actually, I've already baked two loaves!"
     },
     {
      "who": "Sam",
      "en": "Amazing, can I try one?"
     }
    ],
    "explain": "Мука на руках — видимый след процесса (`I've been making`), а конкретное количество во второй фразе уже стоит в Simple (`have baked two loaves`)."
   },
   {
    "id": "b1-02-q08",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have been falling — акцент на долгом, непрерывном процессе, который только что закончился",
     "have fallen — акцент на том, сколько раз он упал",
     "fell — действие не связано с настоящим моментом",
     "am falling — действие началось 30 минут назад"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "В цитате Локи *\"I ___ for thirty minutes!\"* почему звучит именно Continuous?",
    "explain": "Длительность процесса (`for thirty minutes`) вплоть до момента приземления передаётся через `have been falling`."
   },
   {
    "id": "b1-02-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос: «У тебя давно эта машина?»",
    "tiles": [
     "How long",
     "have",
     "you",
     "had",
     "this",
     "car?",
     "been",
     "having"
    ],
    "extra": 2,
    "answer": "How long have you had this car?",
    "explain": "`have` в значении владения — глагол состояния, поэтому используется Present Perfect Simple."
   },
   {
    "id": "b1-02-q10",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I've been losing my passport! What do I do?",
     "Have you ever been eating sushi?",
     "We've been having trouble with the Wi-Fi all morning",
     "He has been understanding French since childhood"
    ],
    "answer": 2,
    "prompt": "Какое предложение грамматически **правильное**?",
    "explain": "Выражение `have trouble` описывает процесс, а не владение, поэтому с `all morning` форма Continuous полностью естественна."
   }
  ],
  "summary": {
   "text": "Выбирай **Present Perfect Simple** (`have/has + V3`), когда важен итог, точное количество (`how many`, `three times`), однократное событие или глагол состояния (`know`, `have`, `believe`). Выбирай **Present Perfect Continuous** (`have/has been + V-ing`), когда важен сам процесс, его длительность (`how long`, `all day`) или видимый след в настоящем.",
   "example": {
    "en": "I've been reading this report all morning, and I've only finished two sections.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "For years, I've been telling people stress makes you sick... Basically, I've turned stress into the enemy, but I've changed my mind.",
     "src": "Келли Макгонигал, TED Talk *How to Make Stress Your Friend* (2013) ▶️ https://youtu.be/RcGyVTAoXEU?t=60",
     "ru": "«Годами я говорила людям, что стресс вызывает болезни... По сути, я превратила стресс во врага, но я передумала».",
     "why": "идеальный контраст в одной фразе — `I've been telling` (многолетний процесс) против `I've turned` и `I've changed` (завершённые итоги и принятое решение)."
    },
    {
     "en": "I have been falling for thirty minutes!",
     "src": "Локи, «Тор: Рагнарёк» (*Thor: Ragnarok*, 2017)",
     "ru": "«Я падал тридцать минут!»",
     "why": "`have been falling for thirty minutes` — акцент на мучительной длительности процесса, который только что оборвался."
    },
    {
     "en": "I have successfully privatized world peace.",
     "src": "Тони Старк, «Железный человек 2» (*Iron Man 2*, 2010)",
     "ru": "«Я успешно приватизировал мир во всём мире».",
     "why": "`have privatized` (Present Perfect Simple) — громкий фокус на свершившемся результате, без всякого интереса к процессу."
    }
   ],
   "dialogue": {
    "intro": "Офисная кухня. Катя и Макс пересеклись у кофемашины перед дедлайном.",
    "lines": [
     {
      "who": "Katya",
      "en": "You look wired. How many espressos **have you had** today?",
      "ru": "Ты выглядишь как на иголках. Сколько эспрессо ты сегодня выпил?"
     },
     {
      "who": "Max",
      "en": "Don't judge me. **I've had** four, and **I've been staring** at the same bug in our code since ten.",
      "ru": "Не осуждай меня. Я выпил четыре и пялюсь в один и тот же баг в нашем коде с десяти часов."
     },
     {
      "who": "Katya",
      "en": "Ouch. **Have you found** what's causing it yet?",
      "ru": "Ой. Ты уже нашёл, что его вызывает?"
     },
     {
      "who": "Max",
      "en": "Nope. **I've checked** three different modules and **I've rewritten** the login function twice, still nothing.",
      "ru": "Неа. Я проверил три разных модуля и дважды переписал функцию входа — всё ещё ничего."
     },
     {
      "who": "Katya",
      "en": "Wait — **have you been working** on the old branch by any chance?",
      "ru": "Погоди — а ты случайно не работаешь в старой ветке?"
     },
     {
      "who": "Max",
      "en": "No way. Let me look… Oh, come on! **I've been editing** the test version for three hours!",
      "ru": "Да не может быть. Дай гляну… Да ладно! Я три часа редактировал тестовую версию!"
     },
     {
      "who": "Katya",
      "en": "Well, look on the bright side: at least **you've practiced** your debugging skills.",
      "ru": "Ну, посмотри на это с хорошей стороны: по крайней мере, ты потренировал навыки отладки."
     },
     {
      "who": "Max",
      "en": "Not funny. How about you? **Have you finished** the pitch deck?",
      "ru": "Не смешно. А как у тебя? Ты закончила презентацию?"
     },
     {
      "who": "Katya",
      "en": "Almost! **I've been polishing** the final slides all morning, and **I've already sent** the draft to Alex.",
      "ru": "Почти! Я шлифовала последние слайды всё утро и уже отправила черновик Алексу."
     },
     {
      "who": "Max",
      "en": "Lucky you. I need a fifth espresso.",
      "ru": "Везёт тебе. Мне нужен пятый эспрессо."
     }
    ]
   },
   "monologue": {
    "intro": "История из подкаста о том, как автор пытался выработать привычку бегать.",
    "en": "So, **I've been trying** to become a \"morning runner\" for the past two months, and let's just say it's been humbling. **I've bought** expensive running shoes, **I've downloaded** three different tracking apps, and **I've watched** hours of technique videos on YouTube. Sounds impressive, right? Well, in reality, **I've only completed** six actual runs so far. Lately, **I've been waking** up at 6 a.m., looking out the window, seeing rain, and going straight back to bed. Still, **I've known** myself long enough to realize I shouldn't quit — even slow progress counts. **I've been feeling** way more energetic on the days I actually make it out the door!",
    "ru": "Итак, последние два месяца я пытаюсь стать «утренним бегуном», и, скажем так, это быстро сбивает спесь. Я купил дорогие кроссовки, скачал три разных приложения-трекера и посмотрел кучу часов видео про технику на YouTube. Звучит внушительно, правда? Ну, в реальности на данный момент я пробежал всего шесть полноценных тренировок. В последнее время я просыпаюсь в 6 утра, смотрю в окно, вижу дождь и сразу ложусь обратно. И всё же я знаю себя достаточно давно, чтобы понимать: бросать нельзя — даже медленный прогресс считается. В те дни, когда я реально выхожу за дверь, я чувствую себя гораздо энергичнее!"
   }
  }
 },
 {
  "id": "b1-03",
  "level": "B1",
  "title": "Past Perfect: «прошлое до прошлого»",
  "goal": "Рассказываю о том, что случилось раньше другого в прошлом",
  "match": [
   "Past Perfect",
   "had done",
   "предпрошедшее время",
   "прошлое до прошлого",
   "by the time",
   "already before",
   "Past Perfect: «прошлое до прошлого»"
  ],
  "tags": [
   "tenses",
   "past perfect"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это время нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь, что ты рассказываешь другу историю: *«Когда я прибежал на вокзал, поезд уже ушёл»*. В истории два события, и оба в прошлом. Но они произошли не одновременно и не по порядку! Сначала ушёл поезд (событие №1), и только потом прибежал ты (событие №2)."
   },
   {
    "type": "p",
    "text": "Если перевести это двумя Past Simple (*When I got to the station, the train left*), смысл сломается: получится, что ты прибежал, и поезд ушёл **после** твоего прихода — как будто он тебя дождался и уехал прямо перед носом. Чтобы чётко показать **«это случилось ещё раньше другого момента в прошлом»**, в английском есть **Past Perfect** — «прошлое в квадрате»."
   },
   {
    "type": "h",
    "text": "Механика: как это устроено"
   },
   {
    "type": "p",
    "text": "Хорошая новость: это одно из самых простых времён по форме. Здесь **нет** выбора между `have` и `has` — для абсолютно всех лиц (`I, you, he, she, it, we, they`) используется один-единственный вспомогательный глагол **had** + **V3** (третья форма / окончание `-ed`)."
   },
   {
    "type": "p",
    "text": "Подлежащее + had ('d) + V3"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "`Подлежащее + had ('d) + V3`",
      "The movie had already started."
     ],
     [
      "➖ Отрицание",
      "`Подлежащее + hadn't + V3`",
      "I hadn't seen him before that day."
     ],
     [
      "❓ Вопрос",
      "`Had + подлежащее + V3?`",
      "Had you met her before the party?"
     ],
     [
      "❓ Краткий ответ",
      "`Yes, I had. / No, I hadn't.`",
      "Yes, we had."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Осторожно с сокращением `'d`!** Оно умеет притворяться двумя разными словами:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`I'd finished` → `had` + **V3** (Past Perfect: *я уже закончил*);",
      "audio": "b1-03-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`I'd like / I'd go` → `would` + **голый глагол** (*я бы хотел / я бы пошёл*).",
      "audio": "b1-03-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Смотри на следующее слово — оно мгновенно выдаёт, кто прячется за `'d`."
   },
   {
    "type": "h",
    "text": "Главные сценарии и маркеры Past Perfect"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Событие №1 произошло до события №2 (явная хронология в прошлом)"
   },
   {
    "type": "p",
    "text": "Частые маркеры: **by the time** (к тому времени как), **already** (уже), **just** (только что), **before**, **by + момент в прошлом** (*by 10 p.m., by Friday*)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "By the time we arrived at the cafe, they had already closed the kitchen.",
      "ru": "К тому времени как мы пришли в кафе, они уже закрыли кухню.",
      "audio": "b1-03-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "When I opened the fridge, I realized someone had eaten my last slice of pizza.",
      "ru": "Когда я открыл холодильник, я понял, что кто-то съел мой последний кусок пиццы.",
      "audio": "b1-03-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She wasn't hungry because she'd just had lunch.",
      "ru": "Она не была голодна, потому что только что пообедала.",
      "audio": "b1-03-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "By midnight, we had finished packing all the suitcases.",
      "ru": "К полуночи мы уже закончили собирать все чемоданы.",
      "audio": "b1-03-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Причина состояния или события в прошлом (после `because`, `realized`, `noticed`, `found out`)"
   },
   {
    "type": "p",
    "text": "Очень частая модель в живой речи: ты называешь факт в прошлом (Past Simple), а потом объясняешь, что к нему привело раньше (Past Perfect)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I couldn't get into the apartment because I'd left my keys at work.",
      "ru": "Я не смог попасть в квартиру, потому что оставил ключи на работе.",
      "audio": "b1-03-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He failed the test because he hadn't studied at all.",
      "ru": "Он завалил тест, потому что вообще не готовился.",
      "audio": "b1-03-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She looked upset — I didn't know she'd lost her job. — *Она выглядела расстроенной",
      "ru": "я не знал, что она потеряла работу.*",
      "audio": "b1-03-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The street was empty; everyone had gone home.",
      "ru": "Улица была пустой; все разошлись по домам.",
      "audio": "b1-03-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. «Никогда раньше» и «первый раз» — про точку в прошлом (`never … before`, `It was the first time…`)"
   },
   {
    "type": "p",
    "text": "В настоящем мы говорим *I've never tried Thai food* (Present Perfect). Если сдвинуть эту же мысль в прошлое, Present Perfect превращается в Past Perfect!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Before our trip to Rome, I had never flown on a plane.",
      "ru": "До нашей поездки в Рим я никогда раньше не летал на самолёте.",
      "audio": "b1-03-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It was the first time she had driven a manual car.",
      "ru": "Это был первый раз, когда она вела машину на механике.",
      "audio": "b1-03-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He told me he'd never met anyone like her before.",
      "ru": "Он сказал мне, что никогда раньше не встречал никого похожего на неё.",
      "audio": "b1-03-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Had you ever been to London before you moved there?",
      "ru": "Ты когда-нибудь бывал в Лондоне до того, как переехал туда?",
      "audio": "b1-03-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: почему мы его забываем"
   },
   {
    "type": "p",
    "text": "В русском языке вообще нет «предпрошедшего» времени. Мы говорим: *«Я пришёл, а он уже ушёл»* — оба глагола в обычном прошедшем, а порядок действий подсказывают слова «уже», «раньше» или просто логика. Поэтому русскоязычные постоянно «сплющивают» английское прошлое до одного Past Simple."
   },
   {
    "type": "h",
    "text": "Когда Past Perfect НЕ нужен! (Важнейшее правило)"
   },
   {
    "type": "p",
    "text": "Не надо пихать `had + V3` перед каждым глаголом в прошлом!"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Если события идут строго по порядку** — используй цепочку Past Simple:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I woke up, made coffee, and checked my messages.*",
      "note": "Не надо *I had woken up…*",
      "good": true,
      "audio": "b1-03-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Если порядок и так очевиден из слов `before` или `after`** — носители в разговорной речи часто упрощают до Past Simple, особенно в американском английском:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*After he finished (или had finished) dinner, he went for a walk.*",
      "good": true,
      "audio": "b1-03-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She left (или had left) before I got there.*",
      "good": true,
      "audio": "b1-03-17.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (AmE vs BrE):** В академических тестах (например, B1 Preliminary) с `by the time` и `before` в «прошлом до прошлого» лучше уверенно ставить Past Perfect — это беспроигрышный вариант. В быстрой американской речи носители действительно часто опускают `had` там, где есть `after` или `before`, но **всегда** оставляют Past Perfect, когда без него меняется смысл (*When I arrived, they had left* ≠ *When I arrived, they left*)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "When I got to the cinema, the movie already started",
      "good": "**When I got to the cinema, the movie had already started.**",
      "why": "Фильм начался **до** твоего прихода; без `had` теряется предпрошедшее значение."
     },
     {
      "bad": "Yesterday I had woken up, had taken a shower, and had gone to work",
      "good": "**Yesterday I woke up, took a shower, and went to work.**",
      "why": "Для обычной цепочки действий по порядку Past Perfect не нужен; избыточный `had` звучит неестественно."
     },
     {
      "bad": "I didn't know he has left the company",
      "good": "**I didn't know he had left the company.**",
      "why": "Если главное действие в прошлом (`didn't know`), «ещё более раннее» действие идёт в Past Perfect, а не в Present Perfect."
     },
     {
      "bad": "By the time she had arrived, everyone left",
      "good": "**By the time she arrived, everyone had left.**",
      "why": "Типичная путаница: `had` ставится в ту часть, которая случилась **первой** (все ушли раньше, чем она пришла)."
     },
     {
      "bad": "He told me he didn't ever see snow before",
      "good": "**He told me he had never seen snow before.**",
      "why": "Опыт «никогда раньше до того момента в прошлом» требует Past Perfect (`had never + V3`)."
     },
     {
      "bad": "She had went home before I called",
      "good": "**She had gone home before I called.**",
      "why": "После `had` нужна именно третья форма глагола (`V3`: *gone, written, taken*), а не вторая (*went, wrote, took*)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-03-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Разницы нет, это синонимы",
     "В (A) Том ушёл после моего прихода (мы пересеклись); в (B) Том ушёл до моего прихода (я его не застал)",
     "В (A) Том ещё не ушёл; в (B) он только собирался уйти",
     "(A) — американский вариант, (B) — британский"
    ],
    "answer": 1,
    "prompt": "В чём разница между фразами (A) *When I arrived, Tom left* и (B) *When I arrived, Tom had left*?",
    "explain": "Past Simple показывает последовательность действий, а Past Perfect — действие, завершившееся до другого момента в прошлом."
   },
   {
    "id": "b1-03-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have left",
     "was leaving",
     "had left",
     "leave"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I couldn't pay for the groceries because I ___ my wallet at home.",
    "explain": "Кошелёк был забыт раньше того момента в прошлом, когда ты не смог расплатиться (`couldn't pay`)."
   },
   {
    "id": "b1-03-q03",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «К тому времени как мы пришли на вечеринку, торт уже съели».",
    "tiles": [
     "By the time",
     "we got",
     "to the party,",
     "they",
     "had already",
     "eaten",
     "the cake.",
     "have",
     "ate"
    ],
    "extra": 2,
    "answer": "By the time we got to the party, they had already eaten the cake.",
    "explain": "После `By the time` стоит Past Simple (`got`), а в главной части — более раннее событие в Past Perfect (`had already eaten`)."
   },
   {
    "id": "b1-03-q04",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "It was the first time I ever saw the ocean.",
    "answer": 7,
    "fixed": "It was the first time I had ever seen the ocean.",
    "explain": "Конструкция `It was the first time…` описывает опыт к моменту в прошлом и требует Past Perfect (`had + V3`)."
   },
   {
    "id": "b1-03-q05",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Она сказала, что никогда раньше не водила машину».",
    "answer": "She said she had never driven a car before.",
    "accept": [
     "She said she'd never driven a car before.",
     "She said that she had never driven before."
    ],
    "explain": "Опыт до момента в прошлом (`said`) с `never … before` строится в Past Perfect (`had never driven`)."
   },
   {
    "id": "b1-03-q06",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Чтобы показать, что прокрастинация случится в будущем",
     "Чтобы показать, что прокрастинация испортила их жизни ещё до того, как они написали письма",
     "Чтобы сделать предложение более вежливым",
     "Потому что после слова `what` всегда ставится `had`"
    ],
    "answer": 1,
    "audio": "These people were writing with intense frustration about what procrastination had done to their lives.",
    "prompt": "(цитата Тима Урбана). Зачем здесь форма `had done`?",
    "explain": "Past Perfect отсылает к последствиям, которые накопились раньше момента написания писем (`were writing`)."
   },
   {
    "id": "b1-03-q07",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "didn't eat",
     "haven't eaten",
     "had never eaten",
     "wasn't eating"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Did you enjoy the sushi place yesterday?"
     },
     {
      "who": "Dan",
      "en": "Honestly, I was nervous at first — I ___ raw fish before."
     },
     {
      "who": "Kate",
      "en": "And how was it?"
     },
     {
      "who": "Dan",
      "en": "Way better than I expected!"
     }
    ],
    "explain": "Дэн говорит об отсутствии опыта **до вчерашнего похода в ресторан** (точка в прошлом)."
   },
   {
    "id": "b1-03-q08",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "have never seen",
     "had never seen",
     "never saw",
     "was never seeing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Брене Браун *\"I ran into this unnamed thing that I didn't understand or ___\"* какой вариант стоит в оригинале?",
    "explain": "Опыт до момента столкновения в прошлом (`ran into`) передаётся через Past Perfect (`had never seen`)."
   },
   {
    "id": "b1-03-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос: «Вы уже встречались до той конференции?»",
    "tiles": [
     "Had",
     "you",
     "already",
     "met",
     "before",
     "that",
     "conference?",
     "Did",
     "meet"
    ],
    "extra": 2,
    "answer": "Had you already met before that conference?",
    "explain": "Вопрос в Past Perfect начинается с `Had + подлежащее + (already) + V3`."
   },
   {
    "id": "b1-03-q10",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I'd love to visit Tokyo someday",
     "She'd always help us when we were kids",
     "He didn't come because he'd already seen the film",
     "They'd rather stay home tonight"
    ],
    "answer": 2,
    "prompt": "В каком предложении `'d` — это сокращение от **had** (Past Perfect), а НЕ от *would*?",
    "explain": "После `'d` стоит третья форма глагола (`seen`), значит это `had seen` (Past Perfect), а в остальных вариантах — инфинитив после `would`."
   }
  ],
  "summary": {
   "text": "Используй **Past Perfect** (`had + V3`), когда в рассказе о прошлом нужно «отмотать плёнку назад» и показать, что одно действие случилось **раньше** другого. Главные подсказки — `by the time`, `already`, `before`, `never … before` и объяснение причины через `because` или `realized`. Не используй его для обычной цепочки событий по порядку.",
   "example": {
    "en": "When I opened the message, I realized I had sent it to the wrong chat.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "About six weeks into this research, I ran into this unnamed thing that I didn't understand or had never seen.",
     "src": "Брене Браун, TED Talk *The Power of Vulnerability* (2011) ▶️ https://youtu.be/iCvmsMzlF7o?t=260",
     "ru": "«Примерно через шесть недель этого исследования я наткнулась на нечто безымянное, чего я не понимала и никогда раньше не видела».",
     "why": "`ran into` (Past Simple — точка в прошлом) и `had never seen` (Past Perfect — опыт до этой точки в прошлом)."
    },
    {
     "en": "These people were writing with intense frustration about what procrastination had done to their lives.",
     "src": "Тим Урбан, TED Talk *Inside the Mind of a Master Procrastinator* (2016) ▶️ https://youtu.be/arj7oStGLkU?t=633",
     "ru": "«Эти люди с глубоким отчаянием писали о том, что прокрастинация сделала с их жизнями».",
     "why": "`had done` — прокрастинация разрушила их планы **до того**, как они сели писать эти письма."
    },
    {
     "en": "I realized that she had not just faked it till she made it, she had actually faked it till she became it.",
     "src": "Эми Кадди, TED Talk *Your Body Language May Shape Who You Are* (2012) ▶️ https://youtu.be/Ks-\\_Mh1QhMc?t=1160",
     "ru": "«Я поняла, что она не просто притворялась, пока не добилась успеха, — она реально притворялась, пока не стала такой».",
     "why": "классическая связка `I realized` (Past Simple) + `she had faked` (Past Perfect — то, что произошло до момента осознания)."
    }
   ],
   "dialogue": {
    "intro": "Аэропорт. Артём и Соня обсуждают, как чуть не сорвался его отпуск.",
    "lines": [
     {
      "who": "Sonya",
      "en": "So you actually made it to Lisbon! Wait — didn't you say your trip was a total disaster?",
      "ru": "Так ты всё-таки добрался до Лиссабона! Погоди — ты же говорил, что поездка была полной катастрофой?"
     },
     {
      "who": "Artem",
      "en": "Oh, the start definitely was. **By the time** I got to the airport, the check-in desk **had already closed**.",
      "ru": "О, начало точно было. К тому времени как я приехал в аэропорт, стойку регистрации уже закрыли."
     },
     {
      "who": "Sonya",
      "en": "No way! Why were you so late?",
      "ru": "Да ладно! Почему ты так опоздал?"
     },
     {
      "who": "Artem",
      "en": "Because I **had set** my alarm for 6 p.m. instead of 6 a.m. Classic me.",
      "ru": "Потому что я поставил будильник на 6 вечера вместо 6 утра. Весь я."
     },
     {
      "who": "Sonya",
      "en": "Oh no! So what did you do?",
      "ru": "О нет! И что ты сделал?"
     },
     {
      "who": "Artem",
      "en": "I ran to the airline counter, and luckily a flight attendant helped me rebook. I **had never felt** so stressed in my life!",
      "ru": "Побежал к стойке авиакомпании, и, к счастью, сотрудница помогла перебронировать билет. Я никогда в жизни так не нервничал!"
     },
     {
      "who": "Sonya",
      "en": "I bet. **Had you booked** your hotel non-refundable?",
      "ru": "Представляю. А ты бронировал отель по невозвратному тарифу?"
     },
     {
      "who": "Artem",
      "en": "Yep, and I **had also paid** for a surfing lesson on the first afternoon.",
      "ru": "Ага, и ещё я оплатил урок сёрфинга на первый же день."
     },
     {
      "who": "Sonya",
      "en": "Ugh, brutal. Did you lose the money?",
      "ru": "Ух, жёстко. Деньги сгорели?"
     },
     {
      "who": "Artem",
      "en": "Actually, no! When I messaged the surf school, they told me the instructor **had cancelled** the class anyway because of big waves.",
      "ru": "На самом деле нет! Когда я написал в школу сёрфинга, они сказали, что инструктор всё равно отменил занятие из-за больших волн."
     },
     {
      "who": "Sonya",
      "en": "Okay, that's insane luck. You definitely owe the universe a thank-you.",
      "ru": "Ладно, это какое-то безумное везение. Ты точно должен сказать вселенной спасибо."
     }
    ]
   },
   "monologue": {
    "intro": "Короткая история на встрече с друзьями про неожиданный переезд.",
    "en": "Last summer I went back to the small town where I grew up, and honestly, it felt strange. I **hadn't been** there for almost eight years. Almost everything **had changed**! The old cinema where my friends and I used to hang out **had closed**, and someone **had turned** it into a modern coworking space. Even our favorite bakery on the corner was gone — the owners **had retired** two years earlier. The funniest part happened at the park: I ran into my old math teacher, and at first I didn't recognize him because he **had grown** a huge beard. Still, it was nice to see how much life **had moved** on.",
    "ru": "Прошлым летом я съездил обратно в маленький городок, где вырос, и, честно говоря, ощущения были странные. Я не был там почти восемь лет. Изменилось почти всё! Старый кинотеатр, где мы с друзьями раньше тусовались, закрылся, и кто-то превратил его в современный коворкинг. Даже наша любимая пекарня на углу исчезла — владельцы ушли на пенсию двумя годами ранее. Самое смешное случилось в парке: я столкнулся со своим старым учителем математики и сначала его не узнал, потому что он отрастил огромную бороду. И всё же приятно было увидеть, как далеко шагнула жизнь."
   }
  }
 },
 {
  "id": "b1-04",
  "level": "B1",
  "title": "Narrative tenses: Past Simple + Past Continuous + Past Perfect в одной истории",
  "goal": "Строю историю на трёх прошедших временах сразу",
  "match": [
   "Narrative tenses",
   "времена для рассказов",
   "Past Simple Continuous Perfect вместе",
   "как рассказывать истории",
   "хронология в прошлом",
   "Narrative tenses: Past Simple + Past Continuous + Past Perfect в одной истории"
  ],
  "tags": [
   "tenses",
   "past simple",
   "past continuous",
   "past perfect",
   "storytelling"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Ты уже знаешь по отдельности **Past Simple** (A1), **Past Continuous** (A2) и **Past Perfect** (прошлый урок). Но в реальной жизни — когда ты рассказываешь другу про странный случай в отпуске, объясняешь боссу, как сорвалась поставка, или делишься историей на свидании — эти три времени работают **вместе**, как три инструмента в одном оркестре."
   },
   {
    "type": "p",
    "text": "Если рассказывать всю историю в одном Past Simple, она звучит как сухой полицейский протокол: *I walked. It rained. I saw Mark. He broke his phone.* Стоит подключить **Narrative tenses** (времена повествования), и картинка оживает: появляется атмосфера, фон, главные повороты сюжета и флешбэки."
   },
   {
    "type": "h",
    "text": "Механика: распределение ролей в «фильме»"
   },
   {
    "type": "p",
    "text": "Представь, что ты снимаешь короткометражку о том, что случилось вчера. У каждого времени — своя операторская роль:"
   },
   {
    "type": "p",
    "text": "Past Simple (V2) = Главный сюжет (что произошло шаг за шагом)"
   },
   {
    "type": "p",
    "text": "Past Continuous (was/were + V-ing) = Декорации и фоновый процесс (что тянулось в тот момент)"
   },
   {
    "type": "p",
    "text": "Past Perfect (had + V3) = Флешбэк (что случилось ещё до начала сцены)"
   },
   {
    "type": "table",
    "head": [
     "Время",
     "Роль в истории",
     "Вопрос",
     "Типичные связки"
    ],
    "rows": [
     [
      "**Past Simple**",
      "Основные события по порядку; короткое действие, которое прерывает фон",
      "*Что случилось дальше?*",
      "`then`, `suddenly`, `when`, `after that`, `finally`"
     ],
     [
      "**Past Continuous**",
      "Описание сцены (погода, люди вокруг); длительный процесс, который прервали",
      "*Что происходило на фоне?*",
      "`while`, `as`, `at that moment`, `all evening`"
     ],
     [
      "**Past Perfect**",
      "Предыстория, флешбэк, причина из более раннего прошлого",
      "*Что случилось до этого?*",
      "`because`, `by the time`, `already`, `earlier`, `never before`"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Как три времени стыкуются в одном предложении"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Связка 1: Фон (`Past Continuous`) + Внезапное событие (`Past Simple`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I was walking to the subway when it suddenly started pouring.",
      "ru": "Я шёл к метро, когда вдруг хлынул ливень.",
      "audio": "b1-04-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "While we were having dinner, the lights went out.",
      "ru": "Пока мы ужинали, погас свет.",
      "audio": "b1-04-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He dropped his phone while he was getting off the bus.",
      "ru": "Он уронил телефон, когда выходил из автобуса.",
      "audio": "b1-04-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Связка 2: Два параллельных фоновых процесса (`Past Continuous` + `Past Continuous`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "While I was cooking pasta, she was telling me about her day.",
      "ru": "Пока я варил пасту, она рассказывала мне о своём дне.",
      "audio": "b1-04-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The sun was setting and people were sitting on the beach.",
      "ru": "Садилось солнце, и люди сидели на пляже.",
      "audio": "b1-04-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Связка 3: Основное событие (`Past Simple`) + Флешбэк (`Past Perfect`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We got to the hotel late, and they told us they'd given our room to someone else.",
      "ru": "Мы приехали в отель поздно, и нам сказали, что наш номер отдали кому-то другому.",
      "audio": "b1-04-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I was really nervous because I had never spoken in front of a crowd before.",
      "ru": "Я очень нервничал, потому что никогда раньше не выступал перед толпой.",
      "audio": "b1-04-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Связка 4: Все три времени в одной сцене (высший пилотаж B1!)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "When I woke up, the sun was shining, and my roommate had already made coffee.",
      "ru": "Когда я проснулся (сюжет), светило солнце (фон), а сосед уже сварил кофе (до пробуждения).",
      "audio": "b1-04-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I was standing at the checkout when I realized I'd forgotten my card at home.",
      "ru": "Я стоял на кассе (фон), когда понял (событие), что забыл карту дома (раньше).",
      "audio": "b1-04-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She was smiling as she opened the letter, because she'd passed the exam.",
      "ru": "Она улыбалась (фон), открывая письмо (событие), потому что сдала экзамен (причина раньше).",
      "audio": "b1-04-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The crowd was cheering loudly, even though the band hadn't come on stage yet.",
      "ru": "Толпа громко шумела (фон), хотя группа ещё не вышла на сцену (к тому моменту).",
      "audio": "b1-04-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "As we were driving back, we noticed that someone had left a backpack in the trunk.",
      "ru": "Когда мы ехали обратно (фон), мы заметили (событие), что кто-то оставил рюкзак в багажнике (раньше).",
      "audio": "b1-04-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: главная ловушка «когда»"
   },
   {
    "type": "p",
    "text": "В русском слове **«когда»** спрятаны два разных союза, а в английском важно не перепутать `when` и `while`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`while`** («пока / в то время как») тяготеет к **длинному процессу** (`Past Continuous`): *While I was driving…*",
      "audio": "b1-04-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`when`** («когда») универсален, но чаще вводит **короткое событие** (`Past Simple`): *…when a deer jumped onto the road.*",
      "audio": "b1-04-14.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "И вторая русская привычка — рассказывать всё в настоящем времени (*«Иду я вчера по улице, вдруг вижу…»*). В английском так тоже иногда шутят в стендапе, но на уровне B1 твоя базовая опора для любых историй — чёткая тройка прошедших времён."
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Анонс на будущее (B2) — Past Perfect Continuous:** Иногда в речи носителей ты услышишь четвёртого игрока: `had been + V-ing` (*I was tired because I'd been driving for six hours* — длительный процесс до момента в прошлом). На B1 от тебя не требуется свободно строить его самому, но полезно узнавать на слух: он работает точно так же, как Present Perfect Continuous, только сдвинутый в прошлое."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Не перегружай историю!** Хороший рассказчик не лепит Past Perfect в каждую строчку. Задал фон в начале абзаца (`It was raining, people were rushing home`), дал 3–4 шага сюжета в Past Simple (`I turned the corner, saw a dog, stopped`), и только там, где нужен реальный флешбэк, вставил `had + V3` (`Someone had tied it to a bench`)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I walked home when I was seeing an old friend",
      "good": "**I was walking home when I saw an old friend.**",
      "why": "Поменялись местами фон и событие: длинная прогулка — Continuous, внезапная встреча — Simple."
     },
     {
      "bad": "While I was cooking, my phone was ringing",
      "good": "**While I was cooking, my phone rang.**",
      "why": "Звонок телефона прервал готовку, это короткое сюжетное действие (Past Simple), а не параллельный фон."
     },
     {
      "bad": "When I got home, I saw someone broke my window",
      "good": "**When I got home, I saw someone had broken my window.**",
      "why": "Окно разбили **до** твоего возвращения; без Past Perfect нарушается хронология."
     },
     {
      "bad": "While I had waited for the taxi, it started to rain",
      "good": "**While I was waiting for the taxi, it started to rain.**",
      "why": "После `while` для фонового процесса нужен Past Continuous, а не Past Perfect."
     },
     {
      "bad": "He was knowing the answer, so he raised his hand",
      "good": "**He knew the answer, so he raised his hand.**",
      "why": "Даже в роли «фона» стативные глаголы (`know, want, believe`) не ставятся в Past Continuous."
     },
     {
      "bad": "When we arrived, the concert already began",
      "good": "**When we arrived, the concert had already begun.**",
      "why": "Событие №1 (концерт начался) + `already` требует `had + V3` (`begun`, а не `began`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-04-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Past Simple + Past Continuous + Past Simple",
     "Past Continuous + Past Simple + Past Perfect",
     "Past Perfect + Past Continuous + Past Simple",
     "Past Continuous + Past Perfect + Past Continuous"
    ],
    "answer": 1,
    "prompt": "Какая комбинация времён правильно описывает сцену: «Я ехал на работу (фон), когда понял (событие), что забыл ноутбук дома (раньше)»?",
    "explain": "Фон = `was driving`, внезапное осознание = `realized`, более раннее действие = `had left`."
   },
   {
    "id": "b1-04-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "sang",
     "had sung",
     "were singing",
     "have been singing"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "It was a gorgeous morning. The birds ___ and the sun was shining when we left the cabin.",
    "explain": "Описание фоновой атмосферы в начале сцены строится в Past Continuous (`were singing` параллельно с `was shining`)."
   },
   {
    "id": "b1-04-q03",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «Когда я открыл дверь, я увидел, что кот разбил вазу».",
    "tiles": [
     "When",
     "I opened",
     "the door,",
     "I saw",
     "the cat",
     "had broken",
     "the vase.",
     "was breaking",
     "has broken"
    ],
    "extra": 2,
    "answer": "When I opened the door, I saw the cat had broken the vase.",
    "explain": "`opened` и `saw` — цепочка событий (Past Simple), а разбитая ранее ваза — флешбэк (Past Perfect)."
   },
   {
    "id": "b1-04-q04",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «I was having a shower when someone was knocking on the front door.»",
    "answer": "I was having a shower when someone knocked on the front door.",
    "accept": [],
    "explain": "Стук в дверь прервал длительный процесс (`was having a shower`), поэтому для него нужен Past Simple.",
    "wasFix": true
   },
   {
    "id": "b1-04-q05",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Пока я готовил ужин, она уже накрыла на стол». (Допустимы варианты с *set the table*.)",
    "answer": "While I was cooking dinner, she had already set the table.",
    "accept": [
     "While I was making dinner, she'd already set the table."
    ],
    "explain": "`was cooking` — длительный фон после `while`, `had already set` — завершённое действие с `already` в прошлом."
   },
   {
    "id": "b1-04-q06",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Потому что `be` нельзя использовать в значении действия",
     "Потому что `where I was` — это факт/местоположение (состояние), а `what I was doing` — процесс в тот момент",
     "Потому что первое событие произошло раньше второго",
     "Потому что `exactly` требует Past Simple"
    ],
    "answer": 1,
    "audio": "I remember exactly where I was and what I was doing that day.",
    "prompt": "(цитата Мэтта Каттса). Почему первое глагольное сказуемое стоит в Past Simple (`was`), а второе — в Past Continuous (`was doing`)?",
    "explain": "`be` (находиться где-то) — стативный глагол, он идёт в Past Simple, а действие в процессе — в Past Continuous."
   },
   {
    "id": "b1-04-q07",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "ran",
     "had run",
     "was running",
     "have been running"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Alex",
      "en": "Why did you miss the bus this morning?"
     },
     {
      "who": "Ben",
      "en": "I ___ out the door when I realized I hadn't locked the back window."
     },
     {
      "who": "Alex",
      "en": "Classic!"
     }
    ],
    "explain": "`was running` задаёт процесс в момент, когда его прервало осознание (`realized`), а флешбэк уже дан в `hadn't locked`."
   },
   {
    "id": "b1-04-q08",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "was hearing",
     "heard",
     "had heard",
     "have heard"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате Брене Браун *\"They didn't talk about vulnerability being excruciating, as I ___ earlier in the shame interviewing\"* какое время использовано для ссылки на более ранний этап исследования?",
    "explain": "Слово `earlier` в рассказе о прошлом отсылает к «прошлому до прошлого» — Past Perfect (`had heard`)."
   },
   {
    "id": "b1-04-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «Шёл дождь, и мы опоздали, потому что трамвай сломался».",
    "tiles": [
     "It",
     "was raining,",
     "and",
     "we were late",
     "because",
     "the tram",
     "had broken down.",
     "broke down.",
     "rained,"
    ],
    "extra": 2,
    "answer": "It was raining, and we were late because the tram had broken down.",
    "explain": "`was raining` (фон погоды), `were late` (факт сюжета), `had broken down` (причина, случившаяся раньше)."
   },
   {
    "id": "b1-04-q10",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "While I read a book, the phone had rung",
     "I was waking up, brushed my teeth, and had left",
     "We were sitting in the cafe when Mark called to say he had missed his flight",
     "She didn't want to eat because she was already having dinner"
    ],
    "answer": 2,
    "prompt": "В каком предложении **все времена** в истории выбраны грамматически верно?",
    "explain": "Фон (`were sitting`) + прерывающее событие (`called`) + более раннее событие (`had missed`) выстроены идеально."
   }
  ],
  "summary": {
   "text": "В рассказе о прошлом у каждого времени своя роль: **Past Continuous** рисует фон и длительный процесс, **Past Simple** двигает сюжет и вводит внезапные события, а **Past Perfect** делает флешбэк к тому, что случилось ещё раньше. Не ставь стативные глаголы в Continuous и не перегружай простой список действий лишними `had`.",
   "example": {
    "en": "I was standing at the gate when I realized I had left my passport in the taxi.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "She sat on her hands for 20 minutes while this man talked to her mother about all the problems Gillian was having at school.",
     "src": "Сэр Кен Робинсон, TED Talk *Do schools kill creativity?* (2006) ▶️ https://youtu.be/iG9CE55wbtY?t=977",
     "ru": "«Она двадцать минут сидела, поджав под себя руки, пока этот мужчина говорил с её мамой обо всех проблемах, которые были у Джиллиан в школе».",
     "why": "живое сочетание `sat / talked` (сюжетная линия сцены в Past Simple) и `was having` (длившийся в тот период фоновый процесс в Past Continuous)."
    },
    {
     "en": "I remember exactly where I was and what I was doing that day.",
     "src": "Мэтт Каттс, TED Talk *Try something new for 30 days* (2011) ▶️ https://youtu.be/JnfBXjWm7hc?t=57",
     "ru": "«Я точно помню, где я был и что я делал в тот день».",
     "why": "`was` (факт/состояние в Past Simple) + `was doing` (процесс в конкретный момент прошлого — Past Continuous)."
    },
    {
     "en": "They didn't talk about vulnerability being excruciating, as I had heard earlier in the shame interviewing.",
     "src": "Брене Браун, TED Talk *The Power of Vulnerability* (2011) ▶️ https://youtu.be/iCvmsMzlF7o?t=606",
     "ru": "«Они не говорили об уязвимости как о чём-то мучительном, как я слышала раньше в интервью о стыде».",
     "why": "`didn't talk` (основная линия исследования — Past Simple) + `had heard earlier` (флешбэк к более раннему этапу — Past Perfect)."
    }
   ],
   "dialogue": {
    "intro": "Оля и Кирилл сидят в кофейне. Кирилл рассказывает про вчерашний конфуз на собеседовании.",
    "lines": [
     {
      "who": "Olya",
      "en": "Come on, tell me! How did the interview go yesterday?",
      "ru": "Давай, рассказывай! Как прошло вчерашнее собеседование?"
     },
     {
      "who": "Kirill",
      "en": "Honestly? It started like a comedy movie. I **was walking** to their office when it suddenly **started** hailing.",
      "ru": "Честно? Началось как комедия. Я шёл к ним в офис, когда вдруг пошёл град."
     },
     {
      "who": "Olya",
      "en": "Wait, hail in May?",
      "ru": "Погоди, град в мае?"
     },
     {
      "who": "Kirill",
      "en": "Yep! And of course I **had left** my umbrella at home because the weather app **had promised** sunshine.",
      "ru": "Ага! И, конечно же, я оставил зонт дома, потому что приложение с погодой пообещало солнце."
     },
     {
      "who": "Olya",
      "en": "Oh no, so you showed up drenched?",
      "ru": "О нет, ты явился насквозь мокрым?"
     },
     {
      "who": "Kirill",
      "en": "Completely soaked. While I **was waiting** in the lobby, I **tried** to dry my shirt under the bathroom hand dryer.",
      "ru": "Абсолютно промокшим. Пока я ждал в холле, я попытался высушить рубашку под сушилкой для рук в туалете."
     },
     {
      "who": "Olya",
      "en": "Please tell me the hiring manager didn't walk in!",
      "ru": "Скажи мне, что в этот момент не зашёл эйчар!"
     },
     {
      "who": "Kirill",
      "en": "Worse! The CEO **walked** in right as I **was holding** my shirt up to the wall.",
      "ru": "Хуже! Зашёл сам гендиректор ровно в тот момент, когда я прижимал рубашку к стене."
     },
     {
      "who": "Olya",
      "en": "No! What did he say?",
      "ru": "Не может быть! Что он сказал?"
     },
     {
      "who": "Kirill",
      "en": "He just **laughed**! Turns out he **had gotten** caught in the exact same storm ten minutes earlier.",
      "ru": "Он просто рассмеялся! Оказалось, он попал под точно такой же ливень десятью минутами ранее."
     },
     {
      "who": "Olya",
      "en": "Well, that definitely broke the ice. Did you get the job?",
      "ru": "Ну, это точно разрядило обстановку. Тебя взяли?"
     },
     {
      "who": "Kirill",
      "en": "Still waiting, but he actually **asked** me to come back for the final round!",
      "ru": "Ещё жду, но он позвал меня на финальный этап!"
     }
    ]
   },
   "monologue": {
    "intro": "История из голосового сообщения другу о странной находке в поезде.",
    "en": "You won't believe what happened on the night train to Saint Petersburg. It was around midnight, and most passengers **were already sleeping**. I **was listening** to a podcast and **looking** out the window when the train suddenly **stopped** in the middle of nowhere. Nobody **knew** what **had happened**. A few minutes later, the conductor **came** through the car and **explained** that a huge tree **had fallen** onto the tracks ahead of us. While the crew **was clearing** the line, everyone in our compartment **woke** up and **started** chatting. One guy **had brought** a thermos of tea and homemade pies, so we basically **had** a midnight picnic. We **arrived** two hours late, but honestly, it was the best train ride I'd had in years!",
    "ru": "Не поверишь, что случилось в ночном поезде в Питер. Была примерно полночь, и большинство пассажиров уже спали. Я слушал подкаст и смотрел в окно, как вдруг поезд резко остановился посреди ничего. Никто не знал, что произошло. Через пару минут по вагону прошла проводница и объяснила, что на пути перед нами упало огромное дерево. Пока бригада расчищала дорогу, все в нашем купе проснулись и разговорились. Один парень взял с собой термос чая и домашние пирожки, так что мы устроили настоящий полуночный пикник. Мы приехали на два часа позже, но, честно, это была лучшая поездка на поезде за много лет!"
   }
  }
 },
 {
  "id": "b1-05",
  "level": "B1",
  "title": "Прошлые привычки и адаптация: used to, would, be used to, get used to",
  "goal": "Различаю used to, would, be used to и get used to",
  "match": [
   "used to и would",
   "be used to",
   "get used to",
   "прошлые привычки",
   "привык и привыкаю",
   "used to vs be used to",
   "Прошлые привычки и адаптация: used to, would, be used to, get used to"
  ],
  "tags": [
   "past habits",
   "used to",
   "would",
   "gerund/infinitive"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A2 ты уже познакомился с `used to` — «раньше делал, а теперь нет» (*I used to smoke*). На уровне B1 вокруг этого выражения собирается целая семья из **четырёх** внешне похожих конструкций, которые постоянно путают даже те, кто учит язык годами:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**used to + V1**",
      "ru": "прошлое (привычки И состояния);",
      "audio": "b1-05-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**would + V1**",
      "ru": "прошлое (ТОЛЬКО повторяющиеся действия, ностальгия);",
      "audio": "b1-05-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**be used to + V-ing / сущ.**",
      "ru": "«я уже привык к этому» (настоящее/прошлое/будущее);",
      "audio": "b1-05-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**get used to + V-ing / сущ.**",
      "ru": "«я в процессе привыкания» (адаптация).",
      "audio": "b1-05-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Выглядит страшно ровно три минуты — пока не увидишь, что в первых двух `used` — это **глагол про прошлое**, а во вторых двух `used` — это вообще **прилагательное** («привычный к чему-то»), поэтому слово `to` там — предлог, после которого идёт существительное или `-ing`!"
   },
   {
    "type": "h",
    "text": "Механика: две разные семьи"
   },
   {
    "type": "p",
    "text": "Семья 1 (ПРОШЛОЕ): used to + V1  |  would + V1"
   },
   {
    "type": "p",
    "text": "Семья 2 (ПРИВЫКАНИЕ): be used to + V-ing / noun  |  get used to + V-ing / noun"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Смысл",
     "Что стоит после?",
     "Работает со стативными глаголами? (`be, live, have, like`)"
    ],
    "rows": [
     [
      "**used to**",
      "Раньше было / делал (сейчас нет)",
      "Голый глагол (`V1`)",
      "✅ Да (*I used to live in Perm*)"
     ],
     [
      "**would**",
      "Бывало, делал (повторяющиеся действия в прошлом)",
      "Голый глагол (`V1`)",
      "❌ Нет! (❌ *I would live in Perm*)"
     ],
     [
      "**be used to**",
      "Уже привык, для меня это норма",
      "Существительное / местоимение / **V-ing**",
      "(Это состояние само по себе)"
     ],
     [
      "**get used to**",
      "Привыкаю / привык / привыкну (процесс)",
      "Существительное / местоимение / **V-ing**",
      "(Это процесс адаптации)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем обе семьи в деталях"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `used to` vs `would` (ностальгия и прошлые привычки)"
   },
   {
    "type": "p",
    "text": "Оба рассказывают о прошлом, которого больше нет. Но у `would` есть два строгих ограничения:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Только действия**, никаких состояний (`be`, `live`, `have`, `love`, `know` — запрещены с `would`!)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Нужен контекст прошлого** (`When I was a kid…`, `Every summer…`, `Back in college…`). Нельзя просто начать разговор с *I would play football* — собеседник подумает, что это условное «я бы поиграл». Обычно рассказ открывают через `used to` или `When I was…`, а дальше красиво продолжают через `would`:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "When I was a kid, we used to live near a forest. Every Sunday my dad would wake us up early and we'd go picking mushrooms.",
      "ru": "Когда я был ребёнком, мы жили рядом с лесом. Каждое воскресенье папа будил нас пораньше, и мы ходили за грибами.",
      "audio": "b1-05-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I used to have long hair in high school.",
      "ru": "*В старшей школе у меня были длинные волосы.* (Состояние → только `used to`, ❌ *I would have*.)",
      "audio": "b1-05-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She didn't use to drink coffee, and now she can't live without it.",
      "ru": "Раньше она не пила кофе, а теперь жить без него не может.",
      "audio": "b1-05-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "In college, he would stay up until 3 a.m. playing video games.",
      "ru": "В колледже он, бывало, сидел до трёх ночи за видеоиграми.",
      "audio": "b1-05-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Напоминание из A2: в отрицании и вопросе у `used to` пропадает буква **-d**, потому что её забирает `did`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ `I used to play` / ➖ `I didn't use to play` / ❓ `Did you use to play?`",
      "audio": "b1-05-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `be used to` (уже привык — это моя норма) vs `get used to` (привыкаю — процесс)"
   },
   {
    "type": "p",
    "text": "Здесь **глагол `be` или `get` можно менять по любым временам** (настоящее, прошедшее, будущее, модальные), а `used to` остаётся замороженным!"
   },
   {
    "type": "table",
    "head": [
     "Форма",
     "Пример с `be used to` (состояние)",
     "Пример с `get used to` (процесс)"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "I'm used to waking up at 6 a.m.",
      "I'm getting used to waking up early."
     ],
     [
      "➖ Отрицание",
      "She isn't used to spicy food.",
      "He can't get used to the cold weather."
     ],
     [
      "❓ Вопрос",
      "Are you used to driving on the left?",
      "Did you get used to working from home?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Ещё живые примеры:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't worry about the noise — I'm used to it. — *Не переживай из-за шума",
      "ru": "я к нему привык.*",
      "audio": "b1-05-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Moving to Berlin was tough at first, but I slowly got used to speaking German every day.",
      "ru": "Переезд в Берлин сначала дался тяжело, но я постепенно привык говорить по-немецки каждый день.",
      "audio": "b1-05-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You'll get used to the new keyboard in a couple of days.",
      "ru": "Ты привыкнешь к новой клавиатуре за пару дней.",
      "audio": "b1-05-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm not used to being treated like a VIP!",
      "ru": "Я не привык, чтобы со мной обращались как с VIP!",
      "audio": "b1-05-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "After a year in London, she was finally used to the rain.",
      "ru": "Спустя год в Лондоне она наконец привыкла к дождю.",
      "audio": "b1-05-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It took me a month to get used to sleeping on a firm mattress.",
      "ru": "Мне понадобился месяц, чтобы привыкнуть спать на жёстком матрасе.",
      "audio": "b1-05-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They are used to working under tight deadlines.",
      "ru": "Они привыкли работать в жёстких дедлайнах.",
      "audio": "b1-05-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'll never get used to how early shops close here!",
      "ru": "Я никогда не привыкну к тому, как рано здесь закрываются магазины!",
      "audio": "b1-05-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: ловушка слова «привык»"
   },
   {
    "type": "p",
    "text": "В русском глагол **«привык»** — в прошедшем времени, даже когда речь про сейчас (*«Я привык вставать рано»*). Из-за этого русскоязычные автоматически переводят его как *I used to wake up early* ❌! А для англичанина *I used to wake up early* означает прямо противоположное: **«раньше я вставал рано, а теперь сплю до обеда»**!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Я привык вставать рано» (сейчас это моя норма) = **I'm used to waking up early.**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Раньше я вставал рано (а сейчас нет)» = **I used to wake up early.**"
    ]
   },
   {
    "type": "p",
    "text": "Разница — всего два крошечных элемента (`'m` и `-ing`), а смысл переворачивается на 180 градусов!"
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`be accustomed to` и произношение):** В разговорной речи `used to` произносится с глухим `/s/`: */ˈjuːst tə/*, а не */juːzd/* (как в глаголе *I used a knife*). Это касается обеих семей."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`would` не используют для отрицания прошлых привычек** так же свободно, как `didn't use to`. Если хочешь сказать «раньше не делал», почти всегда выбирай `didn't use to` (*I didn't use to like olives*, а не *I wouldn't like olives*)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Если действие произошло ОДИН раз** в прошлом (*Last week I went to Rome*), нельзя использовать ни `used to`, ни `would` — только Past Simple!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I am used to wake up early",
      "good": "**I am used to waking up early.**",
      "why": "После `be used to` и `get used to` слово `to` — предлог, поэтому глагол обязан быть с `-ing`!"
     },
     {
      "bad": "When I was a child, I would live in a small village",
      "good": "**When I was a child, I used to live in a small village.**",
      "why": "`live` — состояние, с состояниями `would` не работает, только `used to`."
     },
     {
      "bad": "I used to drive in heavy traffic, so I'm not scared",
      "good": "**I'm used to driving in heavy traffic, so I'm not scared.**",
      "why": "Классическая калька с русского «я привык водить»: `I used to drive` значит «раньше водил, а сейчас бросил»!"
     },
     {
      "bad": "Did you used to play tennis at school?",
      "good": "**Did you use to play tennis at school?**",
      "why": "В вопросе и отрицании с `did` буква `-d` у `use` исчезает."
     },
     {
      "bad": "Last summer I used to visit Italy once",
      "good": "**Last summer I visited Italy once.**",
      "why": "Для разового события в прошлом `used to` и `would` не годятся — только Past Simple."
     },
     {
      "bad": "She is getting used to live alone",
      "good": "**She is getting used to living alone.**",
      "why": "После `get used to`, как и после `be used to`, нужен герундий (`V-ing`) или существительное."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-05-q01",
    "type": "choice",
    "tag": "past habits",
    "options": [
     "Раньше я работал по ночам, но уволился",
     "Я привык работать по ночам, для меня это сейчас нормально",
     "Я только начинаю привыкать к ночным сменам",
     "Я планирую работать по ночам в следующем месяце"
    ],
    "answer": 1,
    "prompt": "Что означает предложение *\"I'm used to working nights\"*?",
    "explain": "`be used to + V-ing` выражает уже сформированную привычку / норму в настоящем."
   },
   {
    "id": "b1-05-q02",
    "type": "fill",
    "tag": "past habits",
    "options": [
     "used to",
     "be use to",
     "get used to",
     "would"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Moving to another country is hard, but you'll soon ___ a new routine.",
    "explain": "После `will` нужен процесс адаптации («привыкнешь») — `get used to` + существительное."
   },
   {
    "id": "b1-05-q03",
    "type": "build",
    "tag": "past habits",
    "prompt": "Собери предложение: «Я не привык пить кофе без сахара».",
    "tiles": [
     "I",
     "am not",
     "used to",
     "drinking",
     "coffee",
     "without",
     "sugar.",
     "drink",
     "didn't"
    ],
    "extra": 2,
    "answer": "I am not used to drinking coffee without sugar.",
    "explain": "`be not used to + V-ing` описывает отсутствие привычки в настоящем."
   },
   {
    "id": "b1-05-q04",
    "type": "fix",
    "tag": "past habits",
    "prompt": "Найди ошибку",
    "text": "When we were kids, we would have a huge dog named Rex.",
    "answer": 5,
    "fixed": "When we were kids, we used to have a huge dog named Rex.",
    "explain": "Владение собакой (`have`) — это состояние, а не повторяющееся действие, поэтому `would` использовать нельзя."
   },
   {
    "id": "b1-05-q05",
    "type": "type",
    "tag": "past habits",
    "prompt": "Переведи на английский: «Раньше она не любила брокколи».",
    "answer": "She didn't use to like broccoli.",
    "accept": [
     "She did not use to like broccoli."
    ],
    "explain": "Прошлое состояние в отрицании передаётся через `didn't use to + V1` (без `-d` у `use`)."
   },
   {
    "id": "b1-05-q06",
    "type": "listen",
    "tag": "past habits",
    "options": [
     "Да, смысл останется точно таким же",
     "Нет, потому что `be` описывает состояние/должность в прошлом, а `would` работает только с повторяющимися действиями",
     "Да, но только в американском английском",
     "Нет, потому что `would` нельзя использовать с местоимением `I`"
    ],
    "answer": 1,
    "audio": "I used to be on the board of the Royal Ballet in England.",
    "prompt": "(цитата сэра Кена Робинсона). Можно ли заменить здесь `used to` на `would`?",
    "explain": "Со стативными глаголами (`be, have, live, know`) используется только `used to`."
   },
   {
    "id": "b1-05-q07",
    "type": "dialog",
    "tag": "past habits",
    "options": [
     "used to wake",
     "getting used to wake",
     "getting used to waking",
     "use to waking"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Leo",
      "en": "How's the new job going?"
     },
     {
      "who": "Maya",
      "en": "Great, though I'm still ___ up at 7 a.m. every day."
     },
     {
      "who": "Leo",
      "en": "Give it two weeks, it gets easier!"
     }
    ],
    "explain": "Процесс привыкания прямо сейчас — `am getting used to` + герундий `waking`."
   },
   {
    "id": "b1-05-q08",
    "type": "fill",
    "tag": "past habits",
    "options": [
     "are used to",
     "would",
     "got used to",
     "did use to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Саймона Синека *\"Every time the Wright brothers went out, they ___ have to take five sets of parts\"* какое слово передаёт регулярное действие в прошлом?",
    "explain": "При заданном контексте повторяемости (`Every time… went out`) `would + V1` описывает регулярное действие в прошлом."
   },
   {
    "id": "b1-05-q09",
    "type": "build",
    "tag": "past habits",
    "prompt": "Собери вопрос: «Ты привык водить в этом городе?»",
    "tiles": [
     "Are",
     "you",
     "used to",
     "driving",
     "in",
     "this",
     "city?",
     "Did",
     "drive"
    ],
    "extra": 2,
    "answer": "Are you used to driving in this city?",
    "explain": "Вопрос о том, привык ли человек сейчас, строится как `Are you used to + V-ing`."
   },
   {
    "id": "b1-05-q10",
    "type": "choice",
    "tag": "past habits",
    "options": [
     "I didn't used to like jazz",
     "She is used to live in a big city",
     "Last year I would go to Paris for a weekend",
     "When I lived by the sea, I would swim every morning before work"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "Задан прошлый контекст (`When I lived`), а `swim every morning` — повторяющееся действие, так что `would` здесь идеален."
   }
  ],
  "summary": {
   "text": "Не путай две семьи: **`used to + V1`** (прошлые привычки и состояния) и **`would + V1`** (только повторяющиеся действия в прошлом) рассказывают о том, что закончилось. А **`be used to + V-ing/сущ.`** («уже привык») и **`get used to + V-ing/сущ.`** («привыкаю») описывают адаптацию в любом времени.",
   "example": {
    "en": "I used to hate running, but now I'm completely used to jogging every morning.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Actually, the paper would come along, and then I would kind of do this, and that would happen every single paper.",
     "src": "Тим Урбан, TED Talk *Inside the Mind of a Master Procrastinator* (2016) ▶️ https://youtu.be/arj7oStGLkU?t=43",
     "ru": "«На самом деле, подходила сдача работы, и тогда я, бывало, делал вот так, и это случалось с каждой работой».",
     "why": "классический `would` для повторяющегося сценария в прошлом (контекст уже задан раньше — *in college*)."
    },
    {
     "en": "Every time the Wright brothers went out, they would have to take five sets of parts, because that's how many times they would crash.",
     "src": "Саймон Синек, TED Talk *How Great Leaders Inspire Action* (2010) ▶️ https://youtu.be/qp0HIF3SfI4?t=613",
     "ru": "«Каждый раз, когда братья Райт выходили на испытания, им приходилось брать пять комплектов запчастей, потому что именно столько раз они разбивались».",
     "why": "`they would have to take` и `they would crash` — регулярные повторяющиеся действия в прошлом в контексте *Every time they went out*."
    },
    {
     "en": "I used to be on the board of the Royal Ballet in England.",
     "src": "Сэр Кен Робинсон, TED Talk *Do schools kill creativity?* (2006) ▶️ https://youtu.be/iG9CE55wbtY?t=930",
     "ru": "«Раньше я входил в совет директоров Королевского балета в Англии».",
     "why": "`used to be` — прошлое состояние/должность (сюда `would` поставить нельзя!)."
    }
   ],
   "dialogue": {
    "intro": "Нина переехала в новый город и созванивается по видео со старым другом Сашей.",
    "lines": [
     {
      "who": "Sasha",
      "en": "So, how's life in Valencia? **Are you getting used to** the heat yet?",
      "ru": "Ну как там жизнь в Валенсии? Уже привыкаешь к жаре?"
     },
     {
      "who": "Nina",
      "en": "Slowly! At first I couldn't handle it at all — I **wasn't used to walking** anywhere when it's 35 degrees.",
      "ru": "Потихоньку! Сначала я вообще не вывозила — я не привыкла ходить куда-либо в 35 градусов."
     },
     {
      "who": "Sasha",
      "en": "I can imagine. What about the schedule? Didn't you say shops close in the afternoon?",
      "ru": "Могу себе представить. А как с расписанием? Ты же говорила, что магазины закрываются днём?"
     },
     {
      "who": "Nina",
      "en": "Yeah, siesta! I **used to think** that was just a stereotype, but it's totally real. Now I **am used to doing** my groceries before 2 p.m.",
      "ru": "Да, сиеста! Раньше я думала, что это просто стереотип, но всё абсолютно реально. Теперь я уже привыкла закупаться продуктами до двух дня."
     },
     {
      "who": "Sasha",
      "en": "That sounds awesome, honestly. Do you miss Moscow?",
      "ru": "Честно, звучит круто. По Москве скучаешь?"
     },
     {
      "who": "Nina",
      "en": "Sometimes. You know how we **used to live** five minutes apart? Every Friday we **would meet** at that tiny Georgian place and talk for hours.",
      "ru": "Иногда. Помнишь, как мы жили в пяти минутах друг от друга? Каждую пятницу мы встречались в той крошечной грузинской кафешке и болтали часами."
     },
     {
      "who": "Sasha",
      "en": "Oh man, and you **would always order** way too much khachapuri.",
      "ru": "О да, и ты вечно заказывала слишком много хачапури."
     },
     {
      "who": "Nina",
      "en": "Hey, I **didn't use to** complain when you ate half of it! Anyway, I **am finally getting used to** speaking Spanish at cafes without panicking.",
      "ru": "Эй, я раньше не жаловалась, когда ты съедал половину! В общем, я наконец привыкаю говорить по-испански в кафе без паники."
     },
     {
      "who": "Sasha",
      "en": "Proud of you. Save me a seat — I'm visiting in autumn!",
      "ru": "Горжусь тобой. Придержи мне местечко — приеду осенью!"
     }
    ]
   },
   "monologue": {
    "intro": "Фрагмент из интервью с программистом, который перешёл из офиса на полную удалёнку.",
    "en": "When I worked in an office, I **used to commute** for an hour and a half every single day. Every morning I **would grab** a terrible coffee at the station, squeeze into the subway, and stare at my phone. I **used to hate** Mondays with a passion. When my company went remote two years ago, it felt weird at first. I **wasn't used to spending** the whole day alone in my apartment, and it took me months to **get used to setting** my own boundaries between work and rest. Now? I **am completely used to working** from home — honestly, I don't think I could ever go back to a two-hour commute.",
    "ru": "Когда я работал в офисе, я каждый день тратил на дорогу по полтора часа. Каждое утро я хватал ужасный кофе на станции, втискивался в метро и залипал в телефон. Раньше я люто ненавидел понедельники. Когда два года назад моя компания перешла на удалёнку, поначалу было странно. Я не привык проводить весь день один в квартире, и у меня ушли месяцы на то, чтобы привыкнуть самому выстраивать границы между работой и отдыхом. А сейчас? Я полностью привык работать из дома — честно говоря, не думаю, что когда-нибудь смогу вернуться к двухчасовой дороге."
   }
  }
 },
 {
  "id": "b1-06",
  "level": "B1",
  "title": "Будущее полностью: 4 базовых способа + Future Continuous и вежливые планы",
  "goal": "Выбираю нужный способ говорить о будущем",
  "match": [
   "Future Continuous",
   "will be doing",
   "все способы выразить будущее",
   "will vs going to vs Present Continuous",
   "Present Simple для расписания",
   "будущее время B1",
   "Будущее полностью: 4 базовых способа + Future Continuous и вежливые планы"
  ],
  "tags": [
   "tenses",
   "future",
   "future continuous",
   "will",
   "going to"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A1 ты уже узнал базовую тройку будущего: `will`, `be going to` и `Present Continuous`. Но на уровне B1 к ним добавляются два важнейших инструмента, без которых речь звучит неполно:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Present Simple** для расписаний (поезда, рейсы, кино, пары в универе);",
      "audio": "b1-06-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Future Continuous** (`will be + V-ing`)",
      "ru": "чтобы показать, что ты **будешь в разгаре процесса** в конкретный момент будущего (*This time tomorrow I'll be flying to Rome*) или **вежливо спросить о чужих планах** без давления (*Will you be using your car tonight?*).",
      "audio": "b1-06-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Главный навык B1 здесь — не зубрить «пять правил по отдельности», а видеть **единую систему выбора**: как англоязычный мозг решает, какую форму будущего нажать в конкретную секунду."
   },
   {
    "type": "h",
    "text": "Механика: полная карта будущего (5 инструментов)"
   },
   {
    "type": "p",
    "text": "Future Continuous: Подлежащее + will ('ll) / won't + be + V-ing"
   },
   {
    "type": "table",
    "head": [
     "Форма будущего",
     "Когда выбираем",
     "Ключевая идея",
     "Живой пример"
    ],
    "rows": [
     [
      "**will + V1**",
      "Спонтанное решение, обещание, предложение помощи, прогноз «из головы» (`I think / probably`)",
      "*Решил прямо сейчас / моё мнение*",
      "Hold on, I'll help you with that box."
     ],
     [
      "**be going to + V1**",
      "Личное намерение (решил заранее), прогноз по **очевидным признакам** сейчас",
      "*Уже задумал / вижу глазами*",
      "Look at those clouds — it's going to rain."
     ],
     [
      "**Present Continuous**",
      "Твёрдая договорённость с датой/временем/людьми (записано в календарь)",
      "*Всё уже назначено*",
      "I'm meeting my dentist at 4 p.m. tomorrow."
     ],
     [
      "**Present Simple**",
      "Официальное расписание, график (транспорт, кино, конференции)",
      "*От меня не зависит, так в табло*",
      "Our flight leaves at 06:40 on Friday."
     ],
     [
      "**Future Continuous** (`will be + V-ing`)",
      "Действие **в процессе** в точную минуту будущего; вежливый вопрос о планах",
      "*Буду прямо в середине дела*",
      "This time next week I'll be lying on a beach."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем новичков уровня B1 подробно"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Present Simple для расписаний (Timetables)"
   },
   {
    "type": "p",
    "text": "Если событие привязано к графику, билету, афише или расписанию работы — английский использует обычный **Present Simple**, даже если до события ещё месяц:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The train to Kazan departs at 22:15 and arrives at 9 a.m.",
      "ru": "Поезд в Казань отправляется в 22:15 и прибывает в 9 утра.",
      "audio": "b1-06-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Hurry up! The movie starts in ten minutes!",
      "ru": "Поторопись! Фильм начинается через десять минут!",
      "audio": "b1-06-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What time does the museum close tomorrow?",
      "ru": "Во сколько завтра закрывается музей?",
      "audio": "b1-06-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Future Continuous (`will be + V-ing`) — формулы и 3 главных случая"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Схема",
     "Пример"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "`Подлежащее + will ('ll) + be + V-ing`",
      "At 8 p.m. I'll be watching the match."
     ],
     [
      "➖ Отрицание",
      "`Подлежащее + won't + be + V-ing`",
      "Don't worry, I won't be working late tonight."
     ],
     [
      "❓ Вопрос",
      "`Will + подлежащее + be + V-ing?`",
      "Will you be staying here long?"
     ]
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Случай А: «Стоп-кадр» в конкретный момент будущего.**"
    ]
   },
   {
    "type": "p",
    "text": "Частые маркеры: **this time tomorrow / next week**, **at 7 p.m. tonight**, **in ten years' time**, **when you arrive**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't call me at 3 p.m. — I'll be having a client call. — *Не звони мне в три",
      "ru": "у меня будет созвон с клиентом.*",
      "audio": "b1-06-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This time tomorrow, we'll be flying over the Alps!",
      "ru": "Завтра в это же время мы будем лететь над Альпами!",
      "audio": "b1-06-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "When you get home, I'll probably be cooking dinner.",
      "ru": "Когда ты придёшь домой, я, скорее всего, буду готовить ужин.",
      "audio": "b1-06-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "In twenty years, most people will be driving electric cars.",
      "ru": "Через двадцать лет большинство людей будет ездить на электромобилях.",
      "audio": "b1-06-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Случай Б: Вежливый вопрос о чужих планах (без давления!)**"
    ]
   },
   {
    "type": "p",
    "text": "Сравни два вопроса соседу:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`Will you use the car tonight?`",
      "ru": "звучит почти как просьба или допрос («ты что, возьмёшь машину?»).",
      "audio": "b1-06-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`Will you be using the car tonight?` — мягко, ненавязчиво («ты случайно не планируешь пользоваться машиной сегодня вечером?»",
      "ru": "идеально, если хочешь одолжить её).",
      "audio": "b1-06-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Will you be passing by the pharmacy on your way home?",
      "ru": "Ты случайно не будешь проходить мимо аптеки по дороге домой?",
      "audio": "b1-06-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Случай В: Событие, которое произойдёт естественным ходом вещей (как часть рутины)**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'll be seeing Kate at the gym tonight, so I can give her your book.",
      "ru": "Я всё равно увижусь с Катей сегодня в зале, так что могу передать ей твою книгу.",
      "audio": "b1-06-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение, где ошибаются чаще всего"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`going to` vs `Present Continuous`**: для личных планов в живой речи они часто пересекаются (*I'm going to see Mark tonight* ≈ *I'm seeing Mark tonight*). Но если есть **конкретная договорённость, бронь, билет** — естественнее Present Continuous (*We're flying to Istanbul on Monday*). Если это **намерение без точной даты** (*I'm going to learn Spanish someday*) — только `going to`. И с прогнозами по признакам",
      "ru": "только `going to`, никогда не Present Continuous!",
      "note": "It's going to snow",
      "audio": "b1-06-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`will` vs `going to` в прогнозах**:",
      "audio": "b1-06-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`I think our team will win.`",
      "ru": "моё личное мнение/вера (`will`).",
      "audio": "b1-06-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`Look at the score — 4:0 with two minutes left! They're going to win!`",
      "ru": "железное доказательство прямо перед глазами (`going to`).",
      "audio": "b1-06-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском будущее проще: «я позвоню» и «я буду звонить», а расписания и договорённости мы и сами часто говорим настоящим (*«Поезд уходит в восемь», «Завтра встречаюсь с врачом»*). Главная русская ловушка — переводить **любое** будущее через `will` (*Tomorrow I will meet my friend at 5* вместо естественного *I'm meeting*), и ставить `will` после `when / if / as soon as` (*When you will arrive…* ❌ → *When you arrive, I'll be waiting* ✅)."
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Британский `Shall` (EGP B1):** В современном английском `shall` почти исчез из утверждений (никто не говорит *I shall go* в обычной речи), но в **британском английском** он до сих пор жив в вежливых предложениях с `I` и `we`: *Shall I open the window?* («Открыть окно?»), *Shall we order pizza?* («Закажем пиццу?»). В американском вместо этого чаще скажут *Should I…? / Should we…?*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Стативные глаголы и Future Continuous:** Как и в любом Continuous, стативные глаголы сюда не идут: ❌ *This time next week I'll be knowing the results* → ✅ *This time next week I'll know the results.*"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Don't call me at 7 — I will have dinner",
      "good": "**Don't call me at 7 — I'll be having dinner.**",
      "why": "В конкретную минуту в будущем ты будешь **в процессе** ужина (`will be having`), а `I will have dinner` звучит как спонтанное решение или обещание."
     },
     {
      "bad": "What time will the concert start tonight?",
      "good": "**What time does the concert start tonight?**",
      "why": "Официальное расписание и время начала событий в английском выражается через Present Simple."
     },
     {
      "bad": "Look at that guy on the bike — he will crash!",
      "good": "**Look at that guy on the bike — he's going to crash!**",
      "why": "Прогноз на основе того, что ты видишь прямо сейчас, требует `be going to`, а не `will`."
     },
     {
      "bad": "When you will arrive, I'll be waiting at the exit",
      "good": "**When you arrive, I'll be waiting at the exit.**",
      "why": "После союзов времени (`when, as soon as, before, after`) в придаточном предложении **никогда** не ставится `will`."
     },
     {
      "bad": "I will meet my dentist tomorrow at 3 p.m",
      "good": "**I'm meeting my dentist tomorrow at 3 p.m.**",
      "why": "Записанная встреча с точным временем — это договорённость (Present Continuous), а не спонтанное решение (`will`)."
     },
     {
      "bad": "This time next week I'll be knowing my exam score",
      "good": "**This time next week I'll know my exam score.**",
      "why": "`know` — глагол состояния, он не ставится в Future Continuous."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-06-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Do you use your laptop tonight?",
     "Will you be using your laptop tonight?",
     "Are you going to use your laptop tonight, yes or no?",
     "Does your laptop work tonight?"
    ],
    "answer": 1,
    "prompt": "Ты хочешь **вежливо и без давления** узнать, понадобится ли твоему соседу ноутбук сегодня вечером, чтобы при случае одолжить его. Какой вопрос звучит наиболее естественно?",
    "explain": "Future Continuous в вопросах — классический способ мягко поинтересоваться чужими планами."
   },
   {
    "id": "b1-06-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "is going to leave",
     "will be leaving",
     "leaves",
     "is leaving now"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Hurry up! The last bus to the airport ___ at 11:30 p.m.",
    "explain": "Расписание общественного транспорта выражается через Present Simple."
   },
   {
    "id": "b1-06-q03",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «Завтра в это время я буду лететь в Токио».",
    "tiles": [
     "This time",
     "tomorrow",
     "I'll",
     "be",
     "flying",
     "to",
     "Tokyo.",
     "fly",
     "am"
    ],
    "extra": 2,
    "answer": "This time tomorrow I'll be flying to Tokyo.",
    "explain": "Маркер `This time tomorrow` указывает на процесс в конкретный момент будущего — Future Continuous (`'ll be + V-ing`)."
   },
   {
    "id": "b1-06-q04",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «I'll be waiting for you at the cafe when your train will arrive.»",
    "answer": "I'll be waiting for you at the cafe when your train arrives.",
    "accept": [],
    "explain": "В придаточном времени после `when` будущее не использует `will` — нужен Present Simple (`arrives`).",
    "wasFix": true
   },
   {
    "id": "b1-06-q05",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Не звони ему в восемь — он будет вести машину».",
    "answer": "Don't call him at eight — he'll be driving.",
    "accept": [
     "Don't call him at 8 — he will be driving."
    ],
    "explain": "Действие будет в разгаре в конкретный час будущего, поэтому нужен Future Continuous."
   },
   {
    "id": "b1-06-q06",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Официальное школьное расписание",
     "Спонтанное решение детей",
     "Процесс/событие, которое будет происходить в обозначенный период будущего (в 2065 году)",
     "Вежливую просьбу к учителям"
    ],
    "answer": 2,
    "audio": "Children starting school this year will be retiring in 2065.",
    "prompt": "(цитата сэра Кена Робинсона). Что выражает `will be retiring`?",
    "explain": "Future Continuous рисует картину того, что будет происходить в конкретной точке будущего."
   },
   {
    "id": "b1-06-q07",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "I'm paying",
     "I'll pay",
     "I pay",
     "I'll be paying"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Dasha",
      "en": "Oh no, I forgot my wallet in the office!"
     },
     {
      "who": "Igor",
      "en": "Don't stress, ___ for your coffee."
     },
     {
      "who": "Dasha",
      "en": "You're a lifesaver!"
     }
    ],
    "explain": "Это спонтанное решение и предложение помощи прямо в момент речи — классический случай для `will`."
   },
   {
    "id": "b1-06-q08",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "will be passing",
     "pass",
     "are going to pass",
     "shall pass"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате Мэтта Каттса *\"I guarantee you the next 30 days ___ whether you like it or not\"* какая форма будущего выбрана для неизбежного прогноза?",
    "explain": "`be going to` подчёркивает очевидный, неизбежный прогноз, в котором говорящий полностью уверен."
   },
   {
    "id": "b1-06-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери предложение: «Посмотри на эти чёрные тучи — сейчас пойдёт дождь».",
    "tiles": [
     "Look",
     "at",
     "those",
     "dark clouds —",
     "it's",
     "going to",
     "rain.",
     "will",
     "raining."
    ],
    "extra": 2,
    "answer": "Look at those dark clouds — it's going to rain.",
    "explain": "Прогноз на основании видимых прямо сейчас признаков строится через `be going to`."
   },
   {
    "id": "b1-06-q10",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "We're having dinner with Alex at 7 p.m. tomorrow",
     "The flight lands at 14:20 local time",
     "Shall we take a break for ten minutes?",
     "This time tomorrow I'll be having a new phone"
    ],
    "answer": 3,
    "prompt": "В каком предложении выбор формы будущего **ошибочный**?",
    "explain": "`have` в значении «владеть» — стативный глагол, его нельзя ставить в Future Continuous (нужно `I'll have a new phone`)."
   }
  ],
  "summary": {
   "text": "Выбирай форму будущего по смыслу: **`will`** — спонтанное решение/обещание/мнение; **`going to`** — намерение или прогноз по видимым признакам; **Present Continuous** — назначенная встреча; **Present Simple** — расписание. Подключай **Future Continuous** (`will be + V-ing`), чтобы показать процесс в точную минуту будущего или вежливо спросить о чужих планах.",
   "example": {
    "en": "This time tomorrow I'll be flying to Rome — our plane takes off at 9 a.m.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Children starting school this year will be retiring in 2065.",
     "src": "Сэр Кен Робинсон, TED Talk *Do schools kill creativity?* (2006) ▶️ https://youtu.be/iG9CE55wbtY?t=137",
     "ru": "«Дети, которые идут в школу в этом году, будут выходить на пенсию в 2065-м».",
     "why": "`will be retiring in 2065` — Future Continuous для процесса/события в конкретной точке далёкого будущего."
    },
    {
     "en": "We know perfectly well the person gossiping five minutes later will be gossiping about us.",
     "src": "Джулиан Трежер, TED Talk *How to Speak So That People Want to Listen* (2014) ▶️ https://youtu.be/eIho2S0ZahI?t=53",
     "ru": "«Мы прекрасно знаем, что человек, который сплетничает, пять минут спустя будет сплетничать уже о нас».",
     "why": "`will be gossiping` — действие, которое окажется в разгаре через пять минут."
    },
    {
     "en": "I guarantee you the next 30 days are going to pass whether you like it or not.",
     "src": "Мэтт Каттс, TED Talk *Try something new for 30 days* (2011) ▶️ https://youtu.be/JnfBXjWm7hc?t=174",
     "ru": "«Гарантирую тебе: следующие 30 дней всё равно пройдут, нравится тебе это или нет».",
     "why": "`are going to pass` — неизбежный, очевидный прогноз на будущее."
    }
   ],
   "dialogue": {
    "intro": "Тимур и Полина сверяют планы перед поездкой на музыкальный фестиваль в пятницу.",
    "lines": [
     {
      "who": "Polina",
      "en": "Okay, let's double-check everything. What time **does** our train **leave** tomorrow?",
      "ru": "Так, давай всё перепроверим. Во сколько завтра отправляется наш поезд?"
     },
     {
      "who": "Timur",
      "en": "It **leaves** at 7:15 a.m., so we really shouldn't oversleep.",
      "ru": "Он отходит в 7:15 утра, так что нам реально нельзя проспать."
     },
     {
      "who": "Polina",
      "en": "Brutal. **I'm meeting** Vera at 6:45 at the station coffee shop — she's bringing the extra power bank.",
      "ru": "Жёстко. Я встречаюсь с Верой в 6:45 в кофейне на вокзале — она принесёт запасной пауэрбанк."
     },
     {
      "who": "Timur",
      "en": "Smart. Hey, **will you be bringing** your big speaker?",
      "ru": "Умно. Слушай, а ты случайно не будешь брать свою большую колонку?"
     },
     {
      "who": "Polina",
      "en": "Yep, it's already packed. Wait — look at the forecast: 90% chance of rain on Saturday. **It's going to be** super muddy!",
      "ru": "Ага, она уже собрана. Погоди — глянь прогноз: 90% вероятности дождя в субботу. Там будет жуткая грязь!"
     },
     {
      "who": "Timur",
      "en": "Ugh, good catch. **I'll throw** my waterproof boots in the bag right now.",
      "ru": "Ух, вовремя заметила. Я прямо сейчас кину в сумку непромокаемые ботинки."
     },
     {
      "who": "Polina",
      "en": "Thanks! By the way, don't bother calling me tonight after eight — **I'll be packing** and doing laundry.",
      "ru": "Спасибо! Кстати, не пытайся звонить мне сегодня после восьми — я буду собираться и стирать вещи."
     },
     {
      "who": "Timur",
      "en": "No problem. Think about it: **this time tomorrow, we'll be listening** to live music with a cold drink in our hands!",
      "ru": "Без проблем. Только подумай: завтра в это же время мы будем слушать живую музыку с холодным напитком в руках!"
     },
     {
      "who": "Polina",
      "en": "Unless we miss that 7:15 train.",
      "ru": "Если только мы не опоздаем на тот поезд в 7:15."
     },
     {
      "who": "Timur",
      "en": "Relax, **I won't let** us oversleep. **Shall we** share a taxi to the station?",
      "ru": "Расслабься, я не дам нам проспать. Возьмём вместе такси до вокзала?"
     },
     {
      "who": "Polina",
      "en": "Deal!",
      "ru": "Договорились!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение коллеге накануне недельного отпуска.",
    "en": "Hey Mark, just a quick update before I sign off. My flight **takes off** at 10 a.m. tomorrow, so **this time tomorrow I'll be sitting** on a plane somewhere over Turkey! **I'm staying** at a small guesthouse near the beach for a week, and **I'm not going to check** my work email at all — at least that's the plan. If the client sends the final feedback on Thursday, Sarah **will handle** it — I've already briefed her. Oh, and **I won't be attending** Monday's stand-up, obviously, since my return flight only **lands** at noon. **I'll message** you as soon as I'm back in town. Have a great week!",
    "ru": "Привет, Марк, короткий апдейт перед тем, как я уйду в офлайн. Мой рейс вылетает завтра в 10 утра, так что завтра в это же время я буду сидеть в самолёте где-то над Турцией! Я останавливаюсь в небольшом гестхаусе у пляжа на неделю и вообще не собираюсь проверять рабочую почту — по крайней мере, таков план. Если клиент пришлёт финальные правки в четверг, ими займётся Сара — я её уже ввёл в курс дела. О, и на понедельничном стендапе меня, само собой, не будет, так как мой обратный рейс приземляется только в полдень. Напишу тебе, как только вернусь в город. Отличной недели!"
   }
  }
 },
 {
  "id": "b1-07",
  "level": "B1",
  "title": "Zero и First Conditional глубже: unless, as long as, in case",
  "goal": "Ставлю условия с unless, as long as, in case",
  "match": [
   "Zero и First Conditional",
   "unless",
   "as long as",
   "in case",
   "условные предложения 0 и 1",
   "если не",
   "на случай если",
   "Zero и First Conditional глубже: unless, as long as, in case"
  ],
  "tags": [
   "conditionals",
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
    "text": "На уровне A2 ты уже освоил базовый **First Conditional**: *If it rains, I'll stay home.* Это отличный фундамент, но в реальной жизни люди не строят каждое условие через скучное *if … not*. Носители постоянно пользуются тремя «усилителями» условия, которые делают речь точнее, короче и естественнее:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**unless**",
      "ru": "«если не / пока не» (жёсткое условие-исключение);",
      "audio": "b1-07-01.mp3"
     },
     {
      "en": "**as long as / provided (that)**",
      "ru": "«при условии что / если только» (сделка, уговор);",
      "audio": "b1-07-02.mp3"
     },
     {
      "en": "**in case**",
      "ru": "«на случай, если» (подстраховка **заранее**, а не реакция потом!).",
      "audio": "b1-07-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "А ещё на B1 важно уверенно разводить **Zero Conditional** (факты и привычки «всегда») и **First Conditional** (конкретная ситуация в будущем) — и не попадаться на самую коварную путаницу между `if` и `in case`."
   },
   {
    "type": "h",
    "text": "Механика: вспоминаем Zero и First, добавляем новые союзы"
   },
   {
    "type": "p",
    "text": "==Zero Conditional: If / When + Present Simple, Present Simple== *(всегда верно, факт, привычка)*"
   },
   {
    "type": "p",
    "text": "==First Conditional: If / Unless / As long as + Present Simple, will / can / should / повелительное наклонение== *(реальное будущее)*"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Значение",
     "Важная механика",
     "Пример"
    ],
    "rows": [
     [
      "**Zero Conditional**",
      "Закон природы, правило, личная привычка",
      "Обе части в Present Simple (`if` ≈ `when`)",
      "If I __drink__ coffee after 6 p.m., I __can't__ sleep."
     ],
     [
      "**First Conditional**",
      "Реальная ситуация в будущем",
      "После `if` **нет `will`**! В главной части можно `will`, `be going to`, `might`, `can`, императив",
      "If you __miss__ the bus, __call__ me and I__'ll pick__ you up."
     ],
     [
      "**unless**",
      "= `if … not` («если не…»)",
      "После `unless` глагол стоит в **утвердительной** форме!",
      "You won't pass __unless you study__. (= if you don't study)"
     ],
     [
      "**as long as** *(также `so long as`, более формально `provided that`)*",
      "«при условии что», «лишь бы», «пока»",
      "Подчёркивает обязательное условие сделки",
      "You can borrow my car __as long as you fill__ the tank."
     ],
     [
      "**in case**",
      "«на случай, если» (подстраховка заранее!)",
      "Действие делается **сейчас**, до того как что-то случится",
      "Take a jacket __in case it gets__ cold later."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Золотое правило всех этих союзов:** после **`if`, `unless`, `as long as`, `in case`, `when`, `until`, `as soon as`** английский **не ставит `will`** для будущего! Только настоящее время (`Present Simple`, иногда `Present Continuous` или `Present Perfect`)."
   },
   {
    "type": "h",
    "text": "Разбираем три новых союза в деталях"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `unless` = «если не» (без двойного отрицания!)"
   },
   {
    "type": "p",
    "text": "Слово `unless` уже прячет внутри себя частицу «не». Поэтому сразу после него идёт обычный утвердительный глагол:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We'll miss the flight __unless we leave__ right now.",
      "ru": "Мы опоздаем на рейс, если не выйдем прямо сейчас.",
      "audio": "b1-07-04.mp3"
     },
     {
      "en": "I don't work on weekends __unless it's__ an absolute emergency.",
      "ru": "Я не работаю по выходным, если это не крайний аврал.",
      "audio": "b1-07-05.mp3"
     },
     {
      "en": "__Unless you book__ in advance, you won't get a window seat.",
      "ru": "Если ты не забронируешь заранее, место у окна не получишь.",
      "audio": "b1-07-06.mp3"
     },
     {
      "en": "Don't open that file __unless you know__ who sent it.",
      "ru": "Не открывай этот файл, если не знаешь, кто его прислал.",
      "audio": "b1-07-07.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Осторожно! `unless` подходит не для любого `if … not`. Оно хорошо работает в значении **«кроме случая, когда…»**, но НЕ подходит для реакций на чужие чувства или абсурдные ситуации: нельзя сказать *I'll be upset unless you come* ❌ — здесь нужно *I'll be upset if you don't come* ✅."
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `as long as` = «при условии что / лишь бы»"
   },
   {
    "type": "p",
    "text": "Идеально, когда ты ставишь чёткое условие или договариваешься:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You can work from home __as long as you join__ the morning calls.",
      "ru": "Ты можешь работать из дома, при условии что подключаешься к утренним созвонам.",
      "audio": "b1-07-08.mp3"
     },
     {
      "en": "I don't care where we eat __as long as they have__ good pasta.",
      "ru": "Мне всё равно, где мы поедим, лишь бы там была вкусная паста.",
      "audio": "b1-07-09.mp3"
     },
     {
      "en": "__As long as you keep__ the receipt, you can return the sneakers within 30 days.",
      "ru": "При условии что ты сохранишь чек, ты можешь вернуть кроссовки в течение 30 дней.",
      "audio": "b1-07-10.mp3"
     },
     {
      "en": "The plan will work __provided that everyone sticks__ to the deadline.",
      "ru": "*План сработает, при условии что все уложатся в дедлайн.* (Более деловой синоним.)",
      "audio": "b1-07-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `in case` vs `if` — разница, которая меняет смысл!"
   },
   {
    "type": "p",
    "text": "Это любимая ловушка экзаменов B1 Preliminary и реальной жизни. Сравни два предложения:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Take an umbrella `if` it rains.** — *Возьми зонт, **если** пойдёт дождь.* (Сначала посмотри в окно: если дождь идёт — бери, если сухо",
      "ru": "оставь дома.)",
      "audio": "b1-07-12.mp3"
     },
     {
      "en": "**Take an umbrella `in case` it rains.** — *Возьми зонт **на случай, если** пойдёт дождь.* (Сейчас может светить солнце, но ты всё равно кладёшь зонт в рюкзак заранее",
      "ru": "для страховки!)",
      "audio": "b1-07-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё пары для контраста:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Buy extra snacks __in case__ Mark brings his friends.",
      "ru": "*Купи побольше закусок на случай, если Марк приведёт друзей.* (Покупаешь **сейчас**, заранее.)",
      "audio": "b1-07-14.mp3"
     },
     {
      "en": "Call me __if__ you get lost. — *Позвони мне, если заблудишься.* (Звонить надо только **после того**, как заблудишься; сказать *Call me in case you get lost* звучит странно",
      "ru": "как будто звонить нужно заранее.)",
      "audio": "b1-07-15.mp3"
     },
     {
      "en": "I always save a copy of my passport on my phone __in case__ I lose the original.",
      "ru": "Я всегда сохраняю копию паспорта в телефоне на случай, если потеряю оригинал.",
      "audio": "b1-07-16.mp3"
     },
     {
      "en": "Let's write down the address __in case__ the internet doesn't work there.",
      "ru": "Давай запишем адрес на случай, если там не будет ловить интернет.",
      "audio": "b1-07-17.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "А если риск вообще минимальный, носители добавляют `just`: **just in case** («на всякий случай») — эта фраза прекрасно живёт и в самом конце предложения вообще без продолжения:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm not sure we need cash, but I'll take twenty euros **just in case**.",
      "ru": "Не уверен, что нам понадобятся наличные, но возьму двадцать евро на всякий случай.",
      "audio": "b1-07-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском мы спокойно говорим «если **не** поспешишь» с отрицанием, поэтому русскоязычные постоянно выдают двойное отрицание с `unless`: *unless you don't hurry* ❌. Запомни: `unless` = **if + not**, второй `not` — это как минус на минус, смысл ломается!",
     "В русском «если пойдёт дождь» мы часто говорим в будущем времени (*пойдёт*), и рука сама тянется к `will`: *in case it will rain* ❌ → только **in case it rains** ✅.",
     "Русское «в случае (чего-то)» часто переводят дословно как *in case of* — и вот тут важная тонкость:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**in case + подлежащее + глагол**: *in case there is a fire* (если случится пожар);",
      "audio": "b1-07-19.mp3"
     },
     {
      "en": "**in case of + существительное**: *in case of fire, use the stairs* (в случае пожара пользуйтесь лестницей",
      "ru": "это уже не подстраховка, а инструкция «если это произойдёт»).",
      "audio": "b1-07-20.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Запятая в условных предложениях:** Если предложение **начинается** с `If / Unless / As long as`, после первой части ставится запятая: *Unless it stops raining, we'll stay inside.* Если союз стоит **в середине**, запятая обычно не нужна: *We'll stay inside unless it stops raining.*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Zero Conditional vs First Conditional с `if`:** Иногда обе формы грамматически верны, но меняется масштаб:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If I eat too much sugar, I get a headache.* (Zero",
      "ru": "про меня вообще всегда.)",
      "audio": "b1-07-21.mp3"
     },
     {
      "en": "*If I eat this whole cake, I'll get a headache.* (First",
      "ru": "про конкретный торт прямо передо мной сейчас.)",
      "audio": "b1-07-22.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "You won't catch the train unless you don't hurry",
      "good": "**You won't catch the train unless you hurry.**",
      "why": "`unless` уже содержит отрицание («если не»); второе отрицание `don't` переворачивает смысл в абсурд."
     },
     {
      "bad": "Take a map in case you will get lost",
      "good": "**Take a map in case you get lost.**",
      "why": "После `in case` (как и после `if`, `unless`, `as long as`) будущее передаётся через Present Simple, без `will`."
     },
     {
      "bad": "Call the police in case someone breaks into your house",
      "good": "**Call the police if someone breaks into your house.**",
      "why": "Полицию вызывают **после** того, как кто-то вломился (`if`), а не заранее для страховки (`in case`)."
     },
     {
      "bad": "As long as you will pay me back next week, I can lend you the money",
      "good": "**As long as you pay me back next week, I can lend you the money.**",
      "why": "Никакого `will` сразу после `as long as`!"
     },
     {
      "bad": "I'll be really sad unless you come to my birthday",
      "good": "**I'll be really sad if you don't come to my birthday.**",
      "why": "`unless` не используется для эмоциональных реакций на невыполнение чего-либо; здесь нужен обычный `if … don't`."
     },
     {
      "bad": "If you heat ice, it will always melt",
      "good": "**If you heat ice, it melts.**",
      "why": "Для научных законов и общеизвестных фактов используется Zero Conditional (Present Simple + Present Simple)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-07-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "I'm taking a raincoat if it rains",
     "I'm taking a raincoat in case it rains",
     "I'm taking a raincoat unless it rains",
     "I'm taking a raincoat in case it will rain"
    ],
    "answer": 1,
    "prompt": "Ты собираешься на прогулку. На небе ни облачка, но ты всё равно кладёшь дождевик в рюкзак для подстраховки. Какая фраза описывает это точно?",
    "explain": "Ты берёшь дождевик заранее, для подстраховки — это функция `in case` + Present Simple."
   },
   {
    "id": "b1-07-q02",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "unless",
     "in case",
     "as long as",
     "until"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You can use my laptop ___ you don't spill coffee on the keyboard.",
    "explain": "Здесь ставится чёткое условие разрешения («при условии что ты не прольёшь кофе») — `as long as`."
   },
   {
    "id": "b1-07-q03",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение: «Мы не успеем к началу, если не возьмём такси».",
    "tiles": [
     "We",
     "won't",
     "make it",
     "on time",
     "unless",
     "we take",
     "a taxi.",
     "don't",
     "will take"
    ],
    "extra": 2,
    "answer": "We won't make it on time unless we take a taxi.",
    "explain": "После `unless` стоит утвердительный Present Simple (`we take`), без `don't` и без `will`."
   },
   {
    "id": "b1-07-q04",
    "type": "fix",
    "tag": "conditionals",
    "prompt": "Найди ошибку",
    "text": "Don't forget to take some cash in case the cafe won't accept cards.",
    "answer": 10,
    "fixed": "Don't forget to take some cash in case the cafe doesn't accept cards.",
    "explain": "После союза `in case` вместо будущего (`won't`) используется Present Simple (`doesn't`)."
   },
   {
    "id": "b1-07-q05",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский, используя `unless`: «Я не пойду туда, если ты не пойдёшь со мной».",
    "answer": "I won't go there unless you come with me.",
    "accept": [
     "I will not go there unless you go with me."
    ],
    "explain": "`unless` заменяет `if … not`, поэтому глагол `come / go` ставится в утвердительной форме Present Simple."
   },
   {
    "id": "b1-07-q06",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "If someone like you cares a whole awful lot…",
     "If someone like you doesn't care a whole awful lot…",
     "If someone like you won't care a whole awful lot…",
     "In case someone like you cares a whole awful lot…"
    ],
    "answer": 1,
    "audio": "Unless someone like you cares a whole awful lot, nothing is going to get better.",
    "prompt": "(цитата из «Лоракса»). Как перефразировать первую часть этой фразы с помощью `if` без потери смысла?",
    "explain": "`unless + утверждение` эквивалентно `if + отрицание` в том же времени (`Present Simple`)."
   },
   {
    "id": "b1-07-q07",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "unless",
     "as long as",
     "in case",
     "if only"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Anna",
      "en": "Should I bring my charger?"
     },
     {
      "who": "Tom",
      "en": "Yeah, definitely bring it ___ your battery runs low on the train."
     },
     {
      "who": "Anna",
      "en": "Good call!"
     }
    ],
    "explain": "Зарядку нужно взять **заранее**, на случай возможной разрядки в пути — `in case`."
   },
   {
    "id": "b1-07-q08",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "in case",
     "unless",
     "as long as",
     "although"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате из «Короля Льва» *\"It's all right with me... ___ Zazu goes with you\"* какой союз вводит обязательное условие разрешения?",
    "explain": "Сараби разрешает детям пойти при одном условии («если только / при условии что Зазу пойдёт с вами») — `as long as`."
   },
   {
    "id": "b1-07-q09",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение: «Если я не сплю восемь часов, я чувствую себя ужасно».",
    "tiles": [
     "If",
     "I",
     "don't sleep",
     "eight hours,",
     "I feel",
     "terrible.",
     "unless",
     "will feel"
    ],
    "extra": 2,
    "answer": "If I don't sleep eight hours, I feel terrible.",
    "explain": "Регулярная личная закономерность («каждый раз, всегда») передаётся через Zero Conditional (`Present Simple + Present Simple`)."
   },
   {
    "id": "b1-07-q10",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "We'll go hiking tomorrow unless it won't rain",
     "Send me a text in case you arrive at the airport",
     "I don't mind where we stay as long as the hotel is clean",
     "Unless you don't study, you will fail the test"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`as long as + Present Simple` употреблено безупречно; в (a) и (d) ошибки с `unless`, а в (b) нужно `if / when` (сообщение отправляется после прилёта, не заранее)."
   }
  ],
  "summary": {
   "text": "Используй **Zero Conditional** (Present + Present) для общих фактов и привычек, а **First Conditional** (Present + will/can/императив) — для реального будущего. Помни разницу союзов: **`unless`** = «если не» (без второго отрицания!), **`as long as`** = «при условии что», **`in case`** = «на случай, если» (делаем заранее!) — и ни после одного из них не ставь `will`.",
   "example": {
    "en": "Take a spare key in case I'm late, and we'll make it on time unless the traffic is awful.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Oh, and in case I don't see ya, good afternoon, good evening, and good night!",
     "src": "Труман Бёрбанк, «Шоу Трумана» (*The Truman Show*, 1998)",
     "ru": "«О, и на случай, если мы больше не увидимся, — добрый день, добрый вечер и спокойной ночи!»",
     "why": "`in case I don't see ya` — классическая подстраховка заранее (`in case + Present Simple`, без `will`); `ya` — разговорное сокращение от `you`."
    },
    {
     "en": "Unless someone like you cares a whole awful lot, nothing is going to get better. It's not.",
     "src": "Находкинс (The Once-ler), «Лоракс» (*The Lorax*, 2012)",
     "ru": "«Если кто-нибудь вроде тебя не начнёт по-настоящему заботиться, ничего не станет лучше. Правда не станет».",
     "why": "`Unless someone … cares` (утвердительный Present Simple после `unless`!) + `is going to get` в главной части First Conditional."
    },
    {
     "en": "It's all right with me... as long as Zazu goes with you.",
     "src": "Сараби, «Король Лев» (*The Lion King*, 1994)",
     "ru": "«Я не против... при условии, что Зазу пойдёт с вами».",
     "why": "`as long as Zazu goes` — чёткое условие разрешения (`as long as + Present Simple`, без `will`)."
    }
   ],
   "dialogue": {
    "intro": "Рита и Денис собираются в однодневный поход за город. Денис набивает рюкзак до отказа.",
    "lines": [
     {
      "who": "Rita",
      "en": "Seriously, Denis, why are you packing a giant sweater? It's 24 degrees!",
      "ru": "Серьёзно, Денис, зачем ты кладёшь огромный свитер? На улице 24 градуса!"
     },
     {
      "who": "Denis",
      "en": "I know, I know, I'm taking it **in case** the temperature **drops** in the evening. Mountain weather changes fast.",
      "ru": "Знаю, знаю, беру на случай, если вечером похолодает. В горах погода меняется быстро."
     },
     {
      "who": "Rita",
      "en": "Okay, fair point. What about the snacks? **Unless** we **bring** real food, we'll be starving by noon.",
      "ru": "Ладно, логично. А что с едой? Если мы не возьмём нормальную еду, к полудню умрём с голоду."
     },
     {
      "who": "Denis",
      "en": "Relax, I've already made sandwiches and packed some nuts. Oh, and I threw in two power banks **just in case**.",
      "ru": "Расслабься, я уже сделал сэндвичи и сложил орехи. О, и закинул два пауэрбанка на всякий случай."
     },
     {
      "who": "Rita",
      "en": "Good thinking! Hey, can my cousin Kirill join us? He texted five minutes ago.",
      "ru": "Отличная мысль! Слушай, а мой двоюродный брат Кирилл может поехать с нами? Он написал пять минут назад."
     },
     {
      "who": "Denis",
      "en": "Sure, **as long as** he **gets** to the station on time. **If** we **miss** the 8:10 train, we **have** to wait two hours for the next one.",
      "ru": "Конечно, при условии что он приедет на вокзал вовремя. Если пропускаешь поезд в 8:10, приходится ждать два часа до следующего."
     },
     {
      "who": "Rita",
      "en": "Don't worry, **if** he's late, we **won't wait** for him — I'll tell him right now.",
      "ru": "Не переживай, если он опоздает, мы его ждать не будем — я ему прямо сейчас напишу."
     },
     {
      "who": "Denis",
      "en": "Sounds harsh, but necessary. Wait — did you grab a flashlight?",
      "ru": "Звучит жёстко, но справедливо. Погоди — ты взяла фонарик?"
     },
     {
      "who": "Rita",
      "en": "Yep, packed it **in case** we **get** back after dark.",
      "ru": "Ага, взяла на случай, если вернёмся после темноты."
     },
     {
      "who": "Denis",
      "en": "Look at us — actual responsible adults. Let's go **before** we **miss** that train ourselves!",
      "ru": "Посмотри на нас — прямо настоящие ответственные взрослые. Пошли, пока сами не опоздали на этот поезд!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий совет в подкасте о том, как спокойно проходить онлайн-собеседования.",
    "en": "Whenever I prepare for an online interview, I follow a few simple rules. First, I always test my microphone and camera fifteen minutes early — **if** you **rush** at the last minute, something always **goes** wrong. Second, I keep my phone charged next to me **in case** my home Wi-Fi **dies** in the middle of the call. I also print out a copy of my resume **in case** I **forget** a specific date or project number. Honestly, online interviews aren't scary **as long as** you **prepare** your main stories in advance. And remember: **unless** you **ask** questions at the end, the interviewer might think you aren't really interested in the role!",
    "ru": "Каждый раз, когда я готовлюсь к онлайн-собеседованию, я следую нескольким простым правилам. Во-первых, я всегда проверяю микрофон и камеру за пятнадцать минут — если торопиться в последнюю минуту, вечно что-нибудь идёт не так. Во-вторых, я держу рядом заряженный телефон на случай, если домашний Wi-Fi отвалится посреди созвона. Я также распечатываю резюме на случай, если забуду конкретную дату или цифру из проекта. Честно говоря, онлайн-собеседования совсем не страшные, при условии что ты заранее подготовил свои главные истории. И помни: если ты не задашь вопросы в конце, интервьюер может подумать, что тебе не особо интересна эта должность!"
   }
  }
 },
 {
  "id": "b1-08",
  "level": "B1",
  "title": "Second Conditional: нереальное настоящее и гипотезы (were vs was)",
  "goal": "Фантазирую о нереальном: If I were you…",
  "match": [
   "Second Conditional",
   "второй тип условных",
   "нереальное настоящее",
   "If I had I would",
   "If I were you",
   "were vs was",
   "Second Conditional: нереальное настоящее и гипотезы (were vs was)"
  ],
  "tags": [
   "conditionals",
   "second conditional",
   "would"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь, что друг спрашивает тебя: *«Что бы ты сделал, если бы выиграл миллион?»* Или коллега просит совета, и ты отвечаешь: *«На твоём месте я бы поговорил с руководителем напрямую»*. Или ты сидишь в офисе в ноябре и мечтаешь: *«Если бы я сейчас жил у моря, я бы каждый день гулял по пляжу»*."
   },
   {
    "type": "p",
    "text": "Все эти фразы — про **воображаемую, нереальную или маловероятную ситуацию** в настоящем или будущем. В русском мы просто прицепляем к глаголу волшебную частицу **«бы»**. В английском для этого работает **Second Conditional** (условное предложение второго типа)."
   },
   {
    "type": "h",
    "text": "Механика: почему там прошедшее время, если речь про сейчас?"
   },
   {
    "type": "p",
    "text": "Вот главная фишка английского, которую нужно один раз понять — и ты перестанешь путаться навсегда. В английском прошедшее время (`Past Simple`) отвечает не только за дистанцию во времени («это было вчера»), но и за **дистанцию от реальности** («это неправда прямо сейчас, это фантазия»)."
   },
   {
    "type": "p",
    "text": "Поэтому, чтобы сказать «если бы я **сейчас** знал», английский делает шаг назад по времени и говорит `If I knew`. А в главной части появляется `would` (аналог русского «бы») + голый глагол (`V1`)!"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "If",
       "подлежащее",
       "Past Simple (V2), подлежащее",
       "would ('d) / could / might",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Условие (`if`-часть)",
     "Результат (главная часть)",
     "Пример"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "`If + подлежащее + V2 / were`",
      "`подлежащее + would ('d) + V1`",
      "If I __had__ more free time, I__'d learn__ Italian."
     ],
     [
      "➖ Отрицание",
      "`If + подлежащее + didn't + V1 / weren't`",
      "`подлежащее + wouldn't + V1`",
      "If I __didn't have__ to work tomorrow, I __wouldn't set__ an alarm."
     ],
     [
      "❓ Вопрос",
      "`What + would + подлежащее + V1`",
      "`if + подлежащее + V2?`",
      "What __would__ you __do__ if you __found__ a wallet on the street?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Критическое правило:** в части с **`if`** **НИКОГДА не ставится `would`**! Русское «если **бы** у меня было…» так и тянет сказать *If I would have…* ❌ — но английский держит `would` строго за пределами `if`-части: **If I had…, I would…** ✅."
   },
   {
    "type": "h",
    "text": "Четыре главных сценария Second Conditional"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Мечты и нереальное настоящее (прямо сейчас всё иначе)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If I __spoke__ Japanese, I__'d move__ to Osaka for a year.",
      "ru": "*Если бы я говорил по-японски, я бы переехал в Осаку на год.* (Но сейчас я не говорю.)",
      "audio": "b1-08-01.mp3"
     },
     {
      "en": "We__'d buy__ a bigger apartment if prices __weren't__ so crazy.",
      "ru": "*Мы бы купили квартиру побольше, если бы цены не были такими безумными.* (Но они безумные.)",
      "audio": "b1-08-02.mp3"
     },
     {
      "en": "If he __lived__ closer to the office, he __wouldn't spend__ three hours commuting.",
      "ru": "Если бы он жил ближе к офису, он бы не тратил три часа на дорогу.",
      "audio": "b1-08-03.mp3"
     },
     {
      "en": "I__'d help__ you fix your laptop if I __knew__ anything about hardware.",
      "ru": "Я бы помог тебе починить ноутбук, если бы хоть что-то понимал в железе.",
      "audio": "b1-08-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Маловероятная гипотеза в будущем («а что, если вдруг…»)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What __would__ you __do__ if your company suddenly __offered__ you a four-day workweek?",
      "ru": "Что бы ты сделал, если бы твоя компания вдруг предложила четырёхдневную рабочую неделю?",
      "audio": "b1-08-05.mp3"
     },
     {
      "en": "If we __won__ two free tickets to anywhere, where __would__ you __go__?",
      "ru": "Если бы мы выиграли два бесплатных билета куда угодно, куда бы ты полетел?",
      "audio": "b1-08-06.mp3"
     },
     {
      "en": "If everyone __stopped__ using plastic bags, the oceans __would be__ much cleaner.",
      "ru": "Если бы все перестали пользоваться пластиковыми пакетами, океаны были бы гораздо чище.",
      "audio": "b1-08-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Дружеский и деловой совет: `If I were you, I'd…`"
   },
   {
    "type": "p",
    "text": "Одна из самых частотных фраз живого английского! Обязательно запомни её целиком как готовый блок:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__If I were you, I'd__ ask for a raise — you've earned it. — *На твоём месте я бы попросил прибавку",
      "ru": "ты её заслужил.*",
      "audio": "b1-08-08.mp3"
     },
     {
      "en": "__If I were you, I wouldn't__ reply to that email while you're angry.",
      "ru": "На твоём месте я бы не отвечал на это письмо, пока ты злишься.",
      "audio": "b1-08-09.mp3"
     },
     {
      "en": "I__'d double-check__ the contract __if I were you__.",
      "ru": "Я бы перепроверил договор на твоём месте.",
      "audio": "b1-08-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. `could` и `might` вместо `would` — меняем оттенок!"
   },
   {
    "type": "p",
    "text": "В главной части не обязательно всегда ставить `would`. Его можно заменить на:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`could`** = «смог бы» (возможность/способность);",
      "audio": "b1-08-11.mp3"
     },
     {
      "en": "**`might`** = «возможно, бы…» (меньше уверенности).",
      "audio": "b1-08-12.mp3"
     },
     {
      "en": "If I had a car, I __could__ drive you to the airport.",
      "ru": "Если бы у меня была машина, я бы смог отвезти тебя в аэропорт.",
      "audio": "b1-08-13.mp3"
     },
     {
      "en": "If you practiced every day, you __might__ pass the exam on the first try.",
      "ru": "Если бы ты занимался каждый день, ты, возможно, сдал бы экзамен с первого раза.",
      "audio": "b1-08-14.mp3"
     },
     {
      "en": "Notice: `could` может стоять и **в самой `if`-части** (как прошедшая форма от `can`!): *If I __could__ fly, I__'d__ never sit in traffic again.*",
      "ru": "Если бы я умел летать, я бы никогда больше не стоял в пробках.",
      "audio": "b1-08-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Главный спор: `If I were` или `If I was`?"
   },
   {
    "type": "p",
    "text": "В учебниках часто пишут: «С `I / he / she / it` ставь только `were`!» А потом ты включаешь сериал и слышишь *If I was rich…* Кто прав?"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (were vs was):**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`If I were / If he were`**",
      "ru": "традиционная, грамотная норма (так называемое сослагательное наклонение). Она **обязательна** в письменном английском, на экзаменах (B1 Preliminary, IELTS) и **абсолютно всегда** в устойчивой фразе **`If I were you`** (почти никто не говорит *If I was you*).",
      "audio": "b1-08-16.mp3"
     },
     {
      "en": "**`If I was / If she was`** — очень часто звучит в неформальной устной речи носителей (и в Британии, и в США): *If it wasn't so cold, I'd go for a walk.* Понимать на слух это нужно, но если хочешь звучать уверенно в любой ситуации и не терять баллы на тестах",
      "ru": "привыкай к **`were`**!",
      "audio": "b1-08-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском «бы» стоит в **обеих** частях предложения: *«Если **бы** у меня было время, я **бы** пришёл»*. Из-за этой симметрии русскоязычные автоматически пихают `would` в обе части: *If I would have time, I would come* ❌. Запомни жёсткое правило: **в английском «бы» (`would`) живёт только один раз — в главной части, а в части с `if` его заменяет Past Simple!**"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "If I would have more money, I would buy a new laptop",
      "good": "**If I had more money, I would buy a new laptop.**",
      "why": "Самая частая ошибка русскоязычных: в части с `if` никогда не ставится `would`, только Past Simple (`had`)."
     },
     {
      "bad": "If I am you, I'd talk to her",
      "good": "**If I were you, I'd talk to her.**",
      "why": "Совет «на твоём месте» — это нереальная гипотеза (ты не можешь стать другим человеком), поэтому только `If I were you`."
     },
     {
      "bad": "What will you do if you saw a bear?",
      "good": "**What would you do if you saw a bear?**",
      "why": "Нельзя смешивать `will` (First) с `saw` (Second): для воображаемой ситуации в главной части нужен `would`."
     },
     {
      "bad": "If he would be taller, he could play basketball",
      "good": "**If he were taller, he could play basketball.**",
      "why": "В `if`-части вместо `would be` используется `were` (в разговорной речи иногда `was`)."
     },
     {
      "bad": "I would go to the concert if I have a ticket",
      "good": "**I would go to the concert if I had a ticket.**",
      "why": "Главная часть уже в Second Conditional (`would go`), значит и условие про нереальное настоящее требует Past Simple (`had`)."
     },
     {
      "bad": "If she didn't lived so far away, we'd meet more often",
      "good": "**If she didn't live so far away, we'd meet more often.**",
      "why": "После `didn't` всегда идёт начальная форма глагола (`live`, а не `lived`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-08-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If I am you, I wouldn't buy this phone",
     "If I would be you, I didn't buy this phone",
     "If I were you, I wouldn't buy this phone",
     "If I were you, I won't buy this phone"
    ],
    "answer": 2,
    "prompt": "Как грамотно и естественно дать совет другу: «На твоём месте я бы не покупал этот телефон»?",
    "explain": "Стандартная формула совета в Second Conditional — `If I were you, I'd / I wouldn't + V1`."
   },
   {
    "id": "b1-08-q02",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "know",
     "would know",
     "knew",
     "have known"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "If I ___ his phone number, I would call him right now.",
    "explain": "Речь о нереальном настоящем (номера у тебя сейчас нет), поэтому в `if`-части нужен Past Simple (`knew`)."
   },
   {
    "id": "b1-08-q03",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери вопрос: «Куда бы ты поехал, если бы у тебя был месяц отпуска?»",
    "tiles": [
     "Where",
     "would",
     "you",
     "go",
     "if",
     "you had",
     "a month off?",
     "will",
     "would have"
    ],
    "extra": 2,
    "answer": "Where would you go if you had a month off?",
    "explain": "Вопрос в Second Conditional строится как `Where + would + подлежащее + V1 + if + Past Simple`."
   },
   {
    "id": "b1-08-q04",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «If we would live closer to the park, we would walk there every morning.»",
    "answer": "If we lived closer to the park, we would walk there every morning.",
    "accept": [],
    "explain": "В придаточном с `if` `would` не используется — нужен Past Simple (`lived`).",
    "wasFix": true
   },
   {
    "id": "b1-08-q05",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Если бы у меня была машина, я бы смог тебя подвезти».",
    "answer": "If I had a car, I could give you a ride.",
    "accept": [
     "If I had a car, I could drive you.",
     "If I had a car, I could give you a lift."
    ],
    "explain": "Нереальное условие в настоящем (`If I had`) + «смог бы» через модальный глагол `could + V1`."
   },
   {
    "id": "b1-08-q06",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Потому что речь идёт о событиях прошлого года",
     "Потому что в Second Conditional с глаголом `be` в нереальной гипотезе используется форма `were` (в том числе с `I / he / she / it`)",
     "Потому что в британском английском никогда не говорят `I was`",
     "Потому что после `if` всегда стоит множественное число"
    ],
    "answer": 1,
    "audio": "Well, if I were You-Know-Who, I'd want you to feel cut off from everyone else.",
    "prompt": "(цитата Полумны Лавгуд). Почему здесь использовано `were` после `I`?",
    "explain": "`were` — классическая форма глагола `be` в Second Conditional для воображаемой ситуации."
   },
   {
    "id": "b1-08-q07",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "is",
     "will be",
     "were",
     "would be"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Max",
      "en": "Do you think you'll ever get a dog?"
     },
     {
      "who": "Lena",
      "en": "I'd love to! If my apartment ___ bigger, I'd adopt one tomorrow."
     },
     {
      "who": "Max",
      "en": "Same here — mine is tiny too."
     }
    ],
    "explain": "Квартира на самом деле маленькая (нереальное настоящее), и главная часть стоит в Second Conditional (`I'd adopt`), значит нужен `were`."
   },
   {
    "id": "b1-08-q08",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "tell",
     "will tell",
     "told",
     "have told"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате из «Гордости и предубеждения» *\"If I ___ you what he's really like, what he's done.\"* какая форма стоит после `if`?",
    "explain": "В Second Conditional после `if` ставится Past Simple (`told`), хотя речь о настоящем, а не о прошлом."
   },
   {
    "id": "b1-08-q09",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение: «Я бы помог тебе, если бы не был так занят».",
    "tiles": [
     "I",
     "would",
     "help",
     "you",
     "if",
     "I weren't",
     "so busy.",
     "am not",
     "wouldn't be"
    ],
    "extra": 2,
    "answer": "I would help you if I weren't so busy.",
    "explain": "Главная часть (`I would help`) + отрицание с `be` в `if`-части (`if I weren't`)."
   },
   {
    "id": "b1-08-q10",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If I would could speak French, I'd move to Lyon",
     "If I could play the piano, I'd join a band",
     "If I can play the piano, I'd join a band",
     "I could join a band if I can play the piano"
    ],
    "answer": 1,
    "prompt": "В каком предложении **правильно** употреблён `could` в Second Conditional?",
    "explain": "`could` — прошедшая форма `can`, поэтому в `if`-части Second Conditional пишется `If I could + V1`."
   }
  ],
  "summary": {
   "text": "Используй **Second Conditional** (`If + Past Simple, would / could / might + V1`), чтобы говорить о мечтах, нереальном настоящем, маловероятных гипотезах и давать советы через **`If I were you, I'd…`**. Никогда не ставь `would` в часть с `if`, а для глагола `be` в грамотной речи и на экзаменах выбирай **`were`** для всех лиц.",
   "example": {
    "en": "If I had more free time, I'd learn to play the drums.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Well, if I were You-Know-Who, I'd want you to feel cut off from everyone else.",
     "src": "Полумна Лавгуд, «Гарри Поттер и Орден Феникса» (*Harry Potter and the Order of the Phoenix*, 2007)",
     "ru": "«Ну, если бы я была Тем-Кого-Нельзя-Называть, я бы хотела, чтобы ты чувствовал себя отрезанным от всех остальных».",
     "why": "образцовый Second Conditional: `if I were` (нереальная ситуация с `were` после `I`) + `I'd want` (`would + V1`)."
    },
    {
     "en": "If I told you what he's really like, what he's done.",
     "src": "Элизабет Беннет, «Гордость и предубеждение» (*Pride & Prejudice*, 2005)",
     "ru": "«Если бы я рассказала тебе, какой он на самом деле, что он сделал…»",
     "why": "`If I told you` — условие Second Conditional (Past Simple после `if`) о ситуации, которой сейчас нет. Главную часть Лиззи не договаривает, но слушатель её слышит: *…you would understand*."
    },
    {
     "en": "If I were you, I'd wear them every day, every day!",
     "src": "Фиби Буффе, «Друзья» (*Friends*, 1997, сезон 3, серия 13 *The One Where Monica and Richard Are Just Friends*)",
     "ru": "«На твоём месте я бы носила их каждый день, каждый день!»",
     "why": "готовая формула дружеского совета `If I were you, I'd + V1`."
    }
   ],
   "dialogue": {
    "intro": "Олег и Вера сидят в кофейне после тяжёлого рабочего дня и мечтают.",
    "lines": [
     {
      "who": "Oleg",
      "en": "Ugh, I'm so burned out. Honestly, **if I won** the lottery tomorrow, **I'd quit** this job in five seconds.",
      "ru": "Ух, я так выгорел. Честно, если бы я завтра выиграл в лотерею, я бы уволился с этой работы за пять секунд."
     },
     {
      "who": "Vera",
      "en": "Really? What **would you do** all day **if you didn't have to** work?",
      "ru": "Правда? И что бы ты делал целыми днями, если бы тебе не нужно было работать?"
     },
     {
      "who": "Oleg",
      "en": "Easy! **I'd buy** a tiny house near the sea, learn to surf, and open a cozy bookstore.",
      "ru": "Легко! Я бы купил крошечный дом у моря, научился сёрфить и открыл уютный книжный магазин."
     },
     {
      "who": "Vera",
      "en": "Okay, that actually sounds amazing. **If I had** that kind of money, **I'd probably travel** for a whole year first.",
      "ru": "Ладно, это и правда звучит потрясающе. Если бы у меня были такие деньги, я бы сначала, наверное, целый год путешествовала."
     },
     {
      "who": "Oleg",
      "en": "Where **would you go** first?",
      "ru": "Куда бы ты поехала в первую очередь?"
     },
     {
      "who": "Vera",
      "en": "Japan, no question. **If I spoke** even a little Japanese, **I'd stay** in Kyoto for a month just eating ramen.",
      "ru": "В Японию, без вопросов. Если бы я говорила по-японски хотя бы чуть-чуть, я бы осталась в Киото на месяц и просто ела рамен."
     },
     {
      "who": "Oleg",
      "en": "Wait — you don't actually need to win the lottery to take a two-week vacation to Japan, you know.",
      "ru": "Погоди — вообще-то тебе не обязательно выигрывать в лотерею, чтобы взять двухнедельный отпуск в Японию."
     },
     {
      "who": "Vera",
      "en": "True, except my boss would freak out if I asked for two weeks off in October.",
      "ru": "Верно, только мой босс сойдёт с ума, если я попрошу две недели в октябре."
     },
     {
      "who": "Oleg",
      "en": "**If I were you, I'd ask** anyway! The worst he can say is no.",
      "ru": "На твоём месте я бы всё равно спросил! Худшее, что он может сказать — это «нет»."
     },
     {
      "who": "Vera",
      "en": "Hmm, maybe you're right. And **if I were you, I'd update** my CV instead of waiting for a lottery ticket!",
      "ru": "Хм, может, ты и прав. А на твоём месте я бы обновила резюме, вместо того чтобы ждать лотерейный билет!"
     },
     {
      "who": "Oleg",
      "en": "Ouch. Fair point.",
      "ru": "Ай. Справедливо."
     }
    ]
   },
   "monologue": {
    "intro": "Ответ на популярный вопрос из подкаста: «Если бы ты мог поменять одну вещь в своей повседневной жизни, что бы это было?»",
    "en": "That's a fun question. Honestly, **if I could** change one thing right now, **I'd teleport** instead of commuting! Just think about it: **if I didn't spend** two hours a day on crowded trains, **I'd have** ten extra hours every week. **I could** finally go to the gym regularly, cook actual dinners instead of ordering takeout, and read all the books collecting dust on my shelf. Oh, and **if I were** brave enough, **I'd probably move** somewhere warmer for the winter months. Of course, teleportation isn't real — yet — so for now I'm stuck with podcasts and noise-cancelling headphones!",
    "ru": "Забавный вопрос. Честно говоря, если бы я мог прямо сейчас изменить одну вещь, я бы телепортировался вместо поездок на работу! Только подумай: если бы я не тратил по два часа в день на переполненные поезда, у меня было бы десять лишних часов каждую неделю. Я бы наконец смог регулярно ходить в зал, готовить нормальные ужины вместо доставки и прочитать все книги, которые пылятся на полке. О, и если бы я был достаточно смелым, я бы, наверное, переезжал на зимние месяцы куда-нибудь потеплее. Конечно, телепортация нереальна — пока что — так что пока приходится обходиться подкастами и наушниками с шумоподавлением!"
   }
  }
 },
 {
  "id": "b1-09",
  "level": "B1",
  "title": "First vs Second Conditional: реальный шанс или фантазия",
  "goal": "Отличаю реальный шанс от фантазии в условиях",
  "match": [
   "First vs Second Conditional",
   "1 и 2 тип условных сравнение",
   "реальное и нереальное условие",
   "will vs would в условных",
   "First vs Second Conditional: реальный шанс или фантазия"
  ],
  "tags": [
   "conditionals",
   "first conditional",
   "second conditional"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Самый частый вопрос на уровне B1: *«Я знаю формулу First Conditional и знаю формулу Second Conditional — но как мне в живом разговоре за полсекунды решить, какую из них нажать?»*"
   },
   {
    "type": "p",
    "text": "Секрет в том, что выбор между First и Second Conditional часто зависит **не от законов физики, а от того, как ТЫ оцениваешь шансы прямо сейчас**! Одно и то же событие два разных человека могут описать по-разному:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Человек, который реально подался на вакансию в Берлине и ждёт финальный ответ:"
    ]
   },
   {
    "type": "p",
    "text": "*If I __get__ the job, I__'ll move__ to Berlin.* (**First** — для него это реальный сценарий.)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Человек, который просто листает вакансии за кофе и мечтает вслух:"
    ]
   },
   {
    "type": "p",
    "text": "*If I __got__ a job like that, I__'d move__ to Berlin.* (**Second** — для него это пока гипотеза/фантазия.)"
   },
   {
    "type": "p",
    "text": "Если ты перепутаешь тип, носитель тебя поймёт, но **считает не тот посыл**: вместо делового плана прозвучит робкая мечта, или вместо вежливой гипотезы — дерзкая уверенность!"
   },
   {
    "type": "h",
    "text": "Механика: лицом к лицу (сравнительная таблица)"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "First Conditional (реальный шанс): If",
       "Present Simple, will / can / might",
       "V1"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Second Conditional (фантазия / маловероятно): If",
       "Past Simple, would / could / might",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Критерий",
     "First Conditional",
     "Second Conditional"
    ],
    "rows": [
     [
      "**Оценка шансов говорящим**",
      "Реально, вероятно, вполне может случиться",
      "Нереально сейчас, фантазия или крайне маловероятно"
     ],
     [
      "**Время**",
      "Конкретное будущее",
      "Настоящее (противоречит факту) или гипотетическое будущее"
     ],
     [
      "**Глагол после `if`**",
      "Present Simple (`get, rains, don't`)",
      "Past Simple (`got, rained, didn't, were`)"
     ],
     [
      "**Главная часть**",
      "`will / won't / can / may / might` + V1",
      "`would / wouldn't / could / might` + V1"
     ],
     [
      "**Типичные ситуации**",
      "Планы, предупреждения, угрозы, сделки, обещания",
      "Мечты, советы (`If I were you`), опросы «а что, если…», вежливые предложения"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Пары примеров: посмотри, как меняется смысл"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Реальный прогноз vs далёкая фантазия"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If it __rains__ this afternoon, we__'ll cancel__ the picnic.",
      "ru": "*Если сегодня днём пойдёт дождь, мы отменим пикник.* (На небе тучи, шанс вполне реальный → First.)",
      "audio": "b1-09-01.mp3"
     },
     {
      "en": "If it __snowed__ in July, everyone __would lose__ their minds.",
      "ru": "*Если бы в июле пошёл снег, все бы сошли с ума.* (Фантастика → Second.)",
      "audio": "b1-09-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Зависит от говорящего! (Классика B1)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Студент, который учил весь семестр:* If I __pass__ the exam tomorrow, I__'ll celebrate__ with friends. — *Если завтра сдам экзамен, отмечу с друзьями.* (Реальный шанс → First.)",
     "*Студент, который вообще не открывал учебник:* If I __passed__ tomorrow's exam, it __would be__ a miracle! — *Если бы я завтра сдал экзамен, это было бы чудо!* (Сам не верит → Second.)",
     "*Покупатель в автосалоне:* If you __give__ me a discount, I__'ll buy__ it today. — *Если дадите скидку, куплю сегодня.* (Реальная сделка → First.)",
     "*Прохожий у витрины Ferrari:* If I __bought__ that car, I__'d have__ to sell my apartment. — *Если бы я купил эту машину, мне пришлось бы продать квартиру.* (Гипотеза → Second.)"
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Реальное предупреждение vs воображаемый совет"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If you __don't leave__ now, you__'ll miss__ your flight.",
      "ru": "*Если не выйдешь сейчас, опоздаешь на рейс.* (Реальная угроза прямо сейчас → First.)",
      "audio": "b1-09-03.mp3"
     },
     {
      "en": "If I __were__ you, I__'d leave__ twenty minutes earlier.",
      "ru": "*На твоём месте я бы выехал на двадцать минут раньше.* (Гипотетический совет → Second.)",
      "audio": "b1-09-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Когда точно НЕЛЬЗЯ First Conditional (только Second!)"
   },
   {
    "type": "p",
    "text": "Если ситуация **прямо противоречит реальности сейчас**, First Conditional ломает логику:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "У тебя **нет** машины прямо сейчас:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If I have a car, I'll drive you home.*",
      "note": "Звучит, будто ты сам не знаешь, есть ли у тебя машина!",
      "bad": true
     },
     {
      "en": "*If I __had__ a car, I__'d drive__ you home.*",
      "note": "Сейчас машины нет → только Second!",
      "good": true,
      "audio": "b1-09-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Ты сейчас **не** босс:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If I am the boss, I'll cancel Friday meetings.*",
      "bad": true
     },
     {
      "en": "*If I __were__ the boss, I__'d cancel__ Friday meetings.*",
      "good": true,
      "audio": "b1-09-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "5. Вежливость в деловом английском (секретный приём B1!)"
   },
   {
    "type": "p",
    "text": "Иногда носители специально выбирают **Second Conditional** вместо First, даже когда событие вполне реально — чтобы прозвучать **мягче и вежливее**, без нажима:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Прямо (First):* If you __send__ me the file today, it__'ll be__ great.",
     "*Мягче и деликатнее (Second):* If you __could send__ me the file today, that __would be__ great! — *Если бы вы смогли прислать мне файл сегодня, было бы замечательно!*"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Would you mind if I __opened__ the window? — *Вы не возражаете, если я открою окно?* (Обрати внимание: после `Would you mind if…` стоит Past Simple `opened`",
      "ru": "чистый Second Conditional для вежливости!)",
      "audio": "b1-09-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском фразы «если ты придёшь» (реально) и «если бы ты пришёл» (гипотеза) тоже различаются частицей «бы». Но в русском мы часто опускаем «бы» в гипотезах (*«Представь: если я выиграю миллион, я куплю остров»* — говорим в будущем времени!). В английском так делать не стоит: если ты сам понимаешь, что речь о фантазии или о чём-то воображаемом, включай **Second Conditional** (`If I won…, I'd buy…`), а не *If I win, I'll buy*."
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`might` работает в обоих типах!** Не пугайся: `might` («возможно») бывает и в First (*If you hurry, you might catch the bus*), и в Second (*If I won the lottery, I might buy a boat*). Чтобы определить тип предложения, всегда смотри на глагол в **`if`-части**: `hurry` (Present) = First, `won` (Past) = Second!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "*If I win a billion dollars tomorrow, I'll buy an island.* (в контексте шуточной фантазии, когда ты даже не играешь в лотерею)",
      "good": "**If I won a billion dollars tomorrow, I'd buy an island.**",
      "why": "Для нереальной фантазии английский требует Second Conditional, а не кальку русского будущего."
     },
     {
      "bad": "If I have a bike, I would ride to work every day",
      "good": "**If I had a bike, I would ride to work every day.**",
      "why": "Смешение двух типов: если в главной части `would`, то и в `if`-части нужен Past Simple (`had`)."
     },
     {
      "bad": "If it will rain tonight, we would stay home",
      "good": "**If it rains tonight, we'll stay home.**",
      "why": "Сразу две ошибки: `will` нельзя после `if`, а для реального прогноза на сегодня в главной части нужен `will`, а не `would`."
     },
     {
      "bad": "Would you mind if I open the window?",
      "good": "**Would you mind if I opened the window?**",
      "why": "Вежливая формула `Would you mind if…` строится по модели Second Conditional (`Past Simple`). (Хотя в разговорной речи иногда проскакивает `open`, стандарт и тесты требуют `opened`.)"
     },
     {
      "bad": "*If I am taller, I'll play basketball.* (говорит взрослый человек ростом 160 см)",
      "good": "**If I were taller, I'd play basketball.**",
      "why": "Взрослый человек не вырастет завтра, это противоречит реальности → только Second Conditional."
     },
     {
      "bad": "If you would finish this report by 5 p.m., we'll send it to the client",
      "good": "**If you finish this report by 5 p.m., we'll send it to the client.**",
      "why": "Реальный рабочий план на сегодня — обычный First Conditional (`finish` + `will send`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-09-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If we ran, we'd catch the train",
     "If we run, we'll catch the train",
     "If we will run, we catch the train",
     "If we ran, we'll catch the train"
    ],
    "answer": 1,
    "prompt": "Ты реально опаздываешь на вокзал и смотришь на часы. Какая фраза уместна в этой ситуации?",
    "explain": "Ситуация реальная прямо сейчас, есть реальный шанс успеть — нужен First Conditional."
   },
   {
    "id": "b1-09-q02",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "have",
     "will have",
     "had",
     "would have"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I don't have a passport yet, so I can't fly with you. If I ___ one, I'd definitely join the trip!",
    "explain": "Ситуация противоречит реальности сейчас (паспорта нет), поэтому нужен Second Conditional (`If I had…, I'd join`)."
   },
   {
    "id": "b1-09-q03",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери вежливый вопрос: «Ты не возражаешь, если я закрою дверь?»",
    "tiles": [
     "Would",
     "you",
     "mind",
     "if",
     "I",
     "closed",
     "the door?",
     "will close",
     "would close"
    ],
    "extra": 2,
    "answer": "Would you mind if I closed the door?",
    "explain": "Вежливая конструкция `Would you mind if…` использует Past Simple (`closed`), как Second Conditional."
   },
   {
    "id": "b1-09-q04",
    "type": "fix",
    "tag": "conditionals",
    "prompt": "Найди ошибку",
    "text": "If she gets that promotion next month, she would buy a new car.",
    "answer": 8,
    "fixed": "If she gets that promotion next month, she will buy a new car.",
    "explain": "В `if`-части стоит Present Simple (`gets`) для реального шанса, поэтому в главной части должен быть `will` (First Conditional)."
   },
   {
    "id": "b1-09-q05",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Если завтра будет солнечно, мы пойдём на пляж».",
    "answer": "If it is sunny tomorrow, we'll go to the beach.",
    "accept": [
     "If it's sunny tomorrow, we will go to the beach."
    ],
    "explain": "Реальный прогноз погоды на завтра передаётся через First Conditional (`Present Simple + will`)."
   },
   {
    "id": "b1-09-q06",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Она профессиональная певица и скоро поедет в горы",
     "Она считает, что у неё нет таких вокальных данных — это воображаемая ситуация",
     "Она потеряла голос на прошлой неделе, но завтра он вернётся",
     "Она поёт в горах каждое лето"
    ],
    "answer": 1,
    "audio": "If I had the vocal capacity, I would sing this from every mountaintop.",
    "prompt": "(цитата Джамилы Лискотт). Что форма `had … would sing` сообщает нам о её певческих способностях?",
    "explain": "Second Conditional показывает, что условие не соответствует реальности прямо сейчас."
   },
   {
    "id": "b1-09-q07",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "am",
     "will be",
     "were",
     "would be"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Have you applied for the internship in London?"
     },
     {
      "who": "Dima",
      "en": "No, my English isn't strong enough yet. If I ___ fluent, I'd apply immediately."
     },
     {
      "who": "Kate",
      "en": "You should still try next year!"
     }
    ],
    "explain": "Дима прямо говорит, что сейчас он ещё не свободно владеет языком — это нереальное настоящее (Second Conditional)."
   },
   {
    "id": "b1-09-q08",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "Потому что речь идёт о реальном выборе и его реальном последствии в будущем (First Conditional)",
     "Потому что `would` нельзя использовать со словом `never`",
     "Потому что это совет через `If I were you`",
     "Потому что это научный факт (Zero Conditional)"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "В цитате Мастера Шифу *\"If you only do what you can do, you ___ never be more than you are now\"* почему выбран именно `will`, а не `would`?",
    "explain": "First Conditional (`do` + `will`) описывает реальный, вероятный исход в жизни героя."
   },
   {
    "id": "b1-09-q09",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери предложение: «Если бы мы могли работать откуда угодно, мы бы переехали в Испанию».",
    "tiles": [
     "If",
     "we",
     "could",
     "work",
     "from anywhere,",
     "we'd move",
     "to Spain.",
     "can",
     "we'll move"
    ],
    "extra": 2,
    "answer": "If we could work from anywhere, we'd move to Spain.",
    "explain": "Гипотетический сценарий (сейчас мы так не можем) требует Second Conditional (`could` + `'d move`)."
   },
   {
    "id": "b1-09-q10",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If I will see him, I tell him. / If I saw him, I'll tell him",
     "If I see Tom at the office, I'll give him your note. / If I saw a ghost, I'd scream",
     "If I am a millionaire, I'd buy a yacht. / If it snows tomorrow, we'd stay home",
     "If I had time tonight, I'll cook. / If you press this button, it would stop"
    ],
    "answer": 1,
    "prompt": "В какой паре предложений **оба** предложения грамматически правильные и логичные?",
    "explain": "Встретить коллегу в офисе — реально (First: `see` + `'ll give`), увидеть призрака — фантазия (Second: `saw` + `'d scream`)."
   }
  ],
  "summary": {
   "text": "Выбор между First и Second Conditional — это твой «датчик реальности»: если шанс реальный (планы, сделки, предупреждения) — бери **First** (`Present Simple + will`); если это фантазия, противоречие текущему факту, совет (`If I were you`) или особая вежливость — бери **Second** (`Past Simple + would/could`). Никогда не склеивай половинки от разных типов!",
   "example": {
    "en": "If I get the bonus, I'll book a flight; if I won the lottery, I'd buy the whole airline.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "If you only do what you can do, you will never be more than you are now.",
     "src": "Мастер Шифу, «Кунг-фу Панда 3» (*Kung Fu Panda 3*, 2016)",
     "ru": "«Если ты будешь делать только то, что уже умеешь, ты никогда не станешь больше, чем ты есть сейчас».",
     "why": "**First Conditional** (`If you only do…`, `you will never be…`) — реальный жизненный выбор, который прямо сейчас стоит перед По, и его реальное последствие."
    },
    {
     "en": "If you don't try anything new, you'll never fail!",
     "src": "Стью Хоппс, «Зверополис» (*Zootopia*, 2016)",
     "ru": "«Если не будешь пробовать ничего нового, никогда не потерпишь неудачу!»",
     "why": "**First Conditional** (`If you don't try…`, `you'll never fail`) — практический (хоть и комично осторожный) план действий, который отец считает абсолютно реальным."
    },
    {
     "en": "If I had the vocal capacity, I would sing this from every mountaintop.",
     "src": "Джамила Лискотт, TED Talk *3 ways to speak English* (2014) ▶️ https://youtu.be/k9fmJ5xQ_mc?t=130",
     "ru": "«Если бы у меня были вокальные данные, я бы пела это с вершины каждой горы».",
     "why": "**Second Conditional** (`If I had…`, `I would sing…`) — яркий контраст с цитатами выше: на самом деле у неё нет певческого голоса, поэтому это чистая гипотеза, противоречащая реальности."
    }
   ],
   "dialogue": {
    "intro": "Алина и Стас обсуждают корпоративный конкурс стартап-идей и шуточный спор о переезде.",
    "lines": [
     {
      "who": "Stas",
      "en": "So, are you actually pitching your app idea on Friday?",
      "ru": "Так ты реально будешь питчить идею своего приложения в пятницу?"
     },
     {
      "who": "Alina",
      "en": "Yeah, I'm nervous though. **If** the judges **like** it, they**'ll fund** a prototype!",
      "ru": "Да, хотя я и нервничаю. Если жюри понравится, они профинансируют прототип!"
     },
     {
      "who": "Stas",
      "en": "That's huge! And what **will you do if** they **say** no?",
      "ru": "Это круто! А что ты будешь делать, если они скажут «нет»?"
     },
     {
      "who": "Alina",
      "en": "Honestly, **if** it **doesn't win**, I**'ll just build** a small version on weekends anyway.",
      "ru": "Честно, если она не победит, я всё равно просто соберу небольшую версию на выходных."
     },
     {
      "who": "Stas",
      "en": "Love that attitude. Hey, just imagine — what **would you do if** some giant tech company **offered** to buy your app for ten million?",
      "ru": "Обожаю такой настрой. Слушай, а представь — что бы ты сделала, если бы какая-нибудь гигантская тех-компания предложила купить твоё приложение за десять миллионов?"
     },
     {
      "who": "Alina",
      "en": "Haha, okay, now we're dreaming! **If** someone **offered** me ten million, I**'d definitely sell** it and pay off my parents' mortgage first.",
      "ru": "Ха-ха, ладно, теперь мы уже мечтаем! Если бы кто-то предложил мне десять миллионов, я бы точно продала и первым делом закрыла ипотеку родителей."
     },
     {
      "who": "Stas",
      "en": "Respect. **If I had** ten million, I**'d probably buy** a small coffee roastery in Portugal.",
      "ru": "Уважаю. Если бы у меня было десять миллионов, я бы, наверное, купил маленькую обжарочную кофейню в Португалии."
     },
     {
      "who": "Alina",
      "en": "Wait — you don't even drink coffee!",
      "ru": "Погоди — ты же даже кофе не пьёшь!"
     },
     {
      "who": "Stas",
      "en": "Good point. Okay, a bakery then. By the way, **would you mind if** I **tested** your prototype before Friday?",
      "ru": "Справедливо. Ладно, тогда пекарню. Кстати, ты не против, если я потестирую твой прототип до пятницы?"
     },
     {
      "who": "Alina",
      "en": "Not at all! **If** you **stop** by my desk after lunch, I**'ll show** you the demo.",
      "ru": "Совсем нет! Если заглянешь ко мне после обеда, я покажу тебе демо."
     },
     {
      "who": "Stas",
      "en": "Deal!",
      "ru": "Договорились!"
     }
    ]
   },
   "monologue": {
    "intro": "Мысли вслух перед важным решением о переезде на новую работу.",
    "en": "I'm trying to decide whether to take a job offer in another city, and my brain keeps switching between realistic plans and wild daydreams. Realistically, **if I accept** the offer, I**'ll earn** 30% more and I**'ll get** to lead my own small team. On the other hand, **if I move** away, I**'ll see** my family much less often. Of course, **if I had** a private jet, that **wouldn't be** a problem at all! And **if I could** work 100% remotely from home while keeping the higher salary, I**'d sign** the contract in a heartbeat. Sadly, that's not on the table — so **if they agree** to at least two remote days a week, I think I**'ll go** for it.",
    "ru": "Я пытаюсь решить, принимать ли оффер в другом городе, и мой мозг постоянно переключается между реалистичными планами и безумными мечтами. Если смотреть реально: если я приму предложение, я буду зарабатывать на 30% больше и возглавлю собственную небольшую команду. С другой стороны, если я перееду, я буду гораздо реже видеть семью. Конечно, если бы у меня был частный самолёт, это вообще не было бы проблемой! И если бы я мог работать полностью удалённо из дома с той же высокой зарплатой, я бы подписал контракт не раздумывая. К сожалению, такого варианта нет — так что если они согласятся хотя бы на два удалённых дня в неделю, думаю, я рискну."
   }
  }
 },
 {
  "id": "b1-10",
  "level": "B1",
  "title": "I wish / If only + Past Simple и wish + would",
  "goal": "Выражаю сожаления и желания: I wish, If only",
  "match": [
   "I wish",
   "If only",
   "wish + Past Simple",
   "wish + would",
   "сожаление о настоящем",
   "раздражение wish would",
   "I wish / If only + Past Simple и wish + would"
  ],
  "tags": [
   "wish",
   "conditionals",
   "modals",
   "would"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Как сказать по-английски *«Жаль, что я не знаю испанский»*, *«Хотел бы я жить ближе к центру»*, *«Эх, хоть бы дождь наконец перестал!»* или *«Как же хочется, чтобы ты перестал перебивать!»*?"
   },
   {
    "type": "p",
    "text": "В русском мы пользуемся словами «жаль, что…», «хоть бы…», «хотел бы я…». В английском всю эту палитру эмоций — от тихого сожаления о настоящем до громкого раздражения чужими привычками — закрывает одна компактная конструкция: **`I wish…`** и её более эмоциональная сестра **`If only…`** («Вот если бы только…!»)."
   },
   {
    "type": "h",
    "text": "Механика: снова «шаг назад от реальности»"
   },
   {
    "type": "p",
    "text": "Помнишь фокус из Second Conditional? Чтобы показать, что в реальности всё **не так**, английский отступает на одно время назад! Поэтому после `I wish` / `If only` мы **не ставим настоящее время** — даже когда жалеем о том, что происходит прямо сейчас!"
   },
   {
    "type": "p",
    "text": "На уровне B1 нужно твёрдо освоить **две** главные модели:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "1. Сожаление о настоящем (хочу, чтобы сейчас было иначе): I wish / If only",
       "Past Simple (V2 / were / could)"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "2. Раздражение или просьба об изменении поведения: I wish / If only",
       "подлежащее",
       "would / wouldn't",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Модель",
     "Эмоция и смысл",
     "Формула",
     "Пример"
    ],
    "rows": [
     [
      "**I wish + Past Simple**",
      "Сожаление о текущей ситуации/факте",
      "`I wish + подлежащее + V2 / didn't + V1`",
      "I wish I __had__ more patience. *(Жаль, что у меня мало терпения.)*"
     ],
     [
      "**I wish + were**",
      "Сожаление с глаголом `be` (в разг. бывает `was`)",
      "`I wish + подлежащее + were / weren't`",
      "I wish it __weren't__ so cold today. *(Жаль, что сегодня так холодно.)*"
     ],
     [
      "**I wish + could**",
      "Сожаление о том, что я/кто-то чего-то **не может**",
      "`I wish + подлежащее + could + V1`",
      "I wish I __could__ speak French. *(Жаль, что я не умею говорить по-французски.)*"
     ],
     [
      "**I wish + would / wouldn't**",
      "Раздражение от чужой привычки, жалоба, нетерпеливое «хоть бы уже…!»",
      "`I wish + другой человек / погода + would(n't) + V1`",
      "I wish he __wouldn't__ check his phone during dinner! *(Хоть бы он перестал пялиться в телефон за ужином!)*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем обе модели в деталях"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `I wish / If only + Past Simple` — тихое сожаление о настоящем"
   },
   {
    "type": "p",
    "text": "Речь о фактах и состояниях, которые сейчас тебя не устраивают (и быстро их не поменяешь):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I wish I __lived__ in a warmer climate.",
      "ru": "*Хотел бы я жить в более тёплом климате.* (Но живу в холодном.)",
      "audio": "b1-10-01.mp3"
     },
     {
      "en": "She wishes she __didn't have__ to work on Saturdays.",
      "ru": "Она жалеет, что ей приходится работать по субботам.",
      "audio": "b1-10-02.mp3"
     },
     {
      "en": "I wish we __knew__ the exact address — we've been circling the block for ten minutes. — *Жаль, что мы не знаем точный адрес",
      "ru": "мы уже десять минут кружим вокруг квартала.*",
      "audio": "b1-10-03.mp3"
     },
     {
      "en": "__If only__ I __were__ better at remembering names!",
      "ru": "*Вот если бы я только лучше запоминал имена!* (`If only` звучит сильнее и драматичнее, чем `I wish`.)",
      "audio": "b1-10-04.mp3"
     },
     {
      "en": "I wish I __could__ join you guys tonight, but I have an early flight.",
      "ru": "Жаль, что я не могу присоединиться к вам сегодня вечером, но у меня ранний рейс.",
      "audio": "b1-10-05.mp3"
     },
     {
      "en": "__If only__ there __were__ more hours in a day!",
      "ru": "Эх, было бы в сутках побольше часов!",
      "audio": "b1-10-06.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Обрати внимание на лицо глагола `wish`!** Само слово `wish` меняется как обычный глагол: *I wish*, *he wishes*, *they wished*. Меняется именно то, что стоит **после** него!"
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `I wish / If only + would / wouldn't` — раздражение и желание, чтобы кто-то (или что-то) изменился"
   },
   {
    "type": "p",
    "text": "Эту формулу включают, когда тебя **бесит** чья-то привычка или ситуация, которая зависит от чужой воли (или от погоды/техники, как будто у них есть характер):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I wish you __would listen__ to me when I'm talking!",
      "ru": "Хоть бы ты слушал меня, когда я говорю!",
      "audio": "b1-10-07.mp3"
     },
     {
      "en": "I wish my upstairs neighbor __wouldn't play__ loud music at midnight.",
      "ru": "Хоть бы мой сосед сверху перестал врубать громкую музыку в полночь!",
      "audio": "b1-10-08.mp3"
     },
     {
      "en": "I wish this rain __would stop__! We've been stuck inside all weekend.",
      "ru": "Хоть бы этот дождь уже закончился! Мы все выходные просидели дома.",
      "audio": "b1-10-09.mp3"
     },
     {
      "en": "__If only__ my laptop __wouldn't freeze__ every time I open a video call!",
      "ru": "Вот бы мой ноутбук перестал зависать каждый раз, когда я открываю видеозвонок!",
      "audio": "b1-10-10.mp3"
     },
     {
      "en": "I wish people __would stop__ sending five-minute voice messages.",
      "ru": "Хоть бы люди перестали присылать пятиминутные голосовые!",
      "audio": "b1-10-11.mp3"
     },
     {
      "en": "I wish she __would reply__ to my message — it's been two days. — *Хоть бы она уже ответила на моё сообщение",
      "ru": "прошло два дня.*",
      "audio": "b1-10-12.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**ДВА ЖЕЛЕЗНЫХ ЗАПРЕТА для `wish + would`:**"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Нельзя про самого себя (`I wish I would…` ❌)!** Ты сам управляешь своими действиями — странно жаловаться на себя через `would`. Про себя используй **`could`** (*I wish I could sleep longer*) или **Past Simple** (*I wish I didn't procrastinate so much*).",
     "**Нельзя со статичными состояниями, которые не зависят от воли (`be tall`, `have blue eyes`, `live`, `know`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I wish I would be taller.* / ❌ *I wish the apartment would be bigger.*",
      "bad": true
     },
     {
      "en": "*I wish I __were__ taller.* / ✅ *I wish the apartment __were__ bigger.*",
      "good": true,
      "audio": "b1-10-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: `wish` vs `hope`!"
   },
   {
    "type": "p",
    "text": "Это ошибка №1 у русскоязычных! По-русски и «надеюсь», и «хотел бы» часто звучат похоже (*«Хочу, чтобы завтра была хорошая погода»*). В английском между **`wish`** и **`hope`** — пропасть:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`hope`** = **реальная надежда** на будущее (это вполне может сбыться!) → после `hope` идёт обычное **Present Simple** или **will**:",
      "audio": "b1-10-14.mp3"
     },
     {
      "en": "*I __hope__ you __pass__ the exam tomorrow!*",
      "note": "Надеюсь, ты завтра сдашь экзамен!",
      "good": true,
      "audio": "b1-10-15.mp3"
     },
     {
      "en": "*I __hope__ it __doesn't rain__ this weekend.*",
      "good": true,
      "audio": "b1-10-16.mp3"
     },
     {
      "en": "**`wish`** = **нереальное сожаление** (сейчас всё наоборот!) или **раздражение** → после `wish` идёт **Past Simple** или **would**:",
      "audio": "b1-10-17.mp3"
     },
     {
      "en": "*I wish you pass the exam.*",
      "note": "Звучит чужеродно!",
      "bad": true
     },
     {
      "en": "*I __wish__ I __didn't have__ an exam tomorrow.*",
      "good": true,
      "audio": "b1-10-18.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Исключение — только короткие поздравления **с существительным** (без глагола): *I wish you luck! We wish you a Merry Christmas!*"
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Анонс на B2 (`I wish + Past Perfect`):** Если ты жалеешь о **прошлом** (*«Жаль, что я вчера не пошёл»*), на уровне B2 подключается Past Perfect: *I wish I hadn't eaten so much yesterday.* На B1 нам важно чётко держать **настоящее** (`I wish + Past Simple`) и **раздражение** (`I wish + would`), но если услышишь `I wish I had done` в кино — знай, что это сожаление о прошлом!"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Разговорное `was` вместо `were`:** Точно как в Second Conditional, в живой речи носители нередко говорят *I wish I was rich* или *I wish he was here*. На экзаменах и в аккуратной речи предпочтительнее **`were`**."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I wish I have more free time",
      "good": "**I wish I had more free time.**",
      "why": "После `I wish` для сожаления о настоящем нельзя ставить Present Simple — нужен сдвиг в Past Simple (`had`)."
     },
     {
      "bad": "I wish I would speak Spanish fluently",
      "good": "**I wish I spoke Spanish fluently.** (или **I wish I could speak…**)",
      "why": "Запрещено использовать `would` про самого себя (`I wish I would…`) и про статичные навыки/состояния!"
     },
     {
      "bad": "I wish you will have a nice trip!",
      "good": "**I hope you have a nice trip!** (или **I wish you a nice trip!**)",
      "why": "Для реального пожелания/надежды с глаголом нужен `hope`, а не `wish + will`."
     },
     {
      "bad": "I wish my apartment would be closer to the metro",
      "good": "**I wish my apartment were closer to the metro.**",
      "why": "Расположение квартиры — статичный факт, а не чьё-то раздражающее поведение; нужен Past Simple (`were`), не `would be`."
     },
     {
      "bad": "I wish you stop tapping your pen on the desk!",
      "good": "**I wish you would stop tapping your pen on the desk!**",
      "why": "Когда раздражаешься из-за чужого действия и хочешь, чтобы человек перестал, нужен `would + V1`."
     },
     {
      "bad": "If only I can drive a car!",
      "good": "**If only I could drive a car!**",
      "why": "После `If only`, как и после `I wish`, глагол `can` сдвигается в `could`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-10-q01",
    "type": "choice",
    "tag": "wish",
    "options": [
     "I wish he didn't leave his mug on my desk right now",
     "I wish he wouldn't leave his mug on my desk!",
     "I hope he wouldn't leave his mug on my desk",
     "I wish he doesn't leave his mug on my desk"
    ],
    "answer": 1,
    "prompt": "Тебя бесит, что коллега постоянно оставляет грязную кружку на твоём столе. Как выразить раздражение?",
    "explain": "Раздражение от чужой повторяющейся привычки выражается через `I wish + подлежащее + wouldn't + V1`."
   },
   {
    "id": "b1-10-q02",
    "type": "fill",
    "tag": "wish",
    "options": [
     "live",
     "will live",
     "lived",
     "would live"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "It's so noisy on this street. I wish we ___ in a quieter neighborhood.",
    "explain": "Это сожаление о текущем состоянии (живём здесь), поэтому нужен Past Simple (`lived`), а не `would live`."
   },
   {
    "id": "b1-10-q03",
    "type": "build",
    "tag": "wish",
    "prompt": "Собери предложение: «Жаль, что я не умею играть на гитаре».",
    "tiles": [
     "I",
     "wish",
     "I",
     "could",
     "play",
     "the guitar.",
     "can",
     "would"
    ],
    "extra": 2,
    "answer": "I wish I could play the guitar.",
    "explain": "Сожаление о том, что ты сам чего-то не умеешь/не можешь, строится через `I wish I could + V1`."
   },
   {
    "id": "b1-10-q04",
    "type": "type",
    "tag": "wish",
    "prompt": "Исправь предложение: «I wish I would be taller so I could reach the top shelf.»",
    "answer": "I wish I were taller so I could reach the top shelf.",
    "accept": [],
    "explain": "Нельзя использовать `would` про самого себя и про неизменяемые состояния (`be tall`) — нужен Past Simple (`were`).",
    "wasFix": true
   },
   {
    "id": "b1-10-q05",
    "type": "type",
    "tag": "wish",
    "prompt": "Переведи на английский: «Надеюсь, завтра не будет дождя». (Выбери правильный глагол: *wish* или *hope*!)",
    "answer": "I hope it doesn't rain tomorrow.",
    "accept": [
     "I hope it won't rain tomorrow."
    ],
    "explain": "Это реальная надежда на будущее, поэтому используется `hope + Present Simple / will`, а не `wish`."
   },
   {
    "id": "b1-10-q06",
    "type": "listen",
    "tag": "wish",
    "options": [
     "Что ответ был простым в прошлом, но стал сложным",
     "Что на самом деле ответ сейчас совсем не простой, и она об этом сожалеет",
     "Что она раздражена на свою дочь",
     "Что ответ станет простым завтра"
    ],
    "answer": 1,
    "audio": "I wish the answer were easy... I wish I could tell that to my daughter.",
    "prompt": "(цитата Шерил Сэндберг). Что означает форма `were` в первой части?",
    "explain": "`I wish + Past Simple (were)` выражает сожаление о том, что реальность прямо сейчас иная."
   },
   {
    "id": "b1-10-q07",
    "type": "dialog",
    "tag": "wish",
    "options": [
     "I wish it stops",
     "I wish it stopped",
     "I wish it would stop",
     "I hope it would stop"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Sam",
      "en": "Look at the sky — it's been pouring for three hours!"
     },
     {
      "who": "Nadia",
      "en": "Ugh, ___! I want to go for a walk."
     },
     {
      "who": "Sam",
      "en": "Maybe it'll clear up by five."
     }
    ],
    "explain": "Нетерпеливое желание/раздражение по поводу затянувшейся погоды передаётся через `I wish + it would stop`."
   },
   {
    "id": "b1-10-q08",
    "type": "fill",
    "tag": "wish",
    "options": [
     "don't",
     "didn't",
     "wouldn't",
     "won't"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Коллега постоянно перебивает тебя на встречах: *\"I'm in the middle of something. I wish you ___ interrupt me all the time.\"* Какое слово передаёт раздражение?",
    "explain": "Жалоба на чужое поведение прямо сейчас или регулярно строится через `I wish you wouldn't + V1`."
   },
   {
    "id": "b1-10-q09",
    "type": "build",
    "tag": "wish",
    "prompt": "Собери предложение: «Вот если бы у меня только было больше времени!»",
    "tiles": [
     "If only",
     "I",
     "had",
     "more",
     "time!",
     "have",
     "would have"
    ],
    "extra": 2,
    "answer": "If only I had more time!",
    "explain": "После `If only` для сожаления о настоящем нужен Past Simple (`had`)."
   },
   {
    "id": "b1-10-q10",
    "type": "choice",
    "tag": "wish",
    "options": [
     "I wish I would have a bigger kitchen",
     "I wish you will get the job!",
     "I wish my brother would text me back faster",
     "If only she doesn't live so far away!"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "В (c) жалоба на чужое поведение с `would + V1` построена идеально; в (a) нельзя `would` про себя/владение, в (b) нужен `hope`, в (d) нужен Past Simple (`didn't live`)."
   }
  ],
  "summary": {
   "text": "Используй **`I wish / If only + Past Simple / were / could`**, когда сожалеешь о факте в настоящем (*I wish I knew*), и **`I wish + кто-то другой + would / wouldn't + V1`**, когда тебя раздражает чьё-то поведение или погода (*I wish you wouldn't interrupt*). Не используй `would` про себя, а для реальных надежд на будущее выбирай **`hope`**, а не `wish`.",
   "example": {
    "en": "I wish I lived closer to the beach, and I wish this rain would finally stop!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I wish the answer were easy... I wish I could tell that to my daughter. But it's not that simple.",
     "src": "Шерил Сэндберг, TED Talk *Why we have too few women leaders* (2010) ▶️ https://youtu.be/18uDutylDa4?t=423",
     "ru": "«Я бы хотела, чтобы ответ был простым... Хотела бы я сказать это своей дочери. Но всё не так просто».",
     "why": "сразу две идеальные модели сожаления о настоящем — `I wish the answer were` (форма `were` после единственного числа!) и `I wish I could tell` (`could` для сожаления о невозможности)."
    },
    {
     "en": "I wish I didn't love you so much.",
     "src": "Ильза Лунд, «Касабланка» (*Casablanca*, 1942)",
     "ru": "«Лучше бы я не любила тебя так сильно».",
     "why": "`I wish + Past Simple` (`didn't love`) — сожаление о том, что есть сейчас. Чувство настоящее, а время глагола — прошедшее."
    }
   ],
   "dialogue": {
    "intro": "Тёма и Ира застряли в пробке по дороге за город в пятницу вечером.",
    "lines": [
     {
      "who": "Ira",
      "en": "Oh, come on! We haven't moved an inch in ten minutes. **I wish** this traffic **would** just **move**!",
      "ru": "Ой, да ладно! Мы не сдвинулись ни на сантиметр за десять минут. Хоть бы эта пробка уже поехала!"
     },
     {
      "who": "Tema",
      "en": "Tell me about it. **I wish** we **had** a helicopter right now.",
      "ru": "И не говори. Хотел бы я, чтобы у нас прямо сейчас был вертолёт."
     },
     {
      "who": "Ira",
      "en": "Or even just a train station near the cabin. **If only** I **didn't live** on the opposite side of the city — we wasted an hour just getting to the highway!",
      "ru": "Или хотя бы ж/д станция рядом с домиком. Вот если бы я только не жила на противоположном конце города — мы потеряли час, просто чтобы выехать на трассу!"
     },
     {
      "who": "Tema",
      "en": "Hey, at least we're not working. Though **I wish** my boss **wouldn't send** Slack messages at 7 p.m. on a Friday.",
      "ru": "Эй, по крайней мере, мы не работаем. Хотя хотелось бы, чтобы мой босс перестал писать в Slack в семь вечера в пятницу."
     },
     {
      "who": "Ira",
      "en": "Wait, did he just text you? Put your phone on airplane mode!",
      "ru": "Погоди, он только что тебе написал? Включи авиарежим!"
     },
     {
      "who": "Tema",
      "en": "**I wish** I **could**, honestly, but the client might still need one quick file.",
      "ru": "Хотел бы я, честно, но клиенту всё ещё может понадобиться один файл."
     },
     {
      "who": "Ira",
      "en": "Ugh, **I wish** people **would respect** weekend boundaries. Oh no — is it starting to rain?",
      "ru": "Ух, хоть бы люди научились уважать границы выходных. О нет — неужели начинается дождь?"
     },
     {
      "who": "Tema",
      "en": "Yep. **If only** it **weren't** raining! Well, I **hope** the weather clears up by tomorrow morning.",
      "ru": "Ага. Эх, вот бы не шёл дождь! Ну, надеюсь, к завтрашнему утру погода прояснится."
     },
     {
      "who": "Ira",
      "en": "Same. Turn up the music — at least we've got snacks!",
      "ru": "Я тоже. Сделай музыку погромче — по крайней мере, у нас есть перекус!"
     }
    ]
   },
   "monologue": {
    "intro": "Ироничная запись в сторис про жизнь с новым соседом по квартире.",
    "en": "Don't get me wrong, my new roommate is a really nice guy, but living together is an adventure. First of all, **I wish** he **would wash** his dishes instead of building a tower in the sink. Second, **I wish** he **wouldn't take** speakerphone calls in the kitchen at 7 a.m.! On the other hand, **I wish** I **were** a bit more direct so I could just bring it up without feeling awkward. **If only** rent **weren't** so expensive in this city — I'd love to have my own tiny studio! For now, I **hope** we can have a chill chat tonight and set a few house rules.",
    "ru": "Не поймите меня неправильно, мой новый сосед по квартире — правда отличный парень, но жить вместе — то ещё приключение. Во-первых, хоть бы он мыл за собой посуду вместо того, чтобы строить башню в раковине. Во-вторых, хотелось бы, чтобы он перестал разговаривать по громкой связи на кухне в 7 утра! С другой стороны, жаль, что я не чуть более прямой человек, чтобы просто спокойно поднять эту тему без неловкости. Вот если бы аренда в этом городе не была такой дорогой — я бы с радостью снимал свою крошечную студию! А пока надеюсь, что сегодня вечером мы спокойно поболтаем и договоримся о паре правил дома."
   }
  }
 },
 {
  "id": "b1-11",
  "level": "B1",
  "title": "Модальные глаголы вероятности в настоящем: must, might, may, could, can't (+ be doing)",
  "goal": "Делаю выводы и догадки о настоящем: must, might, can't",
  "match": [
   "модальные вероятности",
   "must be",
   "can't be",
   "might be",
   "could be",
   "modals of deduction",
   "логические выводы в настоящем",
   "must be doing",
   "Модальные глаголы вероятности в настоящем: must, might, may, could, can't (+ be doing)"
  ],
  "tags": [
   "modals",
   "deduction",
   "probability"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В обычной речи мы постоянно играем в Шерлока Холмса — делаем выводы по уликам:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Друг только что прилетел 12-часовым рейсом → *«Он, должно быть, ужасно устал!»*",
     "В окне горит свет, но никто не открывает → *«Может, он в душе?»*",
     "Тебе говорят, что наш тихий бухгалтер выиграл рок-фестиваль → *«Да не может быть! Ты шутишь!»*"
    ]
   },
   {
    "type": "p",
    "text": "На уровне A1–A2 ты знал `must` как обязанность («должен»), а `can't` как невозможность («не умею/нельзя»). На уровне B1 у этих же модальных глаголов открывается **вторая жизнь** — **логические выводы и догадки (Modals of Deduction)** о том, что происходит прямо сейчас."
   },
   {
    "type": "h",
    "text": "Механика: шкала уверенности (от 100% «ДА» до 100% «НЕТ»)"
   },
   {
    "type": "p",
    "text": "Забудь слово *maybe* в каждом предложении — смотри, какая точная шкала есть в английском:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Подлежащее",
       "must / may / might / could / can't",
       "V1 (состояние) или be",
       "V-ing (действие сейчас)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Уверенность",
     "Модальный глагол",
     "Русский смысл",
     "Пример (состояние)",
     "Пример (действие сейчас: `be + V-ing`)"
    ],
    "rows": [
     [
      "**~95–100% ДА** *(уверен, что правда)*",
      "**`must`**",
      "*должно быть, наверняка*",
      "She __must be__ exhausted after that flight.",
      "He's not answering — he __must be driving__."
     ],
     [
      "**~30–50% МОЖЕТ БЫТЬ** *(возможно, не уверен)*",
      "**`might` / `may` / `could`**",
      "*может быть, возможно*",
      "That __might be__ her brother. <br> Where's Alex? He __could be__ at the gym.",
      "Don't knock loudly — the baby __might be sleeping__."
     ],
     [
      "**~30–50% МОЖЕТ И НЕТ** *(возможно, не…)*",
      "**`might not` / `may not`** *(⚠️ НЕ `couldn't`!)*",
      "*возможно, и нет*",
      "She __might not know__ about the meeting.",
      "He __may not be working__ today."
     ],
     [
      "**~95–100% НЕТ** *(уверен, что неправда!)*",
      "**`can't`** *(⚠️ НЕ `mustn't`!)*",
      "*не может быть, чтобы…*",
      "That __can't be__ true! You just ate lunch!",
      "They __can't be waiting__ outside — it's minus twenty!"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Две ловушки-убийцы, которые нужно запомнить сразу"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Ловушка №1: противоположность `must be` — это `can't be`, а НЕ `mustn't be`!"
   },
   {
    "type": "p",
    "text": "Это шокирует многих, потому что для обязанности отрицание — `mustn't` («нельзя»). Но для **догадки** всё иначе:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Ты уверен, что это **правда**: *He __must be__ at home — his car is outside.* (*Он наверняка дома.*)",
     "Ты уверен, что это **неправда**: *He __can't be__ at home — I just saw him at the mall!* (*Не может быть, что он дома!*)"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He mustn't be at home.*",
      "ru": "В значении «не может быть» так говорить **нельзя**!",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Ловушка №2: `might not` ≠ `couldn't`!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**В утверждении** `might`, `may` и `could` почти равны (*It might / may / could be cold outside* — «может быть холодно»).",
     "**В отрицании** `could` ломается! `couldn't be` означает не «возможно, нет», а **«вообще не может быть»** (почти как `can't be`)! Поэтому для мягкого «может быть, и нет» используй **только `might not` или `may not`**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He __might not be__ interested.*",
      "note": "Возможно, ему это неинтересно.",
      "good": true,
      "audio": "b1-11-01.mp3"
     },
     {
      "en": "*She __may not have__ our new number.*",
      "note": "Возможно, у неё нет нашего нового номера.",
      "good": true,
      "audio": "b1-11-02.mp3"
     },
     {
      "en": "*He couldn't be interested.*",
      "note": "= «не может быть, чтобы он был заинтересован», совсем другой смысл!",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "Живые примеры для всех оттенков"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Состояния и факты прямо сейчас (`modal + V1`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You've been working since 7 a.m. — you __must be__ starving! — *Ты работаешь с семи утра",
      "ru": "ты, должно быть, умираешь с голоду!*",
      "audio": "b1-11-03.mp3"
     },
     {
      "en": "Look at the size of that house — it __must cost__ a fortune. — *Посмотри на размер этого дома",
      "ru": "он наверняка стоит целое состояние.*",
      "audio": "b1-11-04.mp3"
     },
     {
      "en": "That guy waving at us __might be__ Kate's cousin, I'm not sure.",
      "ru": "Тот парень, который нам машет, может быть, двоюродный брат Кати, я не уверен.",
      "audio": "b1-11-05.mp3"
     },
     {
      "en": "The café is dark — it __could be__ closed on Mondays. — *В кафе темно",
      "ru": "возможно, оно закрыто по понедельникам.*",
      "audio": "b1-11-06.mp3"
     },
     {
      "en": "Wait, is that Mark? No, it __can't be__ him — he's in Seoul this week! — *Погоди, это Марк? Нет, это не может быть он",
      "ru": "он на этой неделе в Сеуле!*",
      "audio": "b1-11-07.mp3"
     },
     {
      "en": "Don't call her yet; she __may not want__ to talk about the exam results.",
      "ru": "Пока не звони ей; возможно, она не хочет обсуждать результаты экзамена.",
      "audio": "b1-11-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Процессы прямо в эту секунду (`modal + be + V-ing`):"
   },
   {
    "type": "p",
    "text": "Очень естественная и частая конструкция! Как только ты гадаешь, **что человек делает прямо сейчас**, подключай `be + V-ing`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Why isn't Max picking up? — He __must be having__ a meeting; his calendar was full. — *Почему Макс не берёт трубку?",
      "ru": "Наверное, у него сейчас созвон; календарь был забит.*",
      "audio": "b1-11-09.mp3"
     },
     {
      "en": "Shh! Listen! Someone __might be coming__ up the stairs.",
      "ru": "Тсс! Слушай! Кто-то, возможно, поднимается по лестнице.",
      "audio": "b1-11-10.mp3"
     },
     {
      "en": "You've only read two pages — you __can't be enjoying__ that book very much! — *Ты прочитал всего две страницы",
      "ru": "похоже, книга тебе не особо заходит!*",
      "audio": "b1-11-11.mp3"
     },
     {
      "en": "Where are the kids? — They __could be playing__ in the backyard. — *Где дети?",
      "ru": "Возможно, они играют на заднем дворе.*",
      "audio": "b1-11-12.mp3"
     },
     {
      "en": "Check the oven — something __must be burning__! — *Проверь духовку",
      "ru": "там точно что-то подгорает!*",
      "audio": "b1-11-13.mp3"
     },
     {
      "en": "She's wearing headphones, so she __might not be listening__ to us.",
      "ru": "Она в наушниках, так что, возможно, она нас не слышит.",
      "audio": "b1-11-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском мы часто ставим вводные слова «наверное / должно быть / может быть» и обычное время (*«Наверное, он спит»*). Англичане обожают упаковывать эту степень уверенности прямо в глагол: вместо *Maybe he is sleeping* гораздо естественнее и «взрослее» звучит **He might be sleeping**, а вместо *Probably he is very tired* — **He must be really tired**.",
     "Осторожно с русским **«не может быть»** + глагол: *«Он не может сейчас спать!»* → **He can't be sleeping right now!** (Не забывай `be` + `-ing`!)."
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (AmE vs BrE: `must not` и `gotta`):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **британском английском** для уверенного «не может быть» почти всегда звучит `can't be` (*That can't be right*). В **американском английском** в разговорной речи иногда можно услышать `must not be` (*He must not be home — the lights are off*), особенно когда делают спокойный вывод. Но `can't be` понятно и естественно **везде**, и именно его требуют международные экзамены!",
     "В очень неформальном американском `must be` часто заменяют на **`has to be / gotta be`**: *You've gotta be kidding me!* («Ты, должно быть, шутишь!») — отличный живой синоним, но на письме и в тестах держись классического `must be`.",
     "💡 **Никогда не путай `maybe` (слитно = наречие «возможно») и `may be` (раздельно = модальный глагол «может быть»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Maybe** he's busy. *(В начале фразы, слитно.)*",
      "audio": "b1-11-15.mp3"
     },
     {
      "en": "He **may be** busy. *(После подлежащего, раздельно!)*",
      "audio": "b1-11-16.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "That mustn't be Kate — she's in Paris right now!",
      "good": "**That can't be Kate — she's in Paris right now!**",
      "why": "Для уверенного вывода «не может быть» используется `can't`, а не `mustn't` (`mustn't` = строгий запрет)."
     },
     {
      "bad": "He maybe at work right now",
      "good": "**He may be at work right now.** (или **Maybe he is at work…**)",
      "why": "`maybe` слитно — это наречие (нужен глагол `is`), а `may be` раздельно — это уже модальный глагол + `be`."
     },
     {
      "bad": "She might not be knowing the password",
      "good": "**She might not know the password.**",
      "why": "`know` — глагол состояния, в Continuous (`be knowing`) он не ставится даже после модальных!"
     },
     {
      "bad": "Where is Dan? — He must sleeps, it's 3 a.m",
      "good": "**He must be sleeping, it's 3 a.m.**",
      "why": "Во-первых, после модального нет `-s`; во-вторых, действие прямо в эту секунду требует `be + V-ing`."
     },
     {
      "bad": "*Take a coat — it couldn't be warm outside.* (когда хочешь сказать «возможно, там не тепло»)",
      "good": "**Take a coat — it might not be warm outside.**",
      "why": "Мягкое «возможно, не…» передаётся через `might not / may not`, а не `couldn't`."
     },
     {
      "bad": "You must to be very tired after the exam",
      "good": "**You must be very tired after the exam.**",
      "why": "После чистых модальных глаголов (`must, might, may, could, can't`) частица `to` никогда не ставится!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-11-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "You might be hungry",
     "You can't be hungry",
     "You must be starving!",
     "You mustn't be hungry"
    ],
    "answer": 2,
    "prompt": "Твой друг ничего не ел с восьми утра, а сейчас уже семь вечера. Какая догадка звучит логичнее всего?",
    "explain": "Когда улики почти на 100% очевидны, для уверенного вывода используется `must + V1`."
   },
   {
    "id": "b1-11-q02",
    "type": "fill",
    "tag": "modals",
    "options": [
     "mustn't be",
     "can't be",
     "might be",
     "doesn't have to be"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Wait, he says he's only 18? That ___ true — he has a ten-year-old daughter!",
    "explain": "Полная уверенность, что утверждение невозможно («не может быть правдой»), выражается через `can't be`."
   },
   {
    "id": "b1-11-q03",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение: «Не звони ей сейчас — она, должно быть, ведёт машину».",
    "tiles": [
     "Don't",
     "call her",
     "now —",
     "she",
     "must",
     "be",
     "driving.",
     "to be",
     "drives."
    ],
    "extra": 2,
    "answer": "Don't call her now — she must be driving.",
    "explain": "Уверенная догадка о действии в процессе прямо сейчас строится по схеме `must + be + V-ing`."
   },
   {
    "id": "b1-11-q04",
    "type": "fix",
    "tag": "modals",
    "prompt": "Найди ошибку",
    "text": "He maybe tired after walking ten kilometers in the rain.",
    "answer": 1,
    "fixed": "He may be tired after walking ten kilometers in the rain.",
    "explain": "После подлежащего без другого глагола нужен модальный глагол `may` + `be` (раздельно), а не наречие `maybe`."
   },
   {
    "id": "b1-11-q05",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский: «Возможно, они ещё не знают о переносе встречи». (Используй *might not* или *may not*.)",
    "answer": "They might not know about the rescheduled meeting yet.",
    "accept": [
     "They may not know about the meeting change yet.",
     "They might not know the meeting was moved."
    ],
    "explain": "Неуверенное отрицательное предположение («возможно, не…») строится через `might not / may not + V1`."
   },
   {
    "id": "b1-11-q06",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Приказ: «Они обязаны пошутить»",
     "Запрет: «Им нельзя шутить»",
     "Уверенный вывод о настоящем: «Они наверняка сейчас шутят / издеваются»",
     "Просьба о помощи"
    ],
    "answer": 2,
    "audio": "Ratatouille? They must be joking...",
    "prompt": "(цитата из «Рататуя»). Какое значение имеет `must` в этой реплике?",
    "explain": "`must + be + V-ing` — классический маркер логического вывода о происходящем прямо сейчас."
   },
   {
    "id": "b1-11-q07",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "mustn't",
     "can't",
     "might not",
     "shouldn't"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Olga",
      "en": "Who's knocking at the door? Is it the pizza guy?"
     },
     {
      "who": "Tim",
      "en": "No, it ___ be him — we only ordered five minutes ago!"
     },
     {
      "who": "Olga",
      "en": "True. Maybe it's the neighbor?"
     }
    ],
    "explain": "Заказ сделали пять минут назад, поэтому Тим на 100% уверен, что это не курьер (`can't be`)."
   },
   {
    "id": "b1-11-q08",
    "type": "fill",
    "tag": "modals",
    "options": [
     "mustn't",
     "may not",
     "can't",
     "shouldn't"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате из «Друзей» *\"Maybe he doesn't like the way I dress... No, that ___ be it\"* какой модальный глагол категорически отбрасывает версию?",
    "explain": "Для отбрасывания невозможной догадки («нет, этого точно не может быть») используется `can't`."
   },
   {
    "id": "b1-11-q09",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение: «Возможно, она сейчас спит — давай не будем шуметь».",
    "tiles": [
     "She",
     "might",
     "be",
     "sleeping",
     "right now —",
     "let's",
     "be quiet.",
     "sleeps",
     "mustn't"
    ],
    "extra": 2,
    "answer": "She might be sleeping right now — let's be quiet.",
    "explain": "Догадка с неуверенностью (~50%) о действии в момент речи — `might + be + V-ing`."
   },
   {
    "id": "b1-11-q10",
    "type": "choice",
    "tag": "modals",
    "options": [
     "She mustn't be at the office — today is Sunday",
     "Where's Ben? He must works in the garden",
     "This wallet couldn't be hers — maybe she just forgot it?",
     "Look at their suitcases — they must be going on vacation!"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "Очевидная улика (чемоданы) + процесс/ближайшее действие → `must be going` идеально и грамматически чисто."
   }
  ],
  "summary": {
   "text": "Для логических выводов о настоящем используй шкалу: **`must`** (почти 100% да), **`might / may / could`** (возможно), **`might not / may not`** (возможно, нет) и **`can't`** (почти 100% нет — никогда не `mustn't`!). Если гадаешь о действии прямо в эту секунду, добавляй **`be + V-ing`**.",
   "example": {
    "en": "The lights are off, so they can't be home — they must be having dinner out.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Ratatouille? They must be joking...",
     "src": "Живодэр (Skinner), «Рататуй» (*Ratatouille*, 2007)",
     "ru": "«Рататуй? Они, должно быть, шутят...»",
     "why": "`They must be joking` — идеальный пример `must + be + V-ing` для сильного вывода о действии прямо сейчас."
    },
    {
     "en": "Maybe he doesn't like the way I dress... No, that can't be it.",
     "src": "Джилл Грин, «Друзья» (*Friends*, 2000, сезон 6, серия 14 *The One Where Chandler Can't Cry*)",
     "ru": "«Может, ему не нравится, как я одеваюсь... Нет, этого не может быть».",
     "why": "`that can't be it` — категорическое отрицание версии (`can't be` = уверенность на 100%, что это неправда)."
    },
    {
     "en": "Told Mike this morning that I must be a difficult man to find a flatmate for.",
     "src": "Шерлок Холмс, «Шерлок» (*Sherlock*, 2010, сезон 1, серия 1 *A Study in Pink*)",
     "ru": "«Сказал сегодня утром Майку, что мне, должно быть, трудно найти соседа по квартире».",
     "why": "`I must be` — логический вывод о текущем факте, а не обязанность."
    }
   ],
   "dialogue": {
    "intro": "Офис. Ксюша и Павел ждут коллегу Рому на важную встречу, но он опаздывает уже на 20 минут.",
    "lines": [
     {
      "who": "Ksyusha",
      "en": "Still no sign of Roma. Where on earth is he?",
      "ru": "Ромы всё ещё нет. Где же он, чёрт возьми?"
     },
     {
      "who": "Pavel",
      "en": "I don't know — he **might be** stuck in traffic on the bridge. There was an accident there earlier.",
      "ru": "Не знаю — возможно, он застрял в пробке на мосту. Там раньше была авария."
     },
     {
      "who": "Ksyusha",
      "en": "No, that **can't be** it. He told me yesterday he takes the subway on Thursdays!",
      "ru": "Нет, этого не может быть. Он вчера сказал мне, что по четвергам ездит на метро!"
     },
     {
      "who": "Pavel",
      "en": "Oh, right. Then he **could be** running late from his dentist appointment. Wait — let me check his calendar.",
      "ru": "О, точно. Тогда он, возможно, задерживается у стоматолога. Погоди — гляну его календарь."
     },
     {
      "who": "Ksyusha",
      "en": "Nothing?",
      "ru": "Пусто?"
     },
     {
      "who": "Pavel",
      "en": "Empty! Wait a second… why is his laptop still sitting on his desk?",
      "ru": "Пусто! Секундочку… а почему его ноутбук всё ещё лежит на столе?"
     },
     {
      "who": "Ksyusha",
      "en": "Hold on! If his laptop is here, he **must be** somewhere in the building!",
      "ru": "Постой! Если его ноутбук здесь, он наверняка где-то в здании!"
     },
     {
      "who": "Pavel",
      "en": "You're right — he **can't be** far. Maybe he's in the kitchen?",
      "ru": "Ты права — он не может быть далеко. Может, на кухне?"
     },
     {
      "who": "Ksyusha",
      "en": "Or he **might be having** a quick call on the rooftop terrace. He always goes up there when his boss calls.",
      "ru": "Или, возможно, у него сейчас быстрый звонок на террасе на крыше. Он всегда туда уходит, когда звонит начальник."
     },
     {
      "who": "Pavel",
      "en": "Let me text him… Nope, one checkmark. His phone **must be** dead, or he **may not have** signal in the elevator!",
      "ru": "Напишу ему… Неа, одна галочка. У него, должно быть, сел телефон, или в лифте, возможно, нет сети!"
     },
     {
      "who": "Ksyusha",
      "en": "Let's check the café downstairs first. Knowing Roma, he **must be** waiting in line for an iced matcha.",
      "ru": "Давай сначала заглянем в кофейню внизу. Зная Рому, он наверняка стоит в очереди за айс-матчей."
     },
     {
      "who": "Pavel",
      "en": "Honestly? That sounds 100% accurate.",
      "ru": "Честно? Звучит на 100% правдоподобно."
     }
    ]
   },
   "monologue": {
    "intro": "История из голосового сообщения про загадочный шум на лестничной клетке.",
    "en": "So the weirdest thing just happened in my apartment building. Around 9 p.m., I heard super loud scratching right outside my door. At first I thought, \"Okay, that **must be** the neighbor's big golden retriever — he escapes all the time.\" Then I heard weird clicking noises too, and I thought, \"Wait, a dog **can't be making** that sound! It **could be** someone trying to fix the lock, or maybe a delivery guy looking for the right door.\" Honestly, I was a little freaked out, because my neighbor **might not even be** home tonight! So I finally peeked through the peephole… and guess what? It was a giant cardboard box moving by itself — well, actually, a tiny kitten had crawled underneath it! It **must belong** to someone on the fourth floor.",
    "ru": "В моём подъезде только что случилась страннейшая штука. Около девяти вечера я услышала очень громкое царапанье прямо за дверью. Сначала я подумала: «Ладно, это наверняка большой золотистый ретривер соседей — он вечно сбегает». Потом послышались ещё какие-то странные щелчки, и я подумала: «Погоди, собака не может издавать такой звук! Возможно, это кто-то чинит замок или курьер ищет нужную дверь». Честно, я немного перепугалась, потому что соседей сегодня вечером вообще может не быть дома! Наконец я заглянула в глазок… и угадай что? Там сама по себе двигалась огромная картонная коробка — ну, на самом деле под неё забрался крошечный котёнок! Он, должно быть, чей-то с четвёртого этажа."
   }
  }
 },
 {
  "id": "b1-12",
  "level": "B1",
  "title": "Обязанность, совет и ожидания: needn't, don't need to, had better, be supposed to, ought to",
  "goal": "Говорю о долге и ожиданиях: had better, be supposed to",
  "match": [
   "needn't и don't need to",
   "had better",
   "be supposed to",
   "ought to",
   "модальные обязанности и совета B1",
   "совет и предупреждение",
   "Обязанность, совет и ожидания: needn't, don't need to, had better, be supposed to, ought to"
  ],
  "tags": [
   "modals",
   "obligation",
   "advice",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A2 ты уже освоил базовую четвёрку правил и советов: `must`, `have to`, `don't have to`, `should`. Но на уровне B1 мир общения становится тоньше. Тебе нужно уметь:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Сказать «тебе **не нужно** этого делать» разными естественными способами (**don't need to / needn't**);",
     "Дать не мягкий совет («ну, неплохо бы…»), а **срочное предупреждение с последствиями** («тебе лучше поторопиться, а то опоздаешь!» — **had better**);",
     "Сказать про **правила, договорённости, расписание или чужие ожидания** («должен по плану / вообще-то полагается / говорят, что…» — **be supposed to**);",
     "Узнавать (и при желании использовать) более веский, «моральный» синоним `should` — **`ought to`**."
    ]
   },
   {
    "type": "h",
    "text": "Механика: пять инструментов уровня B1 в одной таблице"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "don't need to",
       "V1 / needn't",
       "V1 = нет необходимости"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "had better ('d better)",
       "V1 / had better not",
       "V1 = лучше сделай (иначе будут проблемы!)"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "am / is / are / was / were",
       "supposed to",
       "V1 = полагается по плану / правилу / ожиданиям"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Точный смысл",
     "Особенность формы",
     "Пример"
    ],
    "rows": [
     [
      "**don't / doesn't need to**",
      "Нет необходимости (нейтрально, BrE & AmE)",
      "Обычный глагол с `to` (`doesn't need to`)",
      "You __don't need to__ print the ticket."
     ],
     [
      "**needn't**",
      "Нет необходимости (чаще BrE, чуть короче)",
      "Модальный глагол **без `to`**, без `-s`!",
      "You __needn't__ worry — I'll handle it."
     ],
     [
      "**had better ('d better)**",
      "Срочный совет / предупреждение (в конкретной ситуации!)",
      "После `better` — **голый глагол без `to`**! Отрицание: **`'d better not`**",
      "You__'d better leave__ now, or you'll miss the bus."
     ],
     [
      "**be supposed to**",
      "Полагается по правилу, плану, договорённости; (часто — ожидание ≠ реальность!)",
      "Меняется только `be` (`is / are / was / were supposed to`)",
      "We__'re supposed to__ finish this by Friday."
     ],
     [
      "**ought to**",
      "«Следует / стоило бы» (моральный долг, правильный поступок, ≈ `should`)",
      "Всегда с `to`! (Отрицание `oughtn't to` почти не используют — бери `shouldn't`.)",
      "You really __ought to__ apologize to her."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем каждый инструмент в деталях"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `don't need to` vs `needn't` vs `don't have to` vs `mustn't`"
   },
   {
    "type": "p",
    "text": "Повторим ключевую границу: **`mustn't`** = строгий ЗАПРЕТ («нельзя!»), а **`don't have to` / `don't need to` / `needn't`** = СВОБОДА ВЫБОРА («не обязательно, если не хочешь»)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You __don't need to__ bring anything to the party — we have plenty of food. — *Тебе не нужно ничего приносить на вечеринку",
      "ru": "у нас полно еды.*",
      "audio": "b1-12-01.mp3"
     },
     {
      "en": "She __doesn't need to__ wake up early tomorrow; it's a holiday. — *Ей не нужно рано вставать завтра",
      "ru": "выходной.*",
      "audio": "b1-12-02.mp3"
     },
     {
      "en": "You __needn't__ dress up; it's a super casual dinner.",
      "ru": "Можешь не наряжаться; это совсем неформальный ужин.",
      "audio": "b1-12-03.mp3"
     },
     {
      "en": "Tell him he __needn't__ come to the office today if he's feeling sick.",
      "ru": "Передай ему, что сегодня ему не нужно приезжать в офис, если он плохо себя чувствует.",
      "audio": "b1-12-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**BrE vs AmE (`needn't`):** В британском английском `needn't` вполне живо (особенно когда говорящий сам даёт «разрешение не делать»: *You needn't bother*). В американском английском `needn't` звучит книжно и редко — американцы почти всегда говорят **`don't need to`** или **`don't have to`**."
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `had better ('d better)` — НЕ путай с `should`!"
   },
   {
    "type": "p",
    "text": "На первый взгляд *had* кажется прошедшим временем — но **НЕТ**! `had better` всегда относится к **настоящему или ближайшему будущему**!"
   },
   {
    "type": "p",
    "text": "В чём разница между `should` и `had better`?"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`should`** = общий дружеский совет или рекомендация (ничего страшного не случится, если не послушаешь): *You __should__ watch that new series",
      "ru": "it's hilarious!* (❌ *You'd better watch that series* прозвучит как угроза: «посмотри, а то пожалеешь!»).",
      "audio": "b1-12-05.mp3"
     },
     {
      "en": "**`had better`** = конкретная ситуация прямо сейчас + **реальный риск негативных последствий**, если не сделать:",
      "audio": "b1-12-06.mp3"
     },
     {
      "en": "You__'d better__ take an umbrella — a huge storm is coming. — *Тебе лучше взять зонт",
      "ru": "надвигается сильная гроза.* (Иначе промокнешь.)",
      "audio": "b1-12-07.mp3"
     },
     {
      "en": "We__'d better__ check the gate number — our flight boards in twenty minutes! — *Нам лучше проверить номер выхода",
      "ru": "посадка через двадцать минут!*",
      "audio": "b1-12-08.mp3"
     },
     {
      "en": "You__'d better not__ forget her birthday again!",
      "ru": "*Ты уж лучше не забудь про её день рождения снова!* (Обрати внимание на порядок слов: **`had better not`**, а не *hadn't better*!)",
      "audio": "b1-12-09.mp3"
     },
     {
      "en": "I__'d better__ get back to work before my manager walks in.",
      "ru": "Пожалуй, мне лучше вернуться к работе, пока начальник не зашёл.",
      "audio": "b1-12-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `be supposed to` — мегаполезная фраза живого английского!"
   },
   {
    "type": "p",
    "text": "Носители обожают `be supposed to` (в речи часто звучит быстро: */səˈpəʊstə/*). У неё три главных значения:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Правило, обязанность, договорённость:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Employees __are supposed to__ wear badges inside the building.",
      "ru": "Сотрудникам полагается носить бейджи внутри здания.",
      "audio": "b1-12-11.mp3"
     },
     {
      "en": "You__'re not supposed to__ park here — it's a bike lane. — *Здесь нельзя / не положено парковаться",
      "ru": "это велодорожка.*",
      "audio": "b1-12-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Запланированное событие, особенно когда что-то пошло НЕ по плану!** (Очень часто в прошедшем времени — `was / were supposed to` = «должен был, но не вышло»):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The package __was supposed to__ arrive yesterday, where is it? — *Посылка должна была прийти вчера",
      "ru": "где она?*",
      "audio": "b1-12-13.mp3"
     },
     {
      "en": "We__'re supposed to__ meet Mark at seven, so let's hurry.",
      "ru": "Мы договорились встретиться с Марком в семь, так что давай поспешим.",
      "audio": "b1-12-14.mp3"
     },
     {
      "en": "It __was supposed to__ be sunny today, and look — it's pouring! — *Сегодня вроде как должно было быть солнечно, а посмотри",
      "ru": "льёт как из ведра!*",
      "audio": "b1-12-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Общее мнение / репутация («говорят, что… / считается, что…»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That new ramen shop __is supposed to__ be amazing.",
      "ru": "Говорят, новая раменная просто потрясающая.",
      "audio": "b1-12-16.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. `ought to` — старший брат `should`"
   },
   {
    "type": "p",
    "text": "По смыслу `ought to` почти совпадает с `should`, но звучит чуть весомее (совет с оттенком «так правильно по совести/логике»):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We __ought to__ leave a nice tip — the service was fantastic. — *Нам стоит оставить хорошие чаевые",
      "ru": "обслуживание было потрясающим.*",
      "audio": "b1-12-17.mp3"
     },
     {
      "en": "You __ought to__ get your eyes checked if you're getting headaches every day.",
      "ru": "Тебе стоит проверить зрение, если у тебя каждый день болит голова.",
      "audio": "b1-12-18.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`ought to` и `'d better`):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В живой речи `ought to` заметно реже `should` (и почти никогда не используется в вопросах и отрицаниях — там всегда `Should I…? / You shouldn't…`), но его важно уверенно понимать в речи носителей и текстах B1.",
     "В быстрой разговорной речи (особенно AmE) носители нередко проглатывают `'d` и говорят просто *You better hurry!* — но в грамотном письменном английском и на экзаменах **`had / 'd`** обязательно: **You'd better hurry!**"
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Русское «Тебе **лучше** посмотреть этот фильм» — абсолютно безобидная рекомендация. Но если перевести её дословно через `You'd better watch this movie` ❌, носитель вздрогнет: в английском `had better` несёт оттенок срочности или скрытого предупреждения («иначе будет плохо»). Для обычных рекомендаций всегда бери **`should`**.",
     "Русское «Я **должен был** прийти к шести (но опоздал)» часто переводят через *I must come* ❌ или *I had to come*. Но `I had to come` означает «мне пришлось прийти (и я пришёл!)», а «должен был по плану, но сорвалось» — это именно **`I was supposed to come`**!"
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "You needn't to worry about the payment",
      "good": "**You needn't worry about the payment.** (или **You don't need to worry…**)",
      "why": "`needn't` — чистый модальный глагол, после него **никогда** не ставится `to`!"
     },
     {
      "bad": "You'd better to leave now before traffic gets worse",
      "good": "**You'd better leave now before traffic gets worse.**",
      "why": "После `had better` используется голый глагол без `to`."
     },
     {
      "bad": "You hadn't better tell him about the surprise",
      "good": "**You'd better not tell him about the surprise.**",
      "why": "Отрицание строится как `had better not`, частица `not` ставится **после** `better`!"
     },
     {
      "bad": "You'd better try this new Italian restaurant — the tiramisu is delicious!",
      "good": "**You should try this new Italian restaurant — the tiramisu is delicious!**",
      "why": "Для тёплой дружеской рекомендации без последствий `had better` звучит странно и слишком резко; используй `should` (или `ought to`)."
     },
     {
      "bad": "I'm suppose to finish this report by noon",
      "good": "**I'm supposed to finish this report by noon.**",
      "why": "На письме нельзя терять окончание **`-d`** в `supposed` (даже если в быстрой речи оно сливается с `to`)."
     },
     {
      "bad": "You mustn't come early — we don't start until 10",
      "good": "**You don't need to come early — we don't start until 10.**",
      "why": "`mustn't` означает строгий запрет («тебе запрещено приходить рано»), а не отсутствие необходимости."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-12-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "You needn't go inside",
     "You'd better go inside before you catch a cold",
     "You're not supposed to go inside",
     "You'd better to go inside before you catch a cold"
    ],
    "answer": 1,
    "prompt": "Твой друг стоит под дождём в тонкой футболке и уже чихает. Как дать ему срочный совет с заботой о последствиях?",
    "explain": "Конкретная ситуация с риском заболеть требует `had better + голый глагол` (без `to`)."
   },
   {
    "id": "b1-12-q02",
    "type": "fill",
    "tag": "modals",
    "options": [
     "mustn't",
     "aren't supposed",
     "needn't",
     "had better"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You ___ buy milk — we still have two full bottles in the fridge.",
    "explain": "Отсутствие необходимости (молоко уже есть) + сразу голый глагол `buy` (без `to`) — подходит только `needn't`."
   },
   {
    "id": "b1-12-q03",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение: «Тебе лучше не опаздывать на этот рейс».",
    "tiles": [
     "You'd",
     "better",
     "not",
     "be",
     "late",
     "for",
     "this flight.",
     "to",
     "hadn't"
    ],
    "extra": 2,
    "answer": "You'd better not be late for this flight.",
    "explain": "Отрицательная форма `had better` всегда строится как `'d better not + V1`."
   },
   {
    "id": "b1-12-q04",
    "type": "fix",
    "tag": "modals",
    "prompt": "Найди ошибку",
    "text": "The concert was suppose to start at 8 p.m., but the band is still setting up.",
    "answer": 3,
    "fixed": "The concert was supposed to start at 8 p.m., but the band is still setting up.",
    "explain": "В конструкции `be supposed to` всегда используется форма с `-d` (`supposed`)."
   },
   {
    "id": "b1-12-q05",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский, используя `be supposed to`: «По правилам нам нельзя здесь фотографировать».",
    "answer": "We aren't supposed to take photos here.",
    "accept": [
     "We're not supposed to take pictures here.",
     "You aren't supposed to take photos here."
    ],
    "explain": "Правило «не положено» естественно передаётся через `be not supposed to + V1`."
   },
   {
    "id": "b1-12-q06",
    "type": "listen",
    "tag": "modals",
    "options": [
     "К далёкому прошлому",
     "К настоящему / ближайшему будущему — это срочное предупреждение с риском неприятностей",
     "К нереальному условию",
     "К вежливой рекомендации, которую можно проигнорировать"
    ],
    "answer": 1,
    "audio": "King Mufasa's on his way, so you'd better have a good excuse for missing the ceremony this morning.",
    "prompt": "(цитата Зазу из «Короля Льва»). К какому времени относится `you'd better` в этой фразе?",
    "explain": "Несмотря на слово `had`, конструкция `had better` всегда относится к настоящему/будущему и предупреждает о последствиях."
   },
   {
    "id": "b1-12-q07",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "needn't",
     "had better",
     "is supposed to",
     "mustn't"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Misha",
      "en": "Have you been to that new sushi place on Lenin Street?"
     },
     {
      "who": "Katya",
      "en": "Not yet, but it ___ be amazing! Let's check it out on Friday."
     },
     {
      "who": "Misha",
      "en": "Sounds great!"
     }
    ],
    "explain": "`be supposed to` используется в значении «говорят / считается, что это место потрясающее»."
   },
   {
    "id": "b1-12-q08",
    "type": "fill",
    "tag": "modals",
    "options": [
     "needed to",
     "better to",
     "supposed to",
     "ought to"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате из «Истории игрушек» *\"Ages 3 and up. It's on my box. I'm not ___ be babysitting Princess Drool\"* какое выражение передаёт «мне не положено»?",
    "explain": "`not supposed to` описывает ситуацию, которая противоречит установленным правилам/ожиданиям."
   },
   {
    "id": "b1-12-q09",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери предложение: «Тебе не нужно объяснять всё снова — я понял».",
    "tiles": [
     "You",
     "don't",
     "need to",
     "explain",
     "everything",
     "again —",
     "I understand.",
     "needn't",
     "mustn't"
    ],
    "extra": 2,
    "answer": "You don't need to explain everything again — I understand.",
    "explain": "`don't need to + V1` выражает отсутствие необходимости (плитка `needn't` лишняя, так как перед глаголом уже есть `don't` и `to`)."
   },
   {
    "id": "b1-12-q10",
    "type": "choice",
    "tag": "modals",
    "options": [
     "You needn't to bring your passport to the gym",
     "We ought apologize for being late",
     "She was supposed to call me an hour ago, I wonder what happened",
     "You'd better watch this comedy — it's super cute and relaxing!"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`was supposed to` идеально передаёт план, который не сбылся; в (a) лишнее `to`, в (b) пропущено `to` после `ought`, в (d) для мягкой рекомендации нужен `should`."
   }
  ],
  "summary": {
   "text": "Для отсутствия необходимости выбирай **`don't need to + V1`** или **`needn't + V1`** (без `to`, никогда не `mustn't`!). Для срочного совета с риском последствий — **`'d better (not) + V1`**, для правил, несбывшихся планов и репутации — **`be supposed to + V1`**, а **`ought to + V1`** — более веский синоним `should`.",
   "example": {
    "en": "You don't need to rush, but we'd better leave by six since the show is supposed to start at seven.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "King Mufasa's on his way, so you'd better have a good excuse for missing the ceremony this morning.",
     "src": "Зазу, «Король Лев» (*The Lion King*, 1994)",
     "ru": "«Король Муфаса уже идёт сюда, так что тебе лучше придумать хорошее оправдание за пропуск утренней церемонии».",
     "why": "`you'd better have` — классическое предупреждение с явной угрозой последствий (`'d better + голый глагол`)."
    },
    {
     "en": "Ages 3 and up. It's on my box. I'm not supposed to be babysitting Princess Drool.",
     "src": "Мистер Картофельная Голова, «История игрушек» (*Toy Story*, 1995)",
     "ru": "«От 3 лет и старше. У меня на коробке написано. Я не обязан нянчиться с Принцессой Слюнявкой».",
     "why": "`I'm not supposed to be babysitting` — нарушение «правила»/предназначения («мне по правилам не положено этим заниматься»)."
    },
    {
     "en": "You didn't take anything because you don't need to.",
     "src": "Шерлок Холмс, «Шерлок» (*Sherlock*, 2012, сезон 2, серия 3 *The Reichenbach Fall*)",
     "ru": "«Ты ничего не взял, потому что тебе это не нужно».",
     "why": "`you don't need to` — естественное выражение отсутствия необходимости (с эллипсисом глагола `take`, который понятен из первой части)."
    }
   ],
   "dialogue": {
    "intro": "Диана и Егор готовятся к презентации для нового клиента. До созвона 15 минут.",
    "lines": [
     {
      "who": "Egor",
      "en": "Wait, did you send the updated slides to the client already?",
      "ru": "Погоди, ты уже отправила обновлённые слайды клиенту?"
     },
     {
      "who": "Diana",
      "en": "Relax, we **don't need to** send them before the call — Anna said we can share them afterward.",
      "ru": "Расслабься, нам не нужно отправлять их до созвона — Анна сказала, что можно скинуть потом."
     },
     {
      "who": "Egor",
      "en": "Oh, phew! Still, we**'d better** test the screen-sharing right now. Remember last week when Zoom froze on me?",
      "ru": "О, фух! И всё равно нам лучше проверить демонстрацию экрана прямо сейчас. Помнишь, как на прошлой неделе у меня завис Zoom?"
     },
     {
      "who": "Diana",
      "en": "Don't remind me! You**'d better not** have twenty browser tabs open this time.",
      "ru": "Не напоминай! Тебе лучше не держать открытыми двадцать вкладок в браузере в этот раз."
     },
     {
      "who": "Egor",
      "en": "Fair enough, closing them now. By the way, how long is this meeting **supposed to** last?",
      "ru": "Справедливо, закрываю прямо сейчас. Кстати, сколько эта встреча должна длиться по плану?"
     },
     {
      "who": "Diana",
      "en": "It**'s supposed to** be forty-five minutes, though knowing this client, it might run for an hour.",
      "ru": "По плану сорок пять минут, хотя, зная этого клиента, она может затянуться на час."
     },
     {
      "who": "Egor",
      "en": "Got it. Wait — wasn't Oleg **supposed to** join us to cover the budget part?",
      "ru": "Понял. Погоди — а Олег разве не должен был подключиться, чтобы рассказать про бюджет?"
     },
     {
      "who": "Diana",
      "en": "Yes! Let me check Slack… Oh no, he just messaged that his train is delayed.",
      "ru": "Да! Дай гляну Slack… О нет, он только что написал, что его поезд задерживается."
     },
     {
      "who": "Egor",
      "en": "Seriously?! Then I**'d better** review the budget numbers myself right now!",
      "ru": "Серьёзно?! Тогда мне лучше прямо сейчас самому пробежаться по цифрам бюджета!"
     },
     {
      "who": "Diana",
      "en": "You **needn't** panic — I've got all his notes right here in the shared doc. We **ought to** split those two slides between us, and we'll be totally fine.",
      "ru": "Можешь не паниковать — все его заметки у меня здесь, в общем документе. Нам стоит просто поделить эти два слайда между собой, и всё будет отлично."
     },
     {
      "who": "Egor",
      "en": "You're a lifesaver. Let's do a quick run-through!",
      "ru": "Ты спасительница. Давай быстро прогоним!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение другу, который впервые едет на поезде в Европу.",
    "en": "Hey! Super excited for your trip! A few quick tips before you go. First, you **don't need to** buy paper tickets — the app works everywhere, just download your passes offline. Second, you**'d better** get to the station at least twenty minutes early in Paris, because the platforms can be huge and confusing. Also, if you book a quiet carriage, you**'re not supposed to** take phone calls there — people will literally shush you! Oh, and that little bakery right outside Milan Central station **is supposed to** have the best pistachio croissants in town, so you really **ought to** try one if you have time. Text me when you land!",
    "ru": "Привет! Так рада за твою поездку! Пара быстрых советов перед выездом. Во-первых, тебе не нужно покупать бумажные билеты — приложение работает везде, просто скачай билеты офлайн. Во-вторых, в Париже тебе лучше приехать на вокзал минимум за двадцать минут, потому что платформы бывают огромными и запутанными. Ещё, если возьмёшь тихий вагон, там не положено разговаривать по телефону — люди реально начнут на тебя шикать! О, и говорят, что в той маленькой пекарне прямо на выходе с Центрального вокзала Милана лучшие фисташковые круассаны в городе, так что тебе правда стоит попробовать один, если будет время. Напиши, как приземлишься!"
   }
  }
 },
 {
  "id": "b1-13",
  "level": "B1",
  "title": "Passive Voice: Present Simple и Past Simple",
  "goal": "Строю пассив в Present и Past Simple",
  "match": [
   "Passive Voice",
   "пассивный залог",
   "страдательный залог",
   "is done was done",
   "by в пассиве",
   "Present и Past Simple Passive",
   "Passive Voice: Present Simple и Past Simple"
  ],
  "tags": [
   "passive",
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
    "text": "Представь, что у тебя украли велосипед, или ты читаешь ярлык на куртке (*«Сделано во Вьетнаме»*), или объясняешь новому сотруднику, как устроена доставка (*«Заказы отправляются каждый день в пять вечера»*). Кто именно украл велосипед? Ты понятия не имеешь. Кто именно шил куртку или клеит штрихкоды на складе? Неважно — в центре внимания **сам предмет и действие над ним**."
   },
   {
    "type": "p",
    "text": "В таких ситуациях активный залог (*Someone stole my bike*) звучит громоздко и тащит лишнее «кто-то». На сцену выходит **Passive Voice** (пассивный / страдательный залог). В английском пассив используется **гораздо чаще**, чем в русском: новости, рабочие письма, отзывы, инструкции, музеи и живые истории про неудачи буквально держатся на нём."
   },
   {
    "type": "h",
    "text": "Механика: одна формула на весь пассив"
   },
   {
    "type": "p",
    "text": "Вся система английского пассива строится по одному-единственному чертежу:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Подлежащее (над кем/чем действие)",
       "глагол be (в нужном времени)",
       "V3 (третья форма / -ed)"
      ]
     }
    ]
   },
   {
    "type": "p",
    "text": "Чтобы превратить активное предложение в пассивное, **дополнение** переезжает на первое место (становится подлежащим), а сказуемое превращается в `be + V3`:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Актив:* Millions of people **use** this app. → *Пассив:* This app **is used** by millions of people.",
     "*Актив:* Somebody **built** this bridge in 1912. → *Пассив:* This bridge **was built** in 1912."
    ]
   },
   {
    "type": "p",
    "text": "В этом уроке осваиваем два главных времени — **Present Simple Passive** (регулярные процессы, факты, правила) и **Past Simple Passive** (завершённые события в прошлом):"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Present Simple Passive (`am / is / are + V3`)",
     "Past Simple Passive (`was / were + V3`)"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "Coffee __is grown__ in Colombia.",
      "My phone __was stolen__ on the metro."
     ],
     [
      "➖ Отрицание",
      "Cash __isn't accepted__ here.",
      "We __weren't invited__ to the meeting."
     ],
     [
      "❓ Вопрос",
      "__Is__ breakfast __included__ in the price?",
      "When __was__ this castle __built__?"
     ],
     [
      "❓ Спец. вопрос",
      "How __is__ this word __pronounced__?",
      "Who __was__ the movie __directed by__?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Внимание на глагол `be`!** В пассиве время и число показывает **только `be`**, а основной глагол навсегда застывает в **третьей форме (`V3`)**. В вопросах и отрицаниях **никаких `do / does / did`** — `be` сам выходит вперёд и сам берёт `not`!"
   },
   {
    "type": "h",
    "text": "Когда нужен пассив (4 жизненных случая)"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Исполнитель неизвестен"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My bike __was stolen__ right outside the gym last night.",
      "ru": "Мой велосипед угнали прямо у входа в спортзал вчера вечером.",
      "audio": "b1-13-01.mp3"
     },
     {
      "en": "A new coffee shop __was opened__ on our corner last week.",
      "ru": "На нашем углу на прошлой неделе открыли новую кофейню.",
      "audio": "b1-13-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Исполнитель неважен или и так очевиден"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "These sneakers __are made__ from recycled plastic.",
      "ru": "*Эти кроссовки сделаны из переработанного пластика.* (Неважно, кто именно их склеивал.)",
      "audio": "b1-13-03.mp3"
     },
     {
      "en": "The rooms __are cleaned__ every morning before noon.",
      "ru": "*Номера убирают каждое утро до полудня.* (Очевидно, что горничные.)",
      "audio": "b1-13-04.mp3"
     },
     {
      "en": "He __was arrested__ at the airport. — *Его арестовали в аэропорту.* (Очевидно, что полиция",
      "ru": "добавлять *by the police* лишнее.)",
      "audio": "b1-13-05.mp3"
     },
     {
      "en": "English __is spoken__ in over fifty countries.",
      "ru": "На английском говорят более чем в пятидесяти странах.",
      "audio": "b1-13-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Фокус на самом событии, произведении или человеке — и важно назвать автора через `by`"
   },
   {
    "type": "p",
    "text": "Если всё-таки нужно указать, **кто** совершил действие (автор, режиссёр, компания, причина), ставь **`by`** в конце фразы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Inception* __was directed by__ Christopher Nolan.",
      "ru": "«Начало» было снято Кристофером Ноланом.",
      "audio": "b1-13-07.mp3"
     },
     {
      "en": "The electricity __was cut off by__ the storm.",
      "ru": "Электричество вырубило из-за бури (бурей).",
      "audio": "b1-13-08.mp3"
     },
     {
      "en": "This email __was written by__ our legal team, not by me!",
      "ru": "Это письмо было написано нашим юридическим отделом, а не мной!",
      "audio": "b1-13-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**`by` vs `with`!** Не путай исполнителя и инструмент/материал:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`by`** = **кто** (живой деятель или сила): *The letter was written __by__ Anna.*",
      "audio": "b1-13-10.mp3"
     },
     {
      "en": "**`with`** = **чем** (инструмент, ингредиент): *The door was opened __with__ a spare key. / The soup is served __with__ fresh herbs.*",
      "audio": "b1-13-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Вежливое избегание обвинений (офисная суперсила!)"
   },
   {
    "type": "p",
    "text": "В рабочей переписке вместо резкого *You made a mistake in the invoice* («Ты ошибся в счёте») носители мягко переключаются на пассив:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Unfortunately, a small mistake __was made__ in the invoice.",
      "ru": "К сожалению, в счёте была допущена небольшая ошибка.",
      "audio": "b1-13-12.mp3"
     },
     {
      "en": "Your request __was received__, and our team is looking into it.",
      "ru": "Ваш запрос получен, и наша команда его рассматривает.",
      "audio": "b1-13-13.mp3"
     },
     {
      "en": "I __was told__ that the deadline is Friday.",
      "ru": "*Мне сказали, что дедлайн в пятницу.* (Отличная фраза, чтобы не «сдавать» конкретного коллегу!)",
      "audio": "b1-13-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: ловушка неопределённо-личных предложений и `was born`"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском мы обожаем фразы без подлежащего: *«Здесь говорят по-испански»*, *«Мне сказали прийти в девять»*, *«Магазин закрыли в 2020-м»*. Русскоязычный мозг так и рвётся перевести это через *They speak / They told me / They closed*. Носитель в большинстве таких случаев выберет **пассив**:",
     "*«Мне сказали подождать»* → **I was told to wait.** (Не *Me told* и гораздо естественнее, чем *They told me*!)",
     "*«Его не пригласили»* → **He wasn't invited.**",
     "*«Где продают билеты?»* → **Where are tickets sold?**",
     "**Вечная ловушка — «я родился»!** По-русски это активный возвратный глагол, но в английском *bear* — «рожать», поэтому «родиться» — **всегда Past Simple Passive**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I was born in 1995.** (❌ *I born in 1995* / ❌ *I am born in 1995*.)",
      "good": true,
      "audio": "b1-13-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Глаголы без дополнения (непереходные) в пассив не ставятся!** Нельзя сказать *It was happened* ❌ — `happen`, `arrive`, `die`, `sleep`, `appear` не имеют объекта, поэтому только актив: **It happened yesterday** ✅!"
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (вопрос с `by` в конце):** В строгой старой грамматике предлог ставили в начало (*By whom was this written?*), но сегодня так звучит разве что королевский указ. В живом современном английском предлог **`by`** почти всегда уезжает в самый конец: **Who was this book written by?**"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Разговорный `get`-пассив:** В неформальной речи носители часто заменяют `be` на **`get`** в динамичных, особенно неприятных или неожиданных событиях: *My bike __got stolen__! / He __got fired__ last week. / Did you __get paid__ yet?* На письме и в тестах B1 безопаснее держаться классического `be + V3`, а `get + V3` уверенно понимать и использовать в болтовне."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "*I am born in Novosibirsk.* (или *I born in 1998.*)",
      "good": "**I was born in Novosibirsk.**",
      "why": "«Родился» в английском всегда стоит в Past Simple Passive (`was/were born`)."
     },
     {
      "bad": "The accident was happened last night",
      "good": "**The accident happened last night.**",
      "why": "Глагол `happen` непереходный (нельзя «случить что-то»), поэтому пассив с ним невозможен!"
     },
     {
      "bad": "Did the package delivered yesterday?",
      "good": "**Was the package delivered yesterday?**",
      "why": "В пассиве вспомогательный глагол — `be` (`was/were`), а не `did`!"
     },
     {
      "bad": "This letter was wrote by my manager",
      "good": "**This letter was written by my manager.**",
      "why": "После `be` всегда нужна **третья** форма глагола (`V3`: *written, stolen, broken*), а не вторая (*wrote, stole, broke*)."
     },
     {
      "bad": "*The window was broken by a rock.* (если речь об инструменте в руках человека, а не о камнепаде)",
      "good": "**The window was broken with a rock.**",
      "why": "Инструмент («чем?») вводится предлогом **`with`**, а деятель («кем?») — предлогом **`by`**."
     },
     {
      "bad": "Where do they sell tickets here? / Where is tickets sold?",
      "good": "**Where are tickets sold here?**",
      "why": "Следи за согласованием `be` с подлежащим: `tickets` — множественное число, значит **`are`**, а не `is`!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-13-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Does cleaning include in the price?",
     "Is cleaning included in the price?",
     "Are cleaning included in the price?",
     "Was cleaning include in the price?"
    ],
    "answer": 1,
    "prompt": "Как грамотно и естественно спросить в отеле: «Уборка включена в стоимость?»",
    "explain": "Регулярное правило (Present Simple Passive) с неисчисляемым существительным `cleaning` строится как `Is + подлежащее + V3`."
   },
   {
    "id": "b1-13-q02",
    "type": "fill",
    "tag": "passive",
    "options": [
     "stole",
     "is stolen",
     "was stolen",
     "was stole"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "My laptop ___ from my backpack while I was sitting at the café.",
    "explain": "Единичное событие в прошлом (`while I was sitting`) в пассиве требует `was + V3` (`stolen`)."
   },
   {
    "id": "b1-13-q03",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери вопрос: «Кем была написана эта песня?»",
    "tiles": [
     "Who",
     "was",
     "this song",
     "written",
     "by?",
     "did",
     "wrote"
    ],
    "extra": 2,
    "answer": "Who was this song written by?",
    "explain": "Вопрос в Past Simple Passive строится через `was + подлежащее + V3`, а предлог `by` в современном английском ставится в конец."
   },
   {
    "id": "b1-13-q04",
    "type": "fix",
    "tag": "passive",
    "prompt": "Найди ошибку",
    "text": "Something really weird was happened on my way to work this morning.",
    "answer": 3,
    "fixed": "Something really weird happened on my way to work this morning.",
    "explain": "Глагол `happen` не имеет дополнения и никогда не используется в пассивном залоге."
   },
   {
    "id": "b1-13-q05",
    "type": "type",
    "tag": "passive",
    "prompt": "Переведи на английский: «Этот сыр делают во Франции».",
    "answer": "This cheese is made in France.",
    "accept": [],
    "explain": "Общий факт о производстве передаётся через Present Simple Passive (`is made`, так как `cheese` — неисчисляемое)."
   },
   {
    "id": "b1-13-q06",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Потому что Снейп хочет сделать акцент на Гарри и Роне (объекте, который заметили), а затем эффектно добавить деятеля через `by`",
     "Потому что глагол `see` не используется в активном залоге",
     "Потому что событие происходит прямо сейчас",
     "Потому что после `by` нельзя ставить числительные"
    ],
    "answer": 0,
    "audio": "You were seen! By no less than seven Muggles!",
    "prompt": "(цитата профессора Снейпа). Почему здесь использован пассив `You were seen` вместо актива?",
    "explain": "Пассив выносит на первое место пострадавших/героев (`You`), а `by` добавляет важную деталь о том, кто совершил действие."
   },
   {
    "id": "b1-13-q07",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "does",
     "is",
     "was",
     "are"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Max",
      "en": "Excuse me, how ___ this dish pronounced?"
     },
     {
      "who": "Waiter",
      "en": "It's \"gnocchi\" — it's made with potatoes and flour."
     },
     {
      "who": "Max",
      "en": "Great, I'll have that!"
     }
    ],
    "explain": "Вопрос о постоянном правиле произношения в единственном числе (`this dish`) требует Present Simple Passive (`is … pronounced`)."
   },
   {
    "id": "b1-13-q08",
    "type": "fill",
    "tag": "passive",
    "options": [
     "is made",
     "was made",
     "made",
     "were made"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Элронда *\"The Ring ___ in the fires of Mount Doom\"* какая форма глагола стоит в оригинале?",
    "explain": "Кольцо было создано в далёком прошлом (единственное число → Past Simple Passive `was made`)."
   },
   {
    "id": "b1-13-q09",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери предложение: «Нас не пригласили на корпоратив в прошлом году».",
    "tiles": [
     "We",
     "weren't",
     "invited",
     "to",
     "the office party",
     "last year.",
     "didn't",
     "wasn't"
    ],
    "extra": 2,
    "answer": "We weren't invited to the office party last year.",
    "explain": "Отрицание в Past Simple Passive для `we` строится через `weren't + V3` без `didn't`."
   },
   {
    "id": "b1-13-q10",
    "type": "choice",
    "tag": "passive",
    "options": [
     "When did this museum built?",
     "I am born in October",
     "These cookies are bake fresh every morning",
     "The lock was opened with a hairpin"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`was opened` (Past Simple Passive) + `with` для инструмента («шпилькой») построены абсолютно верно."
   }
  ],
  "summary": {
   "text": "Используй **Passive Voice** (`be + V3`), когда предмет и само действие важнее, чем тот, кто его сделал. В **Present Simple** ставь `am / is / are + V3`, в **Past Simple** — `was / were + V3`, без всяких `do / did` в вопросах! Деятеля добавляй через **`by`**, инструмент — через **`with`**, и помни, что `was born` — всегда пассив, а `happen` — никогда.",
   "example": {
    "en": "This bridge was built in 1890, and it is still used by thousands of commuters every day.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "The Ring was made in the fires of Mount Doom.",
     "src": "Элронд, «Властелин колец: Братство Кольца» (*The Lord of the Rings: The Fellowship of the Ring*, 2001)",
     "ru": "«Кольцо было выковано в огне Роковой горы».",
     "why": "`was made` — классический Past Simple Passive: в фокусе само Кольцо и место его создания."
    },
    {
     "en": "You were seen! By no less than seven Muggles!",
     "src": "Профессор Снейп, «Гарри Поттер и Тайная комната» (*Harry Potter and the Chamber of Secrets*, 2002)",
     "ru": "«Вас видели! Не меньше семи маглов!»",
     "why": "`You were seen` (Past Simple Passive) + указание, **кем** именно, через предлог `by`."
    },
    {
     "en": "Oh, no. The honor is ours completely. But it is pronounced Johan Cruijff.",
     "src": "Марьолейн, «Тед Лассо» (*Ted Lasso*, 2023, сезон 3, серия 6 *Sunflowers*)",
     "ru": "«О нет, честь целиком наша. Но это произносится \"Йохан Кройф\"».",
     "why": "`it is pronounced` — сверхчастотная фраза Present Simple Passive для объяснения произношения, правил и названий."
    }
   ],
   "dialogue": {
    "intro": "Лера и Влад заселяются в небольшой бутик-отель в Стамбуле.",
    "lines": [
     {
      "who": "Lera",
      "en": "Excuse me, **is breakfast included** in our booking?",
      "ru": "Простите, завтрак включён в нашу бронь?"
     },
     {
      "who": "Vlad",
      "en": "I think so — wait, let me check the confirmation email. Yeah, it says breakfast **is served** on the rooftop from seven to ten.",
      "ru": "Думаю, да — погоди, проверю письмо с подтверждением. Ага, тут написано, что завтрак подают на крыше с семи до десяти."
     },
     {
      "who": "Lera",
      "en": "Amazing! Look at the lobby walls — these tiles look antique.",
      "ru": "Потрясающе! Посмотри на стены в холле — эта плитка выглядит антикварной."
     },
     {
      "who": "Vlad",
      "en": "I read about this place online. The building **was built** in 1905, and it **was designed by** an Italian architect.",
      "ru": "Я читал об этом месте в сети. Здание было построено в 1905 году и спроектировано итальянским архитектором."
     },
     {
      "who": "Lera",
      "en": "No wonder it looks so classy. Wait — why is the elevator closed?",
      "ru": "Неудивительно, что оно так стильно выглядит. Погоди — а почему лифт закрыт?"
     },
     {
      "who": "Vlad",
      "en": "Look at the sign: *\"Checked every Tuesday.\"* Oh, no, wait, it says it **was damaged** during yesterday's power cut.",
      "ru": "Глянь на табличку: *«Проверяется каждый вторник»*. Ой, нет, погоди, тут написано, что он был повреждён во время вчерашнего отключения света."
     },
     {
      "who": "Lera",
      "en": "Seriously? And we're on the fifth floor!",
      "ru": "Серьёзно? А мы на пятом этаже!"
     },
     {
      "who": "Vlad",
      "en": "Don't worry, **we were told** at reception that our luggage will go up via the service lift.",
      "ru": "Не переживай, нам сказали на ресепшене, что наш багаж поднимут на служебном лифте."
     },
     {
      "who": "Lera",
      "en": "Thank goodness. Hey, **are cards accepted** at the little café downstairs, or do we need cash?",
      "ru": "Слава богу. Слушай, а в маленьком кафе внизу принимают карты, или нужны наличные?"
     },
     {
      "who": "Vlad",
      "en": "**I was told** they take both, though tips **are usually left** in cash.",
      "ru": "Мне сказали, что принимают и то, и другое, хотя чаевые обычно оставляют наличными."
     },
     {
      "who": "Lera",
      "en": "Got it. Let's drop our bags and explore!",
      "ru": "Поняла. Давай бросим сумки и пойдём гулять!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ экскурсовода в музее шоколада.",
    "en": "Welcome, everyone! Before we taste anything, let me tell you how our craft chocolate **is made**. First, the cacao beans **are grown** on small family farms in Ecuador and **picked** by hand. Once they arrive at our workshop, they **are roasted** at a very low temperature so the fruity flavor **isn't lost**. Next, the beans **are crushed** and mixed with organic cane sugar for forty-eight hours. Believe it or not, this exact recipe **was created** by our founder's grandmother in 1968, and our old stone grinder **was brought** here from Switzerland! Every single bar **is still wrapped** by hand right behind that glass wall.",
    "ru": "Добро пожаловать, друзья! Прежде чем мы что-нибудь попробуем, позвольте рассказать, как делается наш ремесленный шоколад. Сначала какао-бобы выращивают на небольших семейных фермах в Эквадоре и собирают вручную. Когда они прибывают в нашу мастерскую, их обжаривают при очень низкой температуре, чтобы не потерялся фруктовый вкус. Затем бобы дробят и сорок восемь часов смешивают с органическим тростниковым сахаром. Верите или нет, этот самый рецепт был создан бабушкой нашего основателя в 1968 году, а наш старый каменный меланжер привезли сюда из Швейцарии! Каждая плитка до сих пор заворачивается вручную прямо за той стеклянной стеной."
   }
  }
 },
 {
  "id": "b1-14",
  "level": "B1",
  "title": "Passive в других временах и с модальными глаголами",
  "goal": "Использую пассив в других временах и с модальными",
  "match": [
   "Passive в других временах",
   "пассив с модальными",
   "has been done",
   "will be done",
   "is being done",
   "can be done",
   "сложный пассив",
   "Passive в других временах и с модальными глаголами"
  ],
  "tags": [
   "passive",
   "tenses",
   "modals",
   "present perfect",
   "continuous"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В прошлом уроке мы разобрали только Present Simple и Past Simple Passive. Но в реальной жизни пассив живёт **во всех временах**! Посмотри, как часто мы сталкиваемся с этими фразами каждый день:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В аэропорту: *«Наш рейс только что отменили!»* → **Our flight has just been cancelled!** (Present Perfect Passive)",
     "В кофейне или на стройке: *«Мой заказ прямо сейчас готовят / Дорогу сейчас ремонтируют»* → **The road is being repaired right now.** (Present Continuous Passive)",
     "В рабочем письме: *«Отчёт будет отправлен завтра»* → **The report will be sent tomorrow.** (Future Simple Passive)",
     "В правилах и инструкциях: *«Эту задачу можно решить за час / Пароли нельзя передавать никому»* → **Passwords mustn't be shared.** (Modal Passive)"
    ]
   },
   {
    "type": "p",
    "text": "Хорошая новость: тебе **не нужно учить пять новых правил**! Формула остаётся ровно той же — меняется только «обёртка» вокруг глагола **`be`**, а основной глагол по-прежнему намертво стоит в **`V3`**!"
   },
   {
    "type": "h",
    "text": "Механика: единая таблица всех пассивных форм уровня B1"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "ВСЕГДА: (вспомогательный / модальный глагол)",
       "нужная форма BE",
       "V3"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Время / конструкция",
     "Формула пассива",
     "Пример (актив → пассив)"
    ],
    "rows": [
     [
      "**Present Continuous** *(прямо сейчас)*",
      "`am / is / are + being + V3`",
      "They are painting my office. → My office __is being painted__ right now."
     ],
     [
      "**Past Continuous** *(в процессе в прошлом)*",
      "`was / were + being + V3`",
      "They were cleaning the pool. → The pool __was being cleaned__ when we arrived."
     ],
     [
      "**Present Perfect** *(результат к сейчас / новости)*",
      "`have / has + been + V3`",
      "Someone has hacked my account! → My account __has been hacked__!"
     ],
     [
      "**Future Simple (`will`)**",
      "`will / won't + be + V3`",
      "They will announce the winner soon. → The winner __will be announced__ soon."
     ],
     [
      "**Be going to** *(план на будущее)*",
      "`am / is / are going to + be + V3`",
      "They're going to close the metro. → The station __is going to be closed__ for a month."
     ],
     [
      "**Модальные глаголы** (`can, could, must, should, might, have to`)",
      "`модальный + be + V3`",
      "You must wear seatbelts. → Seatbelts __must be worn__ at all times."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Посмотри, как просто запомнить `being` vs `been`:**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **Continuous** (процесс: *сейчас делают*) в активе есть `-ing`, значит в пассиве — **`being`** (`is being fixed`, `was being fixed`).",
     "В **Perfect** (итог: *уже сделали*) в активе есть `V3`, значит в пассиве — третья форма от `be`, то есть **`been`** (`has been fixed`, `have been fixed`).",
     "После **модальных** и **`will` / `going to`** всегда нужен голый инфинитив — значит просто **`be`** (`will be fixed`, `can be fixed`, `should be fixed`)!"
    ]
   },
   {
    "type": "h",
    "text": "Живые примеры на каждую модель"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Present & Past Continuous Passive (`is being done / was being done`) — «прямо сейчас в процессе»"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Sorry, you can't use the conference room — a podcast __is being recorded__ inside. — *Извини, в переговорку нельзя",
      "ru": "внутри сейчас записывают подкаст.*",
      "audio": "b1-14-01.mp3"
     },
     {
      "en": "My car __is being serviced__ today, so I took the bus.",
      "ru": "Моя машина сегодня на техобслуживании (её обслуживают), поэтому я поехал на автобусе.",
      "audio": "b1-14-02.mp3"
     },
     {
      "en": "I felt like I __was being watched__ the whole time.",
      "ru": "У меня было чувство, будто за мной всё время наблюдают.",
      "audio": "b1-14-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Present Perfect Passive (`has / have been done`) — свежие новости и результат к сейчас"
   },
   {
    "type": "p",
    "text": "Любимое время новостей, пуш-уведомлений и статусов доставки!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Great news — your application __has been approved__! — *Отличные новости",
      "ru": "твоя заявка одобрена!*",
      "audio": "b1-14-04.mp3"
     },
     {
      "en": "Look! All the concert tickets __have already been sold__!",
      "ru": "Смотри! Все билеты на концерт уже раскупили!",
      "audio": "b1-14-05.mp3"
     },
     {
      "en": "__Has__ the bug __been fixed__ yet?",
      "ru": "Баг уже починили?",
      "audio": "b1-14-06.mp3"
     },
     {
      "en": "Our flight __has been delayed__ by two hours because of fog.",
      "ru": "Наш рейс задержали на два часа из-за тумана.",
      "audio": "b1-14-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Future Passive (`will be done / is going to be done`) — обещания, прогнозы и планы"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't worry, your refund __will be processed__ within three business days.",
      "ru": "Не переживайте, ваш возврат обработают в течение трёх рабочих дней.",
      "audio": "b1-14-08.mp3"
     },
     {
      "en": "The new subway line __won't be finished__ until next autumn.",
      "ru": "Новую ветку метро не достроят до следующей осени.",
      "audio": "b1-14-09.mp3"
     },
     {
      "en": "When __will__ the exam results __be published__?",
      "ru": "Когда опубликуют результаты экзамена?",
      "audio": "b1-14-10.mp3"
     },
     {
      "en": "That old factory __is going to be turned__ into a food hall.",
      "ru": "Этот старый завод собираются превратить в фуд-холл.",
      "audio": "b1-14-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Modal Passive (`can / should / must / might / have to + be + V3`) — правила, советы, возможности"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This file __can't be opened__ without a password.",
      "ru": "Этот файл нельзя открыть без пароля.",
      "audio": "b1-14-12.mp3"
     },
     {
      "en": "Honestly, this email __should be rewritten__ — it sounds too harsh. — *Честно говоря, это письмо стоит переписать",
      "ru": "оно звучит слишком резко.*",
      "audio": "b1-14-13.mp3"
     },
     {
      "en": "All forms __must be submitted__ before Friday at 5 p.m.",
      "ru": "Все анкеты должны быть поданы до пяти вечера пятницы.",
      "audio": "b1-14-14.mp3"
     },
     {
      "en": "Because of the strike, some trains __might be cancelled__ tomorrow.",
      "ru": "Из-за забастовки некоторые поезда завтра могут отменить.",
      "audio": "b1-14-15.mp3"
     },
     {
      "en": "The kitchen really __has to be cleaned__ before our guests arrive!",
      "ru": "Кухню правда нужно убрать до прихода гостей!",
      "audio": "b1-14-16.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: 3 главных сбоя"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Пропуск `be / been / being`:** Русскоязычные в спешке пишут *The order has delivered* ❌ или *It can fix easily* ❌. В английском если забыть кусочек **`be`**, фраза мгновенно становится **активной** — и выходит, что «заказ сам доставил кого-то» или «оно само может кого-то починить»!",
     "**Путаница `is done` vs `is being done`:** По-русски и «машину моют каждую неделю», и «машину моют прямо сейчас» звучат одинаково — «моют». В английском для регулярности нужен Simple (*The car __is washed__ every week*), а для «прямо сейчас в процессе» — строго Continuous (*The car __is being washed__ right now*).",
     "**Запрещённый `will been`:** После `will` и всех модальных (`can, must, should`) стоит **только `be`**, никогда не `been` (*will be sent* ✅, ❌ *will been sent*)."
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Порядок слов в вопросах с двумя вспомогательными глаголами:** Вперёд выносится **только первый** глагол, а `be / been / being` остаётся рядом с `V3`!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Has** the email **been sent** yet? (❌ *Has been the email sent?*)",
      "good": true,
      "audio": "b1-14-17.mp3"
     },
     {
      "en": "**Will** the bridge **be closed** tomorrow? (❌ *Will be the bridge closed?*)",
      "good": true,
      "audio": "b1-14-18.mp3"
     },
     {
      "en": "**Can** this jacket **be washed** in a machine? (❌ *Can be this jacket washed?*)",
      "good": true,
      "audio": "b1-14-19.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Какие времена в пассиве почти не используют?** Носители практически никогда не строят пассив в *Present Perfect Continuous* (*has been being done*) и *Future Continuous* (*will be being done*) — это звучит тяжеловесно, даже в учебниках его избегают и перефразируют через актив."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "The report has sent to the client",
      "good": "**The report has been sent to the client.**",
      "why": "Без `been` получается актив («отчёт сам кого-то отправил»); Present Perfect Passive = `has/have + been + V3`."
     },
     {
      "bad": "My car is repairing right now",
      "good": "**My car is being repaired right now.**",
      "why": "Машина не может чинить себя сама; процесс прямо сейчас в пассиве = `is being + V3`."
     },
     {
      "bad": "This problem can solved very easily",
      "good": "**This problem can be solved very easily.**",
      "why": "После модального глагола нельзя пропускать **`be`** перед `V3`!"
     },
     {
      "bad": "Will be the package delivered tomorrow?",
      "good": "**Will the package be delivered tomorrow?**",
      "why": "В вопросе вперёд выносится **только `Will`**, а `be` остаётся перед `V3`."
     },
     {
      "bad": "The tickets have being bought already",
      "good": "**The tickets have been bought already.**",
      "why": "С `have/has` (Perfect) используется **`been`**, а не `being` (`being` — только для Continuous!)."
     },
     {
      "bad": "All phones must be turn off during the flight",
      "good": "**All phones must be turned off during the flight.**",
      "why": "После `must be` всегда нужна третья форма (`turned`), а не инфинитив (`turn`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-14-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "My coffee is made right now",
     "My coffee has been made right now",
     "My coffee is being made right now",
     "My coffee is making right now"
    ],
    "answer": 2,
    "prompt": "Ты заходишь в кафе, а бариста прямо сейчас варит твой капучино. Как сказать об этом в пассиве?",
    "explain": "Действие над предметом, идущее прямо в эту секунду, передаётся через Present Continuous Passive (`is being + V3`)."
   },
   {
    "id": "b1-14-q02",
    "type": "fill",
    "tag": "passive",
    "options": [
     "has chosen",
     "has been chosen",
     "is been chosen",
     "was being chosen"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Great news! Our project ___ for the finals!",
    "explain": "Свежая новость с результатом в настоящем («наш проект выбрали») требует Present Perfect Passive (`has been + V3`)."
   },
   {
    "id": "b1-14-q03",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери предложение: «Этот документ должен быть подписан сегодня».",
    "tiles": [
     "This document",
     "must",
     "be",
     "signed",
     "today.",
     "been",
     "sign"
    ],
    "extra": 2,
    "answer": "This document must be signed today.",
    "explain": "Пассив с модальным глаголом строится строго по схеме `modal + be + V3`."
   },
   {
    "id": "b1-14-q04",
    "type": "type",
    "tag": "passive",
    "prompt": "Исправь предложение: «Has been the new office opened yet?»",
    "answer": "Has the new office been opened yet?",
    "accept": [],
    "explain": "В вопросе в Present Perfect Passive вперёд выносится только `Has`, а `been` остаётся после подлежащего.",
    "wasFix": true
   },
   {
    "id": "b1-14-q05",
    "type": "type",
    "tag": "passive",
    "prompt": "Переведи на английский: «Результаты будут объявлены в пятницу».",
    "answer": "The results will be announced on Friday.",
    "accept": [
     "Results will be announced on Friday."
    ],
    "explain": "Будущее событие в пассиве строится через `will + be + V3` (`will be announced`)."
   },
   {
    "id": "b1-14-q06",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Past Simple Passive",
     "Present Perfect Passive",
     "Пассив с модальным глаголом (`cannot + be + V3`)",
     "Future Continuous Passive"
    ],
    "answer": 2,
    "audio": "The Ring cannot be destroyed, Gimli, son of Glóin, by any craft that we here possess.",
    "prompt": "(цитата Элронда). Какая грамматическая конструкция звучит в начале реплики?",
    "explain": "`cannot` (модальный глагол) + `be` + `destroyed` (`V3`) выражает невозможность действия над объектом."
   },
   {
    "id": "b1-14-q07",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "is cleaned",
     "has been cleaned",
     "is being cleaned",
     "will be cleaned"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Why is the pool closed?"
     },
     {
      "who": "Sam",
      "en": "Look at the workers — it ___ right now."
     },
     {
      "who": "Kate",
      "en": "Oh, makes sense!"
     }
    ],
    "explain": "Рабочие прямо сейчас в процессе уборки бассейна (`right now`) — нужен Present Continuous Passive."
   },
   {
    "id": "b1-14-q08",
    "type": "fill",
    "tag": "passive",
    "options": [
     "is being",
     "has been",
     "will be",
     "can be"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В знаменитой надписи из «Гарри Поттера» *\"The Chamber of Secrets ___ opened\"* какое время пассива подчёркивает, что событие только что произошло и актуально сейчас?",
    "explain": "Present Perfect Passive (`has been opened`) сообщает важную новость с последствиями прямо сейчас."
   },
   {
    "id": "b1-14-q09",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери вопрос: «Можно ли оплатить этот билет онлайн?»",
    "tiles": [
     "Can",
     "this ticket",
     "be",
     "paid for",
     "online?",
     "been",
     "paying"
    ],
    "extra": 2,
    "answer": "Can this ticket be paid for online?",
    "explain": "Вопрос в пассиве с модальным глаголом строится как `Can + подлежащее + be + V3`."
   },
   {
    "id": "b1-14-q10",
    "type": "choice",
    "tag": "passive",
    "options": [
     "The road will been repaired next week",
     "All emails have already replied",
     "This glass should being recycled",
     "We couldn't enter the hall because the stage was being set up"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`was being set up` — безупречный Past Continuous Passive для фонового процесса в прошлом."
   }
  ],
  "summary": {
   "text": "В сложных временах и с модальными пассив сохраняет одну логику: меняй только форму **`be`**, а основной глагол всегда держи в **`V3`**! Запомни тройку-маяк: **процесс** = `is/was being + V3`, **новость/результат** = `has/have been + V3`, **будущее и модальные** = `will / can / must / should + be + V3`.",
   "example": {
    "en": "Your order has been packed, is being loaded right now, and will be delivered tomorrow.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "The Ring cannot be destroyed, Gimli, son of Glóin, by any craft that we here possess.",
     "src": "Элронд, «Властелин колец: Братство Кольца» (*The Lord of the Rings: The Fellowship of the Ring*, 2001)",
     "ru": "«Кольцо невозможно уничтожить, Гимли, сын Глоина, никаким искусством, которым мы здесь владеем».",
     "why": "`cannot be destroyed` — пассив с модальным глаголом (`cannot + be + V3`) + указание средства/деятеля через `by`."
    },
    {
     "en": "The Chamber of Secrets has been opened. Enemies of the heir, beware.",
     "src": "Гермиона Грейнджер (читает надпись), «Гарри Поттер и Тайная комната» (*Harry Potter and the Chamber of Secrets*, 2002)",
     "ru": "«Тайная комната открыта. Враги наследника, трепещите».",
     "why": "`has been opened` — Present Perfect Passive для шокирующей свежей новости с последствиями в настоящем."
    },
    {
     "en": "In a way, you have determined the choice of the planet that will be destroyed first.",
     "src": "Гранд-мофф Таркин, «Звёздные войны. Эпизод IV: Новая надежда» (*Star Wars: Episode IV – A New Hope*, 1977)",
     "ru": "«В некотором смысле вы сами определили выбор планеты, которая будет уничтожена первой».",
     "why": "`will be destroyed` — Future Simple Passive (`will + be + V3`)."
    }
   ],
   "dialogue": {
    "intro": "Созвон команды перед запуском обновлённого мобильного приложения. Говорят Женя и Марк.",
    "lines": [
     {
      "who": "Zhenya",
      "en": "Quick status check before launch! **Has** the payment bug **been fixed** yet?",
      "ru": "Быстрая сверка статусов перед запуском! Баг с оплатой уже починили?"
     },
     {
      "who": "Mark",
      "en": "Yep, it **has just been tested** on both iOS and Android — works smoothly!",
      "ru": "Ага, его только что протестировали на iOS и Android — работает гладко!"
     },
     {
      "who": "Zhenya",
      "en": "Awesome. What about the Russian and Spanish translations?",
      "ru": "Супер. А что с русским и испанским переводами?"
     },
     {
      "who": "Mark",
      "en": "The final screens **are being uploaded** right now. They **should be ready** in about twenty minutes.",
      "ru": "Финальные экраны прямо сейчас загружаются. Они должны быть готовы примерно через двадцать минут."
     },
     {
      "who": "Zhenya",
      "en": "Cool. Wait — **has** the marketing email **been approved** by the legal team?",
      "ru": "Круто. Погоди — а маркетинговое письмо уже одобрил юридический отдел?"
     },
     {
      "who": "Mark",
      "en": "Not yet! Actually, two lines **had to be changed** because of the refund policy, so it **is being reviewed** again as we speak.",
      "ru": "Пока нет! На самом деле две строчки пришлось поменять из-за политики возвратов, так что его прямо сейчас снова проверяют."
     },
     {
      "who": "Zhenya",
      "en": "Ugh, okay. **Can** the app update **be released** before that email goes out?",
      "ru": "Ух, ладно. Обновление приложения можно выпустить до того, как уйдёт письмо?"
     },
     {
      "who": "Mark",
      "en": "Sure, the update **will be published** at 6 p.m. sharp, and the newsletter **will be sent** tomorrow morning instead.",
      "ru": "Конечно, обновление опубликуют ровно в шесть вечера, а рассылку вместо этого отправят завтра утром."
     },
     {
      "who": "Zhenya",
      "en": "Sounds like a solid plan. Oh, and don't forget — our server **is going to be upgraded** tonight at midnight, so users **must be warned** in advance!",
      "ru": "Звучит как отличный план. О, и не забудь — наш сервер собираются обновлять сегодня в полночь, так что пользователей нужно предупредить заранее!"
     },
     {
      "who": "Mark",
      "en": "Already on it — a banner **has already been added** to the home screen.",
      "ru": "Уже в работе — баннер уже добавлен на главный экран."
     }
    ]
   },
   "monologue": {
    "intro": "Объявление по громкой связи и голосовое другу из аэропорта во время задержки рейса.",
    "en": "Ugh, you're not going to believe this travel day. First, our flight to Rome **has been delayed** by three hours because a technical issue **is being checked** right now. They just announced that our boarding passes **don't need to be reprinted**, and free meal vouchers **will be handed out** at Gate 14 in ten minutes. Honestly, at least we're getting free coffee! Oh, and my suitcase **has already been loaded** onto the plane, so my jacket is trapped in there while the air conditioning is freezing! Apparently, our new departure time **will be confirmed** at four o'clock. Hopefully we'll still land before midnight — I really think airports **should be required** to give out cozy blankets during delays!",
    "ru": "Ух, ты не поверишь, что за день в дороге. Во-первых, наш рейс в Рим задержали на три часа, потому что прямо сейчас проверяют техническую неисправность. Только что объявили, что посадочные не нужно перепечатывать, а бесплатные ваучеры на еду раздадут у выхода 14 через десять минут. Честно, хотя бы бесплатный кофе получим! О, а мой чемодан уже загрузили в самолёт, так что моя куртка заперта там, пока здесь ледяной кондиционер! Судя по всему, новое время вылета подтвердят в четыре часа. Надеюсь, мы всё равно приземлимся до полуночи — я правда считаю, что аэропорты должны обязать выдавать уютные пледы при задержках!"
   }
  }
 },
 {
  "id": "b1-15",
  "level": "B1",
  "title": "Causative: have / get something done (услуги и неприятности)",
  "goal": "Говорю об услугах и неприятностях: have something done",
  "match": [
   "have something done",
   "get something done",
   "causative",
   "каузатив",
   "услуги на английском",
   "I had my hair cut",
   "Causative: have / get something done (услуги и неприятности)"
  ],
  "tags": [
   "passive",
   "causative",
   "have",
   "get",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Попробуй перевести на английский самую обычную русскую фразу: *«Вчера я подстригся»* или *«Мы починили машину в сервисе»*. Если перевести дословно — *I cut my hair yesterday* или *We repaired our car* — носитель представит, что ты сам взял кухонные ножницы перед зеркалом, а потом полез с гаечным ключом под капот!"
   },
   {
    "type": "p",
    "text": "В русском мы спокойно говорим «я подстригся / я починил телефон / я сдал пиджак в химчистку» так, будто сделали всё своими руками. А вот английский **строго различает**, сделал ты это сам или **заказал услугу у специалиста**. Для всех услуг (парикмахер, стоматолог, автосервис, ремонт, доставка, маникюр, фотограф) в английском живёт блестящая конструкция — **Causative**: **`have / get something done`**."
   },
   {
    "type": "h",
    "text": "Механика: железобетонный порядок слов!"
   },
   {
    "type": "p",
    "text": "Внутри конструкции всегда три кирпичика в строгом порядке:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Подлежащее",
       "have / get (в любом нужном времени!)",
       "ЧТО (объект)",
       "V3 (что с ним сделали)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Время",
     "Схема с `have` (нейтрально)",
     "Схема с `get` (разговорнее)",
     "Перевод"
    ],
    "rows": [
     [
      "**Present Simple** *(регулярно)*",
      "I __have__ my hair __cut__ every month.",
      "I __get__ my hair __cut__ every month.",
      "*Я стригусь каждый месяц.*"
     ],
     [
      "**Present Continuous** *(прямо сейчас)*",
      "We__'re having__ the kitchen __painted__.",
      "We__'re getting__ the kitchen __painted__.",
      "*Нам сейчас красят кухню.*"
     ],
     [
      "**Past Simple** *(сделали раньше)*",
      "She __had__ her phone screen __replaced__.",
      "She __got__ her phone screen __replaced__.",
      "*Ей заменили экран телефона.*"
     ],
     [
      "**Present Perfect** *(только что / уже)*",
      "I__'ve just had__ my eyes __tested__.",
      "I__'ve just got(ten)__ my car __washed__.",
      "*Я только что проверил зрение / помыл машину.*"
     ],
     [
      "**Future / Модальные**",
      "I'll __have__ the suit __cleaned__. <br> You should __have__ that tooth __checked__.",
      "I need to __get__ my laptop __fixed__.",
      "*Я отдам костюм в чистку. / Тебе стоит проверить этот зуб. / Мне нужно отдать ноутбук в ремонт.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Внимание на вопросы и отрицания!** В этой конструкции **`have`** — самый обычный смысловой глагол (а НЕ вспомогательный, как в Present Perfect!). Поэтому вопросы и отрицания строятся через **`do / does / did`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "❓ *Where **do** you **have** your hair cut?* (❌ *Where have you your hair cut?*)",
      "audio": "b1-15-01.mp3"
     },
     {
      "en": "❓ ***Did** you **have** your car repaired?* (❌ *Had you your car repaired?*)",
      "audio": "b1-15-02.mp3"
     },
     {
      "en": "➖ *I **didn't have** the jacket cleaned yet.*",
      "note": "Или: *I **haven't had** it cleaned yet.*",
      "audio": "b1-15-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение трёх похожих фраз: не перепутай порядок!"
   },
   {
    "type": "p",
    "text": "Посмотри, как два слова, поменявшись местами, полностью меняют смысл:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I cut my hair yesterday.**",
      "ru": "*Я сам себе отстриг волосы перед зеркалом.* (Обычный Past Simple.)",
      "audio": "b1-15-04.mp3"
     },
     {
      "en": "**I had my hair cut yesterday.**",
      "ru": "*Я сходил в парикмахерскую, и мастер меня подстриг.* (**Causative**: сначала `my hair`, потом `cut`!)",
      "audio": "b1-15-05.mp3"
     },
     {
      "en": "**I had cut my hair before the party.**",
      "ru": "*Я сам подстриг себе волосы ещё до вечеринки.* (**Past Perfect**: сначала `cut`, потом `my hair`!)",
      "audio": "b1-15-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Запомни правило: **если объект (`my hair`, `my car`, `the kitchen`) зажат ВНУТРИ между `have/get` и `V3` — это услуга (сделал кто-то другой)!**"
   },
   {
    "type": "h",
    "text": "Два главных значения `have / get something done`"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Запланированная услуга (заплатил, договорился, попросил профессионала)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm going to __have my passport photo taken__ this afternoon.",
      "ru": "Сегодня днём я схожу сфотографироваться на паспорт.",
      "audio": "b1-15-07.mp3"
     },
     {
      "en": "Where do you usually __get your nails done__?",
      "ru": "Где ты обычно делаешь маникюр?",
      "audio": "b1-15-08.mp3"
     },
     {
      "en": "We __had a new air conditioner installed__ before the summer heat hit.",
      "ru": "Мы установили новый кондиционер (вызвали мастеров) до начала летней жары.",
      "audio": "b1-15-09.mp3"
     },
     {
      "en": "Can we __have the groceries delivered__ instead of carrying them?",
      "ru": "Мы можем заказать доставку продуктов вместо того, чтобы тащить их самим?",
      "audio": "b1-15-10.mp3"
     },
     {
      "en": "She__'s having her wedding dress tailored__ right now.",
      "ru": "Ей прямо сейчас подгоняют свадебное платье в ателье.",
      "audio": "b1-15-11.mp3"
     },
     {
      "en": "You really need to __get your brakes checked__ — that squeaking sounds scary. — *Тебе правда нужно съездить проверить тормоза",
      "ru": "этот скрип звучит пугающе.*",
      "audio": "b1-15-12.mp3"
     },
     {
      "en": "He __had his website redesigned__ by a freelance studio.",
      "ru": "Он заказал редизайн своего сайта у фриланс-студии.",
      "audio": "b1-15-13.mp3"
     },
     {
      "en": "Let's __get these documents translated__ by Monday.",
      "ru": "Давай отдадим эти документы на перевод к понедельнику.",
      "audio": "b1-15-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Неожиданная неприятность (с тобой случилось что-то плохое — ты этого НЕ заказывал!)"
   },
   {
    "type": "p",
    "text": "Это второе, очень живое значение! Если у тебя украли кошелёк, взломали аккаунт или разбили стекло в машине, носители часто говорят об этом через `have something done` (или разговорное `get`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Oh no, Alex __had his bike stolen__ right outside the office!",
      "ru": "*О нет, у Алекса угнали велосипед прямо у офиса!* (= *Alex's bike was stolen.*)",
      "audio": "b1-15-15.mp3"
     },
     {
      "en": "She __had her Instagram account hacked__ last weekend.",
      "ru": "У неё на прошлых выходных взломали аккаунт в Instagram.",
      "audio": "b1-15-16.mp3"
     },
     {
      "en": "We __had our flight cancelled__ at the very last minute.",
      "ru": "Нам отменили рейс в самую последнюю минуту.",
      "audio": "b1-15-17.mp3"
     },
     {
      "en": "He __got his nose broken__ during a rugby match.",
      "ru": "Ему сломали нос во время матча по регби.",
      "audio": "b1-15-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "`have` vs `get`: в чём разница?"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (AmE vs BrE):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "По смыслу в услугах `have` и `get` взаимозаменяемы, но **`get`** звучит чуть более **разговорно и энергично**, и особенно любимо в **американском английском** (*I gotta get my car fixed* / *Where did you get your hair done?*)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`have`** звучит чуть нейтральнее и лучше подходит для формальных ситуаций и для **неприятностей** (*She had her passport stolen* звучит естественнее, чем *got her passport stolen*, хотя в живой речи бывает и так).",
      "audio": "b1-15-19.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **повелительном наклонении** почти всегда звучит `get`: *Go get your eyes checked!* («Сходи проверь зрение!») — `Have your eyes checked` тоже возможно, но звучит строже."
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском фразы «мне починили телефон» и «я починил телефон в сервисе» не имеют особой формулы. Главная ошибка русскоязычных — либо говорить в активе (*I cut my hair at a salon* — звучит комично!), либо переводить буквально *They cut my hair* (грамматически понятно, но слишком «не по-английски»). Как только в мыслях мелькает **сервис / мастер / доставка / клиника / салон** — автоматически включай **`have / get + вещь + V3`**!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I had repaired my car yesterday",
      "good": "**I had my car repaired yesterday.**",
      "why": "Неправильный порядок слов! `I had repaired` — это Past Perfect («я сам починил ещё раньше»), а для услуги объект (`my car`) обязан стоять **между `had` и `V3`**."
     },
     {
      "bad": "I need to get my watch repair",
      "good": "**I need to get my watch repaired.**",
      "why": "В конце конструкции всегда нужна **третья форма глагола (`V3`)**, а не инфинитив (`repair`)."
     },
     {
      "bad": "Had you your photo taken at that studio?",
      "good": "**Did you have your photo taken at that studio?**",
      "why": "Здесь `have` — обычный глагол, поэтому вопрос строится с помощью `Do / Does / Did`!"
     },
     {
      "bad": "I cut my hair at the barber's yesterday",
      "good": "**I had / got my hair cut at the barber's yesterday.**",
      "why": "`I cut my hair` буквально означает, что ты стриг себя сам!"
     },
     {
      "bad": "We are having painting our house this week",
      "good": "**We are having our house painted this week.**",
      "why": "В Present Continuous `-ing` получает только `have` (`having`), а основной глагол остаётся в `V3` (`painted`) после объекта (`our house`)."
     },
     {
      "bad": "She had stolen her wallet on the bus",
      "good": "**She had her wallet stolen on the bus.**",
      "why": "Снова ловушка порядка слов: `had stolen` значит, что **она сама украла** свой кошелёк раньше! Ставь объект (`her wallet`) посередине!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-15-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "I cut my hair on Saturday",
     "I had cut my hair on Saturday",
     "I had my hair cut on Saturday",
     "I was cutting my hair on Saturday"
    ],
    "answer": 2,
    "prompt": "Выбери предложение, которое точно означает, что ты **сходил к парикмахеру**, а не стриг себя сам.",
    "explain": "Конструкция `have + объект (my hair) + V3 (cut)` обозначает услугу, выполненную другим человеком."
   },
   {
    "id": "b1-15-q02",
    "type": "fill",
    "tag": "passive",
    "options": [
     "have / fix",
     "get / fixed",
     "got / fixing",
     "have / to fix"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My laptop won't turn on — I really need to ___ it ___ before Monday!",
    "explain": "После `need to` стоит начальная форма `get`, затем объект `it`, затем третья форма `fixed`."
   },
   {
    "id": "b1-15-q03",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери вопрос: «Где ты обычно моешь машину (на мойке)?»",
    "tiles": [
     "Where",
     "do",
     "you",
     "usually",
     "get",
     "your car",
     "washed?",
     "wash?",
     "have got"
    ],
    "extra": 2,
    "answer": "Where do you usually get your car washed?",
    "explain": "Вопрос в Present Simple строится с `do`, а сама услуга — `get + your car + V3 (washed)`."
   },
   {
    "id": "b1-15-q04",
    "type": "type",
    "tag": "passive",
    "prompt": "Исправь предложение: «Last summer they had stolen their passports at the train station.»",
    "answer": "Last summer they had their passports stolen at the train station.",
    "accept": [],
    "explain": "`had stolen` означает «они сами украли», а чтобы описать неприятность, случившуюся с ними, объект (`their passports`) ставится между `had` и `stolen`.",
    "wasFix": true
   },
   {
    "id": "b1-15-q05",
    "type": "type",
    "tag": "passive",
    "prompt": "Переведи на английский: «Нам прямо сейчас устанавливают новые окна».",
    "answer": "We're having new windows installed right now.",
    "accept": [
     "We are getting new windows installed right now.",
     "We're having the new windows installed."
    ],
    "explain": "Услуга в процессе прямо сейчас строится в Present Continuous (`are having/getting + объект + V3`)."
   },
   {
    "id": "b1-15-q06",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Купить лак и накрасить ногти самой дома",
     "Сделать маникюр у мастера в салоне",
     "Подстричь ногти на прошлой неделе",
     "Устроиться работать мастером маникюра"
    ],
    "answer": 1,
    "audio": "Oh, maybe you can show me some of the fun hangouts or where to get my nails done.",
    "prompt": "(цитата Холли из «Офиса»). Что означает `get my nails done`?",
    "explain": "`get + my nails + done` — типичный каузатив для салонной услуги."
   },
   {
    "id": "b1-15-q07",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "had painted it",
     "had it painted",
     "got it paint",
     "have painted it"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Anna",
      "en": "Your living room looks so bright! Did you paint it yourself?"
     },
     {
      "who": "Dima",
      "en": "No way — I ___ last weekend by a great team."
     },
     {
      "who": "Anna",
      "en": "Worth every penny!"
     }
    ],
    "explain": "Работу выполнила команда (`by a great team`), поэтому нужен Past Simple Causative `had + it + painted`."
   },
   {
    "id": "b1-15-q08",
    "type": "fill",
    "tag": "passive",
    "options": [
     "had / cutting",
     "got / cut",
     "get / cutted",
     "got / to cut"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Уилла Смита *\"I just ___ my hair ___\"* какая связка используется в разговорном американском английском?",
    "explain": "Разговорный Past Simple Causative — `got + my hair + V3` (третья форма глагола `cut` совпадает с первой: *cut – cut – cut*)."
   },
   {
    "id": "b1-15-q09",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери предложение: «Тебе стоит проверить глаза у врача».",
    "tiles": [
     "You",
     "should",
     "have",
     "your eyes",
     "checked.",
     "check.",
     "checked"
    ],
    "extra": 2,
    "answer": "You should have your eyes checked.",
    "explain": "После модального `should` идёт `have + объект (your eyes) + V3 (checked)` (одна лишняя плитка `checked` без точки не используется)."
   },
   {
    "id": "b1-15-q10",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Had you your suit cleaned yesterday?",
     "We are having delivered the pizza in twenty minutes",
     "I haven't had my bike serviced since last spring",
     "She wants to have her dress shorten"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`haven't had + my bike + serviced` — безупречный Present Perfect Causative; в (a) нужен `Did`, в (b) объект должен стоять перед `delivered`, в (d) нужно `shortened`."
   }
  ],
  "summary": {
   "text": "Используй **`have / get + объект + V3`**, когда заказываешь услугу у специалиста (*get my hair cut, have the car fixed*) или когда с тобой случилась неприятность (*had my phone stolen*). Никогда не ставь `V3` раньше объекта, не забывай **`do/does/did`** в вопросах и меняй по временам только `have` или `get`.",
   "example": {
    "en": "I'm having my laptop repaired today, and tomorrow I'll get my passport photo taken.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Oh, maybe you can show me some of the fun hangouts or where to get my nails done.",
     "src": "Холли Флэкс, «Офис» (*The Office*, 2008, сезон 4, серия 19 *Goodbye, Toby*)",
     "ru": "«О, может, покажешь мне какие-нибудь классные места, где можно провести время, или где сделать маникюр».",
     "why": "`get my nails done` — естественный разговорный каузатив для салонной услуги (`get` + объект `my nails` + `V3` `done`)."
    },
    {
     "en": "I just got my hair cut. Kind of fly, huh?",
     "src": "Уилл Смит, «Принц из Беверли-Хиллз» (*The Fresh Prince of Bel-Air*, 1991, сезон 1, серия 22 *Banks Shot*)",
     "ru": "«Я только что подстригся. Круто выглядит, да?»",
     "why": "`got my hair cut` — Past Simple от `get something done` (в американском английском `just + Past Simple` абсолютно нормально в речи!)."
    }
   ],
   "dialogue": {
    "intro": "Никита встречает подругу Катю у метро и сразу замечает перемены.",
    "lines": [
     {
      "who": "Nikita",
      "en": "Whoa, wait a second — did you **get your hair dyed**?! It looks awesome!",
      "ru": "Ого, секундочку — ты покрасила волосы?! Выглядит потрясающе!"
     },
     {
      "who": "Katya",
      "en": "Haha, thanks! Yeah, I **had it done** yesterday at that new studio near the park. I also **got my bangs trimmed**.",
      "ru": "Ха-ха, спасибо! Да, я сделала это вчера в той новой студии у парка. И ещё чёлку подровняла."
     },
     {
      "who": "Nikita",
      "en": "Nice! I actually need to **get my hair cut** too — I look like a bear. Do they do men's haircuts?",
      "ru": "Круто! Мне вообще-то тоже нужно подстричься — я уже похож на медведя. Они делают мужские стрижки?"
     },
     {
      "who": "Katya",
      "en": "Totally, I'll send you their booking link. Wait — why are you walking? Where's your car?",
      "ru": "Конечно, скину тебе ссылку на запись. Погоди — а почему ты пешком? Где твоя машина?"
     },
     {
      "who": "Nikita",
      "en": "Don't even ask. Yesterday I **had a nail stuck** in the back tire, so I'm **having it repaired** at the garage right now.",
      "ru": "Даже не спрашивай. Вчера у меня в заднее колесо воткнулся гвоздь, так что мне его прямо сейчас чинят в сервисе."
     },
     {
      "who": "Katya",
      "en": "Ugh, what a week! At least you didn't **have your car towed** like my brother did on Monday.",
      "ru": "Ух, ну и неделька! По крайней мере, у тебя машину не эвакуировали, как у моего брата в понедельник."
     },
     {
      "who": "Nikita",
      "en": "Ouch! Well, while I'm running errands anyway, I'm also going to **have my laptop screen replaced** — that crack is driving me crazy.",
      "ru": "Ай! Ну, раз уж я всё равно бегаю по делам, я ещё отдам ноутбук на замену экрана — эта трещина сводит меня с ума."
     },
     {
      "who": "Katya",
      "en": "Smart. Hey, since neither of us feels like cooking tonight, how about we **have some Thai food delivered** to my place?",
      "ru": "Разумно. Слушай, раз ни у кого из нас нет сил готовить сегодня вечером, как насчёт заказать доставку тайской еды ко мне?"
     },
     {
      "who": "Nikita",
      "en": "Best idea you've had all day. Let's do it!",
      "ru": "Лучшая твоя идея за весь день. Давай!"
     }
    ]
   },
   "monologue": {
    "intro": "История из голосового сообщения про подготовку квартиры к сдаче в аренду.",
    "en": "This week has been pure non-stop errands because I'm getting my old apartment ready for new tenants. On Monday, I **had the whole place professionally cleaned**, which saved me at least two days of scrubbing. On Tuesday, I **got the living room walls painted** light gray and **had a broken kitchen cabinet fixed**. Honestly, I thought I was finally done — until I realized the Wi-Fi router was ancient, so yesterday I **had a new fiber line installed** too! Oh, and the funniest part? Right in the middle of all that, I somehow dropped my phone on the tiles, so tomorrow morning I have to **get the screen repaired** before I hand over the keys!",
    "ru": "Эта неделя была сплошной беготнёй по делам, потому что я готовлю свою старую квартиру для новых жильцов. В понедельник я заказала профессиональную уборку всей квартиры, что сэкономило мне минимум два дня отмывания. Во вторник мне покрасили стены в гостиной в светло-серый и починили сломанный кухонный шкафчик. Честно, я думала, что наконец закончила — пока не поняла, что роутер древний, так что вчера мне ещё и новое оптоволокно провели! О, и самое смешное? Ровно посреди всего этого я умудрилась уронить телефон на плитку, так что завтра утром мне придётся отдавать экран в ремонт до передачи ключей!"
   }
  }
 },
 {
  "id": "b1-16",
  "level": "B1",
  "title": "Reported Speech: утверждения, сдвиг времён и когда он не нужен; say vs tell",
  "goal": "Пересказываю чужие слова и различаю say и tell",
  "match": [
   "Reported Speech",
   "косвенная речь",
   "согласование времён",
   "backshift",
   "say vs tell",
   "передача чужих слов",
   "Reported Speech: утверждения, сдвиг времён и когда он не нужен; say vs tell"
  ],
  "tags": [
   "reported speech",
   "tenses",
   "say vs tell"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Мы пересказываем чужие слова буквально по десять раз на дню: *«Босс сказал, что мы переносим дедлайн»*, *«Мама сказала, что приедет в воскресенье»*, *«Он уверял, что никогда там не был»*. Это и есть **Reported Speech** (косвенная речь)."
   },
   {
    "type": "p",
    "text": "В русском с пересказом всё просто: мы сохраняем то же время, в котором человек говорил (*«Я занят» → «Он сказал, что он занят»*). А вот в английском, если вводный глагол стоит в прошлом (`He said…`, `She told me…`), срабатывает знаменитый **сдвиг времён назад (backshift)** — и ещё пара мелких перестановок местоимений и указателей времени. Разберём механику так, чтобы она щёлкала на автомате!"
   },
   {
    "type": "h",
    "text": "Механика №1: `say` vs `tell` — ошибка №1 всех уровней"
   },
   {
    "type": "p",
    "text": "Прежде чем сдвигать времена, раз и навсегда разведи два главных глагола:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "say (+ that)",
       "слова  |  say TO someone"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "tell",
       "КОМУ (обязательно!)",
       "(that)",
       "слова"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "Обязателен ли адресат (`me, him, Anna`)?",
     "Можно ли предлог `to`?",
     "Правильный пример"
    ],
    "rows": [
     [
      "**say**",
      "❌ Нет (обычно без адресата)",
      "✅ Только если очень надо назвать адресата: `say to me`",
      "She __said (that)__ she was tired. <br> She __said to me__ that she was tired."
     ],
     [
      "**tell**",
      "✅ **ДА! Всегда нужен человек!**",
      "❌ **НИКОГДА!** (`tell to me` ❌)",
      "She __told me (that)__ she was tired. <br> He __told his boss__ he needed a day off."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Слово **`that`** после `said` и `told me` в живой речи почти всегда **опускается**: *He said he was busy* / *She told me she'd call back*."
   },
   {
    "type": "h",
    "text": "Механика №2: таблица сдвига времён (Backshift)"
   },
   {
    "type": "p",
    "text": "Если человек сказал что-то **в прошлом** (`He said… / She told me…`), глагол внутри его фразы делает **один шаг назад в прошлое**:"
   },
   {
    "type": "table",
    "head": [
     "Прямая речь (что сказали)",
     "Косвенная речь (пересказ: `He said…`)",
     "Пример"
    ],
    "rows": [
     [
      "**Present Simple** (`work`)",
      "→ **Past Simple** (`worked`)",
      "\"I __live__ in Prague.\" → He said he __lived__ in Prague."
     ],
     [
      "**Present Continuous** (`am working`)",
      "→ **Past Continuous** (`was working`)",
      "\"I__'m cooking__.\" → She told me she __was cooking__."
     ],
     [
      "**Past Simple** (`worked`)",
      "→ **Past Perfect** (`had worked`) *(в разг. часто оставляют Past Simple)*",
      "\"I __saw__ Mark.\" → He said he__'d seen__ Mark."
     ],
     [
      "**Present Perfect** (`have worked`)",
      "→ **Past Perfect** (`had worked`)",
      "\"I__'ve finished__.\" → She said she__'d finished__."
     ],
     [
      "**`will`**",
      "→ **`would`**",
      "\"I__'ll call__ you.\" → He told me he__'d call__ me."
     ],
     [
      "**`can`**",
      "→ **`could`**",
      "\"I __can__ help.\" → She said she __could__ help."
     ],
     [
      "**`may`**",
      "→ **`might`**",
      "\"It __may__ rain.\" → He said it __might__ rain."
     ],
     [
      "**`must` / `have to`** (обязанность)",
      "→ **`had to`**",
      "\"I __must__ leave.\" → She said she __had to__ leave."
     ],
     [
      "**`would, could, should, might`**",
      "**НЕ меняются!**",
      "\"You __should__ rest.\" → He told me I __should__ rest."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Что ещё меняется при пересказе? (Логика, а не зубрёжка!)"
   },
   {
    "type": "p",
    "text": "Помимо глагола, переключаются **местоимения** (`I → he/she`, `my → his/her`) и **ориентиры времени/места**, если с момента разговора прошло время:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`now` → `then` / `at that moment`",
      "audio": "b1-16-01.mp3"
     },
     {
      "en": "`today` → `that day`",
      "audio": "b1-16-02.mp3"
     },
     {
      "en": "`tomorrow` → `the next day` / `the following day`",
      "audio": "b1-16-03.mp3"
     },
     {
      "en": "`yesterday` → `the day before`",
      "audio": "b1-16-04.mp3"
     },
     {
      "en": "`last week` → `the week before` / `the previous week`",
      "audio": "b1-16-05.mp3"
     },
     {
      "en": "`here` → `there`; `this` → `that`",
      "audio": "b1-16-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*Пример:* В понедельник Том говорит: *\"I'm flying to Rome **tomorrow**.\"* В пятницу ты пересказываешь это другу: *Tom told me he **was flying** to Rome **the next day**.* (Потому что для тебя «завтра» — это уже суббота, а не вторник!)"
   },
   {
    "type": "h",
    "text": "КОГДА сдвиг времён НЕ НУЖЕН! (Очень важно для живой речи!)"
   },
   {
    "type": "p",
    "text": "Учебники для новичков пугают, будто сдвиг обязателен 100% времени. На самом деле в реальном английском есть **три законных случая**, когда время можно (или нужно!) **НЕ сдвигать**:"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Вводный глагол стоит в настоящем или Present Perfect (`says`, `has told me`, `is saying`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Anna __says__ she __loves__ her new job.",
      "ru": "Анна говорит, что обожает свою новую работу.",
      "audio": "b1-16-07.mp3"
     },
     {
      "en": "The weather app __says__ it__'s going to__ snow tonight.",
      "ru": "Приложение погоды пишет, что сегодня ночью пойдёт снег.",
      "audio": "b1-16-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Сказанное всё ещё правда прямо сейчас или это вечная истина!"
   },
   {
    "type": "p",
    "text": "Если твой друг сказал пять минут назад *\"I live in Berlin\"* — и он **до сих пор** живёт в Берлине, оба варианта правильны:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He told me he **lived** in Berlin.* (Классический backshift",
      "ru": "всегда безопасно на экзаменах.)",
      "good": true,
      "audio": "b1-16-09.mp3"
     },
     {
      "en": "*He told me he **lives** in Berlin.*",
      "note": "Подчёркиваем, что факт по-прежнему актуален!",
      "good": true,
      "audio": "b1-16-10.mp3"
     },
     {
      "en": "*Our teacher said the Earth **moves** around the Sun.* (Вечный научный факт",
      "ru": "сдвигать в `moved` было бы даже странно.)",
      "good": true,
      "audio": "b1-16-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Событие ещё впереди (прямо сейчас в тот же день)"
   },
   {
    "type": "p",
    "text": "Если сегодня утром коллега сказал *\"I'll send the file at 5 p.m.\"*, а сейчас только 2 часа дня, ты вполне можешь сказать: *He said he **will** send the file at 5* (или классически *he **would** send it*)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь:** В **экзаменационных тестах** (B1 Preliminary и упражнениях на грамматику) почти всегда ждут **классический сдвиг времён** после `said / told` — особенно если нет явного сигнала «это вечная истина». А в **живом разговоре** носители постоянно оставляют настоящее время для актуальных фактов (*She told me she works at Google*) и редко усложняют Past Simple до Past Perfect (*He said he went to Spain last year* вместо *had gone*), если хронология и так понятна!"
   },
   {
    "type": "h",
    "text": "Ещё живые примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She __told me__ she __wasn't feeling__ well and __had to__ go home early.",
      "ru": "Она сказала мне, что плохо себя чувствует и ей пришлось уйти домой пораньше.",
      "audio": "b1-16-12.mp3"
     },
     {
      "en": "They __said__ the restaurant __was__ fully booked for Saturday.",
      "ru": "Они сказали, что ресторан полностью забронирован на субботу.",
      "audio": "b1-16-13.mp3"
     },
     {
      "en": "Mark __told us__ he __had never tried__ Georgian food before.",
      "ru": "Марк сказал нам, что никогда раньше не пробовал грузинскую кухню.",
      "audio": "b1-16-14.mp3"
     },
     {
      "en": "Support __said__ they__'d fix__ the issue by the end of the day.",
      "ru": "Поддержка сказала, что они исправят проблему к концу дня.",
      "audio": "b1-16-15.mp3"
     },
     {
      "en": "He __told his team__ they __couldn't__ miss another deadline.",
      "ru": "Он сказал своей команде, что они не могут сорвать ещё один дедлайн.",
      "audio": "b1-16-16.mp3"
     },
     {
      "en": "My landlord __said__ rent __would__ stay the same next year.",
      "ru": "Мой арендодатель сказал, что аренда останется прежней в следующем году.",
      "audio": "b1-16-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "Две самые устойчивые ошибки русскоязычных:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Сказал мне» = `said me` ❌!** По-русски мы спокойно говорим «он сказал мне», поэтому мозг напрямую склеивает `said` + `me`. В английском это один из самых режущих слух промахов! Заучи как мантру: **`told me`** (или `said to me`, но `told me` в 10 раз естественнее!).",
     "**«Забыли сдвинуть время в пересказе прошлого»:** В рассказе о прошлом (*«Вчера я звонил в банк, и они сказали, что моя карта будет готова»*) русское будущее «будет» тянет к `will`, но если событие уже осталось в прошлом или мы ведём рассказ в прошедшем времени — включай **`would`**: *They told me my card **would** be ready the next day.*"
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He said me that he was busy",
      "good": "**He told me that he was busy.** (или **He said he was busy.**)",
      "why": "После `said` нельзя ставить личное местоимение (`me, him, us`) без предлога `to`!"
     },
     {
      "bad": "She told that she couldn't come",
      "good": "**She told me (us / him) that she couldn't come.** (или **She said that she couldn't come.**)",
      "why": "После `tell` в косвенной речи **обязательно** нужно указать, **кому** сказали!"
     },
     {
      "bad": "Mark told to me he was leaving",
      "good": "**Mark told me he was leaving.**",
      "why": "После `tell` предлог **`to` запрещён**!"
     },
     {
      "bad": "*Yesterday she told me she will call me today.* (если речь про обещание из прошлого с классическим сдвигом)",
      "good": "**Yesterday she told me she would call me today.**",
      "why": "В косвенной речи после прошедшего глагола `will` сдвигается в **`would`**."
     },
     {
      "bad": "He said he can't swim when he was a kid",
      "good": "**He said he couldn't swim when he was a kid.**",
      "why": "`can / can't` в пересказе о прошлом сдвигается в **`could / couldn't`**."
     },
     {
      "bad": "Tom said me he didn't went to the party",
      "good": "**Tom told me he hadn't gone (или didn't go) to the party.**",
      "why": "Две ошибки сразу: `told me` вместо `said me` и `didn't go` (или `hadn't gone`), а не `didn't went`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-16-q01",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "Anna said me she is working from home that day",
     "Anna told that she was working from home that day",
     "Anna told me she was working from home that day",
     "Anna told to me she worked from home today"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильный вариант пересказа фразы *\"I'm working from home today\"*, сказанной Анной на прошлой неделе.",
    "explain": "`told + me` (без `to`), сдвиг `am working → was working`, и `today → that day`, поскольку разговор был на прошлой неделе."
   },
   {
    "id": "b1-16-q02",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "said",
     "told",
     "said to",
     "spoke"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "He ___ us that he would arrive around eight, but he's still not here.",
    "explain": "Сразу после глагола стоит адресат `us` без предлога `to`, поэтому подходит только `told`."
   },
   {
    "id": "b1-16-q03",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Она сказала, что не может найти свои ключи».",
    "tiles": [
     "She",
     "said",
     "she",
     "couldn't",
     "find",
     "her keys.",
     "told",
     "can't"
    ],
    "extra": 2,
    "answer": "She said she couldn't find her keys.",
    "explain": "Адресат не указан (значит `said`, не `told`), а `can't` сдвигается в `couldn't`."
   },
   {
    "id": "b1-16-q04",
    "type": "fix",
    "tag": "reported speech",
    "prompt": "Найди ошибку",
    "text": "My manager said me that the meeting had been moved to Friday.",
    "answer": 2,
    "fixed": "My manager told me that the meeting had been moved to Friday.",
    "explain": "Перед прямым адресатом `me` без предлога `to` используется `told`, а не `said`."
   },
   {
    "id": "b1-16-q05",
    "type": "type",
    "tag": "reported speech",
    "prompt": "Переведи в косвенную речь (со сдвигом времён): *Tom said: \"I have never been to Japan.\"*",
    "answer": "Tom said ___",
    "accept": [
     "Tom that ___"
    ],
    "explain": "Местоимение `I` меняется на `he`, а Present Perfect (`have never been`) сдвигается в Past Perfect (`had never been`)."
   },
   {
    "id": "b1-16-q06",
    "type": "listen",
    "tag": "reported speech",
    "options": [
     "Потому что после `told me` времена никогда не сдвигаются",
     "Потому что говорящий считает это вечной истиной, которая верна и сейчас",
     "Потому что `happen` — неправильный глагол",
     "Потому что в предложении есть слово `always`"
    ],
    "answer": 1,
    "audio": "My Mama always told me that miracles happen every day.",
    "prompt": "(цитата из «Форреста Гампа»). Почему глагол `happen` остался в Present Simple, а не сдвинулся в `happened`?",
    "explain": "Для общих истин и фактов, которые остаются верными в настоящем, сдвиг времён не обязателен."
   },
   {
    "id": "b1-16-q07",
    "type": "dialog",
    "tag": "reported speech",
    "options": [
     "told",
     "said me",
     "said",
     "told to me"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Did you talk to the landlord about the leaky faucet?"
     },
     {
      "who": "Igor",
      "en": "Yeah, he ___ he'd send a plumber the next morning."
     },
     {
      "who": "Kate",
      "en": "Awesome, let's hope he actually shows up!"
     }
    ],
    "explain": "После пропуска сразу идёт `he'd send` (адресата нет), поэтому нужен глагол `said`."
   },
   {
    "id": "b1-16-q08",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "is",
     "was",
     "were",
     "had been"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В знаменитой цитате Форреста Гампа *\"My mama always said life ___ like a box of chocolates\"* какое слово иллюстрирует классический сдвиг времён?",
    "explain": "Present Simple (`is`) после `said` сдвигается на шаг назад в Past Simple (`was`)."
   },
   {
    "id": "b1-16-q09",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Они сказали нам, что не успели закончить отчёт».",
    "tiles": [
     "They",
     "told",
     "us",
     "they",
     "hadn't",
     "finished",
     "the report.",
     "said",
     "haven't"
    ],
    "extra": 2,
    "answer": "They told us they hadn't finished the report.",
    "explain": "С адресатом `us` нужен `told`, а `haven't finished` сдвигается в `hadn't finished`."
   },
   {
    "id": "b1-16-q10",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "She told to us she was moving to London",
     "He said that he must to leave early yesterday",
     "My friend says she's planning to visit us next month",
     "They told that the shop was closed"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "Вводный глагол `says` стоит в настоящем времени, поэтому сдвиг не нужен, а адресат после `says` не требуется."
   }
  ],
  "summary": {
   "text": "Разводи **`say`** (без адресата: *He said he was tired*) и **`tell`** (всегда с человеком без `to`: *He told me he was tired*). После прошедшего `said / told` сдвигай глагол на шаг назад (`is → was`, `have done → had done`, `will → would`, `can → could`), но можешь **не сдвигать**, если вводный глагол в настоящем (`says`) или факт всё ещё верен прямо сейчас.",
   "example": {
    "en": "She told me she couldn't join us that evening because she had to finish a project.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "My mama always said life was like a box of chocolates. You never know what you're going to get.",
     "src": "Форрест Гамп, «Форрест Гамп» (*Forrest Gump*, 1994)",
     "ru": "«Моя мама всегда говорила, что жизнь как коробка шоколадных конфет. Никогда не знаешь, какая начинка тебе попадётся».",
     "why": "`said` (без адресата и без `that`) + классический сдвиг времени назад `is → was`."
    },
    {
     "en": "My Mama always told me that miracles happen every day.",
     "src": "Форрест Гамп, «Форрест Гамп» (*Forrest Gump*, 1994)",
     "ru": "«Моя мама всегда говорила мне, что чудеса случаются каждый день».",
     "why": "идеальный контраст к первой цитате — здесь `told me` (с адресатом!) и **нет сдвига времён** (`happen` остаётся в Present Simple, потому что для Форреста это вечная истина!)."
    },
    {
     "en": "She also told me I've gotta wear all black so that Keeley pops.",
     "src": "Рой Кент, «Тед Лассо» (*Ted Lasso*, 2021, сезон 2, серия 11 *Midnight Train to Royston*)",
     "ru": "«Она ещё сказала мне, что я должен надеть всё чёрное, чтобы Кили выделялась».",
     "why": "`told me` без сдвига времён (`I've gotta` = разговорное *I have got to*), потому что фотосессия ещё впереди сегодня вечером и правило актуально прямо сейчас."
    }
   ],
   "dialogue": {
    "intro": "Офисный чат вживую: Лиза пересказывает Антону, что только что произошло на встрече с заказчиком.",
    "lines": [
     {
      "who": "Anton",
      "en": "Hey! How did the client call go? Any bad news?",
      "ru": "Привет! Как прошёл созвон с клиентом? Есть плохие новости?"
     },
     {
      "who": "Liza",
      "en": "Actually, way better than we expected! David **said** he really **liked** our new design concept.",
      "ru": "На самом деле гораздо лучше, чем мы ожидали! Дэвид сказал, что ему очень понравилась наша новая концепция дизайна."
     },
     {
      "who": "Anton",
      "en": "Wait, really? Last week he **told me** he **wasn't sure** about the color scheme!",
      "ru": "Погоди, правда? На прошлой неделе он говорил мне, что не уверен насчёт цветовой палитры!"
     },
     {
      "who": "Liza",
      "en": "Yeah, he admitted that! He **said** he **had changed** his mind after showing the mockups to his team.",
      "ru": "Да, он это признал! Он сказал, что передумал после того, как показал макеты своей команде."
     },
     {
      "who": "Anton",
      "en": "Sweet! What about the timeline? Did we get those extra five days?",
      "ru": "Супер! А что со сроками? Нам дали те лишние пять дней?"
     },
     {
      "who": "Liza",
      "en": "Yes! He **told us** we **could** push the launch to next Wednesday.",
      "ru": "Да! Он сказал нам, что мы можем сдвинуть запуск на следующую среду."
     },
     {
      "who": "Anton",
      "en": "Thank goodness. And did he mention the budget?",
      "ru": "Слава богу. А бюджет он упоминал?"
     },
     {
      "who": "Liza",
      "en": "He **said** the finance department **would** approve the extra hours by tomorrow — well, by the end of the week at the latest.",
      "ru": "Он сказал, что финансовый отдел одобрит дополнительные часы к завтрашнему дню — ну, самое позднее к концу недели."
     },
     {
      "who": "Anton",
      "en": "Awesome. Wait — what about Sarah? Why wasn't she on the call?",
      "ru": "Потрясающе. Погоди — а что с Сарой? Почему её не было на звонке?"
     },
     {
      "who": "Liza",
      "en": "She **told me** this morning she **was coming** down with a cold and **had to** stay in bed. She **says** she**'ll** be back online on Thursday.",
      "ru": "Она сказала мне сегодня утром, что простудилась и вынуждена остаться в постели. Говорит, вернётся в онлайн в четверг."
     },
     {
      "who": "Anton",
      "en": "Poor Sarah. Okay, let's grab coffee to celebrate — you deserve it!",
      "ru": "Бедная Сара. Ладно, пошли за кофе отпразднуем — ты заслужила!"
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение подруге после осмотра съёмной квартиры.",
    "en": "So I just got back from viewing that apartment near the river, and I have mixed feelings. On the phone, the agent **told me** the place **was** super quiet and **had** brand-new furniture. When I actually got there, though, the balcony faced a huge highway! When I pointed that out, the agent **said** the traffic **was** only loud during rush hour — yeah, right! Also, the listing **said** utilities **were** included, but then the landlord **told me** I **would have to** pay for internet and heating separately. At least he **said** he **didn't mind** cats! Still, I think I'll keep looking — my gut **tells me** we can find something way better.",
    "ru": "Короче, я только что вернулась с просмотра той квартиры у реки, и у меня смешанные чувства. По телефону агент сказал мне, что там супертихо и абсолютно новая мебель. Но когда я реально туда приехала, балкон выходил прямо на огромную магистраль! Когда я на это указала, агент сказал, что движение громкое только в час пик — ну да, конечно! Ещё в объявлении говорилось, что коммуналка включена, но потом хозяин сказал мне, что за интернет и отопление придётся платить отдельно. Хотя бы он сказал, что не против котов! И всё же, думаю, я продолжу искать — чутьё подсказывает мне, что мы найдём вариант намного лучше."
   }
  }
 },
 {
  "id": "b1-17",
  "level": "B1",
  "title": "Reported Questions и команды: asked if/whether, told me to",
  "goal": "Пересказываю вопросы и просьбы: asked if, told me to",
  "match": [
   "Reported Questions",
   "косвенные вопросы и команды",
   "asked if whether",
   "told me to",
   "передача вопросов и просьб",
   "Reported Questions и команды: asked if/whether, told me to"
  ],
  "tags": [
   "reported speech",
   "questions",
   "word order",
   "infinitive"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В прошлом уроке мы научились пересказывать чужие утверждения. Но в реальных разговорах люди постоянно **спрашивают** (*«Ты свободен завтра?»*, *«Где живёт Анна?»*) и **просят или командуют** (*«Закрой окно!»*, *«Не опаздывай!»*)."
   },
   {
    "type": "p",
    "text": "Когда ты пересказываешь вопрос или просьбу (*«Он спросил, свободен ли я завтра»*, *«Врач сказал мне пить больше воды»*), в английском включаются два суперчётких правила — и оба приносят русскоязычным море ошибок, если их один раз не прочувствовать."
   },
   {
    "type": "h",
    "text": "Часть 1: Косвенные вопросы (Reported Questions) — ЗАБУДЬ ВОПРОСИТЕЛЬНЫЙ ПОРЯДОК СЛОВ!"
   },
   {
    "type": "p",
    "text": "Вот главная фишка, которая ломает 80% учеников на B1: **косвенный вопрос — это грамматически уже НЕ вопрос, а обычное утвердительное предложение!** Поэтому:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Никаких `do / does / did`!** Они исчезают бесследно.",
     "**Прямой порядок слов:** сначала **подлежащее**, потом **глагол** (как в обычном утверждении!).",
     "**В конце ставится точка**, а не знак вопроса.",
     "Время сдвигается назад по тем же правилам, что и в уроке 16!"
    ]
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Yes/No вопрос: asked (me)",
       "if / whether",
       "подлежащее",
       "глагол"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Wh-вопрос: asked (me)",
       "where / what / when / why / how",
       "подлежащее",
       "глагол"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Тип вопроса",
     "Прямой вопрос",
     "Косвенный вопрос (пересказ)",
     "Что произошло?"
    ],
    "rows": [
     [
      "**Yes/No** *(с `do/does/did`)*",
      "*\"Do you like sushi?\"*",
      "She asked me __if I liked__ sushi.",
      "Исчезло `do`, появилось `if`, `like → liked`"
     ],
     [
      "**Yes/No** *(с `be / can / have`)*",
      "*\"Are you ready?\"* <br> *\"Can you swim?\"*",
      "He asked __whether I was__ ready. <br> She asked me __if I could__ swim.",
      "Прямой порядок (`I was`, НЕ `was I`!), сдвиг времени"
     ],
     [
      "**Wh-вопрос** *(с `do/does/did`)*",
      "*\"Where do you live?\"* <br> *\"What did you buy?\"*",
      "He asked me __where I lived__. <br> She asked __what I had bought__.",
      "`do/did` исчезли, прямой порядок + сдвиг"
     ],
     [
      "**Wh-вопрос** *(с `be / will`)*",
      "*\"Where is the station?\"* <br> *\"When will you arrive?\"*",
      "They asked __where the station was__. <br> He asked __when I would arrive__.",
      "Подлежащее ПЕРЕД глаголом (`the station was`, `I would`)!"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**`if` vs `whether`:** В косвенных yes/no вопросах они почти синонимы!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`if`**",
      "ru": "короче и намного чаще в повседневной речи: *She asked me **if** I wanted coffee.*",
      "audio": "b1-17-01.mp3"
     },
     {
      "en": "**`whether`**",
      "ru": "чуть более формально и особенно хорошо работает, когда рядом есть **`or not`**: *He asked me **whether** I was coming **or not**.*",
      "audio": "b1-17-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Еще живые примеры косвенных вопросов:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The customs officer asked me __how long I was staying__ in London.",
      "ru": "Таможенник спросил меня, как долго я пробуду в Лондоне.",
      "audio": "b1-17-03.mp3"
     },
     {
      "en": "She asked __why nobody had replied__ to her email.",
      "ru": "Она спросила, почему никто не ответил на её письмо.",
      "audio": "b1-17-04.mp3"
     },
     {
      "en": "He wanted to know __if the café was__ still open.",
      "ru": "*Он хотел узнать, открыто ли ещё кафе.* (Заметь: вместо `asked` отлично работают `wanted to know` и `wondered`!)",
      "audio": "b1-17-05.mp3"
     },
     {
      "en": "My friend asked me __what time the movie started__.",
      "ru": "Друг спросил меня, во сколько начинается фильм.",
      "audio": "b1-17-06.mp3"
     },
     {
      "en": "They asked us __whether we had__ any food allergies.",
      "ru": "Они спросили нас, есть ли у нас пищевые аллергии.",
      "audio": "b1-17-07.mp3"
     },
     {
      "en": "I asked the driver __how much it cost__ to get to the airport.",
      "ru": "Я спросил водителя, сколько стоит доехать до аэропорта.",
      "audio": "b1-17-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Часть 2: Косвенные команды, просьбы и советы — суперпростая формула с `to`!"
   },
   {
    "type": "p",
    "text": "Здесь вообще **не нужно сдвигать никакие времена**! Всё решается одной элегантной формулой с инфинитивом:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "sign": "+",
      "joiner": "+",
      "parts": [
       "Приказ / просьба: told / asked",
       "КОГО",
       "to",
       "V1"
      ]
     },
     {
      "sign": "–",
      "joiner": "+",
      "parts": [
       "Запрет / отрицательная просьба: told / asked",
       "КОГО",
       "NOT to",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`tell someone (not) to do`**",
      "ru": "приказ, строгая инструкция, совет врача/начальника (*сказал/велел сделать*).",
      "audio": "b1-17-09.mp3"
     },
     {
      "en": "**`ask someone (not) to do`**",
      "ru": "вежливая просьба (*попросил сделать*).",
      "audio": "b1-17-10.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Прямая речь",
     "Косвенная речь",
     "Перевод"
    ],
    "rows": [
     [
      "*\"Sit down!\"*",
      "The teacher __told us to sit__ down.",
      "*Учитель велел нам сесть.*"
     ],
     [
      "*\"Could you please send me the file?\"*",
      "She __asked me to send__ her the file.",
      "*Она попросила меня прислать ей файл.*"
     ],
     [
      "*\"Don't touch that button!\"*",
      "He __told me not to touch__ that button.",
      "*Он велел мне не трогать эту кнопку.*"
     ],
     [
      "*\"Please don't tell anyone!\"*",
      "Anna __asked me not to tell__ anyone.",
      "*Анна попросила меня никому не говорить.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Ещё живые примеры команд и просьб:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The doctor __told me to drink__ plenty of water and rest for two days.",
      "ru": "Врач велел мне пить побольше воды и отдыхать два дня.",
      "audio": "b1-17-11.mp3"
     },
     {
      "en": "The flight attendant __asked passengers to fasten__ their seatbelts.",
      "ru": "Бортпроводница попросила пассажиров пристегнуть ремни.",
      "audio": "b1-17-12.mp3"
     },
     {
      "en": "My boss __told me not to worry__ about the presentation.",
      "ru": "Мой начальник сказал мне не переживать из-за презентации.",
      "audio": "b1-17-13.mp3"
     },
     {
      "en": "She __asked him to turn__ the music down a little.",
      "ru": "Она попросила его сделать музыку чуть потише.",
      "audio": "b1-17-14.mp3"
     },
     {
      "en": "Security __told us not to take__ photos inside the gallery.",
      "ru": "Охрана сказала нам не фотографировать внутри галереи.",
      "audio": "b1-17-15.mp3"
     },
     {
      "en": "Mom __asked me to pick up__ some bread on my way home.",
      "ru": "Мама попросила меня захватить хлеба по дороге домой.",
      "audio": "b1-17-16.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: 3 ловушки-магнита"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Спросил, где находится станция»:** В русском порядок слов гибкий (*где находится станция*), и русскоязычные на автомате копируют прямой вопрос: *He asked me where **is** the station* ❌ или *He asked me where **was** the station* ❌! В английском подлежащее **обязано** стоять перед глаголом: **He asked me where the station was** ✅.",
     "**Потерянное `if`:** В русском для yes/no вопросов мы ставим частицу «ли» после глагола (*«Он спросил, приду ли я»*). В английском нельзя пропустить `if` (*He asked me I was coming* ❌) — связка **`if` / `whether`** обязательна!",
     "**Запрет через `don't`:** Русскоязычные часто переводят *\"Don't be late\"* как *He told me to don't be late* ❌ или *He told me to not be late*. Запомни железобетонный порядок: **`not` стоит ПЕРЕД `to`** — **`told me not to be late`** ✅!"
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`ask` vs `tell` — не путай!** Если человек сказал *\"Could you close the window, please?\"* — это просьба, значит **`asked me to close`**. Если сказал *\"Close the window!\"* — это команда, значит **`told me to close`**. А глагол **`say`** в этой формуле **НЕ РАБОТАЕТ**: нельзя сказать *He said me to close the window* ❌!"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`not to` vs `to not`):** В неформальной американской речи иногда проскакивает *He told me to not go*, но стандартом и единственно верным вариантом на экзаменах остаётся **`not to`** (*He told me not to go*)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She asked me where did I live",
      "good": "**She asked me where I lived.**",
      "why": "В косвенном вопросе вспомогательные `do / does / did` **исчезают**, а порядок слов становится прямым!"
     },
     {
      "bad": "He asked me where was the nearest ATM",
      "good": "**He asked me where the nearest ATM was.**",
      "why": "Подлежащее (`the nearest ATM`) обязано стоять **перед** глаголом (`was`)!"
     },
     {
      "bad": "The manager told me to don't reply to that email",
      "good": "**The manager told me not to reply to that email.**",
      "why": "Отрицательная команда строится как **`not to + V1`**, никаких `don't`!"
     },
     {
      "bad": "She said me to wait outside",
      "good": "**She told me to wait outside.** (или **She asked me to wait outside.**)",
      "why": "Глагол `say` **не используется** в конструкции с инфинитивом (`someone to do`)!"
     },
     {
      "bad": "He asked me was I hungry",
      "good": "**He asked me if I was hungry.**",
      "why": "В косвенном yes/no вопросе обязательна связка **`if / whether`** и прямой порядок слов (`I was`)."
     },
     {
      "bad": "They asked me what time does the train leave",
      "good": "**They asked me what time the train left (или leaves).**",
      "why": "Убираем `does` и возвращаем прямой порядок слов!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-17-q01",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "where is the exit?",
     "where was the exit",
     "where the exit was",
     "if where the exit was"
    ],
    "answer": 2,
    "prompt": "Переведи в косвенную речь вопрос *\"Where is the exit?\"* → *He asked me…*",
    "explain": "В косвенном вопросе прямой порядок слов (`the exit` перед `was`), сдвиг времени и точка в конце."
   },
   {
    "id": "b1-17-q02",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "don't use",
     "to don't use",
     "not to use",
     "didn't use"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The security guard told us ___ flash photography inside the museum.",
    "explain": "Запрет в косвенной речи всегда строится по формуле `tell + объект + not to + V1`."
   },
   {
    "id": "b1-17-q03",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Она спросила меня, говорю ли я по-испански».",
    "tiles": [
     "She",
     "asked",
     "me",
     "if",
     "I",
     "spoke",
     "Spanish.",
     "did",
     "speak"
    ],
    "extra": 2,
    "answer": "She asked me if I spoke Spanish.",
    "explain": "Для yes/no вопроса нужна связка `if`, прямой порядок (`I spoke`) и отсутствие `did`."
   },
   {
    "id": "b1-17-q04",
    "type": "fix",
    "tag": "reported speech",
    "prompt": "Найди ошибку",
    "text": "My friend asked me what time did the concert start.",
    "answer": 6,
    "fixed": "My friend asked me what time the concert started.",
    "explain": "В косвенном вопросе вспомогательный `did` убирается, а смысловой глагол ставится в Past Simple / Past Perfect после подлежащего."
   },
   {
    "id": "b1-17-q05",
    "type": "type",
    "tag": "reported speech",
    "prompt": "Переведи в косвенную речь просьбу: *\"Please don't leave the window open,\" Anna said to me.*",
    "answer": "Anna asked me ___",
    "accept": [],
    "explain": "Вежливая отрицательная просьба передаётся через `asked + me + not to + V1`."
   },
   {
    "id": "b1-17-q06",
    "type": "listen",
    "tag": "reported speech",
    "options": [
     "\"Did you want to go for a bite?\"",
     "\"Do you want to go for a bite?\"",
     "\"Where do you want to go for a bite?\"",
     "\"Why did you want to go for a bite?\""
    ],
    "answer": 1,
    "audio": "I ran into Richard yesterday and he asked me if I wanted to go for a bite.",
    "prompt": "(цитата Моники из «Друзей»). Каким был **прямой** вопрос Ричарда?",
    "explain": "`asked me if I wanted` — это косвенный пересказ прямого yes/no вопроса в Present Simple (`Do you want…?`)."
   },
   {
    "id": "b1-17-q07",
    "type": "dialog",
    "tag": "reported speech",
    "options": [
     "said me not to eat",
     "told me to don't eat",
     "told me not to eat",
     "asked me if I didn't eat"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Lena",
      "en": "What did the dentist say?"
     },
     {
      "who": "Max",
      "en": "She ___ sweets for a few days and come back next week."
     },
     {
      "who": "Lena",
      "en": "Ouch, tough rule!"
     }
    ],
    "explain": "Врачебная рекомендация/запрет передаётся через `told me not to + V1` (`said me` — ошибка)."
   },
   {
    "id": "b1-17-q08",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "coming",
     "to come",
     "came",
     "that I come"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Морган Старк *\"Mommy told me ___ and save you\"* какая форма глагола стоит после `told me`?",
    "explain": "Поручение в косвенной речи строится по схеме `tell + объект + to + V1`."
   },
   {
    "id": "b1-17-q09",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Он спросил, смогу ли я помочь ему на следующий день».",
    "tiles": [
     "He",
     "asked",
     "whether",
     "I",
     "could",
     "help him",
     "the next day.",
     "can",
     "could I"
    ],
    "extra": 2,
    "answer": "He asked whether I could help him the next day.",
    "explain": "`whether` вводит yes/no вопрос с прямым порядком слов (`I could`, а не `could I`) и сдвигом `can → could`."
   },
   {
    "id": "b1-17-q10",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "She asked me do I like jazz",
     "He said me to call him back at five",
     "They asked where was the nearest subway station",
     "My boss asked me to double-check the figures before the meeting"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`asked me to + V1` — идеальная косвенная просьба; в (a) лишнее `do` без `if`, в (b) нельзя `said me to`, в (c) нарушен прямой порядок слов."
   }
  ],
  "summary": {
   "text": "В **косвенных вопросах** исчезают `do/does/did` и включается **прямой порядок слов** (`подлежащее + глагол`): для yes/no вопросов ставь **`if / whether`** (*asked me if I lived there*), для Wh-вопросов — само вопросительное слово (*asked where the station was*). Для **команд и просьб** вообще не сдвигай время — просто используй **`told / asked + кого + (not) to + V1`**.",
   "example": {
    "en": "She asked me if I had time and told me not to forget the documents.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I ran into Richard yesterday and he asked me if I wanted to go for a bite and I did.",
     "src": "Моника Геллер, «Друзья» (*Friends*, 1999, сезон 5, серия 23 *The One in Vegas: Part 1*)",
     "ru": "«Я вчера столкнулась с Ричардом, и он спросил меня, не хочу ли я перекусить, и я согласилась».",
     "why": "`he asked me if I wanted to go` — эталонный косвенный yes/no вопрос: `asked me + if + подлежащее + Past Simple` (без `did`!)."
    },
    {
     "en": "Mommy told me to come and save you.",
     "src": "Морган Старк, «Мстители: Финал» (*Avengers: Endgame*, 2019)",
     "ru": "«Мамочка велела мне прийти и спасти тебя».",
     "why": "`told me to come` — чистая формула косвенного поручения `tell + объект + to + V1`."
    },
    {
     "en": "Wanted to be here, sends his love. And told me to tell you, that you got the best eyebrows in the business.",
     "src": "Питер Квилл, «Стражи Галактики» (*Guardians of the Galaxy*, 2014)",
     "ru": "«Хотел быть здесь, передаёт привет. И велел мне передать тебе, что у тебя лучшие брови в этом бизнесе».",
     "why": "`told me to tell you` — передача чьей-то инструкции через `tell + объект + to + V1`."
    }
   ],
   "dialogue": {
    "intro": "Тимур только что вышел с первого собеседования на английском и звонит другу Грише.",
    "lines": [
     {
      "who": "Grisha",
      "en": "Well? How did it go?! Were they tough?",
      "ru": "Ну? Как прошло?! Они были жёсткими?"
     },
     {
      "who": "Timur",
      "en": "Honestly, way friendlier than I thought! First, the HR manager **asked me how I had heard** about the company.",
      "ru": "Честно, намного дружелюбнее, чем я думал! Сначала HR-менеджер спросила меня, как я узнал о компании."
     },
     {
      "who": "Grisha",
      "en": "Classic opener. What else?",
      "ru": "Классическое начало. Что ещё?"
     },
     {
      "who": "Timur",
      "en": "Then the tech lead joined and **asked me why I wanted** to leave my current job.",
      "ru": "Потом подключился техлид и спросил меня, почему я хочу уйти с текущей работы."
     },
     {
      "who": "Grisha",
      "en": "Ooh, tricky one! Did they quiz you on code?",
      "ru": "О, каверзный вопрос! Они гоняли тебя по коду?"
     },
     {
      "who": "Timur",
      "en": "Not too hard — he **asked me if I had ever worked** with cloud servers and **whether I spoke** any other languages.",
      "ru": "Не особо жёстко — он спросил меня, работал ли я когда-нибудь с облачными серверами и говорю ли на других языках."
     },
     {
      "who": "Grisha",
      "en": "Nice! Did they bring up money?",
      "ru": "Класс! А про деньги заговорили?"
     },
     {
      "who": "Timur",
      "en": "Yep! The recruiter **asked me what salary I was expecting**, and she **told me not to be** shy about my numbers.",
      "ru": "Ага! Рекрутер спросила меня, какую зарплату я ожидаю, и сказала мне не стесняться своих цифр."
     },
     {
      "who": "Grisha",
      "en": "Wait, that's a really green flag! What's the next step?",
      "ru": "Погоди, это очень хороший знак! Какой следующий шаг?"
     },
     {
      "who": "Timur",
      "en": "They **asked me to send** two portfolio links by Friday, and they **told me to wait** for an email early next week.",
      "ru": "Они попросили меня прислать две ссылки на портфолио до пятницы и сказали ждать письма в начале следующей недели."
     },
     {
      "who": "Grisha",
      "en": "Sounds like you nailed it! Let's grab burgers tonight — my treat!",
      "ru": "Похоже, ты отлично справился! Пошли сегодня вечером за бургерами — за мой счёт!"
     }
    ]
   },
   "monologue": {
    "intro": "История из голосового сообщения про забавный визит к врачу в путешествии.",
    "en": "I caught a mild cold in Lisbon last week and had to visit a local clinic. The doctor was super nice! First, she **asked me how long I had been feeling** sick and **if I had** a fever. Then she **asked me whether I was taking** any medication or had any allergies. After checking my throat, she smiled and **told me not to panic** — it was just a regular viral cold. She **told me to drink** lots of warm tea, **asked me to avoid** ice-cold drinks for a few days, and **told me to come** back if the cough didn't improve by Friday. Honestly, the whole visit took fifteen minutes, and she even **asked me where I was staying** so she could recommend the nearest 24-hour pharmacy!",
    "ru": "На прошлой неделе в Лиссабоне я подхватила лёгкую простуду и пришлось зайти в местную клинику. Врач оказалась супермилой! Сначала она спросила меня, как давно я плохо себя чувствую и есть ли у меня температура. Потом она спросила, принимаю ли я какие-нибудь лекарства и есть ли у меня аллергии. Осмотрев горло, она улыбнулась и сказала мне не паниковать — это просто обычная вирусная простуда. Она велела мне пить много тёплого чая, попросила избегать ледяных напитков пару дней и сказала вернуться, если кашель не пройдёт к пятнице. Честно, весь приём занял пятнадцать минут, а она даже спросила, где я остановилась, чтобы подсказать ближайшую круглосуточную аптеку!"
   }
  }
 },
 {
  "id": "b1-18",
  "level": "B1",
  "title": "Reporting verbs: suggest, recommend, offer, refuse, promise, agree, explain, warn",
  "goal": "Передаю речь глаголами suggest, refuse, promise, warn",
  "match": [
   "Reporting verbs",
   "глаголы косвенной речи",
   "suggest recommend",
   "offer refuse promise agree",
   "warn explain",
   "конструкции после reporting verbs",
   "Reporting verbs: suggest, recommend, offer, refuse, promise, agree, explain, warn"
  ],
  "tags": [
   "reported speech",
   "reporting verbs",
   "gerund/infinitive"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь рассказ, где в каждой строчке торчит скучное `said`: *He said he would help. She said she wouldn't go. He said, \"Let's order pizza.\" She said, \"Watch out, the ice is slippery!\"* Звучит как робот!"
   },
   {
    "type": "p",
    "text": "На уровне B1 твоя речь выходит на новый уровень благодаря **Reporting verbs** (глаголам передачи речи). Они в одном слове сразу передают **намерение и эмоцию** говорящего: *пообещал* (`promised`), *предложил помощь* (`offered`), *отказался* (`refused`), *предупредил* (`warned`), *посоветовал идею* (`suggested`), *объяснил* (`explained`)."
   },
   {
    "type": "p",
    "text": "Есть только один подвох: **каждый глагол требует строго своей конструкции** (`to V1`, `V-ing`, `someone to V1` или `that…`) — и русская логика здесь обманывает почти на каждом шагу (особенно на `suggest` и `explain`!). Поэтому мы разложим все главные глаголы B1 по **четырём понятным полкам**."
   },
   {
    "type": "h",
    "text": "Механика: 4 полки Reporting Verbs (запомни группировку!)"
   },
   {
    "type": "table",
    "head": [
     "Полка",
     "Формула",
     "Глаголы уровня B1",
     "Живой пример"
    ],
    "rows": [
     [
      "**Полка 1** *(самому сделать)*",
      "`глагол + (not) to + V1`",
      "**`offer`**, **`refuse`**, **`promise`**, **`agree`**, `decide`, `threaten`",
      "She __offered to drive__ us to the airport. <br> He __refused to sign__ the contract."
     ],
     [
      "**Полка 2** *(повлиять на другого)*",
      "`глагол + КОГО + (not) to + V1`",
      "**`warn`**, **`advise`**, **`remind`**, **`invite`**, **`encourage`**, `persuade`, `ask`, `tell`",
      "She __warned us not to walk__ alone at night. <br> He __reminded me to lock__ the door."
     ],
     [
      "**Полка 3** *(идея / совет)*",
      "`глагол + V-ing` **ИЛИ** `глагол + (that) + подлежащее + (should) + V1`",
      "**`suggest`**, **`recommend`**",
      "He __suggested ordering__ Thai food. <br> She __recommended that we book__ early."
     ],
     [
      "**Полка 4** *(факты и причины)*",
      "`глагол + (that) + подлежащее + глагол` *(адресат ТОЛЬКО через **`to`**!)*",
      "**`explain`**, **`admit`**, **`complain`**, `promise (that)`, `agree (that)`, `warn (that)`",
      "He __explained (to me) that__ the train was late."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем самые коварные глаголы (где ошибаются 9 из 10!)"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `suggest` и `recommend` — НИКОГДА НЕ СТАВЬ `me to do`!!"
   },
   {
    "type": "p",
    "text": "Это ошибка №1 всех русскоязычных учеников на B1–B2! По-русски мы говорим *«Он предложил мне пойти в кино»*, и мозг лепит кальку *He suggested me to go* ❌! В английском после **`suggest`** и **`recommend`** **ЗАПРЕЩЕНА** конструкция `someone to do`!"
   },
   {
    "type": "p",
    "text": "У тебя есть **три правильных пути**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Путь А (`+ V-ing`):** She __suggested going__ to the new jazz bar. — *Она предложила пойти в новый джаз-бар.*",
     "**Путь Б (`+ (that) + подлежащее + V1` / `should + V1`):** He __suggested (that) we take__ a taxi. / The doctor __recommended (that) I (should) rest__ for a week. — *Он предложил, чтобы мы взяли такси. / Врач порекомендовал мне отдохнуть неделю.*",
     "**Путь В (`+ существительное`):** Can you __recommend a good podcast__? — *Можешь порекомендовать хороший подкаст?*"
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `offer` vs `suggest` — в чём разница?"
   },
   {
    "type": "p",
    "text": "В русском оба переводятся словом **«предложить»**, но в английском это два разных действия:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`offer + to + V1`** (или `offer + вещь`) = предложить **свою помощь или подарок** («давай Я сделаю / возьми от меня»):",
      "audio": "b1-18-01.mp3"
     },
     {
      "en": "He __offered to carry__ my suitcase.",
      "ru": "Он предложил понести мой чемодан.",
      "audio": "b1-18-02.mp3"
     },
     {
      "en": "They __offered us__ free coffee while we waited.",
      "ru": "Они предложили нам бесплатный кофе, пока мы ждали.",
      "audio": "b1-18-03.mp3"
     },
     {
      "en": "**`suggest + V-ing` / `that…`** = предложить **идею или план для всех** («а давайте сделаем…»):",
      "audio": "b1-18-04.mp3"
     },
     {
      "en": "She __suggested taking__ a break.",
      "ru": "*Она предложила сделать перерыв.* (❌ *She offered taking a break.*)",
      "audio": "b1-18-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `explain` — НИКОГДА НЕ СТАВЬ `explain me`!"
   },
   {
    "type": "p",
    "text": "По-русски «объясни мне», но в английском после `explain` человек идёт **ТОЛЬКО с предлогом `to`** (и обычно после того, *что* объясняют, или перед `that`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Can you explain me this rule?*",
      "bad": true
     },
     {
      "en": "**Can you explain this rule to me?**",
      "ru": "Можешь объяснить мне это правило?",
      "good": true,
      "audio": "b1-18-06.mp3"
     },
     {
      "en": "**She explained (to us) that** the delivery had been delayed.",
      "ru": "Она объяснила нам, что доставку задержали.",
      "good": true,
      "audio": "b1-18-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Глаголы Полки 1 (`promise, agree, refuse`) — чётко и без воды"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He __promised to call__ as soon as he landed.",
      "ru": "*Он пообещал позвонить, как только приземлится.* (Также можно: *He promised (me) that he would call.*)",
      "audio": "b1-18-08.mp3"
     },
     {
      "en": "They finally __agreed to lower__ the price by 10%.",
      "ru": "Они наконец согласились снизить цену на 10%.",
      "audio": "b1-18-09.mp3"
     },
     {
      "en": "The airline __refused to refund__ our tickets! — *Авиакомпания отказалась вернуть деньги за наши билеты!* (Заметь: нельзя *refused to not*",
      "ru": "само слово `refuse` уже значит «отказался»!)",
      "audio": "b1-18-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "5. Глаголы Полки 2 (`warn, advise, remind, invite`) — обязательно укажи КОГО!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My friend __warned me not to eat__ street food near the station.",
      "ru": "*Друг предупредил меня не есть уличную еду у вокзала.* (Можно также: *warned me about the pickpockets* или *warned me that the road was icy*.)",
      "audio": "b1-18-11.mp3"
     },
     {
      "en": "The technician __advised us to back up__ all our photos.",
      "ru": "Мастер посоветовал нам сделать резервную копию всех фото.",
      "audio": "b1-18-12.mp3"
     },
     {
      "en": "Thanks for __reminding me to bring__ my passport!",
      "ru": "Спасибо, что напомнил мне взять паспорт!",
      "audio": "b1-18-13.mp3"
     },
     {
      "en": "They __invited us to stay__ at their cabin for the weekend.",
      "ru": "Они пригласили нас пожить у них в домике на выходных.",
      "audio": "b1-18-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**AmE vs BrE (`suggested that he go` vs `should go`):** После `suggest / recommend + that` в американском английском очень часто звучит «голый» глагол без `-s` даже для `he/she` (*The doctor recommended that he **take** this medicine* — сослагательное наклонение!). В британском чаще добавляют **`should`** (*recommended that he **should take***) или просто Past Simple в разговорной речи (*suggested we **went***). На B1 проще и абсолютно универсально во всех вариантах мира использовать **`suggest / recommend + V-ing`** (когда ясно, о ком речь) или **`suggest (that) we + V1`**!"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Не путай `remind` (напомнить кому-то) и `remember` (помнить самому):**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She **reminded me** to pay the bill.*",
      "note": "Она напомнила мне.",
      "good": true,
      "audio": "b1-18-15.mp3"
     },
     {
      "en": "*She remembered me to pay the bill.*",
      "bad": true
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She suggested me to watch that documentary",
      "good": "**She suggested watching that documentary.** (или **She suggested (that) I watch…**)",
      "why": "После `suggest` (и `recommend`) **запрещена** конструкция `someone to do`!"
     },
     {
      "bad": "Could you explain me how this works?",
      "good": "**Could you explain to me how this works?**",
      "why": "После `explain` перед человеком обязателен предлог **`to`** (`explain something to someone`)."
     },
     {
      "bad": "He offered going to the cinema tonight",
      "good": "**He suggested going to the cinema tonight.**",
      "why": "Для общей идеи («а давай сходим») используется `suggest`, а `offer` — для предложения своей помощи/услуги (`offered to pay / offered to help`)."
     },
     {
      "bad": "They warned us to not drink the tap water",
      "good": "**They warned us not to drink the tap water.**",
      "why": "Как и с `told / asked`, частица **`not`** ставится **перед `to`**."
     },
     {
      "bad": "She refused paying the extra fee",
      "good": "**She refused to pay the extra fee.**",
      "why": "Глагол `refuse` требует инфинитива с **`to`**, а не `-ing`!"
     },
     {
      "bad": "He recommended me to try the tiramisu",
      "good": "**He recommended trying the tiramisu.** (или **He recommended that I try the tiramisu.** / **He advised me to try…**)",
      "why": "`recommend` работает точно так же, как `suggest` — без `me to do`!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-18-q01",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "He suggested us to take the train",
     "He offered us taking the train",
     "He suggested taking the train",
     "He suggested to take the train us"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически **правильный** перевод фразы «Он предложил нам поехать на поезде».",
    "explain": "После `suggest` для общей идеи используется `V-ing` (или `that we take`), но никогда не `us to take`."
   },
   {
    "id": "b1-18-q02",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "suggested",
     "offered",
     "explained",
     "recommended"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The waiter was so nice — he ___ to take a photo of our whole group!",
    "explain": "Официант предложил **свою помощь**, плюс после пропуска стоит `to + V1` — идеально подходит `offered`."
   },
   {
    "id": "b1-18-q03",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Гид предупредил нас не сходить с тропы».",
    "tiles": [
     "The guide",
     "warned",
     "us",
     "not",
     "to",
     "leave",
     "the trail.",
     "don't",
     "leaving"
    ],
    "extra": 2,
    "answer": "The guide warned us not to leave the trail.",
    "explain": "Глагол `warn` относится к Полке 2 (`warn + объект + not to + V1`)."
   },
   {
    "id": "b1-18-q04",
    "type": "type",
    "tag": "reported speech",
    "prompt": "Исправь предложение: «She explained me that the flight had been cancelled because of snow.»",
    "answer": "She explained to me that the flight had been cancelled because of snow.",
    "accept": [],
    "explain": "После глагола `explain` адресат всегда вводится с предлогом `to`.",
    "wasFix": true
   },
   {
    "id": "b1-18-q05",
    "type": "type",
    "tag": "reported speech",
    "prompt": "Переведи на английский, используя `refuse`: «Он отказался отвечать на этот вопрос».",
    "answer": "He refused to answer that question.",
    "accept": [
     "He refused to answer this question.",
     "He refused to answer the question."
    ],
    "explain": "`refuse` всегда требует инфинитива с частицей `to` (`refuse to + V1`)."
   },
   {
    "id": "b1-18-q06",
    "type": "listen",
    "tag": "reported speech",
    "options": [
     "`suggest + someone + to + V1`",
     "`suggest + V-ing`",
     "`suggest + (that) + подлежащее + V1`",
     "`suggest + to + V1`"
    ],
    "answer": 2,
    "audio": "I suggested we flip a coin.",
    "prompt": "(цитата Пэм из «Офиса»). Какую конструкцию после `suggest` она использовала?",
    "explain": "В живой речи после `suggest` часто опускают `that` и сразу ставят `подлежащее + голый глагол` (`we flip`)."
   },
   {
    "id": "b1-18-q07",
    "type": "dialog",
    "tag": "reported speech",
    "options": [
     "remembered him to pack",
     "reminded him to pack",
     "suggested him to pack",
     "explained him to pack"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Dasha",
      "en": "Did Alex remember to bring the charger?"
     },
     {
      "who": "Oleg",
      "en": "Yeah, luckily I ___ it before he left the house!"
     },
     {
      "who": "Dasha",
      "en": "Smart!"
     }
    ],
    "explain": "«напомнить кому-то сделать что-то» — это `remind + объект + to + V1` (а `remember` — помнить самому)."
   },
   {
    "id": "b1-18-q08",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "suggested",
     "offered",
     "explained",
     "warned"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Друг перегружен работой, и ты говоришь: *\"I ___ to help him with the report, but he said no.\"* Какой глагол передаёт предложение собственной помощи?",
    "explain": "Предложение самостоятельно сделать что-то для другого передаётся через `offer + to + V1` (`suggest` с инфинитивом не употребляется)."
   },
   {
    "id": "b1-18-q09",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери предложение: «Врач порекомендовал пить больше воды».",
    "tiles": [
     "The doctor",
     "recommended",
     "drinking",
     "more",
     "water.",
     "me",
     "to drink"
    ],
    "extra": 2,
    "answer": "The doctor recommended drinking more water.",
    "explain": "После `recommend` без придаточного `that` идёт герундий (`V-ing`), а `me to drink` — частая ошибка."
   },
   {
    "id": "b1-18-q10",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "He promised me buying a new phone",
     "She recommended me to read this novel",
     "Can you explain me the difference?",
     "They agreed to meet us outside the theater at seven"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`agree + to + V1` построено безупречно; в (a) нужно `to buy`, в (b) — `reading / that I read`, в (c) — `explain the difference to me`."
   }
  ],
  "summary": {
   "text": "Заменяй скучное `said` точными глаголами по 4 полкам: **`offer / refuse / promise / agree + to V1`**; **`warn / advise / remind / invite + кого + (not) to V1`**; **`suggest / recommend + V-ing`** (или `that + подлежащее + V1` — никогда не `me to do`!); **`explain + (to someone) + that…`** (всегда с `to` перед человеком!).",
   "example": {
    "en": "He offered to help, warned us not to rush, and suggested taking a short break first.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "This was tough. I suggested we flip a coin. But Angela said she doesn't like to gamble.",
     "src": "Пэм Бисли, «Офис» (*The Office*, 2005, сезон 1, серия 4 *The Alliance*)",
     "ru": "«Это было непросто. Я предложила подбросить монетку. Но Анджела сказала, что не любит азартные игры».",
     "why": "`I suggested we flip` — идеальный живой пример модели `suggest + (that) + подлежащее + V1` (без `to`!)."
    },
    {
     "en": "Because she sacrificed herself. Because she refused to step aside.",
     "src": "Гарри Поттер, «Гарри Поттер и Принц-полукровка» (*Harry Potter and the Half-Blood Prince*, 2009)",
     "ru": "«Потому что она пожертвовала собой. Потому что она отказалась отойти в сторону».",
     "why": "`refused to step aside` — глагол Полки 1 (`refuse + to + V1`)."
    },
    {
     "en": "You must promise me that you'll survive.",
     "src": "Джек Доусон, «Титаник» (*Titanic*, 1997)",
     "ru": "«Ты должна пообещать мне, что выживешь».",
     "why": "`promise + me + that + clause` — один из паттернов глагола `promise` (второй — `promise + to + V1`: *She promised to survive*)."
    }
   ],
   "dialogue": {
    "intro": "Соня и Илья обсуждают вчерашний скандал с отелем в отпуске.",
    "lines": [
     {
      "who": "Ilya",
      "en": "Wait, so how did you end up in a totally different hotel last night?",
      "ru": "Погоди, так как вы вчера вечером вообще оказались в совершенно другом отеле?"
     },
     {
      "who": "Sonya",
      "en": "Total drama! When we got to the first hotel, the receptionist **explained to us that** our room had a broken pipe.",
      "ru": "Целая драма! Когда мы приехали в первый отель, администратор объяснил нам, что в нашем номере прорвало трубу."
     },
     {
      "who": "Ilya",
      "en": "No way! Did they upgrade you?",
      "ru": "Да ладно! Вас переселили в номер получше?"
     },
     {
      "who": "Sonya",
      "en": "At first, the manager **refused to give** us a better room for free! He actually **suggested paying** fifty euros extra!",
      "ru": "Сначала менеджер отказался дать нам номер лучше бесплатно! Он реально предложил доплатить пятьдесят евро!"
     },
     {
      "who": "Ilya",
      "en": "Seriously?! That's ridiculous!",
      "ru": "Серьёзно?! Это же абсурд!"
     },
     {
      "who": "Sonya",
      "en": "Right? So I stayed super calm and **reminded him that** we had already paid in full online.",
      "ru": "Вот именно! Тогда я сохранила полное спокойствие и напомнила ему, что мы уже полностью оплатили бронь онлайн."
     },
     {
      "who": "Ilya",
      "en": "Good move! What did he say?",
      "ru": "Отличный ход! Что он сказал?"
     },
     {
      "who": "Sonya",
      "en": "Suddenly he changed his tone — he **offered to move** us to their partner hotel two blocks away and **promised to cover** our taxi and breakfast!",
      "ru": "Он резко сменил тон — предложил переселить нас в их отель-партнёр в двух кварталах оттуда и пообещал оплатить такси и завтрак!"
     },
     {
      "who": "Ilya",
      "en": "Now we're talking! Is the new place nice?",
      "ru": "Вот это уже другой разговор! Новое место хорошее?"
     },
     {
      "who": "Sonya",
      "en": "Way better! The receptionist here even **recommended visiting** a tiny local seafood place near the harbor — and **warned us not to go** to the tourist traps on the main square.",
      "ru": "Намного лучше! Местный администратор даже порекомендовал сходить в крошечный ресторанчик морепродуктов у гавани — и предупредил нас не ходить в туристические ловушки на главной площади."
     },
     {
      "who": "Ilya",
      "en": "Honestly, sounds like a win! I **agree to join** you there for dinner tonight!",
      "ru": "Честно, звучит как победа! Я согласен присоединиться к вам там сегодня на ужин!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ о том, как автор наконец решился на поездку в горы.",
    "en": "Last autumn my friends **invited me to join** them on a three-day hike in Georgia, and at first I almost said no. I **explained to them that** I had zero hiking experience and terrible boots! Instead of giving up on me, Lena **offered to lend** me her spare backpack, and Max **promised to carry** the heavy tent. They also **recommended doing** a few long walks around the city first and **warned me not to buy** brand-new shoes right before the trip. In the end, I **agreed to go**, and honestly, it was unforgettable! One afternoon when a storm rolled in, our guide **suggested stopping** early at a mountain guesthouse — best decision ever, because we spent the evening drinking hot tea by the fireplace.",
    "ru": "Прошлой осенью друзья пригласили меня поехать с ними в трёхдневный поход в Грузию, и сначала я чуть не отказался. Я объяснил им, что у меня ноль походного опыта и ужасные ботинки! Вместо того чтобы махнуть на меня рукой, Лена предложила одолжить свой запасной рюкзак, а Макс пообещал нести тяжёлую палатку. Они также порекомендовали сначала сделать пару длинных прогулок по городу и предупредили меня не покупать абсолютно новую обувь прямо перед поездкой. В итоге я согласился поехать, и, честно, это было незабываемо! Однажды днём, когда надвинулась гроза, наш гид предложил остановиться пораньше в горном гестхаусе — лучшее решение в жизни, потому что мы провели вечер за горячим чаем у камина."
   }
  }
 },
 {
  "id": "b1-19",
  "level": "B1",
  "title": "Relative Clauses: defining и non-defining, запятые, whose, where, when, which про всё предложение",
  "goal": "Строю придаточные с who, whose, which и ставлю запятые",
  "match": [
   "Relative Clauses",
   "defining и non-defining",
   "определительные придаточные",
   "who which that whose where",
   "запятые в relative clauses",
   "which про всё предложение",
   "Relative Clauses: defining и non-defining, запятые, whose, where, when, which про всё предложение"
  ],
  "tags": [
   "relative clauses",
   "word order",
   "punctuation"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A2 ты уже научился склеивать простые фразы через `who`, `which` и `that` (*The guy who lives next door*). Но на уровне B1 твои мысли становятся длиннее и точнее: тебе нужно не просто указать, **какой именно** человек или предмет имеется в виду, а добавить к уже понятному факту **бонусную деталь** — про человека, место, время, принадлежность («чей») или прокомментировать **всю ситуацию целиком** (*Он опоздал на час, что меня взбесило*)."
   },
   {
    "type": "p",
    "text": "И вот здесь в английском включаются жёсткие, но очень логичные правила **Defining vs Non-defining Relative Clauses**. Одно неосторожное `that` после запятой — и предложение ломается; а одна пропущенная запятая способна полностью поменять смысл!"
   },
   {
    "type": "h",
    "text": "Механика: два типа придаточных и выбор союзного слова"
   },
   {
    "type": "p",
    "text": "Сравни два предложения — посмотри, какую работу делают запятые:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My brother __who lives in Toronto__ is an architect. — *Мой брат, который живёт в Торонто,",
      "ru": "архитектор.* (**Defining**, без запятых → у меня **несколько** братьев, и я уточняю, **о каком именно** идёт речь!)",
      "audio": "b1-19-01.mp3"
     },
     {
      "en": "My brother__, who lives in Toronto,__ is an architect. — *Мой брат (он, кстати, живёт в Торонто) — архитектор.* (**Non-defining**, в запятых → у меня **один** брат, он уже понятен, а фраза между запятыми",
      "ru": "просто дополнительная справка, которую можно выкинуть без потери смысла!)",
      "audio": "b1-19-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "==Defining (определяющее): БЕЗ запятых · можно that · можно опустить who/which/that, если это дополнение=="
   },
   {
    "type": "p",
    "text": "==Non-defining (дополнительное): ВСЕГДА в запятых · НЕЛЬЗЯ that · НЕЛЬЗЯ опускать союзное слово!=="
   },
   {
    "type": "table",
    "head": [
     "Союзное слово",
     "Для чего используется",
     "Defining (без запятых)",
     "Non-defining (в запятых)"
    ],
    "rows": [
     [
      "**who**",
      "Люди",
      "The woman __who__ called you is waiting.",
      "Anna__, who__ works in HR__,__ helped me."
     ],
     [
      "**which**",
      "Вещи, животные, идеи, **всё предложение**",
      "The laptop __which__ I bought is fast.",
      "This café__, which__ opened last week__,__ is great."
     ],
     [
      "**that**",
      "Люди и вещи (нейтрально/разговорно)",
      "The book __that__ you lent me was awesome.",
      "❌ **ЗАПРЕЩЕНО после запятой!**"
     ],
     [
      "**whose**",
      "Принадлежность («чей / чья / чьё / чьи») — и для людей, и для вещей!",
      "I met a designer __whose__ work I admire.",
      "Mark__, whose__ car broke down__,__ took a taxi."
     ],
     [
      "**where**",
      "Место (= *in/at which*)",
      "That's the restaurant __where__ we met.",
      "We went to Rome__, where__ my cousin lives."
     ],
     [
      "**when**",
      "Время (= *in/on which*)",
      "I remember the day __when__ we moved here.",
      "In 2020__, when__ everyone stayed home__,__ I learned to cook."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Четыре ключевых правила уровня B1"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Когда в Defining можно выбросить `who / which / that` (Contact Clauses)"
   },
   {
    "type": "p",
    "text": "В разговорной речи носители постоянно глотают союзное слово, **если сразу после него стоит новое подлежащее** (то есть `who / which / that` — это **дополнение**, а не подлежащее):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The movie __(that)__ **I** watched last night was brilliant. — *Фильм, который я посмотрел вчера вечером, был блестящим.* (`I`",
      "ru": "подлежащее, значит `that` можно убрать!)",
      "audio": "b1-19-03.mp3"
     },
     {
      "en": "The guy __(who)__ **we** met at the conference sent me a LinkedIn request.",
      "ru": "Парень, которого мы встретили на конференции, отправил мне запрос в LinkedIn.",
      "audio": "b1-19-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "НО! Если сразу после союзного слова идёт **глагол** (`who/which/that` само является подлежащим) — выбрасывать его **нельзя**:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The colleague __who__ **fixed** my laptop deserves a raise. (❌ *The colleague fixed my laptop deserves a raise.*)",
      "good": true,
      "audio": "b1-19-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `whose` — «чей», и НЕ путай его с `who's`!"
   },
   {
    "type": "p",
    "text": "`whose` показывает принадлежность и всегда стоит **перед существительным без артикля**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's the manager __whose team__ won the annual award. — *Она",
      "ru": "менеджер, чья команда выиграла ежегодную премию.*",
      "audio": "b1-19-06.mp3"
     },
     {
      "en": "I stayed in a hotel __whose windows__ overlooked the bay.",
      "ru": "*Я жил в отеле, чьи окна выходили на залив.* (Да, `whose` отлично работает и с неодушевлёнными предметами!)",
      "audio": "b1-19-07.mp3"
     },
     {
      "en": "Remember: `who's` = `who is` или `who has` (*That's the guy who's moving to Spain*), а `whose` = «чей»!",
      "audio": "b1-19-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `where` vs `which / that` для мест — самая хитрая ловушка!"
   },
   {
    "type": "p",
    "text": "Не ставь `where` автоматически после каждого слова «город / кафе / дом»! Проверь, есть ли внутри придаточного **предлог места** (`in, at, to`) или действие «там»:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That's the hotel **where** we stayed. (= *we stayed **there***",
      "ru": "предлога нет → `where`!)",
      "audio": "b1-19-09.mp3"
     },
     {
      "en": "That's the hotel **which / that** we stayed **in**.",
      "note": "Есть `in` → нужно `which / that`, а не `where`!",
      "audio": "b1-19-10.mp3"
     },
     {
      "en": "That's the hotel **which / that** has a rooftop pool.",
      "note": "Отель **имеет** бассейн, это подлежащее, а не «там» → **только `which / that`**, нельзя *the hotel where has a pool* ❌!",
      "audio": "b1-19-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. «Комментирующее `which`» (Sentential Relative Clause — про всё предложение целиком!)"
   },
   {
    "type": "p",
    "text": "Огромный апгрейд речи на B1! Если хочешь прокомментировать **весь факт**, который только что озвучил, ставь **запятую + `which`** (переводится «что / и это»). Глагол после такого `which` всегда стоит в **единственном числе** (`is, was, makes, means`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He apologized right away__, which__ really surprised me.",
      "ru": "Он сразу извинился, что меня действительно удивило.",
      "audio": "b1-19-12.mp3"
     },
     {
      "en": "Our flight was delayed by four hours__, which__ meant we missed the connecting train.",
      "ru": "Наш рейс задержали на четыре часа, что означало, что мы опоздали на пересадочный поезд.",
      "audio": "b1-19-13.mp3"
     },
     {
      "en": "She got the job on her first try__, which__ is amazing! — *Она получила работу с первой попытки",
      "ru": "это потрясающе!*",
      "audio": "b1-19-14.mp3"
     },
     {
      "en": "They didn't tell us about the fee in advance__, which__ was super annoying.",
      "ru": "Они не предупредили нас о сборе заранее, что ужасно раздражало.",
      "audio": "b1-19-15.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Никогда не используй здесь `what` или `that`! Русское «…, **что** меня удивило» так и тянет сказать *…, what surprised me* ❌ — в английском после запятой про всё предложение бывает **только `, which`** ✅!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: главные несовпадения"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запятые!** В русском мы ставим запятую перед **каждым** словом «который» (*«Человек, который звонил…»*). В английском в **Defining** придаточных запятая **ЗАПРЕЩЕНА** (*The person who called…*). Запятые ставятся **только** в Non-defining — когда предмет уже уникален (имя собственное, *my mom, Paris, this phone*) и ты добавляешь «вставку в скобках».",
     "**«…, что…» = `, which`**, а не `, what`! *He passed the exam, which made everyone happy* ✅ (❌ *…, what made…*).",
     "**После `who / which` не повторяй местоимение!** Русское *«человек, которого я знаю»* иногда ломает порядок, и ученики добавляют лишнее *him / it* в конец (*The book that I bought it* ❌ → *The book that I bought* ✅)."
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`whom` и предлоги в конце):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формальное `whom` (*the person whom I spoke to* / *to whom I spoke*) в повседневной речи почти вымерло — носители говорят **`who`** (или вообще опускают его) и спокойно оставляют предлог **в самом конце**: *The colleague (who) I worked with is moving to Lisbon.* На уровне B1 предлог в конце — абсолютно правильная, живая и рекомендуемая норма!",
     "А вот в официальных письмах `which` в Non-defining остаётся обязательным, и правило «никакого `that` после запятой» соблюдают строго и в США, и в Британии."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "My sister, that lives in Prague, is visiting us next week",
      "good": "**My sister, who lives in Prague, is visiting us next week.**",
      "why": "После запятой (в Non-defining) слово `that` строго запрещено — только `who` (для людей) или `which` (для вещей)."
     },
     {
      "bad": "He forgot to attach the file, what delayed our whole project",
      "good": "**He forgot to attach the file, which delayed our whole project.**",
      "why": "Калька с русского «…, что…»: для ссылки на всё предыдущее предложение используется **только `, which`**, никогда не `what`!"
     },
     {
      "bad": "That's the café where has the best iced coffee in town",
      "good": "**That's the café which / that has the best iced coffee in town.**",
      "why": "После `where` не может сразу стоять глагол (`has`), потому что `where` = «там/где», а не подлежащее!"
     },
     {
      "bad": "I have a friend who's dog can open doors",
      "good": "**I have a friend whose dog can open doors.**",
      "why": "Путаница на слух: `who's` = `who is / who has`, а для принадлежности («чья собака») пишется `whose`."
     },
     {
      "bad": "The jacket that I bought it yesterday doesn't fit",
      "good": "**The jacket that I bought yesterday doesn't fit.**",
      "why": "Лишнее местоимение `it` дублирует `that`; в английском дополнение не повторяется."
     },
     {
      "bad": "The man sits next to me is from Canada",
      "good": "**The man who sits next to me is from Canada.**",
      "why": "Нельзя выбрасывать `who / which / that`, если сразу за ним идёт глагол (то есть союзное слово — подлежащее)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-19-q01",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "London, that is the capital of the UK, has over 8 million people",
     "London, which is the capital of the UK, has over 8 million people",
     "London, what is the capital of the UK, has over 8 million people",
     "London which is the capital of the UK has over 8 million people"
    ],
    "answer": 1,
    "prompt": "Выбери предложение, которое **грамматически правильно** (Non-defining Relative Clause).",
    "explain": "`London` уже однозначно определён, значит придаточное дополнительное (нужны запятые с двух сторон), а после запятой можно только `which`, не `that`."
   },
   {
    "id": "b1-19-q02",
    "type": "fill",
    "tag": "relative clauses",
    "options": [
     "that",
     "what",
     "which",
     "who"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "She passed her driving test on the first try, ___ made her whole family super proud.",
    "explain": "Ссылка на весь предыдущий факт («и это заставило семью гордиться») всегда вводится через `, which`."
   },
   {
    "id": "b1-19-q03",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери предложение: «Я знаю парня, чья машина сломалась на трассе».",
    "tiles": [
     "I",
     "know",
     "a guy",
     "whose",
     "car",
     "broke down",
     "on the highway.",
     "who's",
     "which"
    ],
    "extra": 2,
    "answer": "I know a guy whose car broke down on the highway.",
    "explain": "Принадлежность («чья машина») выражается через `whose + существительное`, а `who's` означает `who is / who has`."
   },
   {
    "id": "b1-19-q04",
    "type": "fix",
    "tag": "relative clauses",
    "prompt": "Найди ошибку",
    "text": "This is the museum where has a huge collection of modern art.",
    "answer": 4,
    "fixed": "This is the museum which has a huge collection of modern art.",
    "explain": "Слово `museum` здесь — подлежащее для глагола `has`, поэтому нужно `which / that`, а не `where`."
   },
   {
    "id": "b1-19-q05",
    "type": "type",
    "tag": "relative clauses",
    "prompt": "Переведи на английский (используй запятую и `which` про всё предложение): «Он не ответил на моё письмо, что было очень невежливо».",
    "answer": "He didn't reply to my email, which was very rude.",
    "accept": [
     "He didn't answer my email, which was really rude."
    ],
    "explain": "Комментарий ко всей предыдущей фразе вводится конструкцией `, which + глагол в ед. ч.`."
   },
   {
    "id": "b1-19-q06",
    "type": "listen",
    "tag": "relative clauses",
    "options": [
     "Потому что перед `where` в английском всегда ставится запятая",
     "Потому что `this place` уже понятно из контекста, а фраза в запятых — дополнительная (Non-defining) характеристика",
     "Потому что в предложении есть условное наклонение `would`",
     "Потому что это прямое цитирование"
    ],
    "answer": 1,
    "audio": "Because this place, where so many people would die to work, you only deign to work.",
    "prompt": "(цитата Найджела из «Дьявол носит Prada»). Зачем вокруг части `where so many people would die to work` стоят запятые?",
    "explain": "Non-defining придаточное добавляет не обязательное определение, а дополнительную деталь к уже известному объекту и всегда выделяется запятыми."
   },
   {
    "id": "b1-19-q07",
    "type": "dialog",
    "tag": "relative clauses",
    "options": [
     "which / whose",
     "where / who",
     "that / where",
     "where / which"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Is that the restaurant ___ you celebrated your anniversary?"
     },
     {
      "who": "Leo",
      "en": "Yeah! And the waiter ___ served us actually remembered us last week."
     }
    ],
    "explain": "В ресторане (внутри, «где») → `where`; официант (человек-подлежащее перед глаголом `served`) → `who`."
   },
   {
    "id": "b1-19-q08",
    "type": "fill",
    "tag": "relative clauses",
    "options": [
     "Да, в Defining придаточных `that` всегда можно опустить",
     "Нет, потому что `that` здесь является подлежащим перед глаголом `is given`",
     "Да, если поставить перед ним запятую",
     "Нет, потому что оно относится к людям"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Гэндальфа *\"All we have to decide is what to do with the time ___ is given to us\"* можно ли **убрать** союзное слово `that`?",
    "explain": "Опускать `who / which / that` можно только тогда, когда это дополнение (после него есть своё подлежащее), а перед глаголом его убирать нельзя."
   },
   {
    "id": "b1-19-q09",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери предложение: «Мой босс, который живёт в Мюнхене, приезжает завтра».",
    "tiles": [
     "My boss,",
     "who",
     "lives",
     "in Munich,",
     "is",
     "coming",
     "tomorrow.",
     "that",
     "which"
    ],
    "extra": 2,
    "answer": "My boss, who lives in Munich, is coming tomorrow.",
    "explain": "В Non-defining придаточном про человека в запятых используется только `who`, а `that` и `which` не подходят."
   },
   {
    "id": "b1-19-q10",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "The girl that won the race is my cousin",
     "The coffee shop that you recommended has amazing lattes",
     "My laptop, that I bought last year, is already slow",
     "I need an app that works offline"
    ],
    "answer": 1,
    "prompt": "В каком предложении слово `that` **можно** спокойно опустить без ошибки?",
    "explain": "После `that` стоит подлежащее `you` (значит `that` — дополнение, можно сказать *The coffee shop you recommended*); в (a) и (d) сразу глагол, а в (c) `that` вообще ошибочно после запятой."
   }
  ],
  "summary": {
   "text": "Если придаточное **обязательно** для смысла («какой именно?») — это **Defining**: без запятых, можно `that`, и союз можно опустить, если дальше идёт подлежащее (*the film I saw*). Если объект уже понятен и ты добавляешь **бонусную деталь** — это **Non-defining**: всегда в запятых, без `that`, и нельзя опускать союз. Для принадлежности бери **`whose`**, а для комментария ко всей фразе целиком — **`, which`**.",
   "example": {
    "en": "My colleague, whose laptop broke this morning, borrowed mine, which saved our presentation.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "All we have to decide is what to do with the time that is given to us.",
     "src": "Гэндальф, «Властелин колец: Братство Кольца» (*The Lord of the Rings: The Fellowship of the Ring*, 2001)",
     "ru": "«Всё, что нам нужно решить, — это что делать со временем, которое нам отведено».",
     "why": "`the time that is given to us` — определяющее придаточное (Defining Relative Clause), запятая не ставится, а `that` нельзя опустить, потому что сразу за ним идёт глагол (`is given`)."
    },
    {
     "en": "Because this place, where so many people would die to work, you only deign to work.",
     "src": "Найджел, «Дьявол носит Prada» (*The Devil Wears Prada*, 2006)",
     "ru": "«Потому что в этом месте, где столько людей мечтало бы работать, ты лишь снисходишь до работы».",
     "why": "`this place, where so many people would die to work,` — классическое Non-defining придаточное с `where`, выделенное запятыми с обеих сторон, потому что `this place` уже конкретно определено."
    }
   ],
   "dialogue": {
    "intro": "Оля и Максим обсуждают новое кафе и общую знакомую за обедом.",
    "lines": [
     {
      "who": "Maxim",
      "en": "Have you tried that new bakery **that** opened near the park?",
      "ru": "Ты уже пробовала ту новую пекарню, которая открылась у парка?"
     },
     {
      "who": "Olya",
      "en": "Oh, you mean Sweet Crust, **which** replaced the old bookstore?",
      "ru": "О, ты имеешь в виду Sweet Crust, которая появилась на месте старого книжного?"
     },
     {
      "who": "Maxim",
      "en": "Yep! The guy **who** owns it used to be a pastry chef in Lyon, **which** explains why the croissants are unreal.",
      "ru": "Ага! Парень, который ею владеет, раньше был шеф-кондитером в Лионе, что объясняет, почему круассаны там нереальные."
     },
     {
      "who": "Olya",
      "en": "No way! Actually, I went there on Sunday, **when** it was pouring outside, and the line was still out the door.",
      "ru": "Да ладно! Вообще-то я заходила туда в воскресенье, когда на улице лил дождь, и очередь всё равно стояла на улице."
     },
     {
      "who": "Maxim",
      "en": "Classic. By the way, I bumped into Katya there — you know, my colleague **whose** sister lives in Berlin.",
      "ru": "Классика. Кстати, я там столкнулся с Катей — ну знаешь, моя коллега, чья сестра живёт в Берлине."
     },
     {
      "who": "Olya",
      "en": "Oh right, the one **you** went hiking with last summer! How is she?",
      "ru": "А, точно, та самая, с которой ты ходил в поход прошлым летом! Как она?"
     },
     {
      "who": "Maxim",
      "en": "Great! She just got promoted to team lead, **which** is huge for her.",
      "ru": "Отлично! Её только что повысили до тимлида, что для неё огромный шаг."
     },
     {
      "who": "Olya",
      "en": "Awesome! Wait — is this the same bakery **where** they make matcha eclairs?",
      "ru": "Круто! Погоди — это та самая пекарня, где делают эклеры с матчей?"
     },
     {
      "who": "Maxim",
      "en": "Yes! Though they usually sell out by noon, **which** is honestly tragic.",
      "ru": "Да! Правда, их обычно раскупают к полудню, что, честно говоря, трагедия."
     },
     {
      "who": "Olya",
      "en": "Well, let's walk over right now — it's only 11:30!",
      "ru": "Ну так пошли туда прямо сейчас — ещё только 11:30!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий отзыв в сторис о поездке в небольшой приморский город.",
    "en": "Last weekend I finally visited the coastal town **where** my grandparents used to spend every summer. We stayed in a tiny guesthouse **whose** owner bakes fresh bread every morning at six! Our room had a balcony **that** looked straight out over the harbor, **which** made waking up early totally worth it. On Saturday we met a local fisherman **who** offered to take us around the bay on his wooden boat. The weather was surprisingly warm for October, **which** meant we didn't even need our heavy jackets. Honestly, it's the kind of quiet place **you** never want to leave!",
    "ru": "В прошлые выходные я наконец съездила в приморский городок, где мои бабушка с дедушкой раньше проводили каждое лето. Мы остановились в крошечном гестхаусе, чей хозяин каждое утро в шесть печёт свежий хлеб! В нашей комнате был балкон, который выходил прямо на гавань, что полностью окупало ранние подъёмы. В субботу мы познакомились с местным рыбаком, который предложил прокатить нас по бухте на своей деревянной лодке. Погода была на удивление тёплой для октября, что означало, что нам даже не понадобились тёплые куртки. Честно говоря, это именно такое тихое место, из которого никогда не хочется уезжать!"
   }
  }
 },
 {
  "id": "b1-20",
  "level": "B1",
  "title": "Gerund vs Infinitive глубже: глаголы со сменой смысла (remember, forget, stop, try, regret)",
  "goal": "Различаю remember doing и remember to do",
  "match": [
   "Gerund vs Infinitive",
   "глаголы со сменой смысла",
   "remember doing vs remember to do",
   "stop doing vs stop to do",
   "try doing vs try to do",
   "forget и regret",
   "Gerund vs Infinitive глубже: глаголы со сменой смысла (remember, forget, stop, try, regret)"
  ],
  "tags": [
   "gerund/infinitive",
   "verbs",
   "vocabulary"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне A2 ты уже запомнил базовые списки: после `enjoy / finish / mind` идёт `-ing`, а после `want / decide / hope` — `to + V1`. Но на уровне B1 появляется самая интересная (и коварная!) группа глаголов — **глаголы-перевёртыши**: **`remember`, `forget`, `stop`, `try`, `regret`**."
   },
   {
    "type": "p",
    "text": "Они дружат **и** с герундием (`V-ing`), **и** с инфинитивом (`to + V1`) — **но смысл меняется радикально**! Одно окончание `-ing` вместо `to` превращает фразу *«Я остановился, чтобы попить кофе»* в *«Я бросил пить кофе навсегда»*!"
   },
   {
    "type": "h",
    "text": "Механика: золотой принцип «назад во времени vs вперёд во времени»"
   },
   {
    "type": "p",
    "text": "Не зубри десять разрозненных правил — поймай одну **общую логику** английского языка, которая работает почти для всей пятёрки:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`V-ing` (герундий)** смотрит **НАЗАД** (в воспоминание, в опыт, в процесс, который уже идёт или уже случился).",
      "audio": "b1-20-01.mp3"
     },
     {
      "en": "**`to + V1` (инфинитив)** смотрит **ВПЕРЁД** (в цель, задачу, обязанность, то, что нужно сделать дальше).",
      "audio": "b1-20-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "==V-ing = прошлое воспоминание / текущий процесс / эксперимент=="
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "to",
       "V1 = будущая задача / цель / усилие"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "+ **`V-ing`** (процесс / прошлое / эксперимент)",
     "+ **`to + V1`** (задача / цель / усилие)"
    ],
    "rows": [
     [
      "**remember**",
      "**Помнить**, как это **было** в прошлом (воспоминание)",
      "**Не забыть** сделать задачу (сначала вспомнил → потом сделал)"
     ],
     [
      "**forget**",
      "**Забыть о том, что уже было** (чаще с *I'll never forget…*)",
      "**Забыть сделать** то, что нужно было сделать"
     ],
     [
      "**stop**",
      "**Прекратить / бросить** делать этот процесс",
      "**Остановиться** (на паузу), **чтобы** сделать другое действие"
     ],
     [
      "**try**",
      "**Попробовать** как эксперимент / вариант решения (*а что, если…*)",
      "**Пытаться / стараться** (прилагать усилия, задача трудная)"
     ],
     [
      "**regret**",
      "**Жалеть о сделанном** в прошлом",
      "**С сожалением сообщать** плохую новость прямо сейчас (формально)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем каждую из пяти пар на живых примерах"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `remember + V-ing` vs `remember + to V`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I clearly __remember locking__ the front door before we left.",
      "ru": "*Я отчётливо помню, как запирал входную дверь перед выходом.* (Сначала запер → сейчас в голове картинка-воспоминание.)",
      "audio": "b1-20-03.mp3"
     },
     {
      "en": "Please __remember to lock__ the front door when you leave!",
      "ru": "*Пожалуйста, не забудь запереть входную дверь, когда будешь уходить!* (Задача на будущее.)",
      "audio": "b1-20-04.mp3"
     },
     {
      "en": "Do you __remember meeting__ Alex at that rooftop party in 2023?",
      "ru": "*Ты помнишь, как мы познакомились с Алексом на той вечеринке на крыше в 2023-м?* (Воспоминание.)",
      "audio": "b1-20-05.mp3"
     },
     {
      "en": "Did you __remember to send__ the invoice to the client?",
      "ru": "*Ты не забыл отправить счёт клиенту?* (Обязанность/задача.)",
      "audio": "b1-20-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `forget + V-ing` vs `forget + to V`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'll never __forget seeing__ the Northern Lights for the first time.",
      "ru": "*Я никогда не забуду, как впервые увидел северное сияние.* (Яркое воспоминание из прошлого! В живой речи `forget + V-ing` почти всегда звучит именно в связке **`I'll never forget…`**.)",
      "audio": "b1-20-07.mp3"
     },
     {
      "en": "Oh no, I __forgot to charge__ my phone last night! — *О нет, я забыл поставить телефон на зарядку вчера вечером!* (Надо было сделать",
      "ru": "и не сделал.)",
      "audio": "b1-20-08.mp3"
     },
     {
      "en": "Don't __forget to bring__ your passport tomorrow.",
      "ru": "*Не забудь взять завтра паспорт.* (Задача.)",
      "audio": "b1-20-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `stop + V-ing` vs `stop + to V`"
   },
   {
    "type": "p",
    "text": "Самый эффектный контраст во всей английской грамматике!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My doctor told me to __stop drinking__ energy drinks.",
      "ru": "*Врач сказал мне прекратить пить энергетики.* (Бросить само это действие!)",
      "audio": "b1-20-10.mp3"
     },
     {
      "en": "On the drive to the mountains, we __stopped to buy__ some hot coffee.",
      "ru": "*По дороге в горы мы остановились (притормозили), чтобы купить горячий кофе.* (`to buy` = цель остановки, буквально *in order to buy*!)",
      "audio": "b1-20-11.mp3"
     },
     {
      "en": "Could you __stop tapping__ your foot? It's driving me crazy.",
      "ru": "Можешь перестать стучать ногой? Это сводит меня с ума.",
      "audio": "b1-20-12.mp3"
     },
     {
      "en": "She __stopped to answer__ a phone call in the hallway.",
      "ru": "Она остановилась в коридоре, чтобы ответить на звонок.",
      "audio": "b1-20-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. `try + V-ing` vs `try + to V`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __tried to open__ the jar for five minutes, but the lid wouldn't budge.",
      "ru": "*Я пять минут пытался открыть банку, но крышка не сдвинулась с места.* (Усилия, трудность, часто не получилось!)",
      "audio": "b1-20-14.mp3"
     },
     {
      "en": "Can't open the jar? __Try running__ the lid under hot water!",
      "ru": "*Не можешь открыть банку? Попробуй подержать крышку под горячей водой!* (Лёгкий совет-эксперимент: проверь, сработает ли такой способ!)",
      "audio": "b1-20-15.mp3"
     },
     {
      "en": "If your laptop keeps freezing, __try restarting__ it or closing a few browser tabs.",
      "ru": "Если ноутбук продолжает зависать, попробуй перезагрузить его или закрыть пару вкладок.",
      "audio": "b1-20-16.mp3"
     },
     {
      "en": "He's really __trying to improve__ his pronunciation before the interview.",
      "ru": "Он правда старается улучшить произношение перед собеседованием.",
      "audio": "b1-20-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "5. `regret + V-ing` vs `regret + to V`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I really __regret saying__ those words during our argument. — *Я очень жалею, что сказал те слова во время нашей ссоры.* (Обычное сожаление о прошлом",
      "ru": "в 95% разговорных ситуаций нужно именно `-ing`!)",
      "audio": "b1-20-18.mp3"
     },
     {
      "en": "Do you __regret moving__ to a smaller city?",
      "ru": "Ты жалеешь, что переехал в город поменьше?",
      "audio": "b1-20-19.mp3"
     },
     {
      "en": "We __regret to inform__ you that your flight has been cancelled. — *Мы с сожалением сообщаем вам, что ваш рейс отменён.* (Очень официальная формула для писем, отказов и объявлений в аэропорту",
      "ru": "почти исключительно с глаголами **`inform, tell, say, announce`**!)",
      "audio": "b1-20-20.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском после «перестал», «забыл», «попробовал», «жалею» почти везде можно поставить инфинитив или придаточное «что…» (*«перестал курить»*, *«остановился покурить»*, *«попробуй перезагрузить»*, *«пытался открыть»*). Поэтому наш мозг инстинктивно лепит **`to + V1`** везде! Самые опасные ошибки русскоязычных:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Перестань жаловаться» → хочется сказать *Stop to complain* ❌, но это значит «остановись, чтобы пожаловаться»! Правильно: **Stop complaining!** ✅",
     "«Попробуй добавить соли» (эксперимент) → вместо *Try to add salt* (будто ты с трудом пытаешься дотянуться до солонки) носитель скажет **Try adding some salt** ✅.",
     "«Я жалею, что купил это» → никогда не *I regret to buy* ❌! Только **I regret buying this** ✅."
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`try and`):** В неформальной устной речи (и в Британии, и в США) носители часто говорят **`try and + V1`** вместо `try to + V1` в просьбах и советах: *Try and get some rest tonight!* (= *Try to get some rest*). Это работает только с самой формой `try` (нельзя *tried and* или *trying and*). На письме и на экзаменах безопаснее `try to`."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Отрицание перед герундием и инфинитивом:** Частица `not` ставится прямо перед `-ing` или `to`: *I regret **not applying** for that grant* («Жалею, что не подался»); *Try **not to wake** the baby* («Постарайся не разбудить малыша»)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Please stop to talk — I can't hear the movie!",
      "good": "**Please stop talking — I can't hear the movie!**",
      "why": "`stop to talk` значит «остановись (прерви что-то), чтобы поговорить», а «перестань говорить» — только `stop + V-ing`."
     },
     {
      "bad": "I regret to tell you what I did last summer, it was a mistake",
      "good": "**I regret telling you what I did last summer, it was a mistake.**",
      "why": "Сожаление о совершённом поступке всегда требует `regret + V-ing` (`regret to tell` используется только перед сообщением плохой новости прямо сейчас!)."
     },
     {
      "bad": "I remember to meet him when I was in high school",
      "good": "**I remember meeting him when I was in high school.**",
      "why": "Воспоминание о событии из прошлого требует герундия (`V-ing`), а не `to V`."
     },
     {
      "bad": "Your soup tastes a bit bland — try to add more lemon juice",
      "good": "**Your soup tastes a bit bland — try adding more lemon juice.**",
      "why": "Когда предлагаешь простой эксперимент/вариант («попробуй добавить, вдруг станет вкуснее»), нужен герундий (`try + V-ing`)."
     },
     {
      "bad": "Oh no, I forgot buying milk on the way home!",
      "good": "**Oh no, I forgot to buy milk on the way home!**",
      "why": "Забыть выполнить задачу/поручение — всегда `forget + to V`."
     },
     {
      "bad": "He stopped smoking to have a break? No, wait — he stopped to work and got a coffee",
      "good": "**He stopped working to get a coffee.**",
      "why": "Прекратить текущее дело = `stop working`, а цель остановки = `to get a coffee`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-20-q01",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "Разницы нет, это синонимы",
     "В (A) он бросил курить; в (B) он остановился (сделал паузу в другом деле), чтобы покурить",
     "В (A) он остановился на перекур; в (B) он бросил курить навсегда",
     "(A) — про будущее, (B) — про привычку в прошлом"
    ],
    "answer": 1,
    "prompt": "В чём разница между фразами (A) *He stopped smoking* и (B) *He stopped to smoke*?",
    "explain": "`stop + V-ing` означает прекратить процесс, а `stop + to V` — остановиться с целью сделать что-то другое."
   },
   {
    "id": "b1-20-q02",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "to turn",
     "turning",
     "turn",
     "turned"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The printer isn't working! — Have you tried ___ it off and on again?",
    "explain": "Здесь предлагают простой эксперимент/способ проверить решение — `try + V-ing`."
   },
   {
    "id": "b1-20-q03",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение: «Я никогда не забуду, как впервые увидел океан».",
    "tiles": [
     "I'll",
     "never",
     "forget",
     "seeing",
     "the ocean",
     "for the first time.",
     "to see",
     "saw"
    ],
    "extra": 2,
    "answer": "I'll never forget seeing the ocean for the first time.",
    "explain": "Яркое воспоминание о прошлом событии передаётся через `forget + V-ing`."
   },
   {
    "id": "b1-20-q04",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Исправь предложение: «I really regret to buy those cheap boots — they fell apart after two weeks.»",
    "answer": "I really regret buying those cheap boots — they fell apart after two weeks.",
    "accept": [],
    "explain": "Сожаление о совершённом в прошлом поступке строится через `regret + V-ing`.",
    "wasFix": true
   },
   {
    "id": "b1-20-q05",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Переведи на английский: «Не забудь выключить свет перед уходом».",
    "answer": "Don't forget to turn off the lights before you leave.",
    "accept": [
     "Remember to turn off the light before leaving.",
     "Don't forget to switch off the lights before you leave."
    ],
    "explain": "Напоминание о будущей задаче требует `forget / remember + to V`."
   },
   {
    "id": "b1-20-q06",
    "type": "listen",
    "tag": "gerund/infinitive",
    "options": [
     "Потому что два `-ing` подряд ставить вообще запрещено, а смысл не важен",
     "Потому что `stop trying` значит «прекрати процесс попыток», а `trying to speak` — «прилагать усилия, чтобы заговорить»",
     "Потому что `speak` — глагол состояния",
     "Потому что Марлин предлагает Дори остановиться и поэкспериментировать"
    ],
    "answer": 1,
    "audio": "Just stop trying to speak whale, you're gonna make things worse.",
    "prompt": "(цитата Марлина из «В поисках Немо»). Почему после `stop` стоит `trying`, а после `trying` — `to speak`?",
    "explain": "Обе формы точно отражают смысл: прекращение процесса (`stop + V-ing`) и трудное усилие (`try + to V`)."
   },
   {
    "id": "b1-20-q07",
    "type": "dialog",
    "tag": "gerund/infinitive",
    "options": [
     "to lock",
     "locking",
     "lock",
     "locked"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Anna",
      "en": "Did you lock the back door before we left?"
     },
     {
      "who": "Mark",
      "en": "Relax, I definitely remember ___ it — I even tugged the handle twice!"
     },
     {
      "who": "Anna",
      "en": "Okay, phew."
     }
    ],
    "explain": "Марк описывает чёткое воспоминание о уже совершённом действии — `remember + V-ing`."
   },
   {
    "id": "b1-20-q08",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "to speak — это напоминание о задаче, которую Гарри предстоит выполнить прямо сейчас",
     "speaking — это воспоминание о прошлом разговоре",
     "to speaking — после `remember` всегда нужен предлог",
     "speak — `remember` является модальным глаголом"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "В цитате Молли Уизли *\"Remember ___ clearly, dear!\"* почему используется инфинитив с `to`?",
    "explain": "`remember + to V` означает «не забудь сделать (впереди)»."
   },
   {
    "id": "b1-20-q09",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение: «Мы с сожалением сообщаем вам, что концерт перенесён».",
    "tiles": [
     "We",
     "regret",
     "to inform",
     "you",
     "that",
     "the concert",
     "has been postponed.",
     "informing",
     "inform"
    ],
    "extra": 2,
    "answer": "We regret to inform you that the concert has been postponed.",
    "explain": "Формальная конструкция для сообщения плохой новости прямо сейчас — `regret to inform / tell / say`."
   },
   {
    "id": "b1-20-q10",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "On our way home, we stopped to pick up some sushi",
     "I tried to lift the suitcase, but it was way too heavy",
     "Please stop to interrupt me while I'm on a client call!",
     "I regret not learning to swim when I was a kid"
    ],
    "answer": 2,
    "prompt": "В каком предложении выбор между `V-ing` и `to V` **ошибочный**?",
    "explain": "«перестань меня перебивать» — прекращение действия, поэтому нужен герундий `stop interrupting`, а не `stop to interrupt`."
   }
  ],
  "summary": {
   "text": "С пятёркой глаголов-перевёртышей работает общий компас: **`V-ing`** — это прошлое воспоминание (`remember/forget/regret doing`), прекращение процесса (`stop doing`) или эксперимент (`try doing`). **`to + V1`** — это задача наперёд (`remember/forget to do`), цель паузы (`stop to do`), трудное усилие (`try to do`) или официальная плохая новость (`regret to inform`).",
   "example": {
    "en": "I stopped scrolling, remembered to set my alarm, and tried reading a book to fall asleep.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Just stop trying to speak whale, you're gonna make things worse.",
     "src": "Марлин, «В поисках Немо» (*Finding Nemo*, 2003)",
     "ru": "«Просто прекрати пытаться говорить по-китовьи, ты сделаешь только хуже».",
     "why": "сразу два глагола-перевёртыша в одной реплике! `stop trying` (`stop + V-ing` = прекратить процесс) и `trying to speak` (`try + to V` = прилагать усилия, стараться)."
    },
    {
     "en": "Remember to speak clearly, dear!",
     "src": "Молли Уизли, «Гарри Поттер и Тайная комната» (*Harry Potter and the Chamber of Secrets*, 2002)",
     "ru": "«Не забудь говорить чётко, дорогой!»",
     "why": "`Remember to speak` (`remember + to V` = не забыть выполнить задачу прямо сейчас/впереди, а не воспоминание о прошлом)."
    }
   ],
   "dialogue": {
    "intro": "Лена и Слава едут в машине за город. Слава внезапно тормозит у обочины.",
    "lines": [
     {
      "who": "Lena",
      "en": "Whoa, why are we pulling over?",
      "ru": "Ого, зачем мы съезжаем на обочину?"
     },
     {
      "who": "Slava",
      "en": "I just **stopped to check** the trunk! Tell me I didn't **forget to pack** the tent!",
      "ru": "Я просто остановился проверить багажник! Скажи, что я не забыл положить палатку!"
     },
     {
      "who": "Lena",
      "en": "Relax, I clearly **remember putting** the green bag right next to the cooler.",
      "ru": "Расслабься, я отчётливо помню, как клала зелёную сумку прямо рядом с сумкой-холодильником."
     },
     {
      "who": "Slava",
      "en": "Thank goodness! I'd seriously **regret driving** three hours just to sleep in the car.",
      "ru": "Слава богу! Я бы всерьёз пожалел, что мы ехали три часа только ради того, чтобы спать в машине."
     },
     {
      "who": "Lena",
      "en": "Hey, speaking of the car, did you **remember to fill** the windshield washer fluid?",
      "ru": "Слушай, кстати о машине — ты не забыл залить омывайку?"
     },
     {
      "who": "Slava",
      "en": "Oops… totally slipped my mind. We can **stop to grab** some at the next gas station.",
      "ru": "Упс… совсем вылетело из головы. Можем остановиться и взять на следующей заправке."
     },
     {
      "who": "Lena",
      "en": "Deal. Also, my phone GPS keeps freezing — I've been **trying to load** the map for ten minutes.",
      "ru": "Договорились. И ещё у меня на телефоне постоянно виснет навигатор — я уже десять минут пытаюсь загрузить карту."
     },
     {
      "who": "Slava",
      "en": "Hmm, **try switching** airplane mode on and off. That usually resets the signal out here.",
      "ru": "Хм, попробуй включить и выключить авиарежим. За городом это обычно перезагружает связь."
     },
     {
      "who": "Lena",
      "en": "Oh, magic — it worked! You know, I'll never **forget getting** lost in these woods two years ago.",
      "ru": "О, магия — сработало! Знаешь, я никогда не забуду, как мы заблудились в этих лесах два года назад."
     },
     {
      "who": "Slava",
      "en": "Please **stop reminding** me of that night! We ate cold beans in the dark!",
      "ru": "Пожалуйста, перестань напоминать мне о той ночи! Мы ели холодную фасоль в темноте!"
     },
     {
      "who": "Lena",
      "en": "Hey, it builds character. Now let's **try to get** there before sunset!",
      "ru": "Эй, это закаляет характер. А теперь давай постараемся добраться до заката!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ о том, как автор менял режим сна и утренние привычки.",
    "en": "Six months ago I decided to **stop scrolling** on my phone in bed, because I was waking up exhausted every single morning. At first I **tried to fall** asleep right away in total silence, and honestly, it didn't work — my brain just raced for an hour. Then a friend told me, \"**Try reading** ten pages of a paper book with a dim lamp instead.\" Game changer! Of course, sometimes I still **forget to set** my alarm, and once I even slept through a Monday stand-up — I definitely **regret staying** up until 2 a.m. the night before! Still, I'll never **forget feeling** genuinely rested on a weekday morning for the first time in years.",
    "ru": "Полгода назад я решил перестать скроллить телефон в кровати, потому что каждое утро просыпался разбитым. Сначала я пытался сразу заснуть в полной тишине, и, честно говоря, это не сработало — мозг просто гонял мысли целый час. Тогда друг сказал мне: «Попробуй вместо этого читать десять страниц бумажной книги при приглушённой лампе». Это всё изменило! Конечно, иногда я всё ещё забываю поставить будильник, а однажды даже проспал понедельничный стендап — я точно жалею, что накануне не ложился до двух ночи! И всё же я никогда не забуду ощущение, когда впервые за много лет проснулся по-настоящему отдохнувшим в буднее утро."
   }
  }
 },
 {
  "id": "b1-21",
  "level": "B1",
  "title": "Глагол + объект + to (want you to) и make / let / help + голый глагол",
  "goal": "Говорю want you to и make / let / help do",
  "match": [
   "want you to",
   "Complex Object",
   "сложное дополнение",
   "глагол + объект + to",
   "make let help без to",
   "ask him to tell her to",
   "Глагол + объект + to (want you to) и make / let / help + голый глагол"
  ],
  "tags": [
   "gerund/infinitive",
   "word order",
   "verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Как сказать по-английски *«Я хочу, чтобы ты мне помог»*, *«Она попросила его перезвонить»*, *«Босс заставил нас остаться после работы»* или *«Родители не разрешали мне гулять допоздна»*?"
   },
   {
    "type": "p",
    "text": "В русском мы почти всегда строим такие фразы через союз **«чтобы»** (*хочу, чтобы ты… / прошу, чтобы он…*). И это одна из самых стойких ловушек для русскоязычных: фраза *I want that you help me* ❌ звучит для носителя абсолютно чужеродно!"
   },
   {
    "type": "p",
    "text": "В английском вместо громоздкого «чтобы» работает элегантная, сверхчастотная конструкция **Verb + Object + Infinitive** (в российских учебниках её часто называют *Complex Object*). Причём у неё есть **две ветки**: большая группа глаголов с **`to`** (`want you to go`) и маленькая, но суперважная группа **без `to`** (`make / let + голый глагол`)!"
   },
   {
    "type": "h",
    "text": "Механика: две формулы и местоимения в «объектной» форме"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Ветка 1 (с `to`): Глагол",
       "объект (me / him / her / us / them / имя)",
       "to",
       "V1"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Ветка 2 (БЕЗ `to`): make / let",
       "объект",
       "V1 (голый глагол!)"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Особый случай: help",
       "объект",
       "V1 ИЛИ to",
       "V1 (оба верны!)"
      ]
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Объект всегда в объектной форме!** Никогда не `I / he / she / we / they` — только **`me / you / him / her / it / us / them`** (или имя/существительное: *my boss, the driver, Sarah*)."
   },
   {
    "type": "table",
    "head": [
     "Группа",
     "Глаголы",
     "Формула (➕ и ➖)",
     "Живой пример"
    ],
    "rows": [
     [
      "**1. Хочу / жду / нужен**",
      "`want`, `would like`, `expect`, `need`",
      "`verb + obj + (not) to + V1`",
      "I __want you to__ meet my friends. <br> We __expect them to__ arrive by noon."
     ],
     [
      "**2. Прошу / говорю / советую / разрешаю**",
      "`ask`, `tell`, `advise`, `allow`, `remind`, `warn`, `encourage`, `invite`, `persuade`, `force`, `teach`",
      "`verb + obj + (not) to + V1`",
      "She __asked him to__ lower the music. <br> They __told us not to__ wait."
     ],
     [
      "**3. Заставлять / разрешать (БЕЗ `to`!)**",
      "**`make`**, **`let`**",
      "`make / let + obj + V1`",
      "Don't __let him drive__ — he's too tired! <br> That movie __made me cry__."
     ],
     [
      "**4. Помогать (оба варианта)**",
      "**`help`**",
      "`help + obj + (to) V1`",
      "Can you __help me carry__ (или `to carry`) these bags?"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем обе ветки на живых примерах"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Ветка 1: Глагол + объект + `(not) to` + V1"
   },
   {
    "type": "p",
    "text": "Заметь, как коротко и изящно это заменяет русское «чтобы»:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __want you to know__ how much I appreciate your help.",
      "ru": "Я хочу, чтобы ты знал, как сильно я ценю твою помощь.",
      "audio": "b1-21-01.mp3"
     },
     {
      "en": "Would you __like me to send__ you the slides after the call?",
      "ru": "Ты хочешь, чтобы я прислал тебе слайды после созвона?",
      "audio": "b1-21-02.mp3"
     },
     {
      "en": "My manager __expects us to reply__ to urgent emails within two hours.",
      "ru": "Мой руководитель ожидает, что мы будем отвечать на срочные письма в течение двух часов.",
      "audio": "b1-21-03.mp3"
     },
     {
      "en": "She __reminded me to buy__ coffee beans on the way home.",
      "ru": "Она напомнила мне купить кофе в зёрнах по дороге домой.",
      "audio": "b1-21-04.mp3"
     },
     {
      "en": "The doctor __advised him not to lift__ anything heavy for a month.",
      "ru": "*Врач посоветовал ему не поднимать ничего тяжёлого в течение месяца.* (Обрати внимание: **`not`** стоит **перед `to`**!)",
      "audio": "b1-21-05.mp3"
     },
     {
      "en": "They don't __allow guests to bring__ outside food into the cinema.",
      "ru": "Они не разрешают гостям приносить свою еду в кинотеатр.",
      "audio": "b1-21-06.mp3"
     },
     {
      "en": "Her coach __encouraged her to apply__ for the national team.",
      "ru": "Её тренер подбодрил её подать заявку в сборную.",
      "audio": "b1-21-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Ветка 2: `make` и `let` — категорически БЕЗ `to`!"
   },
   {
    "type": "p",
    "text": "Это любимый вопрос всех тестов уровня B1:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`make + obj + V1`** = заставить кого-то сделать что-то (или вызвать непроизвольную реакцию",
      "ru": "рассмешить, расстроить, заставить задуматься):",
      "audio": "b1-21-08.mp3"
     },
     {
      "en": "That stand-up special __made me laugh__ so hard my stomach hurt!",
      "ru": "Тот стендап так рассмешил меня, что заболел живот!",
      "audio": "b1-21-09.mp3"
     },
     {
      "en": "Our landlord __made us pay__ a two-month deposit.",
      "ru": "Наш арендодатель заставил нас внести депозит за два месяца.",
      "audio": "b1-21-10.mp3"
     },
     {
      "en": "Rainy Mondays always __make me feel__ sleepy.",
      "ru": "Дождливые понедельники всегда вызывают у меня сонливость.",
      "audio": "b1-21-11.mp3"
     },
     {
      "en": "**`let + obj + V1`** = разрешить, позволить, дать сделать:",
      "audio": "b1-21-12.mp3"
     },
     {
      "en": "My boss __let me leave__ an hour early on Friday.",
      "ru": "Начальник отпустил меня на час пораньше в пятницу.",
      "audio": "b1-21-13.mp3"
     },
     {
      "en": "__Let me check__ my calendar and get back to you.",
      "ru": "Дай я проверю календарь и вернусь к тебе с ответом.",
      "audio": "b1-21-14.mp3"
     },
     {
      "en": "Why won't you __let her explain__ what happened?",
      "ru": "Почему ты не дашь ей объяснить, что произошло?",
      "audio": "b1-21-15.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Сравни `let` и `allow`!** По смыслу они синонимы («разрешать»), но по грамматике — враги:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`let + объект + V1` (**без `to`**): *They __let me work__ from home.*",
      "audio": "b1-21-16.mp3"
     },
     {
      "en": "`allow + объект + to + V1` (**с `to`**): *They __allow me to work__ from home.*",
      "audio": "b1-21-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `help + объект + (to) V1` — двойной стандарт (и бонус про пассив!)"
   },
   {
    "type": "p",
    "text": "После `help` можно ставить и голый глагол, и `to`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Could you __help me fix__ this formula? = Could you __help me to fix__ this formula?",
      "ru": "Можешь помочь мне починить эту формулу?",
      "audio": "b1-21-18.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "В современном живом английском (особенно в США) вариант **без `to`** (`help me carry / help us understand`) звучит чуть естественнее и встречается чаще!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским: ловушка слова «чтобы»"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Никакого `that` после `want`!** Русское «Я хочу, **чтобы** он остался» нельзя переводить как *I want that he stays* ❌ — это 100% калька! Единственно верный вариант: **I want him to stay** ✅. То же самое касается `would like`, `ask`, `tell`, `expect`: *I'd like you to join us* ✅ (❌ *I'd like that you join us*).",
     "**Порядок отрицания:** «Я попросил его **не** опаздывать» = *I asked him **not to** be late* ✅ (не *to not be* в строгой норме, хотя в устном американском *to not* иногда проскальзывает — на тестах всегда ставь **`not to`**!).",
     "**Различай `make + obj + V1` (действие) и `make + obj + прилаг.` (состояние):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It made me **cry**.*",
      "note": "глагол `cry`, без `to`",
      "audio": "b1-21-19.mp3"
     },
     {
      "en": "*It made me **happy** / **angry**.* (прилагательное",
      "ru": "без `be`! Не надо *made me be happy* ❌!)",
      "audio": "b1-21-20.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Хитрый пассив с `make` (уровень B1+/B2, полезно знать!):** В активе после `make` нет `to` (*They made me wait*), но если перевернуть эту фразу в **пассив**, частица `to` внезапно **возвращается**!"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Актив: *They **made me wait** for an hour.*",
     "Пассив: *I **was made to wait** for an hour.* (Меня заставили ждать час.)"
    ]
   },
   {
    "type": "p",
    "text": "А глагол `let` в пассиве вообще не используется — вместо *I wasn't let to go* ❌ говорят **`I wasn't allowed to go`** ✅!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I want that you come to my birthday party",
      "good": "**I want you to come to my birthday party.**",
      "why": "Калька с русского «хочу, чтобы ты…»: после `want` нельзя `that`, нужна схема `want + объект + to V`."
     },
     {
      "bad": "My boss made me to redo the whole report",
      "good": "**My boss made me redo the whole report.**",
      "why": "После `make` (в активе) частица `to` не ставится — только голый глагол (`redo`)."
     },
     {
      "bad": "They don't let us to park near the entrance",
      "good": "**They don't let us park near the entrance.** (или **They don't allow us to park…**)",
      "why": "После `let` — голый глагол без `to`; `to` ставится только после `allow`."
     },
     {
      "bad": "She told me to don't touch her camera",
      "good": "**She told me not to touch her camera.**",
      "why": "Отрицание перед инфинитивом всегда строится как **`not to + V1`**, без `don't`!"
     },
     {
      "bad": "Can you ask he to call me back?",
      "good": "**Can you ask him to call me back?**",
      "why": "После глагола всегда стоит объектная форма местоимения (`me, him, her, us, them`), а не именительная (`I, he, she, we, they`)."
     },
     {
      "bad": "That song always makes me to feel nostalgic",
      "good": "**That song always makes me feel nostalgic.**",
      "why": "Даже когда `make` означает «вызывать эмоцию» (а не «заставлять силой»), после него всё равно идёт голый глагол без `to` (`feel`)!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-21-q01",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "I want that he calls me back tonight",
     "I want he to call me back tonight",
     "I want him to call me back tonight",
     "I want him call me back tonight"
    ],
    "answer": 2,
    "prompt": "Как правильно перевести: «Я хочу, чтобы он перезвонил мне сегодня вечером»?",
    "explain": "После `want` используется объектное местоимение (`him`) + инфинитив с `to` (`to call`)."
   },
   {
    "id": "b1-21-q02",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "to laugh",
     "laughing",
     "laugh",
     "laughed"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "That comedy was hilarious — it made everyone in the theater ___ out loud!",
    "explain": "После глагола `make + объект` (в активе) всегда идёт голый глагол без `to`."
   },
   {
    "id": "b1-21-q03",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение: «Охранник не разрешил нам зайти в здание».",
    "tiles": [
     "The guard",
     "didn't",
     "let",
     "us",
     "enter",
     "the building.",
     "to",
     "we"
    ],
    "extra": 2,
    "answer": "The guard didn't let us enter the building.",
    "explain": "После `let` ставится объектное местоимение `us` и голый глагол `enter` без `to`."
   },
   {
    "id": "b1-21-q04",
    "type": "fix",
    "tag": "gerund/infinitive",
    "prompt": "Найди ошибку",
    "text": "My parents didn't allow me stay out past eleven when I was a teenager.",
    "answer": 5,
    "fixed": "My parents didn't allow me to stay out past eleven when I was a teenager.",
    "explain": "В отличие от `let`, глагол `allow + объект` обязательно требует частицу `to` (`allow me to stay`)."
   },
   {
    "id": "b1-21-q05",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Переведи на английский: «Она попросила нас не опаздывать».",
    "answer": "She asked us not to be late.",
    "accept": [
     "She asked us not to arrive late."
    ],
    "explain": "`ask + объект + not to + V1` — отрицание `not` ставится прямо перед `to`."
   },
   {
    "id": "b1-21-q06",
    "type": "listen",
    "tag": "gerund/infinitive",
    "options": [
     "Никак: `I cannot allow you open a portal…`",
     "Появилась бы частица `to`: `I cannot allow you to open a portal…`",
     "Появилось бы окончание `-ing`: `I cannot allow you opening…`",
     "Слово `you` поменялось бы на `your`"
    ],
    "answer": 1,
    "audio": "I cannot let you open a portal to another dimension.",
    "prompt": "(цитата Человека-паука из «Человек-паук: Через вселенные»). Как изменилась бы грамматика, если заменить `let` на `allow`?",
    "explain": "`let` требует голый инфинитив (`open`), а его синоним `allow` — инфинитив с `to` (`to open`)."
   },
   {
    "id": "b1-21-q07",
    "type": "dialog",
    "tag": "gerund/infinitive",
    "options": [
     "to help",
     "helping",
     "help",
     "helped"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Sam",
      "en": "This suitcase is super heavy!"
     },
     {
      "who": "Lena",
      "en": "Here, let me ___ you carry it up the stairs."
     },
     {
      "who": "Sam",
      "en": "Thanks so much!"
     }
    ],
    "explain": "После `let me` идёт голый глагол `help`, а после `help you` — снова голый глагол `carry`."
   },
   {
    "id": "b1-21-q08",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "that you come",
     "you to come",
     "you come",
     "you coming"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате из «Умницы Уилла Хантинга» *\"I want ___ to California with me\"* какая структура используется?",
    "explain": "`want + объект (you) + to + V1` — единственно верный способ сказать «хочу, чтобы ты…»."
   },
   {
    "id": "b1-21-q09",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери предложение: «Ты хочешь, чтобы я заказал пиццу?»",
    "tiles": [
     "Would",
     "you",
     "like",
     "me",
     "to order",
     "pizza?",
     "that I",
     "order"
    ],
    "extra": 2,
    "answer": "Would you like me to order pizza?",
    "explain": "`would like + объект (me) + to + V1` работает по той же схеме, что и `want`."
   },
   {
    "id": "b1-21-q10",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "She made me (to) apologize",
     "They let him (to) borrow the car",
     "Could you help me (to) set up the projector?",
     "I expect them (to) finish by Friday"
    ],
    "answer": 2,
    "prompt": "В каком предложении **оба** варианта (с `to` и без `to`) считаются грамматически правильными?",
    "explain": "Только глагол `help` допускает оба варианта (`help me set up` и `help me to set up`); `make/let` всегда без `to`, а `expect` — всегда с `to`."
   }
  ],
  "summary": {
   "text": "Вместо русского «чтобы» используй **`глагол + объект (me/him/her/us/them) + (not) to + V1`** (`want you to come`, `ask him not to leave`, `allow us to stay`). Исключения без `to`: **`make`** и **`let`** всегда берут голый глагол (`made me laugh`, `let me go`), а **`help`** дружит и с `to`, и без него.",
   "example": {
    "en": "My boss wouldn't let me leave early, so I asked my friend to help me pick up the package.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I want you to come to California with me.",
     "src": "Скайлар, «Умница Уилл Хантинг» (*Good Will Hunting*, 1997)",
     "ru": "«Я хочу, чтобы ты поехал со мной в Калифорнию».",
     "why": "эталонная конструкция `want + объект (you) + to + V1` вместо русского «чтобы»."
    },
    {
     "en": "I cannot let you open a portal to another dimension. Brooklyn is not zoned for that.",
     "src": "Питер Паркер (Человек-паук), «Человек-паук: Через вселенные» (*Spider-Man: Into the Spider-Verse*, 2018)",
     "ru": "«Я не могу позволить тебе открыть портал в другое измерение. Бруклин не предназначен для такого».",
     "why": "`let + объект (you) + голый глагол (open)` — никакой частицы `to` после `let`!"
    },
    {
     "en": "I want the driver to drop me off at 9:30 and pick me up at 9:45 sharp.",
     "src": "Миранда Пристли, «Дьявол носит Prada» (*The Devil Wears Prada*, 2006)",
     "ru": "«Я хочу, чтобы водитель высадил меня в 9:30 и забрал ровно в 9:45».",
     "why": "`want + объект (the driver) + to drop` — и красивая деталь: перед вторым однородным глаголом (`and pick me up`) частица `to` не повторяется!"
    }
   ],
   "dialogue": {
    "intro": "Созвон по работе. Кирилл просит Настю помочь с презентацией и жалуется на строгие правила нового клиента.",
    "lines": [
     {
      "who": "Kirill",
      "en": "Hey Nastya, sorry to bother you — could you **help me check** these numbers before I send the deck?",
      "ru": "Привет, Настя, извини, что отвлекаю — не поможешь мне проверить эти цифры перед отправкой презентации?"
     },
     {
      "who": "Nastya",
      "en": "Sure, **let me open** the file. Wait — why are there forty slides?!",
      "ru": "Конечно, дай открою файл. Погоди — почему тут сорок слайдов?!"
     },
     {
      "who": "Kirill",
      "en": "Don't ask! The client **made us add** every single quarterly chart from 2022.",
      "ru": "Не спрашивай! Клиент заставил нас добавить каждый квартальный график начиная с 2022 года."
     },
     {
      "who": "Nastya",
      "en": "Ouch. And they still **expect you to present** all of this in fifteen minutes?",
      "ru": "Ой. И они всё ещё ожидают, что ты презентуешь всё это за пятнадцать минут?"
     },
     {
      "who": "Kirill",
      "en": "Yep! Actually, my manager **told me not to skip** the budget breakdown, so I have to talk fast.",
      "ru": "Ага! Вообще-то мой руководитель сказал мне не пропускать разбивку по бюджету, так что придётся говорить быстро."
     },
     {
      "who": "Nastya",
      "en": "Well, I'd **advise you to move** the detailed tables to the appendix. That'll **make the deck look** way cleaner!",
      "ru": "Ну, я бы посоветовала тебе перенести детальные таблицы в приложение. Так презентация будет выглядеть гораздо чище!"
     },
     {
      "who": "Kirill",
      "en": "Oh, smart! Wait — will they **let us share** the appendix as a separate PDF?",
      "ru": "О, умно! Погоди — а они позволят нам скинуть приложение отдельным PDF?"
     },
     {
      "who": "Nastya",
      "en": "Definitely. Nobody **wants a meeting to drag** on for an hour over spreadsheets.",
      "ru": "Точно да. Никто не хочет, чтобы встреча растягивалась на час из-за таблиц."
     },
     {
      "who": "Kirill",
      "en": "True! Thanks for **helping me keep** my sanity today.",
      "ru": "Верно! Спасибо, что помогаешь мне сегодня не сойти с ума."
     },
     {
      "who": "Nastya",
      "en": "Anytime! Just **remind me to grab** coffee with you once this call is over.",
      "ru": "Всегда пожалуйста! Просто напомни мне сходить с тобой за кофе, когда этот созвон закончится."
     }
    ]
   },
   "monologue": {
    "intro": "Воспоминания в подкасте о лучшем преподавателе из университета.",
    "en": "Everyone has that one teacher who changed how they think. For me, it was Professor Brooks. He never **made us memorize** boring textbook definitions — instead, he **encouraged us to question** everything and test ideas in real life. When I was terrified of public speaking, he didn't **let me hide** in the back row! He **asked me to lead** a five-minute discussion every Friday and **helped me prepare** my notes beforehand. At first I hated it, honestly, because I just **wanted him to leave** me alone. Looking back, though, he **taught me to trust** my own voice, and that **made me feel** confident enough to launch my own podcast.",
    "ru": "У каждого есть тот самый преподаватель, который изменил его образ мыслей. Для меня им был профессор Брукс. Он никогда не заставлял нас зубрить скучные определения из учебников — вместо этого он вдохновлял нас всё ставить под сомнение и проверять идеи на практике. Когда я панически боялась публичных выступлений, он не позволял мне прятаться на заднем ряду! Он просил меня вести пятиминутное обсуждение каждую пятницу и заранее помогал мне готовить заметки. Поначалу я это ненавидела, честно, потому что просто хотела, чтобы он оставил меня в покое. Но оглядываясь назад, я понимаю: он научил меня доверять собственному голосу, и это позволило мне почувствовать себя достаточно уверенно, чтобы запустить свой подкаст."
   }
  }
 },
 {
  "id": "b1-22",
  "level": "B1",
  "title": "Question Tags и вопросы-уточнения: структура и интонация",
  "goal": "Переспрашиваю и уточняю хвостиками: isn't it?",
  "match": [
   "Question Tags",
   "разделительные вопросы",
   "вопросы с хвостиком",
   "aren't you isn't it",
   "интонация question tags",
   "вопросы-уточнения",
   "Question Tags и вопросы-уточнения: структура и интонация"
  ],
  "tags": [
   "questions",
   "question tags",
   "word order",
   "intonation"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В русском у нас есть суперуниверсальные хвостики: *«…, правда?», «…, да?», «…, не так ли?»* — и мы спокойно прикручиваем их к любому предложению (*«Ты идёшь, да?», «Он не звонил, правда?», «Погода отличная, да?»*)."
   },
   {
    "type": "p",
    "text": "В английском так не выйдет: если говорить *You're coming, yes?* ❌ или *It's hot, right?* в каждой второй фразе, речь звучит однообразно или с сильным акцентом. Носители используют **Question Tags** (разделительные вопросы с хвостиком): *You're coming, **aren't you**? He didn't call, **did he**?*"
   },
   {
    "type": "p",
    "text": "Они нужны не только чтобы переспросить, но и чтобы **поддерживать живой разговор** (small talk!), мягко просить о помощи и проверять, на одной ли вы волне с собеседником."
   },
   {
    "type": "h",
    "text": "Механика: правило «плюс-минус» и зеркало вспомогательного глагола"
   },
   {
    "type": "p",
    "text": "Схема гениально простая — как батарейка с полюсами `➕` и `➖`:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если основа **утвердительная (➕)** → хвостик **отрицательный (➖)**: *It's cold, **isn't it**?*",
     "Если основа **отрицательная (➖)** → хвостик **утвердительный (➕)**: *It isn't cold, **is it**?*"
    ]
   },
   {
    "type": "p",
    "text": "А какой именно глагол идёт в хвостик? **Тот самый вспомогательный или модальный глагол**, который уже есть в предложении (а если его нет — как в Present/Past Simple — на помощь прибегают `do / does / did`), плюс **местоимение** (`I, you, he, she, it, we, they`, никогда не имя или существительное!)."
   },
   {
    "type": "formula",
    "rows": [
     {
      "sign": "+",
      "joiner": "+",
      "parts": [
       "Основа, ➖ вспомогательный",
       "местоимение?  |  ➖ Основа, ➕ вспомогательный",
       "местоимение?"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Время / конструкция",
     "Пример (➕ → ➖)",
     "Пример (➖ → ➕)"
    ],
    "rows": [
     [
      "**to be**",
      "She__'s__ a doctor, __isn't she__?",
      "You __weren't__ late, __were you__?"
     ],
     [
      "**Present Simple**",
      "You __live__ here, __don't you__? <br> He __works__ remotely, __doesn't he__?",
      "They __don't eat__ meat, __do they__?"
     ],
     [
      "**Past Simple**",
      "We __met__ in June, __didn't we__?",
      "She __didn't call__, __did she__?"
     ],
     [
      "**Present Perfect**",
      "You__'ve been__ to Rome, __haven't you__?",
      "He __hasn't finished__, __has he__?"
     ],
     [
      "**Future (`will`)**",
      "You__'ll__ text me, __won't you__?",
      "It __won't__ rain, __will it__?"
     ],
     [
      "**Модальные (`can / should / must`)**",
      "We __should__ leave, __shouldn't we__?",
      "He __can't__ swim, __can he__?"
     ],
     [
      "**there is / there are**",
      "__There's__ a café nearby, __isn't there__?",
      "__There aren't__ any tickets left, __are there__?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**В отрицательном хвостике всегда используется краткая форма!** Говорят `isn't it?`, `don't you?`, `haven't they?` (не *is not it?*). И вместо имени всегда ставится местоимение: *Alex called you, didn't **he**?* (❌ *didn't Alex?*)."
   },
   {
    "type": "h",
    "text": "Пять особых случаев, которые проверяют на всех тестах B1!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`I am…` → `aren't I?`**",
      "note": "не *amn't I?* ❌!",
      "audio": "b1-22-01.mp3"
     },
     {
      "en": "I__'m__ on the list, __aren't I__?",
      "ru": "Я ведь есть в списке, правда?",
      "audio": "b1-22-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "НО в отрицании всё нормально: *I'm not late, __am I__?* ✅"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Let's…` → `shall we?`**",
      "note": "предложение что-то сделать вместе",
      "audio": "b1-22-03.mp3"
     },
     {
      "en": "__Let's__ order Thai food tonight, __shall we__?",
      "ru": "Давай закажем тайскую еду сегодня, а?",
      "audio": "b1-22-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Повелительное наклонение (просьба/команда) → `will you?` (или `won't you?`)**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Pass me the salt, __will you__?",
      "ru": "Передай мне соль, ладно?",
      "audio": "b1-22-05.mp3"
     },
     {
      "en": "Don't forget to lock up, __will you__?",
      "ru": "Не забудь закрыть дверь, хорошо?",
      "audio": "b1-22-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Скрытые отрицания (`never, hardly, rarely, nobody, nothing`) → хвостик ПОЛОЖИТЕЛЬНЫЙ (➕)!**"
    ]
   },
   {
    "type": "p",
    "text": "Даже если слова `not` нет, смысл предложения уже отрицательный — значит, хвостик обязан быть с плюсом!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He __never__ drinks coffee, __does he__?",
      "ru": "*Он никогда не пьёт кофе, да?* (❌ *doesn't he?*)",
      "audio": "b1-22-07.mp3"
     },
     {
      "en": "She __hardly ever__ misses a deadline, __does she__?",
      "ru": "Она почти никогда не срывает дедлайны, правда?",
      "audio": "b1-22-08.mp3"
     },
     {
      "en": "__Nobody__ called while I was out, __did they__?",
      "ru": "*Никто не звонил, пока меня не было, правда?* (Заметь: после `nobody / somebody / everyone` в хвостике всегда стоит **`they`**! *Everyone enjoyed the show, didn't **they**?*)",
      "audio": "b1-22-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Осторожно с сокращениями `'s` и `'d`!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`She's working` (= `is`) → `isn't she?` | `She's finished` (= `has`) → `hasn't she?`",
      "audio": "b1-22-10.mp3"
     },
     {
      "en": "`He'd love to come` (= `would`) → `wouldn't he?` | `He'd already left` (= `had`) → `hadn't he?`",
      "audio": "b1-22-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Интонация: одно предложение — два разных смысла!"
   },
   {
    "type": "p",
    "text": "Вот то, чего не видно на бумаге, но отлично слышно в речи носителей:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Интонация вверх ↗ (настоящий вопрос):** ты **не уверен** и реально ждёшь проверки факта."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*You've locked the car, **haven't you ↗**?*",
      "ru": "«Слушай, ты ведь закрыл машину? Я реально переживаю!»",
      "audio": "b1-22-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Интонация вниз ↘ (подтверждение / small talk):** ты **уверен** в ответе и просто приглашаешь собеседника согласиться!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Gorgeous weather today, **isn't it ↘**?*",
      "ru": "«Потрясающая сегодня погода, правда?» (Это не вопрос про метеорологию, а дружеский заход на разговор!)",
      "audio": "b1-22-13.mp3"
     },
     {
      "en": "*That movie was way too long, **wasn't it ↘**?*",
      "ru": "«Фильм был слишком затянутым, согласись?»",
      "audio": "b1-22-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским: как отвечать на отрицательный хвостик!"
   },
   {
    "type": "p",
    "text": "Вот где русскоязычные попадают в нелепые ситуации!"
   },
   {
    "type": "p",
    "text": "Тебя спрашивают: *You don't like sushi, **do you**?* («Ты ведь не любишь суши, да?»)"
   },
   {
    "type": "p",
    "text": "По-русски мы часто говорим: *«Да, не люблю»* — и переводим *Yes, I don't* ❌!"
   },
   {
    "type": "p",
    "text": "В английском **`Yes`** ВСЕГДА значит «ДА, я люблю» (`Yes, I do`), а **`No`** ВСЕГДА значит «НЕТ, я не люблю» (`No, I don't`) — независимо от того, как задан вопрос!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*You didn't break my mug, did you?*",
      "audio": "b1-22-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если ты **не разбивал**: **No, I didn't!** ✅ (❌ *Yes, I didn't!*)",
     "Если ты **разбил**: **Yes, I did — sorry!** ✅"
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (`right?` / `yeah?` / `innit`):** В неформальном американском английском носители очень часто упрощают длинные хвостики до универсального **`…, right?`** (*You're driving, right?*) — это абсолютно естественно в разговоре с друзьями! Но классические Question Tags (`aren't you? / didn't she? / have you?`) остаются суперчастыми и в США, и особенно в Британии (где без них не обходится ни один small talk), плюс их регулярно проверяют на экзаменах B1. А в лондонском сленге можно услышать `innit?` (сокращение от *isn't it?*) — знать на слух круто, но на собеседовании лучше не использовать!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I'm right about the date, amn't I?",
      "good": "**I'm right about the date, aren't I?**",
      "why": "Запомни исключение: для положительного `I am` хвостик всегда **`aren't I?`**!"
     },
     {
      "bad": "She never eats spicy food, doesn't she?",
      "good": "**She never eats spicy food, does she?**",
      "why": "Слово `never` (как и `hardly, rarely, nobody`) уже делает основу отрицательной, поэтому хвостик обязан быть положительным (`does she?`)."
     },
     {
      "bad": "Let's take a break, don't we?",
      "good": "**Let's take a break, shall we?**",
      "why": "После `Let's…` всегда используется хвостик **`shall we?`**."
     },
     {
      "bad": "You went to Berlin last summer, weren't you?",
      "good": "**You went to Berlin last summer, didn't you?**",
      "why": "В основе стоит смысловой глагол в Past Simple (`went`), а не `be`, поэтому вспомогательный глагол — `did` → `didn't you?`."
     },
     {
      "bad": "Everyone had a great time, didn't he?",
      "good": "**Everyone had a great time, didn't they?**",
      "why": "Для `everyone / somebody / nobody` в хвостике всегда используется местоимение **`they`**."
     },
     {
      "bad": "You don't speak German, do you? — Yes, I don't",
      "good": "**No, I don't.**",
      "why": "В английском нельзя смешивать `Yes` с отрицательным глаголом: если ты НЕ говоришь по-немецки, ответ — `No, I don't`!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-22-q01",
    "type": "choice",
    "tag": "questions",
    "options": [
     "am not I",
     "isn't it",
     "aren't I",
     "don't I"
    ],
    "answer": 2,
    "prompt": "Подбери правильный хвостик: *I'm sitting in the right seat, ___?*",
    "explain": "Для утвердительного `I am` единственно правильный question tag — исключение `aren't I?`."
   },
   {
    "id": "b1-22-q02",
    "type": "fill",
    "tag": "questions",
    "options": [
     "doesn't she",
     "does she",
     "isn't she",
     "did she"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "She hardly ever checks her work email on weekends, ___?",
    "explain": "`hardly ever` («почти никогда») даёт отрицательный смысл основе, поэтому нужен положительный хвостик в Present Simple (`does she?`)."
   },
   {
    "id": "b1-22-q03",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери разделительный вопрос: «Ты ведь уже закончил отчёт, правда?»",
    "tiles": [
     "You've",
     "already",
     "finished",
     "the report,",
     "haven't",
     "you?",
     "didn't",
     "aren't"
    ],
    "extra": 2,
    "answer": "You've already finished the report, haven't you?",
    "explain": "В основе стоит Present Perfect (`have finished`), значит в отрицательный хвостик идёт `haven't you?`."
   },
   {
    "id": "b1-22-q04",
    "type": "fix",
    "tag": "questions",
    "prompt": "Найди ошибку",
    "text": "Nobody told you about the change of plans, didn't they?",
    "answer": 8,
    "fixed": "Nobody told you about the change of plans, did they?",
    "explain": "Слово `Nobody` уже отрицательное, поэтому хвостик должен быть утвердительным (`did they?`)."
   },
   {
    "id": "b1-22-q05",
    "type": "type",
    "tag": "questions",
    "prompt": "Допиши хвостик к предложению: *Let's watch a comedy tonight, ___?*",
    "answer": "shall we",
    "accept": [
     "shall we?"
    ],
    "explain": "Для предложений с `Let's…` всегда используется устойчивый хвостик `shall we?`."
   },
   {
    "id": "b1-22-q06",
    "type": "listen",
    "tag": "questions",
    "options": [
     "Марлин реально не знает ответа и просит точную информацию",
     "Марлин уверен в своей мысли и просто ждёт, что собеседник с ним согласится",
     "Марлин отдаёт приказ",
     "Фраза грамматически неверна"
    ],
    "answer": 1,
    "audio": "You can't hold on to them forever, can you?",
    "prompt": "(цитата Марлина из «В поисках Немо»). Если голос в конце этой фразы идёт **вниз (↘)**, что это означает?",
    "explain": "Нисходящая интонация в question tag показывает уверенность и приглашение согласиться, а восходящая — реальный вопрос/сомнение."
   },
   {
    "id": "b1-22-q07",
    "type": "dialog",
    "tag": "questions",
    "options": [
     "Yes, I didn't",
     "No, I didn't",
     "Yes, I did",
     "No, I did"
    ],
    "answer": 1,
    "prompt": "Дополни диалог правильным ответом:",
    "lines": [
     {
      "who": "Max",
      "en": "You didn't leave the window open, did you?"
     },
     {
      "who": "Dasha",
      "en": "___ — I double-checked before we left!"
     }
    ],
    "explain": "Даша подтверждает, что она **не** оставляла окно открытым — в английском отрицательный факт всегда подтверждается через `No + отрицательный глагол`."
   },
   {
    "id": "b1-22-q08",
    "type": "fill",
    "tag": "questions",
    "options": [
     "isn't it",
     "don't you",
     "aren't you",
     "are you"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "В цитате из «Истории игрушек» *\"You're mocking me, ___?\"* какой хвостик использует Базз?",
    "explain": "В утвердительной основе стоит `You are` (`You're`), значит отрицательный хвостик — `aren't you?`."
   },
   {
    "id": "b1-22-q09",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери предложение: «Помоги мне открыть эту банку, ладно?»",
    "tiles": [
     "Help",
     "me",
     "open",
     "this jar,",
     "will",
     "you?",
     "don't",
     "shall"
    ],
    "extra": 2,
    "answer": "Help me open this jar, will you?",
    "explain": "После повелительного наклонения в просьбах ставится хвостик `will you?`."
   },
   {
    "id": "b1-22-q10",
    "type": "choice",
    "tag": "questions",
    "options": [
     "There's a pharmacy on the corner, isn't there?",
     "She'd already seen that movie, hadn't she?",
     "He's been to Tokyo twice, isn't he?",
     "Don't lose my keys, will you?"
    ],
    "answer": 2,
    "prompt": "В каком предложении хвостик выбран **неверно**?",
    "explain": "В `He's been` сокращение `'s` — это `has` (Present Perfect), а не `is`, поэтому верный хвостик — `hasn't he?`."
   }
  ],
  "summary": {
   "text": "Question Tags строятся по правилу зеркала: **➕ основа → ➖ хвостик**, **➖ основа → ➕ хвостик**, с тем же вспомогательным глаголом и местоимением (`She works here, doesn't she?`). Запомни 4 исключения: `I'm → aren't I?`, `Let's → shall we?`, повелительное → `will you?`, а после `never / hardly / nobody` хвостик всегда **положительный** (`Nobody called, did they?`).",
   "example": {
    "en": "You've saved the tickets offline, haven't you?",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You're mocking me, aren't you?",
     "src": "Базз Лайтер, «История игрушек» (*Toy Story*, 1995)",
     "ru": "«Ты надо мной насмехаешься, да?»",
     "why": "классическое зеркало `You're` (➕ `are`) → `aren't you?` (➖) с восходящей/подозрительной интонацией уточнения."
    },
    {
     "en": "You can't hold on to them forever, can you?",
     "src": "Марлин, «В поисках Немо» (*Finding Nemo*, 2003)",
     "ru": "«Их ведь не удержишь возле себя навсегда, правда?»",
     "why": "отрицательная основа с модальным глаголом `can't` → положительный хвостик `can you?` с нисходящей интонацией (Марлин ждёт согласия от других родителей)."
    },
    {
     "en": "There's not a person alive who's seen it. It's obvious, isn't it?",
     "src": "Полумна Лавгуд, «Гарри Поттер и Дары Смерти. Часть 2» (*Harry Potter and the Deathly Hallows – Part 2*, 2011)",
     "ru": "«Нет ни одного живого человека, кто её видел. Это же очевидно, не так ли?»",
     "why": "`It's obvious, isn't it?` — утвердительная основа с `is` → отрицательный хвостик `isn't it?` для подтверждения очевидной мысли."
    }
   ],
   "dialogue": {
    "intro": "Тимур и Женя в аэропорту проходят к гейту перед вылетом в отпуск.",
    "lines": [
     {
      "who": "Zhenya",
      "en": "Wait, our gate is B14, **isn't it**?",
      "ru": "Погоди, наш выход ведь B14, да?"
     },
     {
      "who": "Timur",
      "en": "Yep, right down this hall. You've got both boarding passes on your phone, **haven't you**?",
      "ru": "Ага, прямо по этому коридору. У тебя же оба посадочных на телефоне, правда?"
     },
     {
      "who": "Zhenya",
      "en": "Relax, I saved them offline too. Oh — you didn't pack your power bank in the checked suitcase, **did you**?",
      "ru": "Расслабься, я их и офлайн сохранила. О — ты ведь не положил пауэрбанк в сданный багаж, правда?"
     },
     {
      "who": "Timur",
      "en": "No, I didn't! It's right here in my backpack. Wait… I'm being super organized today, **aren't I**?",
      "ru": "Нет, не положил! Он прямо здесь, в рюкзаке. Погоди… я сегодня суперсобранный, правда же?"
     },
     {
      "who": "Zhenya",
      "en": "Honestly, yes! Usually we're sprinting to the gate. Nobody likes running through an airport, **do they**?",
      "ru": "Честно, да! Обычно мы несёмся к выходу бегом. Никто не любит бегать по аэропорту, правда?"
     },
     {
      "who": "Timur",
      "en": "Definitely not. Hey, there's a coffee shop right next to B14, **isn't there**?",
      "ru": "Точно нет. Слушай, прямо рядом с B14 ведь есть кофейня, да?"
     },
     {
      "who": "Zhenya",
      "en": "Yeah, I can already smell the croissants. **Let's** grab two cappuccinos before boarding, **shall we**?",
      "ru": "Да, я уже чувствую запах круассанов. Давай возьмём два капучино до посадки, а?"
     },
     {
      "who": "Timur",
      "en": "Sounds amazing! Hold my jacket for a second, **will you**? I need to tie my shoe.",
      "ru": "Звучит потрясающе! Подержи мою куртку секунду, ладно? Мне нужно завязать шнурок."
     },
     {
      "who": "Zhenya",
      "en": "Sure. By the way, it won't be freezing in Milan this week, **will it**?",
      "ru": "Конечно. Кстати, в Милане на этой неделе ведь не будет ледяного холода, правда?"
     },
     {
      "who": "Timur",
      "en": "Nope, around twenty degrees and sunny. Best vacation ever, **isn't it**?",
      "ru": "Неа, около двадцати градусов и солнце. Лучший отпуск на свете, не так ли?"
     },
     {
      "who": "Zhenya",
      "en": "Ask me again once we actually land!",
      "ru": "Спроси меня ещё раз, когда мы реально приземлимся!"
     }
    ]
   },
   "monologue": {
    "intro": "Ведущий разговорного подкаста обращается к слушателям во вступлении к выпуску о привычках.",
    "en": "Let's be honest for a second — we all love buying shiny new planners in January, **don't we**? You write down ten ambitious goals, color-code your whole week, and feel unstoppable. Then February hits, and nobody even opens that notebook again, **do they**? It's funny how predictable we are, **isn't it**? Still, you've probably noticed that tiny habits actually stick much better than huge resolutions, **haven't you**? You can't magically transform your entire routine overnight, **can you**? So today, **let's** look at three realistic tricks that really work, **shall we**? Grab a cup of tea and settle in!",
    "ru": "Давайте на секунду будем честными — мы все обожаем покупать красивые новые ежедневники в январе, правда же? Ты записываешь десять амбициозных целей, раскрашиваешь цветами всю неделю и чувствуешь себя непобедимым. Потом наступает февраль, и никто даже не открывает этот блокнот снова, правда? Забавно, какие мы предсказуемые, не так ли? И всё же ты наверняка замечал, что крошечные привычки реально приживаются намного лучше, чем грандиозные обещания, да? Невозможно ведь волшебным образом перевернуть весь свой режим за одну ночь, верно? Так что сегодня давайте разберём три реалистичных приёма, которые действительно работают, хорошо? Заваривайте чай и устраивайтесь поудобнее!"
   }
  }
 },
 {
  "id": "b1-23",
  "level": "B1",
  "title": "Indirect Questions для вежливости: Could you tell me…, I wonder if…",
  "goal": "Задаю вежливые вопросы: Could you tell me…?",
  "match": [
   "Indirect Questions",
   "косвенные вопросы",
   "вежливые вопросы",
   "Could you tell me",
   "Do you know if",
   "I wonder if",
   "прямой порядок слов в вопросах",
   "Indirect Questions для вежливости: Could you tell me…, I wonder if…"
  ],
  "tags": [
   "questions",
   "indirect questions",
   "word order",
   "politeness"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь, что ты прилетел в Лондон или зашёл на встречу с новым клиентом и говоришь незнакомому человеку: *«Where is the subway?»* или *«How much does this cost?»*. Грамматически фраза правильная — но для носителя английского в устах взрослого человека такой прямой вопрос «в лоб» часто звучит резко, почти как допрос!"
   },
   {
    "type": "p",
    "text": "В англоязычной культуре вежливость — это не просто слово *please* в конце, а специальная «мягкая обёртка» в начале вопроса: **`Could you tell me…`**, **`Do you know…`**, **`I wonder…`**, **`Would you mind telling me…`**. Такие вопросы называются **Indirect Questions** (косвенные / вежливые вопросы). Но у этой вежливости есть **одно железное правило порядка слов**, на котором спотыкаются 9 из 10 изучающих на уровне B1!"
   },
   {
    "type": "h",
    "text": "Механика: правило «одного вопроса на предложение»"
   },
   {
    "type": "p",
    "text": "Запомни главный секрет, который сделает тему элементарной: **в одном предложении вопросительный порядок слов может быть ТОЛЬКО ОДИН РАЗ**!"
   },
   {
    "type": "p",
    "text": "Поскольку «вводная обёртка» (`Could you tell me…?` / `Do you know…?`) **уже** сделала предложение вопросом, вторая часть (сам вопрос внутри) **разворачивается обратно в прямой порядок утвердительного предложения**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`do / does / did` **ИСЧЕЗАЮТ** (а глагол забирает `-s` или прошедшую форму `-ed / V2` обратно себе!).",
      "bad": true
     },
     {
      "en": "`is / are / was / can / will / have` **ПЕРЕЕЗЖАЮТ ПОСЛЕ ПОДЛЕЖАЩЕГО**!",
      "bad": true
     }
    ]
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Вводная фраза",
       "вопросительное слово (или if / whether)",
       "ПОДЛЕЖАЩЕЕ",
       "ГЛАГОЛ"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Тип прямого вопроса",
     "Прямой вопрос (резко)",
     "Косвенный вопрос (вежливо и правильно ✅)"
    ],
    "rows": [
     [
      "**С глаголом `to be`**",
      "Where **is the station**?",
      "Could you tell me where **__the station is__**?"
     ],
     [
      "**Present Simple (`do/does`)**",
      "What time **does the shop close**?",
      "Do you know what time **__the shop closes__**?"
     ],
     [
      "**Past Simple (`did`)**",
      "Why **did he leave** early?",
      "I wonder why **__he left__** early."
     ],
     [
      "**С модальным / `will` / Perfect**",
      "When **will the train arrive**? <br> How long **have you lived** here?",
      "Can you tell me when **__the train will arrive__**? <br> May I ask how long **__you have lived__** here?"
     ],
     [
      "**Общий вопрос (Да/Нет)** → добавляем **`if`** или **`whether`**!",
      "**Is** this seat free? <br> **Does** this bus go to the airport?",
      "Excuse me, do you know **__if__** this seat **__is__** free? <br> Could you tell me **__whether__** this bus **__goes__** to the airport?"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Топ-7 вводных «обёрток» (от дружеских до деловых)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Do you know…`** (нейтрально, на каждый день): *Do you know where the nearest ATM is?*",
      "ru": "Вы не знаете, где ближайший банкомат?",
      "audio": "b1-23-01.mp3"
     },
     {
      "en": "**`Can / Could you tell me…`** (вежливо, универсально — `Could` чуть мягче): *Could you tell me how long the flight takes?*",
      "ru": "Не подскажете, сколько длится перелёт?",
      "audio": "b1-23-02.mp3"
     },
     {
      "en": "**`Do you have any idea…`** (живо, когда сам в растерянности): *Do you have any idea why the Wi-Fi isn't working?*",
      "ru": "Ты случайно не представляешь, почему не работает Wi-Fi?",
      "audio": "b1-23-03.mp3"
     },
     {
      "en": "**`I wonder… / I was wondering…`** (супервежливо, даже без знака вопроса в конце",
      "ru": "это **точка**!):",
      "audio": "b1-23-04.mp3"
     },
     {
      "en": "*I wonder if they accept Apple Pay here.*",
      "ru": "Интересно, принимают ли здесь Apple Pay.",
      "audio": "b1-23-05.mp3"
     },
     {
      "en": "*I was wondering if you could send me the contract today.*",
      "ru": "*Я хотел поинтересоваться, не могли бы вы прислать мне договор сегодня.* (Супервежливая деловая просьба!)",
      "audio": "b1-23-06.mp3"
     },
     {
      "en": "**`Would you mind telling me…`** (максимальная деликатность, например, про личное/деньги): *Would you mind telling me what your budget is?*",
      "ru": "Вы не возражаете, если я спрошу, какой у вас бюджет?",
      "audio": "b1-23-07.mp3"
     },
     {
      "en": "**`I'd like to know…`** (в письмах, поддержке, отелях — тоже **точка** в конце!): *I'd like to know whether breakfast is included.*",
      "ru": "Я хотел бы узнать, включён ли завтрак.",
      "audio": "b1-23-08.mp3"
     },
     {
      "en": "**`Do you happen to know…`** (очень британская и изящная фраза «Вы случайно не знаете…»): *Do you happen to know when the next ferry leaves?*",
      "ru": "Вы случайно не знаете, когда отходит следующий паром?",
      "audio": "b1-23-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Пунктуация в конце!**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если обёртка — **вопрос** (`Could you tell me…`, `Do you know…`, `Would you mind…`), в конце ставится **знак вопроса `?`**.",
     "Если обёртка — **утверждение** (`I wonder…`, `I'd like to know…`, `I have no idea…`), в конце ставится **точка `.`**!"
    ]
   },
   {
    "type": "h",
    "text": "Ещё живые примеры (проверь порядок слов в каждом!)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Excuse me, __could you tell me where__ __the baggage claim is__?",
      "ru": "Извините, не подскажете, где выдача багажа?",
      "audio": "b1-23-10.mp3"
     },
     {
      "en": "__Do you know if__ __we need__ a reservation for tonight?",
      "ru": "Ты знаешь, нужна ли нам бронь на сегодня?",
      "audio": "b1-23-11.mp3"
     },
     {
      "en": "__I wonder what__ __she decided__ to do about the job offer.",
      "ru": "Интересно, что она решила насчёт того оффера.",
      "audio": "b1-23-12.mp3"
     },
     {
      "en": "__Can you tell me how much__ __these headphones cost__?",
      "ru": "Подскажите, пожалуйста, сколько стоят эти наушники?",
      "audio": "b1-23-13.mp3"
     },
     {
      "en": "__I was wondering whether__ __you've had__ a chance to look at my email.",
      "ru": "Я хотел уточнить, была ли у вас возможность посмотреть моё письмо.",
      "audio": "b1-23-14.mp3"
     },
     {
      "en": "__Do you have any idea when__ __the meeting starts__?",
      "ru": "У тебя есть представление, во сколько начинается встреча?",
      "audio": "b1-23-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "p",
    "text": "В русском фраза *«Не подскажете, где находится метро?»* и прямой вопрос *«Где находится метро?»* имеют **одинаковый** порядок слов. А ещё в русском нет вспомогательных глаголов `do / does / did`. Поэтому русскоязычные автоматически вставляют прямой вопрос внутрь вежливого:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Could you tell me where **is** the exit?* → ✅ **Could you tell me where the exit is?**",
      "bad": true
     },
     {
      "en": "*Do you know what time **does** the movie start?* → ✅ **Do you know what time the movie starts?**",
      "bad": true
     },
     {
      "en": "*I wonder **did** she get my message.* → ✅ **I wonder if she got my message.**",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и живая речь"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`if` vs `whether`:** В обычной речи для вопросов Да/Нет они почти взаимозаменяемы (*Do you know if / whether it's open?*). Но **`whether`** чуть более формальное (идеально для деловых писем!) и **обязательно**, если сразу рядом стоит `or not`: *I'd like to know **whether or not** the fee is refundable.*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Особый случай — вопросы к подлежащему (`Who / What` + глагол):** Если прямой вопрос уже имеет прямой порядок слов (*Who left this bag here?* / *What happened?*), то в косвенном вопросе **ничего не меняется**: *Do you know **who left this bag here**?* ✅!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Could you tell me where is the nearest subway station?",
      "good": "**Could you tell me where the nearest subway station is?**",
      "why": "Главная ошибка B1: внутри косвенного вопроса глагол `is` обязан стоять **после** подлежащего!"
     },
     {
      "bad": "Do you know what time does the museum open?",
      "good": "**Do you know what time the museum opens?**",
      "why": "Вспомогательный глагол `does` исчезает, а окончание `-s` возвращается к глаголу `opens`."
     },
     {
      "bad": "I wonder did he enjoy the concert",
      "good": "**I wonder if he enjoyed the concert.**",
      "why": "Для вопросов Да/Нет нужен союз `if / whether`, а `did` исчезает, превращая `enjoy` в `enjoyed`!"
     },
     {
      "bad": "Can you tell me why were they late?",
      "good": "**Can you tell me why they were late?**",
      "why": "Прямой порядок слов: сначала подлежащее `they`, потом глагол `were`."
     },
     {
      "bad": "I wonder where is my phone?",
      "good": "**I wonder where my phone is.**",
      "why": "Сразу две правки: прямой порядок слов (`my phone is`) и **точка** в конце, потому что `I wonder` — это утверждение, а не вопрос!"
     },
     {
      "bad": "Do you know how much costs this jacket?",
      "good": "**Do you know how much this jacket costs?**",
      "why": "Нельзя калькировать русский порядок «сколько стоит эта куртка»: в английском строго `подлежащее (this jacket) + глагол (costs)`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-23-q01",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Could you tell me where does Kate work?",
     "Could you tell me where is Kate work?",
     "Could you tell me where Kate works?",
     "Could you tell me where works Kate?"
    ],
    "answer": 2,
    "prompt": "Переделай прямой вопрос *\"Where does Kate work?\"* в вежливый косвенный вопрос.",
    "explain": "В косвенном вопросе `does` убирается, порядок слов становится прямым, а к глаголу возвращается `-s` (`Kate works`)."
   },
   {
    "id": "b1-23-q02",
    "type": "fill",
    "tag": "questions",
    "options": [
     "does",
     "if",
     "what",
     "is"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Excuse me, do you know ___ this train stops at the central station?",
    "explain": "Это вопрос Да/Нет (*Does this train stop…?*), поэтому для склейки с `Do you know` нужен союз `if` (или `whether`)."
   },
   {
    "id": "b1-23-q03",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери вежливый вопрос: «Не подскажете, сколько стоит этот билет?»",
    "tiles": [
     "Could",
     "you",
     "tell me",
     "how much",
     "this ticket",
     "costs?",
     "does",
     "cost?"
    ],
    "extra": 2,
    "answer": "Could you tell me how much this ticket costs?",
    "explain": "Прямой порядок слов без `does` — `how much + подлежащее (this ticket) + глагол с -s (costs)`."
   },
   {
    "id": "b1-23-q04",
    "type": "type",
    "tag": "questions",
    "prompt": "Исправь предложение: «I was wondering where did you buy that awesome backpack.»",
    "answer": "I was wondering where you bought that awesome backpack.",
    "accept": [],
    "explain": "После `I was wondering` используется прямой порядок слов без `did` — `you bought`.",
    "wasFix": true
   },
   {
    "id": "b1-23-q05",
    "type": "type",
    "tag": "questions",
    "prompt": "Переделай в вежливый косвенный вопрос, начав с `Do you know`: *\"When will the package arrive?\"*",
    "answer": "Do you know when the package will arrive?",
    "accept": [],
    "explain": "Модальный/вспомогательный глагол `will` переезжает на место после подлежащего `the package`."
   },
   {
    "id": "b1-23-q06",
    "type": "listen",
    "tag": "questions",
    "options": [
     "Why you had to cut the face off the dummy?",
     "Why did you have to cut the face off the dummy?",
     "Why had you cut the face off the dummy?",
     "Did you tell me why you had to cut it?"
    ],
    "answer": 1,
    "audio": "Could you tell me why you had to cut the face off the dummy?",
    "prompt": "(цитата Дэвида Уоллеса из «Офиса»). Как выглядел бы этот же вопрос в **прямой** форме (без `Could you tell me`)?",
    "explain": "В прямом вопросе в Past Simple появляется вспомогательный глагол `did` и начальная форма `have`, а в косвенном они сворачиваются в `you had`."
   },
   {
    "id": "b1-23-q07",
    "type": "dialog",
    "tag": "questions",
    "options": [
     "what time does the gallery close",
     "what time closes the gallery",
     "what time the gallery closes",
     "if what time the gallery closes"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Tourist",
      "en": "Excuse me, do you happen to know ___?"
     },
     {
      "who": "Local",
      "en": "Yep, it's open until 9 p.m. on Fridays!"
     }
    ],
    "explain": "После `do you happen to know` нужен прямой порядок слов без `does` — `what time + the gallery + closes`."
   },
   {
    "id": "b1-23-q08",
    "type": "fill",
    "tag": "questions",
    "options": [
     "has my class gone?",
     "my class has gone",
     "did my class go",
     "is my class gone?"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате из «В поисках Немо» *\"I wonder where ___\"* какой порядок слов является грамматически верным?",
    "explain": "После утвердительной обёртки `I wonder` стоит прямой порядок слов (`my class has gone`) и точка в конце."
   },
   {
    "id": "b1-23-q09",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери предложение: «Я хотел бы узнать, включён ли завтрак».",
    "tiles": [
     "I'd like",
     "to know",
     "whether",
     "breakfast",
     "is",
     "included.",
     "does",
     "included?"
    ],
    "extra": 2,
    "answer": "I'd like to know whether breakfast is included.",
    "explain": "`I'd like to know` — утверждение (точка в конце), для вопроса Да/Нет берём `whether`, и глагол `is` идёт после подлежащего `breakfast`."
   },
   {
    "id": "b1-23-q10",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Could you tell me where are the restrooms?",
     "Do you have any idea why did she quit?",
     "Do you know who left this umbrella on the chair?",
     "I wonder if will it snow tomorrow?"
    ],
    "answer": 2,
    "prompt": "В каком косвенном вопросе **нет** ошибок?",
    "explain": "В вопросе к подлежащему (`Who left…?`) порядок слов уже прямой, поэтому `who left` остаётся без изменений; во всех остальных вариантах нарушен порядок слов."
   }
  ],
  "summary": {
   "text": "Чтобы звучать вежливо, оборачивай вопрос во вводную фразу (`Could you tell me…`, `Do you know…`, `I wonder…`) и **обязательно выпрямляй порядок слов внутри**: убирай `do/does/did` и ставь подлежащее **перед** глаголом (`where the exit is`, `what time it starts`). Для вопросов Да/Нет вставляй **`if`** или **`whether`**.",
   "example": {
    "en": "Could you tell me whether the pharmacy is still open and what time it closes?",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Could you tell me why you had to cut the face off the dummy?",
     "src": "Дэвид Уоллес, «Офис» (*The Office*, 2009, сезон 5, серия 13 *Stress Relief*)",
     "ru": "«Не могли бы вы объяснить мне, зачем вам понадобилось срезать лицо с манекена?»",
     "why": "образцовый косвенный вопрос `Could you tell me why + you had` — прямое `did you have` превратилось в утвердительное `you had` (прямой порядок слов!)."
    },
    {
     "en": "I wonder where my class has gone.",
     "src": "Мистер Скат (Mr. Ray), «В поисках Немо» (*Finding Nemo*, 2003)",
     "ru": "«Интересно, куда подевался мой класс».",
     "why": "`I wonder where + my class has gone` — вспомогательный глагол `has` переехал после подлежащего `my class`, а в конце предложения стоит точка, а не знак вопроса."
    }
   ],
   "dialogue": {
    "intro": "Ресепшен небольшого отеля в Эдинбурге. Артём только заселился и уточняет детали у администратора Клэр.",
    "lines": [
     {
      "who": "Artem",
      "en": "Hi! Excuse me, **could you tell me what time** breakfast **starts** tomorrow?",
      "ru": "Здравствуйте! Извините, не подскажете, во сколько завтра начинается завтрак?"
     },
     {
      "who": "Claire",
      "en": "Of course! Breakfast is served from 7:00 to 10:30 right downstairs.",
      "ru": "Конечно! Завтрак подают с 7:00 до 10:30 прямо на первом этаже."
     },
     {
      "who": "Artem",
      "en": "Awesome. Also, **do you know if** there **is** a good laundry place nearby?",
      "ru": "Супер. Ещё не знаете, есть ли поблизости хорошая прачечная?"
     },
     {
      "who": "Claire",
      "en": "Yes, there's one just two blocks down on the left — they do same-day service.",
      "ru": "Да, одна есть буквально через два квартала налево — они стирают в тот же день."
     },
     {
      "who": "Artem",
      "en": "Lifesaver! **I was wondering whether** I **could** leave my suitcase here after checkout on Thursday? My flight isn't until 8 p.m.",
      "ru": "Спасение! Я хотел поинтересоваться, мог бы я оставить здесь чемодан после выселения в четверг? Мой рейс только в 8 вечера."
     },
     {
      "who": "Claire",
      "en": "No problem at all, we have a free luggage room.",
      "ru": "Вообще без проблем, у нас есть бесплатная камера хранения."
     },
     {
      "who": "Artem",
      "en": "Amazing. Oh, **do you happen to know how long** it **takes** to get to the airport by tram?",
      "ru": "Потрясающе. О, вы случайно не знаете, сколько времени занимает дорога до аэропорта на трамвае?"
     },
     {
      "who": "Claire",
      "en": "Usually about thirty-five minutes, though it's smart to allow extra time during rush hour.",
      "ru": "Обычно около тридцати пяти минут, хотя в час пик разумно заложить запас."
     },
     {
      "who": "Artem",
      "en": "Got it. One last thing — **would you mind telling me what** the Wi-Fi password **is**? I can't find the card in my room.",
      "ru": "Понял. И последнее — не могли бы вы подсказать, какой пароль от Wi-Fi? Не могу найти карточку в номере."
     },
     {
      "who": "Claire",
      "en": "Not at all — let me write it down for you right now!",
      "ru": "Конечно — сейчас запишу его для вас!"
     }
    ]
   },
   "monologue": {
    "intro": "Вежливое деловое голосовое сообщение (или заготовка письма) рекрутеру после собеседования.",
    "en": "Hi Sarah, thanks again for such a great conversation yesterday! I really enjoyed learning more about the product team. **I was wondering if** you **could** let me know what the next steps in the interview process **are**. Also, **I'd like to know whether** the role **includes** a travel budget for industry conferences, since we didn't get a chance to cover that during our call. Oh, and **could you tell me roughly when** the team **expects** to make a final decision? No rush at all — **I just wanted to check if** you **need** any additional work samples from my side. Looking forward to hearing from you!",
    "ru": "Привет, Сара, ещё раз спасибо за такую классную беседу вчера! Мне было очень интересно узнать больше о продуктовой команде. Я хотел поинтересоваться, не могла бы ты подсказать, какие следующие шаги в процессе отбора. Также я бы хотел узнать, включает ли эта позиция бюджет на поездки на профильные конференции, так как мы не успели обсудить это на созвоне. О, и не подскажешь примерно, когда команда планирует принять финальное решение? Совсем не тороплю — просто хотел уточнить, нужны ли от меня какие-то дополнительные примеры работ. Буду рад обратной связи!"
   }
  }
 },
 {
  "id": "b1-24",
  "level": "B1",
  "title": "Усилители и следствие: so / such, too / enough + to, so…that, such a…that",
  "goal": "Усиливаю и показываю следствие: so, such, too, enough",
  "match": [
   "so и such",
   "too и enough",
   "so that и such a that",
   "усилители прилагательных",
   "достаточно и слишком",
   "such vs so",
   "Усилители и следствие: so / such, too / enough + to, so…that, such a…that"
  ],
  "tags": [
   "adjectives",
   "adverbs",
   "linking words",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Попробуй перевести на английский три обычные эмоциональные фразы:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "*«Это была такая классная поездка, что я не хотел уезжать!»*",
     "*«Кофе слишком горячий, чтобы его пить».*",
     "*«У нас недостаточно времени, чтобы успеть на этот поезд».*"
    ]
   },
   {
    "type": "p",
    "text": "По-русски везде работает одно универсальное слово **«такой»**, но в английском между **`so`** и **`such`** проходит чёткая граница — ровно одна лишняя или пропущенная буква `a` или слово `such` вместо `so`, и фраза сразу режет слух! А со словами **`too`** («слишком») и **`enough`** («достаточно») главная интрига — **место в предложении** (почему `old enough`, но `enough money`?). Разберём всю четвёрку системно, чтобы она работала на автомате."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: `so` vs `such` (и следствие с `that`)"
   },
   {
    "type": "p",
    "text": "Запомни простую проверку: **если в конце связки стоит существительное → включай `such`!** Если существительного нет (только прилагательное или наречие) → включай **`so`**!"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "so",
       "прилагательное / наречие (+ that",
       "следствие)"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "such",
       "(a/an)",
       "прилагательное",
       "существительное (+ that",
       "следствие)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Формула",
     "Когда использовать",
     "Примеры с переводом"
    ],
    "rows": [
     [
      "**`so` + прилаг. / наречие**",
      "Нет существительного!",
      "The movie was __so funny__! *(Фильм был таким смешным!)* <br> He spoke __so fast__ that I couldn't take notes. *(Он говорил так быстро, что я не успевал записывать.)*"
     ],
     [
      "**`such a / an` + прилаг. + исчисл. сущ. (ед. ч.)**",
      "Есть **одно** исчисляемое существительное — **НЕ забывай `a/an`**!",
      "It was __such a long__ flight that I slept for ten hours. *(Это был такой долгий перелёт, что я проспал десять часов.)* <br> She's __such an amazing__ cook! *(Она так потрясающе готовит!)*"
     ],
     [
      "**`such` + прилаг. + мн. ч. / неисчисл. сущ.**",
      "Множественное число или неисчисляемое — **БЕЗ `a/an`**!",
      "They're __such friendly people__! *(Они такие дружелюбные люди!)* <br> We had __such terrible weather__ that we stayed in the hotel. *(У нас была такая ужасная погода, что мы остались в отеле.)*"
     ],
     [
      "**Исключение со словами количества!**",
      "С **`much / many / few / little`** всегда **`so`**, даже перед существительным!",
      "There were __so many people__ at the concert! *(На концерте было так много людей!)* <br> We had __so little time__! *(У нас было так мало времени!)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Обрати внимание на `such a lot of`!** С `much / many` ставится `so` (*so many emails*), а вот с `a lot of` — **`such`**: *I have **such a lot of** work today!*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Учебник vs живая речь (пропуск `that`):** В связках `so … that` и `such … that` в устной речи носители очень часто **опускают `that`**: *It was **so** cold **(that)** my phone shut down!* Обе версии — и с `that`, и без него — абсолютно правильные!"
   },
   {
    "type": "h",
    "text": "Механика, часть 2: `too` vs `enough` (+ `for someone` + `to V`)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`too`** = «слишком» (всегда **негативный** оттенок: больше, чем нужно, поэтому **не получается**!). Не путай `too` с `very`! Сказать *This cake is too delicious* ❌ — ошибка (если только ты не шутишь); комплимент — *very / really / so delicious* ✅.",
      "audio": "b1-24-01.mp3"
     },
     {
      "en": "**`enough`** = «достаточно» (хватает для результата; с `not`",
      "ru": "не хватает).",
      "audio": "b1-24-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Посмотри на **позицию `enough`** — здесь скрыта самая частая ошибка уровня B1:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "too",
       "прилаг. / наречие",
       "(for someone)",
       "to",
       "V1"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "прилаг. / наречие",
       "ENOUGH",
       "(for someone)",
       "to",
       "V1"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "ENOUGH",
       "существительное",
       "(for someone)",
       "to",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Порядок слов",
     "Живые примеры"
    ],
    "rows": [
     [
      "**`too` + прилаг./наречие**",
      "`too` всегда **ПЕРЕД** словом",
      "These boots are __too tight to wear__. *(Эти ботинки слишком тесные, чтобы их носить.)* <br> That box is __too heavy for me to lift__. *(Эта коробка слишком тяжёлая, чтобы я её поднял.)*"
     ],
     [
      "**`too much / too many` + сущ.**",
      "`too much` (неисч.) / `too many` (исч. мн. ч.)",
      "You put __too much salt__ in the soup. <br> There are __too many tabs__ open on your screen!"
     ],
     [
      "**прилаг./наречие + `enough`**",
      "`enough` стоит **ПОСЛЕ** прилагательного/наречия!",
      "Is the water __warm enough to swim__? *(Вода достаточно тёплая, чтобы купаться?)* <br> He didn't run __fast enough to catch__ the bus. *(Он бежал недостаточно быстро, чтобы успеть на автобус.)*"
     ],
     [
      "**`enough` + существительное**",
      "`enough` стоит **ПЕРЕД** существительным!",
      "Do we have __enough chairs for everyone__? *(У нас хватит стульев на всех?)* <br> I didn't have __enough time to finish__ the last question. *(У меня не хватило времени, чтобы доделать последний вопрос.)*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Бонус-связка `for someone + to V` (перевод русского «чтобы я/он…»)"
   },
   {
    "type": "p",
    "text": "Посмотри, как красиво английский передаёт *«слишком сложно, чтобы я понял»* или *«достаточно просто, чтобы дети собрали»*:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The instructions were __too confusing for me to follow__.",
      "ru": "Инструкция была слишком запутанной, чтобы я смог по ней действовать.",
      "audio": "b1-24-03.mp3"
     },
     {
      "en": "Is the apartment __big enough for two people to work__ from home?",
      "ru": "Квартира достаточно большая, чтобы двое человек могли работать из дома?",
      "audio": "b1-24-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "⚠️ И заметь: в конце таких фраз **НЕ повторяется местоимение `it / them`**!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The tea is too hot to drink **it**.*",
      "bad": true
     },
     {
      "en": "*The tea is too hot to drink.*",
      "note": "Чай слишком горячий, чтобы его пить.",
      "good": true,
      "audio": "b1-24-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Такой вкусный»** по-русски и перед одиноким прилагательным, и перед существительным звучит одинаково («такой»). В английском строго: `so delicious` (нет сущ.) vs `such a delicious cake` (есть сущ.!).",
     "**«Достаточно умный»**: по-русски слово «достаточно» стоит **перед** прилагательным (*достаточно тёплый*). Поэтому русскоязычные поголовно говорят *enough warm* ❌ вместо **warm enough** ✅! Запомни правило-рифму: **сначала КАКОЙ, потом `enough` (`tall enough`), но сначала `enough`, потом ЧЕГО (`enough money`)**!",
     "**«Слишком… чтобы…»**: в русском после «слишком» нет `to`, а есть «чтобы». В английском после `too` и `enough` всегда идёт инфинитив с **`to`** (*too tired to drive*, а не *too tired for driving* ❌)."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She is a so talented designer!",
      "good": "**She is such a talented designer!**",
      "why": "Есть существительное (`designer`), значит нужно `such a`, а не `so`!"
     },
     {
      "bad": "It was such hot weather! / It was such a terrible weather!",
      "good": "**It was such terrible weather!**",
      "why": "`weather` (как и `advice, news, traffic, furniture`) — неисчисляемое существительное, поэтому артикль **`a`** перед ним запрещён!"
     },
     {
      "bad": "I'm not enough tall to reach the top shelf",
      "good": "**I'm not tall enough to reach the top shelf.**",
      "why": "`enough` всегда ставится **ПОСЛЕ** прилагательного или наречия (`tall enough`), а не перед ним!"
     },
     {
      "bad": "We don't have money enough to rent a car",
      "good": "**We don't have enough money to rent a car.**",
      "why": "А вот перед существительным (`money, time, chairs`) `enough` всегда стоит **ПЕРЕД** ним!"
     },
     {
      "bad": "There were such many people in the subway today",
      "good": "**There were so many people in the subway today.**",
      "why": "Со словами `much / many / few / little` всегда используется **`so`**, а не `such`!"
     },
     {
      "bad": "This coffee is too hot to drink it",
      "good": "**This coffee is too hot to drink.**",
      "why": "После `too … to V` или `enough … to V` лишнее местоимение `it / them` в конце не добавляется!"
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-24-q01",
    "type": "choice",
    "tag": "adjectives",
    "options": [
     "It was so boring movie that we left early",
     "It was such boring movie that we left early",
     "It was such a boring movie that we left early",
     "It was so a boring movie that we left early"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильное предложение.",
    "explain": "`movie` — исчисляемое существительное в единственном числе, поэтому нужна формула `such a + прилагательное + существительное`."
   },
   {
    "id": "b1-24-q02",
    "type": "fill",
    "tag": "adjectives",
    "options": [
     "too",
     "enough",
     "so",
     "such"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Is your suitcase light ___ to take as carry-on luggage?",
    "explain": "Только `enough` стоит **после** прилагательного (`light enough`) и образует связку с `to take`."
   },
   {
    "id": "b1-24-q03",
    "type": "build",
    "tag": "adjectives",
    "prompt": "Собери предложение: «У нас было так мало времени, что мы пропустили обед».",
    "tiles": [
     "We",
     "had",
     "so",
     "little",
     "time",
     "that",
     "we skipped lunch.",
     "such",
     "a"
    ],
    "extra": 2,
    "answer": "We had so little time that we skipped lunch.",
    "explain": "Со словами количества `much / many / few / little` всегда используется `so`, а не `such`."
   },
   {
    "id": "b1-24-q04",
    "type": "type",
    "tag": "adjectives",
    "prompt": "Исправь предложение: «This apartment isn't enough big for a family of four.»",
    "answer": "This apartment isn't big enough for a family of four.",
    "accept": [],
    "explain": "С прилагательными и наречиями слово `enough` всегда ставится **после** них (`big enough`).",
    "wasFix": true
   },
   {
    "id": "b1-24-q05",
    "type": "type",
    "tag": "adjectives",
    "prompt": "Переведи на английский: «Этот текст слишком сложный, чтобы я его понял».",
    "answer": "This text is too difficult for me to understand.",
    "accept": [
     "This text is too hard for me to understand.",
     "This text is too complicated for me to understand."
    ],
    "explain": "Конструкция `too + прилагательное + for me + to V` (и без лишнего `it` в конце!)."
   },
   {
    "id": "b1-24-q06",
    "type": "listen",
    "tag": "adjectives",
    "options": [
     "Потому что после `so` стоит существительное во множественном числе",
     "Потому что `fluffy` — это прилагательное без существительного после него",
     "Потому что в американском английском `such` не используют",
     "Потому что `fluffy` — неисчисляемое существительное"
    ],
    "answer": 1,
    "audio": "It's so fluffy, I'm gonna die!",
    "prompt": "(цитата Агнес из «Гадкого я»). Почему здесь использовано `so`, а не `such`?",
    "explain": "Перед одиноким прилагательным без существительного всегда ставится `so` (было бы `such a fluffy unicorn`)."
   },
   {
    "id": "b1-24-q07",
    "type": "dialog",
    "tag": "adjectives",
    "options": [
     "so",
     "such a",
     "such",
     "too"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Kate",
      "en": "Did you enjoy the beach yesterday?"
     },
     {
      "who": "Dan",
      "en": "Not really — we had ___ awful weather that we went back to the hotel after ten minutes."
     },
     {
      "who": "Kate",
      "en": "Ugh, what a shame!"
     }
    ],
    "explain": "`weather` — неисчисляемое существительное, поэтому с ним используется `such` **без** артикля `a`."
   },
   {
    "id": "b1-24-q08",
    "type": "fill",
    "tag": "adjectives",
    "options": [
     "beginning",
     "to begin",
     "for beginning",
     "begin"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "В цитате Йоды *\"He is too old. Yes, too old ___ the training\"* какая форма глагола стоит после `too + прилагательное`?",
    "explain": "Связка «слишком … чтобы сделать» всегда строится как `too + прилагательное + to + V1`."
   },
   {
    "id": "b1-24-q09",
    "type": "build",
    "tag": "adjectives",
    "prompt": "Собери предложение: «У меня недостаточно опыта, чтобы подаваться на эту должность».",
    "tiles": [
     "I",
     "don't have",
     "enough",
     "experience",
     "to apply",
     "for",
     "this role.",
     "experience enough",
     "too"
    ],
    "extra": 2,
    "answer": "I don't have enough experience to apply for this role.",
    "explain": "Перед существительным (`experience`) слово `enough` ставится **до** него (`enough experience + to V`)."
   },
   {
    "id": "b1-24-q10",
    "type": "choice",
    "tag": "adjectives",
    "options": [
     "The soup is too spicy to eat it",
     "They are so nice people!",
     "She didn't study enough hard to pass",
     "It was such a long day that I fell asleep at 9 p.m"
    ],
    "answer": 3,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`such a + прилаг. + исчисл. сущ. + that` безупречно; в (a) лишнее `it`, в (b) нужно `such nice people`, в (c) нужно `hard enough`."
   }
  ],
  "summary": {
   "text": "Выбирай **`so`** перед одиноким прилагательным/наречием (и с `much/many/few/little`), а **`such (a/an)`** — когда есть существительное (`so tired`, но `such a long day`, `such bad weather`). С **`enough`** помни порядок: **после** прилагательного (`warm enough`), но **перед** существительным (`enough time`), а в связках с `too` и `enough` не добавляй лишнее `it` в конце (`too hot to drink`).",
   "example": {
    "en": "The coffee was so hot that I had to wait — it wasn't cool enough to drink yet.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "It's so fluffy, I'm gonna die!",
     "src": "Агнес, «Гадкий я» (*Despicable Me*, 2010)",
     "ru": "«Он такой пушистый, я сейчас умру!»",
     "why": "`so fluffy` (`so + прилагательное` без существительного) + эмоциональное следствие с разговорным пропуском `that` (`so fluffy [that] I'm gonna die`)."
    },
    {
     "en": "He is too old. Yes, too old to begin the training.",
     "src": "Йода, «Звёздные войны. Эпизод V: Империя наносит ответный удар» (*Star Wars: Episode V – The Empire Strikes Back*, 1980)",
     "ru": "«Он слишком стар. Да, слишком стар, чтобы начинать обучение».",
     "why": "классическая формула `too + прилагательное + to + V1` (`too old to begin`) — переизбыток качества, который мешает действию."
    }
   ],
   "dialogue": {
    "intro": "Ира и Влад выходят из нового ресторана и обсуждают ужин.",
    "lines": [
     {
      "who": "Ira",
      "en": "Oh my gosh, that was **such a great** dinner! Honestly, the pasta was **so good that** I almost ordered a second plate.",
      "ru": "О боже, это был такой классный ужин! Честно, паста была настолько вкусной, что я чуть не заказала вторую тарелку."
     },
     {
      "who": "Vlad",
      "en": "Same! Though I ate **so much** tiramisu that I'm **too full to walk** home.",
      "ru": "Я тоже! Правда, я съел столько тирамису, что слишком объелся, чтобы идти домой пешком."
     },
     {
      "who": "Ira",
      "en": "Haha, fair! Still, it was **such a nice** surprise to find a place with reasonable prices in the city center.",
      "ru": "Ха-ха, понимаю! И всё же было таким приятным сюрпризом найти в центре место с адекватными ценами."
     },
     {
      "who": "Vlad",
      "en": "Right? Usually restaurants around here are **too expensive for us to visit** on a regular Tuesday.",
      "ru": "Правда? Обычно рестораны здесь слишком дорогие, чтобы ходить в них в обычный вторник."
     },
     {
      "who": "Ira",
      "en": "True, and our table was **quiet enough to actually hear** each other! I hate places where the music is **so loud that** you have to shout.",
      "ru": "Точно, и наш столик был достаточно тихим, чтобы реально слышать друг друга! Ненавижу места, где музыка настолько громкая, что приходится кричать."
     },
     {
      "who": "Vlad",
      "en": "Agreed. Wait — did we leave **enough of a tip**?",
      "ru": "Согласен. Погоди — мы оставили достаточно чаевых?"
     },
     {
      "who": "Ira",
      "en": "Definitely, 15%. Our waiter was **such a friendly guy** — he even gave us extra bread!",
      "ru": "Точно да, 15%. Наш официант был таким дружелюбным парнем — он даже принёс нам лишний хлеб!"
     },
     {
      "who": "Vlad",
      "en": "Okay, good. Now, is it **warm enough to sit** in the park for twenty minutes, or should we just call a taxi?",
      "ru": "Ладно, хорошо. А теперь: на улице достаточно тепло, чтобы посидеть в парке минут двадцать, или просто вызовем такси?"
     },
     {
      "who": "Ira",
      "en": "Look at that wind — it's definitely **too chilly for me to sit** outside. Taxi it is!",
      "ru": "Посмотри на этот ветер — для меня точно слишком прохладно, чтобы сидеть на улице. Значит, такси!"
     }
    ]
   },
   "monologue": {
    "intro": "Короткий рассказ друга о первой попытке собрать мебель самостоятельно.",
    "en": "Last Saturday I bought a new bookshelf online, and it looked **simple enough to assemble** in thirty minutes. Famous last words! First, the box was **so heavy that** I could barely drag it from the elevator into my hallway. Then I opened the manual and realized the diagrams were **too tiny for me to read** without zooming in on my phone camera. On top of that, I didn't have **enough space** on the floor to lay out all the wooden panels, and there were **so many tiny screws** that I dropped half of them under the sofa! It was **such a chaotic afternoon** that by 6 p.m. I ordered pizza and begged my neighbor for help. Still, it's standing straight now — mostly!",
    "ru": "В прошлую субботу я купил онлайн новый книжный шкаф, и он выглядел достаточно простым, чтобы собрать его за тридцать минут. Наивные слова! Во-первых, коробка была такой тяжёлой, что я еле дотащил её от лифта в коридор. Потом я открыл инструкцию и понял, что схемы слишком мелкие, чтобы я мог их разглядеть без зума на камере телефона. Вдобавок на полу не хватало места, чтобы разложить все деревянные панели, и там было столько крошечных винтиков, что половину я уронил под диван! Это был такой хаотичный день, что к шести вечера я заказал пиццу и стал умолять соседа о помощи. И всё же сейчас он стоит ровно — ну, почти!"
   }
  }
 },
 {
  "id": "b1-25",
  "level": "B1",
  "title": "Контраст и уступка: although, even though, though, however, despite, in spite of, whereas",
  "goal": "Противопоставляю: although, however, despite",
  "match": [
   "although и despite",
   "however",
   "in spite of",
   "even though",
   "whereas",
   "контраст и уступка",
   "хотя и несмотря на",
   "Контраст и уступка: although, even though, though, however, despite, in spite of, whereas"
  ],
  "tags": [
   "linking words",
   "conjunctions",
   "writing",
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Ты уже давно говоришь `but`. Это честное, рабочее слово, но если каждая вторая фраза начинается с `but`, речь звучит как у школьника на A2. На B1 от тебя ждут, что ты умеешь **сопоставлять**: «Хотя было дорого, оно того стоило», «Несмотря на дождь, мы пошли», «Я люблю кофе, а моя сестра — чай». Без этих связок не напишешь нормальный e-mail, отзыв, эссе на экзамене и даже сообщение в чате, где нужно мягко возразить."
   },
   {
    "type": "p",
    "text": "Главная сложность не в значении (все эти слова примерно значат «хотя / но / несмотря на»), а в **грамматике после них**. Одни слова требуют целого предложения с подлежащим и глаголом, другие — только существительного или `-ing`. Перепутаешь — и фраза ломается. Разберём по группам."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: связки + предложение (`although`, `even though`, `though`)"
   },
   {
    "type": "p",
    "text": "После этих трёх союзов идёт **полное предложение**: подлежащее + глагол."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Although / Even though / Though",
       "подлежащее",
       "глагол, главное предложение"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Главное предложение",
       "although / even though / though",
       "подлежащее",
       "глагол"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Союз",
     "Оттенок",
     "Пример с переводом"
    ],
    "rows": [
     [
      "**`although`**",
      "Нейтральное «хотя», подходит везде",
      "__Although__ the hotel was old, the rooms were very clean. *(Хотя отель был старым, номера были очень чистыми.)*"
     ],
     [
      "**`even though`**",
      "Сильнее: «хотя даже», подчёркивает неожиданность",
      "She went to work __even though__ she had a fever. *(Она пошла на работу, даже несмотря на то что у неё была температура.)*"
     ],
     [
      "**`though`**",
      "Разговорное «хотя»",
      "__Though__ I live near the sea, I rarely swim. *(Хотя я живу у моря, я редко купаюсь.)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Бонус-приём с `though` в конце фразы.** В устной речи `though` часто ставят **в самый конец** предложения, и тогда оно значит «впрочем / правда»: *The film was long. It was good, **though**.* — *Фильм был длинный. Хороший, правда.* Это одно из самых «носительских» словечек, которое сразу оживляет речь."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Запятая: если `although`-часть стоит **первой**, после неё ставь запятую. Если второй — запятая не обязательна."
   },
   {
    "type": "h",
    "text": "Механика, часть 2: предлоги + существительное или -ing (`despite`, `in spite of`)"
   },
   {
    "type": "p",
    "text": "А вот после `despite` и `in spite of` **не может стоять обычное предложение** с подлежащим и глаголом. Только существительное, местоимение или `-ing`."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Despite / In spite of",
       "существительное / -ing, главное предложение"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "Despite / In spite of",
       "the fact that",
       "подлежащее",
       "глагол (если очень нужно предложение)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Пример с переводом"
    ],
    "rows": [
     [
      "**`despite` + существительное**",
      "__Despite the rain__, we played the match. *(Несмотря на дождь, мы сыграли матч.)*"
     ],
     [
      "**`in spite of` + -ing**",
      "__In spite of feeling__ tired, he finished the report. *(Несмотря на усталость, он закончил отчёт.)*"
     ],
     [
      "**`despite the fact that` + предложение**",
      "__Despite the fact that__ it was expensive, we bought it. *(Несмотря на то что это было дорого, мы это купили.)*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Запомни разницу в форме: **`despite`** — одно слово и **без `of`**; **`in spite of`** — три слова и **обязательно с `of`**. Гибрид *despite of* — одна из самых частых ошибок на экзаменах."
   },
   {
    "type": "h",
    "text": "Механика, часть 3: `however` и `whereas`"
   },
   {
    "type": "p",
    "text": "**`However`** («однако») — это не союз, а **наречие-связка между двумя предложениями**. Оно обычно открывает **новое предложение** и отделяется запятой."
   },
   {
    "type": "p",
    "text": "==Предложение 1. However, предложение 2.=="
   },
   {
    "type": "p",
    "text": "==Предложение 1; however, предложение 2.=="
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The app is free. **However**, you have to watch ads.*",
      "ru": "Приложение бесплатное. Однако приходится смотреть рекламу.",
      "audio": "b1-25-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В середине: *The app, **however**, has one big problem.* — *Однако у приложения есть одна большая проблема.*"
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Нельзя склеивать два предложения запятой через `however`, как через `but`: ❌ *It was cheap, however it broke.* Нужно либо точка/точка с запятой, либо `but`."
   },
   {
    "type": "p",
    "text": "**`Whereas`** («тогда как, а») — нейтральное **сравнение двух фактов**, без идеи «вопреки». Отлично подходит для сравнения людей, стран, вариантов:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*My brother loves crowds, **whereas** I prefer quiet evenings.*",
      "ru": "Мой брат обожает шумные компании, а я предпочитаю тихие вечера.",
      "audio": "b1-25-02.mp3"
     },
     {
      "en": "*Tea has a little caffeine, **whereas** coffee has a lot.* — *В чае немного кофеина, тогда как в кофе",
      "ru": "много.*",
      "audio": "b1-25-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "`While` в той же роли — разговорный синоним: *I'm an early bird, **while** my roommate is a night owl.*"
   },
   {
    "type": "h",
    "text": "Шпаргалка-фильтр: что идёт после связки?"
   },
   {
    "type": "table",
    "head": [
     "После связки идёт…",
     "Связки"
    ],
    "rows": [
     [
      "**предложение** (подлежащее + глагол)",
      "`although`, `even though`, `though`, `whereas`, `while`"
     ],
     [
      "**существительное или -ing**",
      "`despite`, `in spite of`"
     ],
     [
      "**новое предложение после точки / точки с запятой**",
      "`however` (+ запятая)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Хотя… но…»**: по-русски мы спокойно говорим *«Хотя было поздно, **но** мы пошли»*. В английском **нельзя** ставить и `although`, и `but` в одной фразе — достаточно одного: ❌ *Although it was late, but we went.* → ✅ *Although it was late, we went.*",
     "**«Несмотря на то что»**: русскоязычные часто переводят дословно *despite that it was late*. Правильно — либо `although it was late`, либо `despite the fact that it was late`, либо короче `despite the late hour`.",
     "**«Однако»**: в русском «однако» легко встаёт в середину фразы через запятую. В английском `however` начинает новую мысль после точки или точки с запятой."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__Even though__ I set three alarms, I overslept.",
      "ru": "Хотя я поставил три будильника, я проспал.",
      "audio": "b1-25-04.mp3"
     },
     {
      "en": "__Despite__ his age, my grandfather uses TikTok every day.",
      "ru": "Несмотря на возраст, мой дедушка каждый день сидит в TikTok.",
      "audio": "b1-25-05.mp3"
     },
     {
      "en": "The course is short. __However__, it covers everything you need.",
      "ru": "Курс короткий. Однако он охватывает всё необходимое.",
      "audio": "b1-25-06.mp3"
     },
     {
      "en": "Online shopping is fast, __whereas__ going to the market is more fun. — *Покупки онлайн — быстро, а ходить на рынок",
      "ru": "веселее.*",
      "audio": "b1-25-07.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Although it was cold, but we went swimming",
      "good": "**Although it was cold, we went swimming.**",
      "why": "В одном предложении только одна связка контраста: либо `although`, либо `but`."
     },
     {
      "bad": "Despite of the traffic, we arrived on time",
      "good": "**Despite the traffic, we arrived on time.**",
      "why": "`despite` всегда без `of`; с `of` — только `in spite of`."
     },
     {
      "bad": "Despite it was late, they kept working",
      "good": "**Although it was late, they kept working.** / **Despite the late hour, they kept working.**",
      "why": "После `despite` не бывает подлежащего с глаголом."
     },
     {
      "bad": "The hotel was nice, however the food was terrible",
      "good": "**The hotel was nice. However, the food was terrible.**",
      "why": "`however` не склеивает предложения через запятую, как `but`."
     },
     {
      "bad": "In spite of I was tired, I helped him",
      "good": "**In spite of being tired, I helped him.**",
      "why": "После `in spite of` нужно `-ing` или существительное."
     },
     {
      "bad": "Even I was hungry, I didn't eat",
      "good": "**Even though I was hungry, I didn't eat.**",
      "why": "Одно `even` — это «даже», а «хотя даже» — только `even though`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-25-q01",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "Although the test was hard, but I passed it",
     "Although the test was hard, I passed it",
     "Despite the test was hard, I passed it",
     "In spite the test was hard, I passed it"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильное предложение.",
    "explain": "После `although` идёт предложение, и во второй части не нужно `but`; `despite` и `in spite of` не принимают подлежащее с глаголом."
   },
   {
    "id": "b1-25-q02",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "Although",
     "Even though",
     "Despite",
     "However"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ the bad weather, the concert started on time.",
    "explain": "После пропуска стоит только существительное (`the bad weather`), без глагола, поэтому нужен предлог `Despite`."
   },
   {
    "id": "b1-25-q03",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение: «Хотя он богат, он живёт в маленькой квартире».",
    "tiles": [
     "Although",
     "he's rich,",
     "he",
     "lives",
     "in a small flat.",
     "but",
     "despite"
    ],
    "extra": 2,
    "answer": "Although he's rich, he lives in a small flat.",
    "explain": "`although` + предложение, затем запятая и главная часть без `but`."
   },
   {
    "id": "b1-25-q04",
    "type": "type",
    "tag": "linking words",
    "prompt": "Исправь предложение: «Despite of the noise, I slept well.»",
    "answer": "Despite the noise, I slept well.",
    "accept": [
     "In spite of the noise, I slept well."
    ],
    "explain": "`despite` употребляется без `of`.",
    "wasFix": true
   },
   {
    "id": "b1-25-q05",
    "type": "type",
    "tag": "linking words",
    "prompt": "Переведи на английский: «Несмотря на усталость, она пошла на тренировку».",
    "answer": "Despite being tired, she went to the gym.",
    "accept": [
     "In spite of being tired, she went to training.",
     "Although she was tired, she went to the gym.",
     "Despite her tiredness, she went to the gym."
    ],
    "explain": "После `despite / in spite of` используем `-ing` (`being tired`) или существительное; с `although` нужно полное предложение."
   },
   {
    "id": "b1-25-q06",
    "type": "listen",
    "tag": "linking words",
    "options": [
     "Только существительное без глагола",
     "Полное предложение с подлежащим и глаголом (`the world is full…`)",
     "Глагол с окончанием `-ing`",
     "Слово `but`"
    ],
    "answer": 1,
    "audio": "Although the world is full of suffering, it is full also of the overcoming of it.",
    "prompt": "(Хелен Келлер). Что идёт сразу после `Although`?",
    "explain": "`although` — союз, после него всегда стоит полноценное предложение."
   },
   {
    "id": "b1-25-q07",
    "type": "dialog",
    "tag": "linking words",
    "options": [
     "Although",
     "Despite",
     "However",
     "Whereas"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Anna",
      "en": "How was your first week at the new job?"
     },
     {
      "who": "Den",
      "en": "Pretty good. The office is far from my home. ___, the team is really friendly."
     },
     {
      "who": "Anna",
      "en": "That's what matters most!"
     }
    ],
    "explain": "Связка начинает новое предложение после точки и стоит перед запятой — это работа для `However`."
   },
   {
    "id": "b1-25-q08",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "despite",
     "whereas",
     "in spite of",
     "however"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My sister is very organized, ___ I always lose my keys.",
    "explain": "Нейтральное сравнение двух людей внутри одного предложения передаётся через `whereas`."
   },
   {
    "id": "b1-25-q09",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение: «Несмотря на то что шёл дождь, мы пошли на пляж».",
    "tiles": [
     "Despite",
     "the fact",
     "that",
     "it was raining,",
     "we",
     "went to the beach.",
     "of",
     "but"
    ],
    "extra": 2,
    "answer": "Despite the fact that it was raining, we went to the beach.",
    "explain": "Если после `despite` нужно целое предложение, вставляем `the fact that`."
   },
   {
    "id": "b1-25-q10",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "In spite of I was late, nobody noticed",
     "The food was cheap, however it was delicious",
     "It was a long trip. It was fun, though",
     "Even I studied, I failed"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`though` в конце фразы значит «правда / впрочем»; в (a) после `in spite of` нужно `being late`, в (b) нужна точка перед `However`, в (d) нужно `Even though`."
   }
  ],
  "summary": {
   "text": "После **`although / even though / though / whereas`** ставь целое предложение (*Although it rained, we went*), после **`despite / in spite of`** — только существительное или `-ing` (*Despite the rain / In spite of being tired*), а **`However,`** открывает новое предложение после точки. Никогда не ставь `although` и `but` в одну фразу и не пиши `despite of`.",
   "example": {
    "en": "Although the flight was late, we made the meeting. The hotel was noisy, however — and despite that, I loved the trip.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Although the world is full of suffering, it is full also of the overcoming of it.",
     "src": "Хелен Келлер, эссе «Оптимизм» (*Optimism*, 1903)",
     "ru": "«Хотя мир полон страданий, он полон и их преодоления».",
     "why": "`Although + подлежащее + глагол`, затем запятая и главная часть. Никакого `but` во второй половине — английский не ставит две связки контраста одновременно."
    },
    {
     "en": "And though she be but little, she is fierce.",
     "src": "Елена, Уильям Шекспир, «Сон в летнюю ночь» (*A Midsummer Night's Dream*, ок. 1595), акт 3, сцена 2",
     "ru": "«Пусть она и маленькая, зато свирепая».",
     "why": "`though` + предложение в начале фразы. Форма `be` вместо `is` — старинный оборот шекспировских времён; сегодня сказали бы *though she is little*."
    }
   ],
   "dialogue": {
    "intro": "Лена и Тимур обсуждают, ехать ли им в отпуск в горы.",
    "lines": [
     {
      "who": "Lena",
      "en": "So, are we booking the mountain cabin or not? **Although** it's a bit far, the photos look amazing.",
      "ru": "Ну что, бронируем домик в горах или нет? Хотя это далековато, фото выглядят потрясающе."
     },
     {
      "who": "Timur",
      "en": "I know. **Even though** it's five hours by car, I think it's worth it.",
      "ru": "Знаю. Хотя это пять часов на машине, думаю, оно того стоит."
     },
     {
      "who": "Lena",
      "en": "The only problem is the weather. They say it'll rain all weekend.",
      "ru": "Единственная проблема — погода. Говорят, все выходные будет дождь."
     },
     {
      "who": "Timur",
      "en": "True. **However**, the cabin has a fireplace and a huge window. Rain could actually be cozy.",
      "ru": "Правда. Однако в домике есть камин и огромное окно. Дождь может быть даже уютным."
     },
     {
      "who": "Lena",
      "en": "Ha, fair point. **Despite** the rain, we could still do one short hike, right?",
      "ru": "Ха, справедливо. Несмотря на дождь, мы всё равно сможем сходить в один короткий поход, да?"
     },
     {
      "who": "Timur",
      "en": "Sure. **In spite of** being lazy, I'd love a walk in the forest.",
      "ru": "Конечно. Несмотря на мою лень, я бы с радостью погулял по лесу."
     },
     {
      "who": "Lena",
      "en": "And you know what? I love the mountains, **whereas** you always say you're a beach person.",
      "ru": "И знаешь что? Я люблю горы, а ты всегда говоришь, что ты человек пляжа."
     },
     {
      "who": "Timur",
      "en": "I am! It's cheaper than the beach, **though**. So the mountains win this time.",
      "ru": "Так и есть! Зато это дешевле, чем пляж. Так что на этот раз побеждают горы."
     },
     {
      "who": "Lena",
      "en": "Deal. I'm booking it right now.",
      "ru": "Договорились. Бронирую прямо сейчас."
     }
    ]
   },
   "monologue": {
    "intro": "Короткий отзыв о новом телефоне, который пользователь оставил в интернет-магазине.",
    "en": "I've had this phone for two months now, and I have mixed feelings. **Although** the camera is fantastic, the battery is a real disappointment. **Even though** I don't play games, it barely lasts until the evening. **Despite** the high price, the case feels a bit cheap and plastic. **However**, the screen is the best I've ever seen, and the phone is very fast. My old phone was heavy, **whereas** this one is incredibly light. So, would I recommend it? Yes, **though** only if you can charge it during the day. Four stars out of five.",
    "ru": "У меня этот телефон уже два месяца, и впечатления смешанные. Хотя камера фантастическая, батарея — настоящее разочарование. Хотя я не играю в игры, её едва хватает до вечера. Несмотря на высокую цену, корпус ощущается немного дешёвым и пластиковым. Однако экран — лучший из всех, что я видел, а сам телефон очень быстрый. Мой старый телефон был тяжёлым, а этот — невероятно лёгкий. Так посоветую ли я его? Да, правда, только если вы можете заряжать его днём. Четыре звезды из пяти."
   }
  }
 },
 {
  "id": "b1-26",
  "level": "B1",
  "title": "Причина, цель и результат: because / because of / due to, so that / in order to, so / therefore",
  "goal": "Объясняю причину, цель и результат",
  "match": [
   "because и because of",
   "due to",
   "so that",
   "in order to",
   "therefore",
   "причина и цель",
   "чтобы и потому что",
   "Причина, цель и результат: because / because of / due to, so that / in order to, so / therefore"
  ],
  "tags": [
   "linking words",
   "conjunctions",
   "infinitive",
   "writing"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Любой разговор держится на трёх вопросах: **почему?** (причина), **зачем?** (цель) и **и что из этого вышло?** (результат). «Я опоздал, потому что сломался автобус», «Я встал пораньше, чтобы успеть на поезд», «Было скользко, поэтому мы остались дома». На B1 тебе нужно не просто знать `because` и `so`, а уметь выбирать между `because` и `because of`, `to` и `so that`, `so` и `therefore` — в зависимости от того, что идёт дальше и насколько официально ты говоришь."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: причина — `because`, `because of`, `due to`, `since`, `as`"
   },
   {
    "type": "p",
    "text": "Здесь работает тот же фильтр, что и в прошлом уроке: **предложение или существительное?**"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "because / since / as",
       "подлежащее",
       "глагол"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "because of / due to",
       "существительное (или -ing)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Связка",
     "После неё",
     "Пример с переводом"
    ],
    "rows": [
     [
      "**`because`**",
      "предложение",
      "I stayed home __because I was sick__. *(Я остался дома, потому что заболел.)*"
     ],
     [
      "**`because of`**",
      "существительное",
      "I stayed home __because of the flu__. *(Я остался дома из-за гриппа.)*"
     ],
     [
      "**`due to`**",
      "существительное, официально",
      "The flight was cancelled __due to bad weather__. *(Рейс отменили из-за плохой погоды.)*"
     ],
     [
      "**`since` / `as`**",
      "предложение, причина «известна обоим»",
      "__Since you're here__, can you help me? *(Раз уж ты здесь, поможешь мне?)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`Since` и `as` любят начало фразы.** Они звучат как «раз уж / поскольку» и подают причину как очевидную: *__As it was late__, we took a taxi.* — *Поскольку было поздно, мы взяли такси.*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`Due to` — слово объявлений и писем.** Ты услышишь его в аэропорту, в метро, в рабочем e-mail: *Due to technical problems, the train is delayed.* В разговоре с другом проще `because of`."
   },
   {
    "type": "h",
    "text": "Механика, часть 2: цель — `to`, `in order to`, `so that`"
   },
   {
    "type": "p",
    "text": "Русское «чтобы» по-английски чаще всего — **просто `to` + глагол**. Да, так просто."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "to / in order to",
       "V1 (если подлежащее одно и то же)"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "so that",
       "подлежащее",
       "can / could / will / would",
       "V1 (если подлежащие разные или есть модальность)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Когда использовать",
     "Пример"
    ],
    "rows": [
     [
      "**`to + V1`**",
      "Обычная цель, разговор",
      "I went to the shop __to buy__ milk. *(Я пошёл в магазин, чтобы купить молоко.)*"
     ],
     [
      "**`in order to + V1`**",
      "То же, но официальнее",
      "__In order to apply__, fill in the form. *(Чтобы подать заявку, заполните форму.)*"
     ],
     [
      "**`in order not to` / `so as not to`**",
      "Отрицательная цель",
      "I left early __so as not to miss__ the bus. *(Я вышел пораньше, чтобы не опоздать на автобус.)*"
     ],
     [
      "**`so that + can/could`**",
      "Цель с другим подлежащим или «чтобы смочь»",
      "I'll send you the link __so that you can__ join. *(Я пришлю тебе ссылку, чтобы ты мог подключиться.)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Никогда `for + глагол` для цели!** ❌ *I came here for study English.* ✅ *I came here **to study** English.* Предлог `for` ставится только перед **существительным**: *I came here **for** the course.*"
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**«Чтобы не…»** звучит естественнее всего как `so as not to + V1`, `in order not to + V1` или `so that … won't / wouldn't`: *Write it down **so that** you **won't** forget.* — *Запиши, чтобы не забыть.* Одинокое `not to` в такой роли звучит неуклюже."
   },
   {
    "type": "h",
    "text": "Механика, часть 3: результат — `so`, `therefore`, `as a result`"
   },
   {
    "type": "p",
    "text": "==Причина, so результат. (разговор)=="
   },
   {
    "type": "p",
    "text": "==Причина. Therefore, / As a result, результат. (письмо, официально)=="
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It was raining, **so** we stayed in.*",
      "ru": "Шёл дождь, поэтому мы остались дома.",
      "audio": "b1-26-01.mp3"
     },
     {
      "en": "*Sales fell by 20%. **Therefore**, the company closed two shops.*",
      "ru": "Продажи упали на 20%. Поэтому компания закрыла два магазина.",
      "audio": "b1-26-02.mp3"
     },
     {
      "en": "*There was a huge traffic jam. **As a result**, half the team was late.*",
      "ru": "Была огромная пробка. В итоге половина команды опоздала.",
      "audio": "b1-26-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "`Therefore` и `as a result` ведут себя как `however`: начинают новое предложение и отделяются запятой."
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Из-за того что»** → `because` + предложение; **«из-за»** + существительное → `because of`. Русские «из-за» и «потому что» звучат по-разному, и в английском тоже — просто граница проходит по **наличию глагола**.",
     "**«Чтобы»** в русском одно на все случаи. В английском 90% случаев — это **`to`**, а `so that` нужен, когда меняется подлежащее: *Я говорю медленно, чтобы **ты** понял* → *I speak slowly **so that you** understand / can understand.*",
     "**«Поэтому»** в начале нового предложения в письме лучше передавать через `Therefore,` или `That's why`, а не через одинокое `So` — оно звучит разговорно."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm learning English __to get__ a better job.",
      "ru": "Я учу английский, чтобы получить работу получше.",
      "audio": "b1-26-04.mp3"
     },
     {
      "en": "She whispered __so that__ the baby __wouldn't__ wake up.",
      "ru": "Она говорила шёпотом, чтобы ребёнок не проснулся.",
      "audio": "b1-26-05.mp3"
     },
     {
      "en": "The match was cancelled __because of__ the storm.",
      "ru": "Матч отменили из-за шторма.",
      "audio": "b1-26-06.mp3"
     },
     {
      "en": "I forgot my password, __so__ I had to reset it.",
      "ru": "Я забыл пароль, поэтому пришлось его сбросить.",
      "audio": "b1-26-07.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I was late because the traffic",
      "good": "**I was late because of the traffic.**",
      "why": "Перед существительным без глагола нужно `because of`."
     },
     {
      "bad": "I was late because of I missed the bus",
      "good": "**I was late because I missed the bus.**",
      "why": "Перед предложением — просто `because`."
     },
     {
      "bad": "I went to London for learn English",
      "good": "**I went to London to learn English.**",
      "why": "Цель с глаголом — это `to + V1`, а не `for`."
     },
     {
      "bad": "I'll explain again so that you understand can",
      "good": "**I'll explain again so that you can understand.**",
      "why": "После `so that` нормальный порядок слов: подлежащее + `can` + V1."
     },
     {
      "bad": "It was expensive, therefore we didn't buy it",
      "good": "**It was expensive. Therefore, we didn't buy it.** / **It was expensive, so we didn't buy it.**",
      "why": "`therefore` не склеивает два предложения запятой; в разговоре проще `so`."
     },
     {
      "bad": "The train is late due to it is snowing",
      "good": "**The train is late due to the snow.** / **The train is late because it is snowing.**",
      "why": "`due to` требует существительного."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-26-q01",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "We cancelled the picnic because the rain",
     "We cancelled the picnic because of it was raining",
     "We cancelled the picnic because of the rain",
     "We cancelled the picnic due to it rained"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильное предложение.",
    "explain": "Перед существительным (`the rain`) нужно `because of`; `because` требует предложения, а `due to` — существительного."
   },
   {
    "id": "b1-26-q02",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "for",
     "to",
     "so that",
     "because"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'm saving money ___ buy a new laptop.",
    "explain": "Цель с тем же подлежащим (я коплю — я куплю) передаётся через `to + V1`."
   },
   {
    "id": "b1-26-q03",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение: «Я говорю медленно, чтобы ты мог всё понять».",
    "tiles": [
     "I'm",
     "speaking slowly",
     "so that",
     "you",
     "can",
     "understand everything.",
     "for",
     "to"
    ],
    "extra": 2,
    "answer": "I'm speaking slowly so that you can understand everything.",
    "explain": "Подлежащие разные (я говорю — ты понимаешь), поэтому нужно `so that + you + can + V1`."
   },
   {
    "id": "b1-26-q04",
    "type": "type",
    "tag": "linking words",
    "prompt": "Исправь предложение: «She called me for ask about the party.»",
    "answer": "She called me to ask about the party.",
    "accept": [],
    "explain": "Цель, выраженная глаголом, — это `to + V1`; `for` ставится только перед существительным.",
    "wasFix": true
   },
   {
    "id": "b1-26-q05",
    "type": "type",
    "tag": "linking words",
    "prompt": "Переведи на английский: «Рейс задержали из-за тумана».",
    "answer": "The flight was delayed because of the fog.",
    "accept": [
     "The flight was delayed due to fog.",
     "The flight was delayed due to the fog.",
     "The flight was delayed because of fog."
    ],
    "explain": "Перед существительным (`fog`) нужно `because of` или официальное `due to`."
   },
   {
    "id": "b1-26-q06",
    "type": "listen",
    "tag": "linking words",
    "options": [
     "Вводит цель: «чтобы»",
     "Вводит причину: «потому что»",
     "Вводит вывод или результат: «следовательно»",
     "Вводит контраст: «однако»"
    ],
    "answer": 2,
    "audio": "I think, therefore I am.",
    "prompt": "Какую роль играет слово `therefore`?",
    "explain": "`therefore` — книжная связка результата: из того, что я мыслю, следует, что я существую."
   },
   {
    "id": "b1-26-q07",
    "type": "dialog",
    "tag": "linking words",
    "options": [
     "Because of",
     "Because",
     "Due to",
     "So that"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Olya",
      "en": "Why are you wearing two jackets?"
     },
     {
      "who": "Nick",
      "en": "___ it's minus twenty outside and my car heater is broken!"
     },
     {
      "who": "Olya",
      "en": "Fair enough."
     }
    ],
    "explain": "Дальше идёт полное предложение (`it's minus twenty`), поэтому нужно `Because`, а не `Because of`."
   },
   {
    "id": "b1-26-q08",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "Because",
     "Although",
     "Therefore",
     "Due to"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The shop was closed. ___, we ordered everything online.",
    "explain": "Связка открывает новое предложение после точки, стоит перед запятой и вводит результат — это `Therefore`."
   },
   {
    "id": "b1-26-q09",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери предложение: «Я поставил будильник, чтобы не проспать».",
    "tiles": [
     "I",
     "set an alarm",
     "so as",
     "not",
     "to oversleep.",
     "for",
     "don't"
    ],
    "extra": 2,
    "answer": "I set an alarm so as not to oversleep.",
    "explain": "Отрицательная цель «чтобы не» — это `so as not to + V1` (или `in order not to + V1`)."
   },
   {
    "id": "b1-26-q10",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "I went to the bank for get some cash",
     "Since it's your birthday, dinner is on me",
     "He's tired because of he worked all night",
     "It was late, therefore we left"
    ],
    "answer": 1,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`Since` + предложение = «раз уж»; в (a) нужно `to get`, в (c) нужно `because he worked`, в (d) нужна точка перед `Therefore` или `so`."
   }
  ],
  "summary": {
   "text": "**Причина:** `because / since / as` + предложение, но `because of / due to` + существительное. **Цель:** `to + V1` (официально `in order to`), а если подлежащие разные или нужно «смочь» — `so that + subject + can/could`; **никогда `for + глагол`**. **Результат:** в разговоре `so`, в письме `Therefore,` / `As a result,` после точки.",
   "example": {
    "en": "Because of the storm, the trains stopped, so I booked a hotel to stay near the station.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Because he's the hero Gotham deserves, but not the one it needs right now.",
     "src": "Комиссар Гордон, «Тёмный рыцарь» (*The Dark Knight*, 2008)",
     "ru": "«Потому что он тот герой, которого заслуживает Готэм, но не тот, который нужен ему сейчас».",
     "why": "ответ на вопрос «Why?» начинается с `Because` + полное предложение (`he's the hero…`). В живой речи ответ на «почему» часто начинают прямо с `Because`, без главной части."
    },
    {
     "en": "I think, therefore I am.",
     "src": "Рене Декарт, «Рассуждение о методе» (1637; самый известный английский перевод фразы *Cogito, ergo sum*)",
     "ru": "«Я мыслю, следовательно, я существую».",
     "why": "`therefore` — книжное «следовательно / поэтому»: из причины (`I think`) делается вывод (`I am`)."
    }
   ],
   "dialogue": {
    "intro": "Кира звонит другу Марку, который пропустил встречу.",
    "lines": [
     {
      "who": "Kira",
      "en": "Hey, where were you yesterday? We waited for you for half an hour!",
      "ru": "Привет, где ты был вчера? Мы ждали тебя полчаса!"
     },
     {
      "who": "Mark",
      "en": "I'm so sorry. I couldn't come **because** my car broke down on the highway.",
      "ru": "Мне так жаль. Я не смог приехать, потому что у меня сломалась машина на трассе."
     },
     {
      "who": "Kira",
      "en": "Oh no! Why didn't you text us?",
      "ru": "Ох! А почему ты нам не написал?"
     },
     {
      "who": "Mark",
      "en": "My phone died **because of** the cold. I had to walk to a gas station **to call** a tow truck.",
      "ru": "Телефон сел из-за холода. Мне пришлось идти пешком до заправки, чтобы вызвать эвакуатор."
     },
     {
      "who": "Kira",
      "en": "That sounds awful. Is the car OK now?",
      "ru": "Звучит ужасно. Машина теперь в порядке?"
     },
     {
      "who": "Mark",
      "en": "Not really. The repair will take a week **due to** some missing parts.",
      "ru": "Не совсем. Ремонт займёт неделю из-за каких-то недостающих деталей."
     },
     {
      "who": "Kira",
      "en": "Hmm. **Since** you don't have a car now, I can pick you up on Friday **so that** you **can** come to the party.",
      "ru": "Хм. Раз у тебя сейчас нет машины, я могу забрать тебя в пятницу, чтобы ты смог прийти на вечеринку."
     },
     {
      "who": "Mark",
      "en": "That would be amazing, thanks! I'll leave the house early **so as not to** keep you waiting.",
      "ru": "Было бы здорово, спасибо! Я выйду из дома пораньше, чтобы не заставлять тебя ждать."
     },
     {
      "who": "Kira",
      "en": "Perfect. And charge your phone, **so** we don't lose you again!",
      "ru": "Отлично. И заряди телефон, чтобы мы тебя снова не потеряли!"
     }
    ]
   },
   "monologue": {
    "intro": "Студентка рассказывает в видео, почему переехала в другой город.",
    "en": "People often ask me why I moved to Kazan. Well, I moved here mainly **because of** the university. I wanted **to study** design, and this city has one of the best programs. **Since** rent is cheaper here than in Moscow, I could afford a room close to the campus. I also took a part-time job at a café **in order to** pay for my art supplies. The first months were hard **because** I didn't know anybody. **As a result**, I joined a climbing club **so that** I **could** meet new people. And it worked! Now I have friends, a job and a degree on the way, **so** I don't regret the move at all.",
    "ru": "Меня часто спрашивают, почему я переехала в Казань. Ну, я переехала сюда в основном из-за университета. Я хотела учиться на дизайнера, а здесь одна из лучших программ. Поскольку аренда здесь дешевле, чем в Москве, я смогла позволить себе комнату рядом с кампусом. Ещё я устроилась на подработку в кафе, чтобы платить за материалы для рисования. Первые месяцы были тяжёлыми, потому что я никого не знала. В итоге я записалась в клуб скалолазания, чтобы познакомиться с новыми людьми. И это сработало! Теперь у меня есть друзья, работа и будущий диплом, так что я совсем не жалею о переезде."
   }
  }
 },
 {
  "id": "b1-27",
  "level": "B1",
  "title": "Quantifiers и детерминативы: both, either, neither (+ парные союзы), each/every, all/whole, none of",
  "goal": "Использую both, either, neither, each, every, none of",
  "match": [
   "both и either",
   "neither nor",
   "each и every",
   "all и whole",
   "none of",
   "оба и ни один",
   "каждый и весь",
   "Quantifiers и детерминативы: both, either, neither (+ парные союзы), each/every, all/whole, none of"
  ],
  "tags": [
   "quantifiers",
   "determiners",
   "conjunctions",
   "negation"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "«Оба варианта подходят», «Ни один из них не ответил», «Каждый студент получил сертификат», «Я проспал весь день». Эти маленькие слова встречаются в каждом втором предложении, а русскоязычные стабильно спотыкаются на них по двум причинам: **лишнее отрицание** (*neither … not*) и **неверное число глагола** (*every students*, *each of them are*). Разложим их по полочкам: сначала «два предмета», потом «много предметов», потом «целое»."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: про ДВА предмета — `both`, `either`, `neither`"
   },
   {
    "type": "table",
    "head": [
     "Слово",
     "Значение",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "**`both`**",
      "оба",
      "`both` + мн. ч. / `both of` + the/my/them",
      "__Both__ restaurants are good. / __Both of them__ are good. *(Оба ресторана хорошие. / Оба хорошие.)*"
     ],
     [
      "**`either`**",
      "любой из двух / один из двух",
      "`either` + ед. ч.",
      "You can sit in __either__ chair. *(Можешь сесть на любой из двух стульев.)*"
     ],
     [
      "**`neither`**",
      "ни тот, ни другой",
      "`neither` + ед. ч., **глагол утвердительный**",
      "__Neither__ answer is correct. *(Ни один из двух ответов не верен.)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Главный капкан — `neither` уже содержит отрицание!** Не добавляй `not`: ❌ *Neither of them didn't come.* → ✅ *Neither of them came.*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`either` в отрицании.** «Ни тот, ни другой» можно сказать двумя способами: *I don't like **either** of them* = *I like **neither** of them*. Первый вариант разговорнее."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`either` в конце фразы = «тоже не».** *I don't eat meat. — I don't **either**.* (Сравни: в утверждении — `too`: *I eat fish. — Me **too**.*)"
   },
   {
    "type": "h",
    "text": "Механика, часть 2: парные союзы"
   },
   {
    "type": "p",
    "text": "==both A and B — и А, и Б=="
   },
   {
    "type": "p",
    "text": "==either A or B — или А, или Б=="
   },
   {
    "type": "p",
    "text": "==neither A nor B — ни А, ни Б (глагол утвердительный!)=="
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She speaks **both** French **and** Spanish.*",
      "ru": "Она говорит и по-французски, и по-испански.",
      "audio": "b1-27-01.mp3"
     },
     {
      "en": "*We can **either** stay home **or** go to the cinema.*",
      "ru": "Мы можем или остаться дома, или пойти в кино.",
      "audio": "b1-27-02.mp3"
     },
     {
      "en": "*I have **neither** time **nor** money for that.*",
      "ru": "У меня нет ни времени, ни денег на это.",
      "audio": "b1-27-03.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "С `neither … nor` русскоязычные почти всегда ставят двойное отрицание, потому что в русском «**ни** времени, **ни** денег у меня **нет**». В английском отрицание одно — само `neither/nor`."
   },
   {
    "type": "h",
    "text": "Механика, часть 3: про МНОГО предметов — `each`, `every`, `all`, `none of`"
   },
   {
    "type": "table",
    "head": [
     "Слово",
     "Оттенок",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "**`every`**",
      "каждый — как часть группы, «все без исключения»",
      "`every` + ед. ч. + глагол ед. ч.",
      "__Every student has__ a laptop. *(У каждого студента есть ноутбук.)*"
     ],
     [
      "**`each`**",
      "каждый — по отдельности, по одному (можно и про двоих)",
      "`each` + ед. ч. / `each of` + мн. ч. + глагол ед. ч.",
      "__Each of the rooms has__ a balcony. *(В каждой из комнат есть балкон.)*"
     ],
     [
      "**`all`**",
      "все",
      "`all` + мн. ч. / `all (of) the` + сущ.",
      "__All (of) the tickets__ are sold. *(Все билеты проданы.)*"
     ],
     [
      "**`none of`**",
      "ни один из, никто из",
      "`none of` + мн. ч. / неисч., глагол утвердительный",
      "__None of my friends__ knew the answer. *(Никто из моих друзей не знал ответа.)*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`every` никогда не стоит перед `of`.** Нельзя *every of us*, нужно **`every one of us`** или **`each of us`**."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**`each` vs `every` на практике.** С `every` смотришь на всю группу сразу (*every day*, *every time*), с `each` — на каждого по отдельности (*The teacher spoke to **each** student*). Для двух предметов подходит только `each`: *She had a ring on **each** hand.*"
   },
   {
    "type": "h",
    "text": "Механика, часть 4: `all` vs `whole`"
   },
   {
    "type": "p",
    "text": "Обе значат «весь», но порядок разный:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "all",
       "(the/my)",
       "сущ.: all day, all the money, all my life"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "the/my",
       "whole",
       "исчисл. сущ. ед. ч.: the whole day, my whole life"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I worked **all day**.* = *I worked **the whole day**.*",
      "ru": "Я работал весь день.",
      "audio": "b1-27-04.mp3"
     },
     {
      "en": "*She ate **the whole pizza**!*",
      "ru": "Она съела всю пиццу целиком!",
      "audio": "b1-27-05.mp3"
     },
     {
      "en": "⚠️ `whole` не используется с неисчисляемыми: ❌ *the whole money* → ✅ *all the money*.",
      "audio": "b1-27-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Ни один из нас не…»** → `None of us` / `Neither of us` + **утвердительный** глагол. Русское двойное отрицание здесь не работает.",
     "**«Каждый»** в русском одно слово; в английском выбирай: группа целиком → `every`, по одному → `each`, двое → только `each`.",
     "**«Оба не пришли»** → не *Both didn't come* (звучит двусмысленно), а **`Neither of them came`**."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__Both__ my parents work from home.",
      "ru": "Оба моих родителя работают из дома.",
      "audio": "b1-27-07.mp3"
     },
     {
      "en": "You can pay __either__ by card __or__ in cash.",
      "ru": "Можно заплатить или картой, или наличными.",
      "audio": "b1-27-08.mp3"
     },
     {
      "en": "__Neither__ Tom __nor__ Kate answered my message.",
      "ru": "Ни Том, ни Кейт не ответили на моё сообщение.",
      "audio": "b1-27-09.mp3"
     },
     {
      "en": "__Each__ participant gets a free T-shirt.",
      "ru": "Каждый участник получает бесплатную футболку.",
      "audio": "b1-27-10.mp3"
     },
     {
      "en": "I spent __the whole weekend__ cleaning.",
      "ru": "Я провёл все выходные за уборкой.",
      "audio": "b1-27-11.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Neither of my brothers doesn't smoke",
      "good": "**Neither of my brothers smokes.**",
      "why": "`neither` уже отрицание, второе не нужно."
     },
     {
      "bad": "*I have neither time nor money not.* / *I don't have neither time nor money.*",
      "good": "**I have neither time nor money.** / **I don't have either time or money.**",
      "why": "В паре `neither … nor` глагол утвердительный."
     },
     {
      "bad": "Every students have a locker",
      "good": "**Every student has a locker.**",
      "why": "После `every` единственное число существительного и глагола."
     },
     {
      "bad": "Every of us knows the rules",
      "good": "**Each of us knows the rules.** / **Every one of us knows the rules.**",
      "why": "`every` не стоит перед `of`."
     },
     {
      "bad": "I spent the whole money on clothes",
      "good": "**I spent all the money on clothes.**",
      "why": "`whole` не сочетается с неисчисляемыми существительными."
     },
     {
      "bad": "Both of them didn't come",
      "good": "**Neither of them came.**",
      "why": "Так звучит естественно и однозначно."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-27-q01",
    "type": "choice",
    "tag": "quantifiers",
    "options": [
     "Neither of the answers aren't correct",
     "Neither of the answers is correct",
     "Neither of the answers isn't correct",
     "Neither the answers is correct"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильное предложение.",
    "explain": "`neither` уже содержит отрицание, поэтому глагол утвердительный; в формальной речи с `neither of` чаще ставят глагол в единственном числе."
   },
   {
    "id": "b1-27-q02",
    "type": "fill",
    "tag": "quantifiers",
    "options": [
     "All",
     "Every",
     "Both",
     "None"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ room in the hotel has free Wi-Fi.",
    "explain": "Существительное `room` стоит в единственном числе без артикля, а глагол — `has`: это работа для `every`."
   },
   {
    "id": "b1-27-q03",
    "type": "build",
    "tag": "quantifiers",
    "prompt": "Собери предложение: «Ни Анна, ни Пётр не знали адреса».",
    "tiles": [
     "Neither",
     "Anna",
     "nor",
     "Petr",
     "knew the address.",
     "didn't",
     "or"
    ],
    "extra": 2,
    "answer": "Neither Anna nor Petr knew the address.",
    "explain": "Пара `neither … nor` + утвердительный глагол (`knew`), без `didn't`."
   },
   {
    "id": "b1-27-q04",
    "type": "type",
    "tag": "quantifiers",
    "prompt": "Исправь предложение: «Every of the players got a medal.»",
    "answer": "Each of the players got a medal.",
    "accept": [
     "Every one of the players got a medal."
    ],
    "explain": "`every` нельзя ставить перед `of`; нужно `each of` или `every one of`.",
    "wasFix": true
   },
   {
    "id": "b1-27-q05",
    "type": "type",
    "tag": "quantifiers",
    "prompt": "Переведи на английский: «Я провёл весь день в библиотеке».",
    "answer": "I spent the whole day in the library.",
    "accept": [
     "I spent all day in the library.",
     "I spent the whole day at the library."
    ],
    "explain": "«весь день» — это `the whole day` или `all day` (без артикля после `all`)."
   },
   {
    "id": "b1-27-q06",
    "type": "listen",
    "tag": "quantifiers",
    "options": [
     "Потому что `man` — неисчисляемое существительное",
     "Потому что после `every` существительное и глагол стоят в единственном числе",
     "Потому что это прошедшее время",
     "Потому что `every` всегда требует отрицания"
    ],
    "answer": 1,
    "audio": "Every man dies, not every man really lives.",
    "prompt": "(Уильям Уоллес). Почему после `every man` стоит `dies`, а не `die`?",
    "explain": "`every` + существительное в единственном числе, значит и глагол согласуется с ним: `dies`, `lives`."
   },
   {
    "id": "b1-27-q07",
    "type": "dialog",
    "tag": "quantifiers",
    "options": [
     "Both",
     "Neither",
     "Either",
     "All"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Lisa",
      "en": "Tea or coffee?"
     },
     {
      "who": "Oleg",
      "en": "___ is fine, I'm not fussy."
     },
     {
      "who": "Lisa",
      "en": "OK, I'll make coffee then."
     }
    ],
    "explain": "«любой из двух вариантов» — это `either`; `neither` значило бы «ни то, ни другое»."
   },
   {
    "id": "b1-27-q08",
    "type": "fill",
    "tag": "quantifiers",
    "options": [
     "neither",
     "none",
     "either",
     "every"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I called three shops, but ___ of them had my size.",
    "explain": "Магазинов больше двух, поэтому «ни один из» — это `none of`; `neither` — только про двоих."
   },
   {
    "id": "b1-27-q09",
    "type": "build",
    "tag": "quantifiers",
    "prompt": "Собери предложение: «Ты можешь заплатить или сейчас, или позже».",
    "tiles": [
     "You can",
     "pay",
     "either",
     "now",
     "or",
     "later.",
     "nor",
     "both"
    ],
    "extra": 2,
    "answer": "You can pay either now or later.",
    "explain": "«или … или …» — это пара `either … or`."
   },
   {
    "id": "b1-27-q10",
    "type": "choice",
    "tag": "quantifiers",
    "options": [
     "Both of my sisters doesn't like football",
     "I don't have neither a car nor a bike",
     "She had a bracelet on each wrist",
     "He drank the whole milk"
    ],
    "answer": 2,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "Для двух предметов (запястья) подходит `each`; в (a) — `don't like` и лучше `Neither of my sisters likes`, в (b) — двойное отрицание, в (d) — `all the milk`."
   }
  ],
  "summary": {
   "text": "Про **двоих**: `both` (оба), `either` (любой из двух), `neither` (ни один из двух, **без `not`**) и пары `both … and`, `either … or`, `neither … nor`. Про **многих**: `every` + ед. ч. (группа целиком), `each` (по одному, и про двоих тоже), `none of` + утвердительный глагол. «Весь»: `all day` или `the whole day`, но `all the money`.",
   "example": {
    "en": "Neither of my roommates cooks, so every evening each of us orders food — and we spend the whole night arguing about it.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Every man dies, not every man really lives.",
     "src": "Уильям Уоллес, «Храброе сердце» (*Braveheart*, 1995)",
     "ru": "«Каждый человек умирает, но не каждый по-настоящему живёт».",
     "why": "`every man` + глагол в единственном числе (`dies`, `lives`). `Every` смотрит на всю группу людей сразу, без исключений."
    },
    {
     "en": "…neither can live while the other survives…",
     "src": "пророчество Сибиллы Трелони, Дж. К. Роулинг, «Гарри Поттер и Орден Феникса» (2003)",
     "ru": "«…ни один не может жить, пока жив другой…»",
     "why": "`neither` («ни один из двоих») про двух людей — Гарри и Волан-де-Морта. После `neither` глагол утвердительный: `can live`, а не `can't live`."
    }
   ],
   "dialogue": {
    "intro": "Света и Илья выбирают подарок для общих друзей на новоселье.",
    "lines": [
     {
      "who": "Sveta",
      "en": "OK, I've found two options: a coffee machine and a big plant. **Both** look nice.",
      "ru": "Так, я нашла два варианта: кофемашину и большое растение. Оба выглядят мило."
     },
     {
      "who": "Ilya",
      "en": "Hmm. **Neither** of them is very original, though.",
      "ru": "Хм. Правда, ни то ни другое не особо оригинально."
     },
     {
      "who": "Sveta",
      "en": "True. We could get **either** a board game **or** a cooking class voucher.",
      "ru": "Верно. Мы могли бы взять или настольную игру, или сертификат на кулинарный мастер-класс."
     },
     {
      "who": "Ilya",
      "en": "I like **both** ideas! But do they cook? I think **neither** Max **nor** Lena likes cooking.",
      "ru": "Мне нравятся обе идеи! Но они готовят? По-моему, ни Макс, ни Лена не любят готовить."
     },
     {
      "who": "Sveta",
      "en": "Right, **none of** our friends ever saw them cook. Board game it is!",
      "ru": "Точно, никто из наших друзей ни разу не видел, как они готовят. Значит, настолка!"
     },
     {
      "who": "Ilya",
      "en": "Great. And **each of** us adds a little card?",
      "ru": "Отлично. И каждый из нас добавит маленькую открытку?"
     },
     {
      "who": "Sveta",
      "en": "Sure. **Every** guest is writing one, actually. I spent **the whole evening** making a list of names.",
      "ru": "Конечно. Вообще-то каждый гость пишет открытку. Я весь вечер составляла список имён."
     },
     {
      "who": "Ilya",
      "en": "You're a hero. **All** the cards will go in one big envelope.",
      "ru": "Ты герой. Все открытки положим в один большой конверт."
     }
    ]
   },
   "monologue": {
    "intro": "Отзыв путешественника о двух хостелах в Стамбуле.",
    "en": "I stayed in two hostels in Istanbul, and honestly, **both** were great value. **Neither** of them was perfect, though. The first one had **either** cold showers **or** no hot water at all — I'm still not sure which. The second one was clean, and **each** room had its own bathroom. **Every** morning they served a huge breakfast, and **all** the staff spoke English. **None of** the guests complained about the noise, which surprised me. I spent **the whole week** walking around the old city, so I only slept there. Would I go back? Yes — to **either** of them.",
    "ru": "Я жил в двух хостелах в Стамбуле, и, честно говоря, оба были очень выгодными. Правда, ни один не был идеальным. В первом был то ли холодный душ, то ли горячей воды не было вообще — до сих пор не уверен, что именно. Второй был чистым, и в каждой комнате была своя ванная. Каждое утро там подавали огромный завтрак, а весь персонал говорил по-английски. Никто из гостей не жаловался на шум, что меня удивило. Я провёл всю неделю, гуляя по старому городу, так что там только ночевал. Поехал бы я снова? Да — в любой из двух."
   }
  }
 },
 {
  "id": "b1-28",
  "level": "B1",
  "title": "Короткие реакции: So do I / Neither do I / I do / I don't",
  "goal": "Коротко соглашаюсь и возражаю: So do I, Neither do I",
  "match": [
   "so do I",
   "neither do I",
   "me too и me neither",
   "короткие ответы",
   "я тоже",
   "и я нет",
   "I do и I don't",
   "Короткие реакции: So do I / Neither do I / I do / I don't"
  ],
  "tags": [
   "short answers",
   "auxiliary verbs",
   "inversion",
   "speaking"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Живой разговор на 30% состоит из коротких реакций: «Я тоже!», «А я нет», «И я не смогу», «Да, правда». Если отвечать на каждое *I love sushi* полным предложением *I love sushi too*, речь звучит тяжело. Носители реагируют **двумя-тремя словами**, используя вспомогательный глагол. На B1 эти реакции нужно выдавать на автомате, иначе в разговоре ты всё время опаздываешь на полсекунды."
   },
   {
    "type": "p",
    "text": "Весь урок держится на одной идее: **повторяем не глагол, а его вспомогательный «двойник»** — `do/does/did`, `am/is/are/was/were`, `have/has/had`, `can`, `will`, `would` и т. д."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: согласие — «Я тоже» (`So + вспомогательный + я`)"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "Утверждение",
       "So",
       "вспомогательный",
       "подлежащее"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Собеседник говорит",
     "Вспомогательный",
     "Ты отвечаешь «я тоже»"
    ],
    "rows": [
     [
      "I **love** jazz. *(Present Simple)*",
      "do",
      "**So do I.**"
     ],
     [
      "She **works** at night.",
      "does → про себя `do`",
      "**So do I.**"
     ],
     [
      "I **'m** tired.",
      "am",
      "**So am I.**"
     ],
     [
      "I **went** to the concert. *(Past Simple)*",
      "did",
      "**So did I.**"
     ],
     [
      "I **'ve** seen this film.",
      "have",
      "**So have I.**"
     ],
     [
      "I **can** swim.",
      "can",
      "**So can I.**"
     ],
     [
      "I **'ll** be late.",
      "will",
      "**So will I.**"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Порядок слов — как в вопросе:** сначала вспомогательный, потом подлежащее. ❌ *So I do.* — это уже другое значение («и правда, так и есть»)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Разговорная замена — `Me too`.** Подходит почти всегда, но звучит проще. `So do I` — естественнее в чуть более собранной речи."
   },
   {
    "type": "h",
    "text": "Механика, часть 2: согласие с отрицанием — «Я тоже нет» (`Neither / Nor + вспомогательный + я`)"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "Отрицание",
       "Neither / Nor",
       "вспомогательный (утвердительный!)",
       "подлежащее"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Собеседник говорит",
     "Ты отвечаешь «я тоже нет»"
    ],
    "rows": [
     [
      "I **don't** like horror films.",
      "**Neither do I.** / **Nor do I.**"
     ],
     [
      "I **can't** drive.",
      "**Neither can I.**"
     ],
     [
      "I **wasn't** at the meeting.",
      "**Neither was I.**"
     ],
     [
      "I **haven't** finished yet.",
      "**Neither have I.**"
     ],
     [
      "I **won't** go.",
      "**Neither will I.**"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "После `Neither` глагол **утвердительный**: ❌ *Neither don't I.* Отрицание уже внутри слова `neither` — ты помнишь это из прошлого урока!"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Разговорная замена — `Me neither`.** Не *Me too* в ответ на отрицание! На *I don't like it* ответ *Me too* звучит нелогично."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Ещё вариант — `I don't either`.** *I can't swim. — I can't either.* Это тоже «я тоже нет», только с обычным порядком слов."
   },
   {
    "type": "h",
    "text": "Механика, часть 3: несогласие — «А я да / А я нет» (`I do / I don't`)"
   },
   {
    "type": "p",
    "text": "Если твоя ситуация **противоположна**, отвечай коротким ответом с вспомогательным и делай ударение на **I**:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "Утверждение",
       "Oh, I don't. / Really? I'm not. / I can't."
      ]
     },
     {
      "joiner": "→",
      "parts": [
       "Отрицание",
       "Oh, I do! / I am. / I can."
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I love horror films.*",
      "ru": "*Oh, **I don't**.* (А я нет.)",
      "audio": "b1-28-01.mp3"
     },
     {
      "en": "*I'm not hungry.*",
      "ru": "***I am**!* (А я да!)",
      "audio": "b1-28-02.mp3"
     },
     {
      "en": "*I can't stand cold weather.*",
      "ru": "*Really? **I can**.* (Правда? А я нормально переношу.)",
      "audio": "b1-28-03.mp3"
     },
     {
      "en": "*I didn't like the ending.*",
      "ru": "***I did**!* (А мне понравилась!)",
      "audio": "b1-28-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Чтобы не звучать резко, добавляй смягчители: ***Oh, really? I do, actually.*** / ***Hmm, I'm not sure I do.***"
   },
   {
    "type": "h",
    "text": "Механика, часть 4: короткое подтверждение и `I think so / I hope not`"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Вопрос *Are you coming?* — короткий ответ ***Yes, I am. / No, I'm not.*** (а не просто *Yes*)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Is it going to rain?* — ***I think so. / I hope not. / I'm afraid so. / I don't think so.***",
      "audio": "b1-28-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "⚠️ Не *I think yes* и не *I hope no* — это калька с русского."
    ]
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Я тоже»** по-русски не меняется никогда. По-английски форма зависит от **времени и глагола** собеседника: `So do I / So am I / So did I / So have I`.",
     "**«Я тоже не»** в русском содержит «не». В английском `Neither do I` — без `not`, иначе получится двойное отрицание.",
     "**«Думаю, да»** → `I think so`, а не *I think yes*; **«Надеюсь, нет»** → `I hope not`."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I've never been to Japan.* — ***Neither have I.*** — *Я никогда не был в Японии.",
      "ru": "Я тоже.*",
      "audio": "b1-28-06.mp3"
     },
     {
      "en": "*I was so nervous before the exam.* — ***So was I!*** — *Я так нервничал перед экзаменом.",
      "ru": "Я тоже!*",
      "audio": "b1-28-07.mp3"
     },
     {
      "en": "*I don't drink coffee.* — ***Oh, I do.** I can't live without it.* — *Я не пью кофе.",
      "ru": "А я пью. Не могу без него жить.*",
      "audio": "b1-28-08.mp3"
     },
     {
      "en": "*Will the shop be open on Sunday?* — ***I'm afraid not.*** — *Магазин будет открыт в воскресенье?",
      "ru": "Боюсь, что нет.*",
      "audio": "b1-28-09.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I like pizza. — So I do",
      "good": "**So do I.**",
      "why": "В реакции «я тоже» вспомогательный глагол стоит **перед** подлежащим."
     },
     {
      "bad": "I don't like spiders. — Me too",
      "good": "**Me neither.** / **Neither do I.**",
      "why": "На отрицание отвечают «тоже нет», а не «тоже да»."
     },
     {
      "bad": "I can't swim. — Neither can't I",
      "good": "**Neither can I.**",
      "why": "После `Neither` глагол утвердительный."
     },
     {
      "bad": "I went to the party. — So do I",
      "good": "**So did I.**",
      "why": "Вспомогательный должен совпадать со временем собеседника."
     },
     {
      "bad": "Is it going to snow? — I think yes",
      "good": "**I think so.**",
      "why": "«Думаю, да» = `I think so`."
     },
     {
      "bad": "I'm tired. — So do I",
      "good": "**So am I.**",
      "why": "С глаголом `be` повторяем `am/is/are`, а не `do`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-28-q01",
    "type": "choice",
    "tag": "short answers",
    "options": [
     "So have I",
     "Neither haven't I",
     "Neither have I",
     "So do I"
    ],
    "answer": 2,
    "prompt": "Твой друг говорит: *\"I've never tried sushi.\"* Ты тоже не пробовал. Что ответить?",
    "explain": "На отрицание отвечаем `Neither` + утвердительный вспомогательный того же времени (`have`)."
   },
   {
    "id": "b1-28-q02",
    "type": "fill",
    "tag": "short answers",
    "options": [
     "did",
     "am",
     "was",
     "do"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "— I was really scared during the film. — So ___ I!",
    "explain": "Собеседник использовал `was` (прошедшее от `be`), значит и в реакции нужен `was`."
   },
   {
    "id": "b1-28-q03",
    "type": "build",
    "tag": "short answers",
    "prompt": "Собери реакцию «Я тоже не смогу прийти» на фразу *\"I can't come on Saturday.\"*",
    "tiles": [
     "Neither",
     "can",
     "I.",
     "can't",
     "do",
     "So"
    ],
    "extra": 3,
    "answer": "Neither can I.",
    "explain": "`Neither` + утвердительный модальный глагол собеседника (`can`) + `I`."
   },
   {
    "id": "b1-28-q04",
    "type": "type",
    "tag": "short answers",
    "prompt": "Исправь предложение: «— I live near the park. — So I do.»",
    "answer": "So do I.",
    "accept": [],
    "explain": "В реакции согласия вспомогательный глагол стоит перед подлежащим, как в вопросе.",
    "wasFix": true
   },
   {
    "id": "b1-28-q05",
    "type": "type",
    "tag": "short answers",
    "prompt": "Переведи на английский реакцию: «— Я не люблю понедельники. — Я тоже».",
    "answer": "Neither do I.",
    "accept": [
     "Nor do I.",
     "Me neither.",
     "I don't either."
    ],
    "explain": "Согласие с отрицательной фразой — это «тоже нет»: `Neither do I` или разговорное `Me neither`."
   },
   {
    "id": "b1-28-q06",
    "type": "listen",
    "tag": "short answers",
    "options": [
     "So I do",
     "So do I. / I love you too",
     "Neither do I",
     "I do not"
    ],
    "answer": 1,
    "audio": "I love you.",
    "prompt": "— \"I know.\"* (Лея и Хан Соло). Какой ответ был бы стандартной реакцией «я тоже»?",
    "explain": "Согласие с утверждением в Present Simple — `So do I` (или `I love you too`); Хан нарочно ломает этот шаблон."
   },
   {
    "id": "b1-28-q07",
    "type": "dialog",
    "tag": "short answers",
    "options": [
     "neither do I",
     "so do I",
     "I do",
     "me neither"
    ],
    "answer": 2,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Vera",
      "en": "I don't really like big parties."
     },
     {
      "who": "Igor",
      "en": "Oh, ___! The bigger, the better."
     },
     {
      "who": "Vera",
      "en": "Ha, we're so different."
     }
    ],
    "explain": "Игорь не согласен — ему большие вечеринки нравятся, поэтому короткий ответ-противопоставление `I do` с ударением на `I`."
   },
   {
    "id": "b1-28-q08",
    "type": "fill",
    "tag": "short answers",
    "options": [
     "do",
     "did",
     "have",
     "are"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "— My parents have already booked their summer holiday. — So ___ mine.",
    "explain": "В исходной фразе Present Perfect (`have booked`), поэтому в реакции повторяется `have`."
   },
   {
    "id": "b1-28-q09",
    "type": "build",
    "tag": "short answers",
    "prompt": "Собери короткий ответ: «Боюсь, что нет» на вопрос *\"Is the museum open today?\"*",
    "tiles": [
     "I'm",
     "afraid",
     "not.",
     "no",
     "don't"
    ],
    "extra": 2,
    "answer": "I'm afraid not.",
    "explain": "Короткое вежливое отрицание строится как `I'm afraid not` (по модели `I hope not`, `I think not`), а не `I'm afraid no`."
   },
   {
    "id": "b1-28-q10",
    "type": "choice",
    "tag": "short answers",
    "options": [
     "— I'm hungry. — So do I",
     "— I didn't call her. — Neither didn't I",
     "— I'll be home late. — So will I",
     "— I can't dance. — Me too can't"
    ],
    "answer": 2,
    "prompt": "В каком ответе **нет** ошибок?",
    "explain": "На `I'll` (= `will`) отвечаем `So will I`; в (a) нужно `So am I`, в (b) — `Neither did I`, в (d) — `Me neither` или `Neither can I`."
   }
  ],
  "summary": {
   "text": "«Я тоже» = **`So + вспомогательный + I`** (*So do I / So am I / So did I / So have I*), «я тоже нет» = **`Neither + вспомогательный + I`** без `not` (*Neither do I*, разговорно — *Me neither*). Если не согласен, отвечай коротко с ударением на себе: *Oh, **I do**! / **I'm** not.* А «думаю, да» — только `I think so`.",
   "example": {
    "en": "— I'm not ready for Monday. — Neither am I. — But I love my new job. — Oh, so do I!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "So do I,\" said Gandalf, \"and so do all who live to see such times.",
     "src": "Фродо и Гэндальф, Дж. Р. Р. Толкин, «Братство Кольца» (*The Fellowship of the Ring*, 1954)",
     "ru": "«И я тоже, — сказал Гэндальф, — как и все, кому выпало жить в такие времена».",
     "why": "Фродо только что сказал: «Лучше бы это случилось не в моё время» (*I wish…*). `So do I` — короткое согласие «и я тоже». А потом `so do all who…` — та же конструкция, только подлежащее длиннее: «и так же все, кто…»."
    },
    {
     "en": "I love you.\" — \"I know.",
     "src": "принцесса Лея и Хан Соло, «Звёздные войны. Эпизод V: Империя наносит ответный удар» (*The Empire Strikes Back*, 1980)",
     "ru": "«Я люблю тебя». — «Я знаю».",
     "why": "знаменитая короткая реакция «не по шаблону». Ожидаемый ответ — *I love you too* или *So do I*, а Хан отвечает дерзким `I know`. Сцена стала легендарной именно из-за этого."
    }
   ],
   "dialogue": {
    "intro": "Два новых коллеги знакомятся у кофемашины.",
    "lines": [
     {
      "who": "Ksenia",
      "en": "I'm new here, I started on Monday.",
      "ru": "Я тут новенькая, вышла в понедельник."
     },
     {
      "who": "Artem",
      "en": "**So did I!** Which team are you in?",
      "ru": "Я тоже! В какой ты команде?"
     },
     {
      "who": "Ksenia",
      "en": "Marketing. I don't know anyone yet, to be honest.",
      "ru": "В маркетинге. Если честно, я пока никого не знаю."
     },
     {
      "who": "Artem",
      "en": "**Neither do I.** It's a bit scary, isn't it?",
      "ru": "Я тоже. Немного страшно, да?"
     },
     {
      "who": "Ksenia",
      "en": "A little. I love the office, though. The view is amazing.",
      "ru": "Чуть-чуть. Хотя офис мне нравится. Вид потрясающий."
     },
     {
      "who": "Artem",
      "en": "**So do I.** But I'm not a fan of the coffee.",
      "ru": "Мне тоже. Но кофе здесь мне не очень."
     },
     {
      "who": "Ksenia",
      "en": "Really? **I am!** It's much better than at my old job.",
      "ru": "Правда? А мне нравится! Намного лучше, чем на старой работе."
     },
     {
      "who": "Artem",
      "en": "Ha, OK. Are you going to the team lunch on Friday?",
      "ru": "Ха, ладно. Ты пойдёшь на командный обед в пятницу?"
     },
     {
      "who": "Ksenia",
      "en": "**I think so.** Are you?",
      "ru": "Думаю, да. А ты?"
     },
     {
      "who": "Artem",
      "en": "**Yes, I am.** See you there!",
      "ru": "Да, пойду. Увидимся там!"
     }
    ]
   },
   "monologue": {
    "intro": "Блогер рассказывает, как познакомился с лучшим другом в языковом лагере.",
    "en": "I met my best friend at a language camp when we were fifteen. On the first day, the teacher asked who felt nervous. I said, \"I do,\" and a guy next to me said, \"**So do I.**\" Then I said I couldn't speak English at all. \"**Neither can I,**\" he laughed. We quickly found out that we had a lot in common. I hated the camp food, and **so did he**. I didn't want to go home after two weeks, and **neither did he**. The only difference? I love early mornings, and he doesn't — he's still asleep when I've already been for a run. Ten years later, we still call each other every week.",
    "ru": "С лучшим другом я познакомился в языковом лагере, когда нам было по пятнадцать. В первый день учитель спросил, кто нервничает. Я сказал: «Я», — а парень рядом сказал: «Я тоже». Потом я сказал, что вообще не умею говорить по-английски. «Я тоже», — засмеялся он. Мы быстро выяснили, что у нас много общего. Я терпеть не мог еду в лагере, и он тоже. Мне не хотелось уезжать домой через две недели, и ему тоже. Единственная разница? Я обожаю раннее утро, а он нет — он ещё спит, когда я уже успел пробежаться. Десять лет спустя мы до сих пор созваниваемся каждую неделю."
   }
  }
 },
 {
  "id": "b1-29",
  "level": "B1",
  "title": "Фразовые глаголы B1: 50 частотных, разделяемые и неразделяемые, место местоимения",
  "goal": "Использую 50 частых фразовых глаголов и ставлю местоимение",
  "match": [
   "фразовые глаголы",
   "phrasal verbs",
   "turn it off",
   "look after",
   "разделяемые фразовые глаголы",
   "give up",
   "место местоимения",
   "Фразовые глаголы B1: 50 частотных, разделяемые и неразделяемые, место местоимения"
  ],
  "tags": [
   "phrasal verbs",
   "word order",
   "vocabulary",
   "pronouns"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Носители почти не говорят *continue*, *postpone*, *tolerate* или *discover* в обычной жизни. Они говорят `go on`, `put off`, `put up with`, `find out`. Без фразовых глаголов ты будешь понимать новости и учебники, но теряться в сериалах, подкастах и переписке. На уровне A2 ты уже выучил первые 25 (`get up`, `turn on`, `look for`…). Теперь главная задача B1 — **понять, куда ставить объект**, и добавить ещё 25 самых частотных глаголов."
   },
   {
    "type": "h",
    "text": "Механика, часть 1: что такое фразовый глагол"
   },
   {
    "type": "p",
    "text": "Фразовый глагол = **глагол + частица** (`up`, `off`, `out`, `on`, `down`, `away`, `back`…). Частица меняет смысл, иногда до неузнаваемости:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`give` — давать → `give up`",
      "ru": "бросать, сдаваться",
      "audio": "b1-29-01.mp3"
     },
     {
      "en": "`look` — смотреть → `look after`",
      "ru": "присматривать, заботиться",
      "audio": "b1-29-02.mp3"
     },
     {
      "en": "`put` — класть → `put off`",
      "ru": "откладывать",
      "audio": "b1-29-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Поэтому учить их нужно **целиком, как одно слово**, вместе с примером."
   },
   {
    "type": "h",
    "text": "Механика, часть 2: три типа по порядку слов"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тип 1. Непереходные — без объекта вообще."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "подлежащее",
       "глагол",
       "частица"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The plane **took off**.*",
      "ru": "Самолёт взлетел.",
      "audio": "b1-29-04.mp3"
     },
     {
      "en": "*My car **broke down**.*",
      "ru": "Моя машина сломалась.",
      "audio": "b1-29-05.mp3"
     },
     {
      "en": "*Don't **give up**!*",
      "ru": "Не сдавайся!",
      "audio": "b1-29-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тип 2. Разделяемые (separable) — объект может стоять внутри или после."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "глагол",
       "объект-существительное",
       "частица ИЛИ глагол",
       "частица",
       "объект-существительное"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "глагол",
       "МЕСТОИМЕНИЕ",
       "частица (только так!)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "С существительным — оба варианта",
     "С местоимением — только внутри"
    ],
    "rows": [
     [
      "Turn off **the TV**. / Turn **the TV** off.",
      "Turn **it** off. ❌ *Turn off it.*"
     ],
     [
      "I picked up **my sister**. / I picked **my sister** up.",
      "I picked **her** up. ❌ *I picked up her.*"
     ],
     [
      "Write down **the address**. / Write **the address** down.",
      "Write **it** down. ❌ *Write down it.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Это **главное правило урока**: местоимение (`it, them, him, her, me, us, you`) в разделяемых глаголах **всегда стоит между глаголом и частицей**."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тип 3. Неразделяемые (inseparable) — объект только после частицы."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "глагол",
       "частица",
       "объект (и существительное, и местоимение)"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I **look after** my grandmother.* → *I **look after** her.* ❌ *I look her after.*",
      "audio": "b1-29-07.mp3"
     },
     {
      "en": "*She **gets on with** her colleagues.* → *She **gets on with** them.*",
      "audio": "b1-29-08.mp3"
     },
     {
      "en": "*I **ran into** an old friend.* → *I **ran into** him.*",
      "audio": "b1-29-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Как понять тип?** Надёжного правила нет — проверяй по словарю (в Cambridge и Oxford пишут `sth` между частями для разделяемых: *turn sth off*). Но есть подсказка: **трёхчастные глаголы** (`look forward to`, `put up with`, `get on with`, `run out of`) **никогда не разделяются**."
   },
   {
    "type": "h",
    "text": "Механика, часть 3: 25 новых частотных глаголов B1"
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "Значение",
     "Тип",
     "Пример"
    ],
    "rows": [
     [
      "**bring up**",
      "поднимать (тему); воспитывать",
      "разд.",
      "Don't **bring** it **up** at dinner."
     ],
     [
      "**calm down**",
      "успокоиться / успокоить",
      "разд. / без объекта",
      "**Calm down**, it's not a big deal."
     ],
     [
      "**carry on**",
      "продолжать",
      "без объекта / + with",
      "**Carry on** — I'm listening."
     ],
     [
      "**come across**",
      "случайно найти",
      "неразд.",
      "I **came across** an old photo."
     ],
     [
      "**figure out**",
      "разобраться, понять",
      "разд.",
      "I can't **figure** it **out**."
     ],
     [
      "**fill in / fill out**",
      "заполнить (форму)",
      "разд.",
      "Please **fill in** the form."
     ],
     [
      "**find out**",
      "узнать, выяснить",
      "разд.",
      "How did you **find out**?"
     ],
     [
      "**get along / get on (with)**",
      "ладить",
      "неразд.",
      "I **get on with** my boss."
     ],
     [
      "**get over**",
      "оправиться, пережить",
      "неразд.",
      "She **got over** the flu quickly."
     ],
     [
      "**give back**",
      "вернуть",
      "разд.",
      "**Give** it **back**!"
     ],
     [
      "**go on**",
      "продолжаться; происходить",
      "без объекта",
      "What's **going on**?"
     ],
     [
      "**hand in**",
      "сдать (работу)",
      "разд.",
      "**Hand in** your essays on Monday."
     ],
     [
      "**hang out**",
      "тусоваться, проводить время",
      "без объекта",
      "We **hang out** at the mall."
     ],
     [
      "**let down**",
      "подвести, разочаровать",
      "разд.",
      "Don't **let** me **down**."
     ],
     [
      "**look forward to**",
      "ждать с нетерпением",
      "неразд. (+ -ing)",
      "I'm **looking forward to** seeing you."
     ],
     [
      "**look up**",
      "искать (в словаре, сети)",
      "разд.",
      "**Look** it **up** online."
     ],
     [
      "**make up**",
      "выдумать; помириться",
      "разд. / без объекта",
      "He **made up** an excuse."
     ],
     [
      "**put off**",
      "откладывать",
      "разд.",
      "Stop **putting** it **off**!"
     ],
     [
      "**put up with**",
      "терпеть, мириться",
      "неразд.",
      "I can't **put up with** this noise."
     ],
     [
      "**run out of**",
      "закончиться (о запасе)",
      "неразд.",
      "We've **run out of** milk."
     ],
     [
      "**set up**",
      "создать, организовать, настроить",
      "разд.",
      "Can you **set up** the projector?"
     ],
     [
      "**show up**",
      "появиться, прийти",
      "без объекта",
      "He **showed up** late again."
     ],
     [
      "**sort out**",
      "разобраться, уладить",
      "разд.",
      "Let's **sort** it **out** tomorrow."
     ],
     [
      "**take after**",
      "быть похожим (на родственника)",
      "неразд.",
      "She **takes after** her dad."
     ],
     [
      "**turn down**",
      "отклонить; убавить звук",
      "разд.",
      "She **turned** the offer **down**."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**`look forward to` + `-ing`!** Здесь `to` — предлог, а не частица инфинитива: ✅ *I look forward to **hearing** from you.* ❌ *I look forward to hear from you.* Это ошибка №1 в деловых письмах русскоязычных."
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском приставка сливается с глаголом (*вы-ключить, от-ложить*), и объект всегда после глагола. В английском «приставка» — отдельная частица, и местоимение **встаёт между ними**: *switch **it** off*.",
     "Русскоязычные часто заменяют фразовые глаголы «умными» латинскими словами (*postpone, tolerate, discover*). Это не ошибка, но в разговоре звучит как официальное письмо. Попробуй в чате писать `put off`, `put up with`, `find out`.",
     "**«Сдаваться»** = `give up` без объекта, а **«бросить что-то»** = `give up + sth`: *I gave up smoking*. Не путай с `give back` (вернуть)."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **came across** a great podcast yesterday.",
      "ru": "Вчера я наткнулся на отличный подкаст.",
      "audio": "b1-29-10.mp3"
     },
     {
      "en": "Can you **turn** the music **down**? I'm on a call.",
      "ru": "Можешь сделать музыку тише? Я разговариваю.",
      "audio": "b1-29-11.mp3"
     },
     {
      "en": "We've **run out of** coffee — I'll buy some. — *У нас закончился кофе",
      "ru": "я куплю.*",
      "audio": "b1-29-12.mp3"
     },
     {
      "en": "I'm **looking forward to** the holidays.",
      "ru": "Жду не дождусь каникул.",
      "audio": "b1-29-13.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I found my keys and picked up them",
      "good": "**I picked them up.**",
      "why": "С местоимением разделяемый глагол обязательно «разрывается»."
     },
     {
      "bad": "I look forward to see you",
      "good": "**I look forward to seeing you.**",
      "why": "После `look forward to` идёт `-ing`."
     },
     {
      "bad": "She looks her little brother after",
      "good": "**She looks after her little brother.**",
      "why": "`look after` неразделяемый."
     },
     {
      "bad": "We've run out milk",
      "good": "**We've run out of milk.**",
      "why": "В `run out of` нельзя терять `of`."
     },
     {
      "bad": "Can you turn off it?",
      "good": "**Can you turn it off?**",
      "why": "Местоимение между глаголом и частицей."
     },
     {
      "bad": "I can't put up this noise",
      "good": "**I can't put up with this noise.**",
      "why": "Трёхчастный глагол целиком: `put up with`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-29-q01",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "It's late — turn off it, please",
     "It's late — turn it off, please",
     "It's late — off turn it, please",
     "It's late — turn it, please, off"
    ],
    "answer": 1,
    "prompt": "Выбери грамматически правильное предложение.",
    "explain": "`turn off` — разделяемый глагол, и местоимение `it` встаёт между глаголом и частицей."
   },
   {
    "id": "b1-29-q02",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "to see",
     "see",
     "to seeing",
     "for seeing"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'm looking forward ___ you next week.",
    "explain": "В `look forward to` слово `to` — предлог, поэтому после него глагол с `-ing`."
   },
   {
    "id": "b1-29-q03",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери предложение: «Я не могу разобраться в этом».",
    "tiles": [
     "I",
     "can't",
     "figure",
     "it",
     "out.",
     "out it",
     "about"
    ],
    "extra": 2,
    "answer": "I can't figure it out.",
    "explain": "`figure out` разделяемый, местоимение `it` стоит между `figure` и `out`."
   },
   {
    "id": "b1-29-q04",
    "type": "type",
    "tag": "phrasal verbs",
    "prompt": "Исправь предложение: «We've run out sugar, can you buy some?»",
    "answer": "We've run out of sugar, can you buy some?",
    "accept": [],
    "explain": "Глагол трёхчастный — `run out of`, без `of` он теряет связь с объектом.",
    "wasFix": true
   },
   {
    "id": "b1-29-q05",
    "type": "type",
    "tag": "phrasal verbs",
    "prompt": "Переведи на английский: «Не откладывай это!» (о задаче, в повелительном наклонении)",
    "answer": "Don't put it off!",
    "accept": [
     "Stop putting it off!"
    ],
    "explain": "«откладывать» = `put off`, а местоимение `it` встаёт между глаголом и частицей."
   },
   {
    "id": "b1-29-q06",
    "type": "listen",
    "tag": "phrasal verbs",
    "options": [
     "Отдать что-то кому-то",
     "Подняться наверх",
     "Сдаться, перестать пытаться",
     "Вернуть долг"
    ],
    "answer": 2,
    "audio": "Never give up, never surrender!",
    "prompt": "(Galaxy Quest). Что значит `give up` в этой фразе?",
    "explain": "Без объекта `give up` значит «сдаваться», а `surrender` во второй половине — его официальный синоним."
   },
   {
    "id": "b1-29-q07",
    "type": "dialog",
    "tag": "phrasal verbs",
    "options": [
     "show up him",
     "show up",
     "show him up",
     "up show"
    ],
    "answer": 1,
    "prompt": "Дополни диалог:",
    "lines": [
     {
      "who": "Liza",
      "en": "Why are you so upset?"
     },
     {
      "who": "Kostya",
      "en": "My best friend promised to help me move, but he didn't ___ !"
     },
     {
      "who": "Liza",
      "en": "Oh no, that's not cool."
     }
    ],
    "explain": "`show up` (прийти, появиться) — непереходный глагол без объекта."
   },
   {
    "id": "b1-29-q08",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "looked",
     "brought",
     "put",
     "made"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My grandparents ___ me up when my parents worked abroad.",
    "explain": "«воспитывать (ребёнка)» = `bring up`; местоимение `me` стоит между частями."
   },
   {
    "id": "b1-29-q09",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери предложение: «Она очень похожа на маму».",
    "tiles": [
     "She",
     "really",
     "takes",
     "after",
     "her mum.",
     "her mum after",
     "looks"
    ],
    "extra": 2,
    "answer": "She really takes after her mum.",
    "explain": "`take after` (быть похожим на родственника) — неразделяемый глагол, объект стоит после частицы."
   },
   {
    "id": "b1-29-q10",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "Could you look after them tomorrow? I'll pick up them at five",
     "I came across your old letters and gave them back to your mum",
     "She can't put up her neighbours with",
     "Please fill in it and hand in it"
    ],
    "answer": 1,
    "prompt": "В каком предложении **нет** ошибок?",
    "explain": "`came across` + объект после частицы, `gave them back` — местоимение внутри; в (a) нужно `pick them up`, в (c) — `put up with her neighbours`, в (d) — `fill it in and hand it in`."
   }
  ],
  "summary": {
   "text": "Фразовый глагол учи как одно слово. **Разделяемые** (`turn off, pick up, put off, figure out`): существительное можно поставить и внутри, и после, а **местоимение — только внутри** (*turn **it** off*). **Неразделяемые** (`look after, come across, take after`) и все **трёхчастные** (`put up with, run out of, look forward to + -ing`) не разрываются никогда.",
   "example": {
    "en": "I came across an old guitar, picked it up and couldn't put it down — I'm looking forward to learning it properly.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Never give up, never surrender!",
     "src": "командор Таггарт (Джейсон Несмит), «В поисках галактики» (*Galaxy Quest*, 1999)",
     "ru": "«Никогда не сдаваться, никогда не отступать!»",
     "why": "`give up` — фразовый глагол без объекта: «сдаваться». Сравни с официальным синонимом `surrender` во второй половине — фраза смешна именно этим повтором."
    },
    {
     "en": "I'll never let go, Jack. I'll never let go.",
     "src": "Роуз, «Титаник» (*Titanic*, 1997)",
     "ru": "«Я никогда не отпущу, Джек. Никогда не отпущу».",
     "why": "`let go` — «отпустить, разжать руки». Когда есть объект, добавляется `of`: *let go **of** my hand*, *let go **of** the past*."
    }
   ],
   "dialogue": {
    "intro": "Соседи по квартире договариваются об уборке.",
    "lines": [
     {
      "who": "Nastya",
      "en": "Dima, we need to **sort out** the cleaning schedule. I can't **put up with** this mess anymore.",
      "ru": "Дима, нам нужно разобраться с графиком уборки. Я больше не могу терпеть этот бардак."
     },
     {
      "who": "Dima",
      "en": "Sorry, I know. I keep **putting** it **off**.",
      "ru": "Прости, знаю. Я всё время это откладываю."
     },
     {
      "who": "Nastya",
      "en": "Also, we've **run out of** dish soap again.",
      "ru": "И ещё у нас снова закончилось средство для посуды."
     },
     {
      "who": "Dima",
      "en": "I'll buy some. Can you **write** it **down** so I don't forget?",
      "ru": "Куплю. Можешь записать это, чтобы я не забыл?"
     },
     {
      "who": "Nastya",
      "en": "Already on the list. And please **turn** your music **down** after eleven.",
      "ru": "Уже в списке. И пожалуйста, делай музыку тише после одиннадцати."
     },
     {
      "who": "Dima",
      "en": "Fair. Oh, and I **came across** a cleaning app — it splits tasks automatically.",
      "ru": "Справедливо. О, и я наткнулся на приложение для уборки — оно само распределяет задачи."
     },
     {
      "who": "Nastya",
      "en": "Nice! Can you **set** it **up** tonight?",
      "ru": "Класс! Можешь настроить его сегодня вечером?"
     },
     {
      "who": "Dima",
      "en": "Sure. I'll **figure** it **out**. I won't **let** you **down**!",
      "ru": "Конечно. Разберусь. Я тебя не подведу!"
     },
     {
      "who": "Nastya",
      "en": "Great. I'm **looking forward to** living in a clean flat.",
      "ru": "Отлично. Жду не дождусь, когда буду жить в чистой квартире."
     }
    ]
   },
   "monologue": {
    "intro": "Парень рассказывает в сторис, как бросил сахар на месяц.",
    "en": "Last month I decided to **give up** sugar for thirty days. The first week was awful — I kept **coming across** cookies everywhere, at work, at home, even at the gym! I almost **gave in** on day four, but my sister **talked** me **out of** it. Then I **found out** that most sauces and yogurts have sugar too, so I had to **cut** them **out** as well. By the third week, I'd **got over** the cravings, and I had so much more energy. Now the challenge is over, but I'm going to **carry on**, at least on weekdays. My advice? Don't **put** it **off** — just start on Monday.",
    "ru": "В прошлом месяце я решил отказаться от сахара на тридцать дней. Первая неделя была ужасной — я везде натыкался на печенье: на работе, дома, даже в спортзале! На четвёртый день я чуть не сдался, но сестра меня отговорила. Потом я выяснил, что в большинстве соусов и йогуртов тоже есть сахар, так что пришлось исключить и их. К третьей неделе тяга прошла, и энергии стало намного больше. Сейчас челлендж закончился, но я собираюсь продолжать, по крайней мере в будни. Мой совет? Не откладывайте — просто начните в понедельник."
   }
  }
 },
 {
  "id": "b1-30",
  "level": "B1",
  "title": "Живой английский B1: мнение, вежливый спор, жалобы, собеседование, письма и e-mail",
  "goal": "Высказываю мнение, спорю, жалуюсь и пишу письма",
  "match": [
   "мнение по-английски",
   "in my opinion",
   "вежливо не согласиться",
   "жалоба",
   "собеседование",
   "деловой e-mail",
   "I'm afraid",
   "Живой английский B1: мнение, вежливый спор, жалобы, собеседование, письма и e-mail"
  ],
  "tags": [
   "functional language",
   "speaking",
   "writing",
   "politeness",
   "register"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Грамматику B1 ты уже собрал: времена, условия, пассив, косвенная речь, связки. Финальный урок уровня — про то, **как применять всё это в реальных ситуациях**: высказать мнение и не прозвучать грубо, не согласиться с начальником, пожаловаться в отеле, ответить на вопросы на собеседовании и написать письмо, которое не стыдно отправить. Здесь важна не столько грамматика, сколько **готовые формулы**: носители используют одни и те же фразы-«рельсы», и тебе нужно встать на эти рельсы."
   },
   {
    "type": "h",
    "text": "Ситуация 1: мнение"
   },
   {
    "type": "table",
    "head": [
     "Задача",
     "Формулы"
    ],
    "rows": [
     [
      "Высказать мнение",
      "**I think / I believe** (that)… · **In my opinion,** … · **Personally, I feel** (that)… · **If you ask me,** …"
     ],
     [
      "Смягчить",
      "**I might be wrong, but** … · **I'm not 100% sure, but** … · **It seems to me that** …"
     ],
     [
      "Спросить мнение",
      "**What do you think about** …? · **How do you feel about** …? · **What's your take on** …?"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Не говори *In my opinion, I think…* — это два раза одно и то же. Выбери одно."
   },
   {
    "type": "h",
    "text": "Ситуация 2: согласие и вежливое несогласие"
   },
   {
    "type": "table",
    "head": [
     "Задача",
     "Формулы"
    ],
    "rows": [
     [
      "Согласиться",
      "**I completely agree.** · **That's a good point.** · **Exactly!** · **You're absolutely right.**"
     ],
     [
      "Частично согласиться",
      "**I see what you mean, but** … · **That's true, but** … · **To some extent, yes, but** …"
     ],
     [
      "Не согласиться вежливо",
      "**I'm not sure I agree.** · **I see it a bit differently.** · **I'm afraid I disagree.** · **Actually, I think** …"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Прямое *You're wrong* или *I disagree with you* в англоязычной культуре звучит резко. Носители почти всегда **сначала признают точку зрения собеседника** (*I see your point…*), а потом возражают."
   },
   {
    "type": "h",
    "text": "Ситуация 3: жалобы и просьбы"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "I'm afraid",
       "проблема",
       ". Could you…? / Would it be possible to…?"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'm afraid there's a problem with my room — the air conditioning isn't working.*",
      "ru": "Боюсь, с моим номером проблема: не работает кондиционер.",
      "audio": "b1-30-01.mp3"
     },
     {
      "en": "*I'm sorry to bother you, but the order I received is wrong.*",
      "ru": "Извините за беспокойство, но мне пришёл не тот заказ.",
      "audio": "b1-30-02.mp3"
     },
     {
      "en": "*Would it be possible to change rooms?*",
      "ru": "Можно ли поменять номер?",
      "audio": "b1-30-03.mp3"
     },
     {
      "en": "*I'd like to speak to the manager, please.*",
      "ru": "Я бы хотел поговорить с менеджером.",
      "audio": "b1-30-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "`I'm afraid` здесь **не значит «я боюсь»** — это вежливый смягчитель плохой новости: «к сожалению»."
   },
   {
    "type": "h",
    "text": "Ситуация 4: собеседование"
   },
   {
    "type": "table",
    "head": [
     "Вопрос",
     "Как начать ответ"
    ],
    "rows": [
     [
      "*Tell me about yourself.*",
      "**I've been working as** … **for** … years. **Before that, I** …"
     ],
     [
      "*Why do you want this job?*",
      "**I'm really interested in** … **and I'd like to** …"
     ],
     [
      "*What are your strengths?*",
      "**I'd say I'm** good at … **For example,** **I once** …"
     ],
     [
      "*What's your biggest weakness?*",
      "**I sometimes** … , **but I've been working on it by** …"
     ],
     [
      "*Do you have any questions?*",
      "**Yes, could you tell me** … ? · **I was wondering** …"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Обрати внимание: здесь работают времена всего уровня — Present Perfect Continuous (*I've been working*), Past Simple (*I once…*), косвенные вопросы (*Could you tell me what… / I was wondering if…*)."
   },
   {
    "type": "h",
    "text": "Ситуация 5: e-mail — формальный и неформальный"
   },
   {
    "type": "table",
    "head": [
     "Часть",
     "Формально",
     "Неформально"
    ],
    "rows": [
     [
      "Приветствие",
      "**Dear Mr Smith, / Dear Ms Lee, / Dear Sir or Madam,**",
      "**Hi Anna, / Hey guys,**"
     ],
     [
      "Начало",
      "**I am writing to** ask about … · **I am writing regarding** …",
      "**Thanks for your message!** · **Just a quick note to** …"
     ],
     [
      "Просьба",
      "**Could you please** … ? · **I would be grateful if you could** …",
      "**Can you** … ? · **Could you** … ?"
     ],
     [
      "Вложение",
      "**Please find attached** …",
      "**I've attached** …"
     ],
     [
      "Завершение",
      "**I look forward to hearing from you.**",
      "**Talk soon! / See you!**"
     ],
     [
      "Подпись",
      "**Kind regards, / Best regards, / Yours sincerely,**",
      "**Best, / Cheers, / Love,**"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "В формальном письме **не используй сокращения** (`I'm`, `don't`) и восклицательные знаки. И помни: *I look forward to **hearing*** — с `-ing`!"
   },
   {
    "type": "h",
    "text": "Сравнение с русским"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Русская прямота (*«Вы неправы»*, *«Сделайте мне…»*) по-английски звучит грубо. Добавляй `Could you…?`, `I'm afraid…`, `I see your point, but…`.",
     "В русском письме мы часто начинаем сразу с дела. В английском e-mail почти всегда есть короткая вежливая рамка: *I hope you're well.* / *Thanks for getting back to me.*",
     "**«Я считаю, что…»** — не *I count that*, а **`I think / I believe that…`**."
    ]
   },
   {
    "type": "h",
    "text": "Ещё примеры из жизни"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I see what you mean, but I think we should wait until Monday.*",
      "ru": "Понимаю, о чём ты, но, думаю, нам стоит подождать до понедельника.",
      "audio": "b1-30-05.mp3"
     },
     {
      "en": "*I'm afraid the soup is cold. Could you warm it up, please?*",
      "ru": "К сожалению, суп холодный. Не могли бы вы его подогреть?",
      "audio": "b1-30-06.mp3"
     },
     {
      "en": "*I would be grateful if you could send me the invoice.*",
      "ru": "Буду признателен, если пришлёте мне счёт.",
      "audio": "b1-30-07.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "In my opinion, I think the plan is good",
      "good": "**In my opinion, the plan is good.** / **I think the plan is good.**",
      "why": "Одна формула мнения на фразу."
     },
     {
      "bad": "*You are wrong.* (коллеге на встрече)",
      "good": "**I see your point, but I see it a bit differently.**",
      "why": "Прямое несогласие звучит грубо."
     },
     {
      "bad": "Give me another room",
      "good": "**Would it be possible to change rooms?**",
      "why": "Просьба в сервисе — через вопрос, а не приказ."
     },
     {
      "bad": "I look forward to hear from you",
      "good": "**I look forward to hearing from you.**",
      "why": "После `look forward to` только `-ing`."
     },
     {
      "bad": "*Dear Anna! I'm writing because I wanna know…* (в официальном письме)",
      "good": "**Dear Ms Smith, I am writing to ask…**",
      "why": "В формальном письме без сокращений, сленга и восклицаний."
     },
     {
      "bad": "I count that we should start earlier",
      "good": "**I think / I believe (that) we should start earlier.**",
      "why": "«Считаю» в смысле мнения — это `think / believe`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b1-30-q01",
    "type": "choice",
    "tag": "functional language",
    "options": [
     "You're wrong about this",
     "No. Bad idea",
     "I see what you mean, but I'm not sure that's the best option",
     "I disagree with you completely, sorry not sorry"
    ],
    "answer": 2,
    "prompt": "Как вежливо не согласиться с коллегой на встрече?",
    "explain": "Сначала признаём точку зрения (`I see what you mean`), потом мягко возражаем (`but I'm not sure…`)."
   },
   {
    "id": "b1-30-q02",
    "type": "fill",
    "tag": "functional language",
    "options": [
     "afraid of",
     "sorry to bother you",
     "excuse",
     "agree"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'm ___, but there's a hair in my soup.",
    "explain": "Вежливое начало жалобы — `I'm sorry to bother you, but…`."
   },
   {
    "id": "b1-30-q03",
    "type": "build",
    "tag": "functional language",
    "prompt": "Собери концовку формального письма: «С нетерпением жду вашего ответа».",
    "tiles": [
     "I",
     "look forward",
     "to",
     "hearing",
     "from you.",
     "hear",
     "for"
    ],
    "extra": 2,
    "answer": "I look forward to hearing from you.",
    "explain": "Стандартная формула завершения делового письма; после `to` — форма `-ing`."
   },
   {
    "id": "b1-30-q04",
    "type": "type",
    "tag": "functional language",
    "prompt": "Исправь предложение: «In my opinion, I think this film is overrated.»",
    "answer": "In my opinion, this film is overrated.",
    "accept": [
     "I think this film is overrated."
    ],
    "explain": "Две формулы мнения подряд дублируют друг друга.",
    "wasFix": true
   },
   {
    "id": "b1-30-q05",
    "type": "type",
    "tag": "functional language",
    "prompt": "Переведи на английский вежливую просьбу в отеле: «Можно ли поменять номер?»",
    "answer": "Would it be possible to change rooms?",
    "accept": [
     "Could I change rooms, please?",
     "Is it possible to change rooms?",
     "Would it be possible to change my room?"
    ],
    "explain": "Вежливая просьба в сервисе строится вопросом `Would it be possible to + V1?` или `Could I…, please?`."
   },
   {
    "id": "b1-30-q06",
    "type": "listen",
    "tag": "functional language",
    "options": [
     "Как вежливое согласие в деловом письме",
     "Как очень неформальное, расслабленное несогласие",
     "Как официальная жалоба менеджеру",
     "Как вопрос о мнении собеседника"
    ],
    "answer": 1,
    "audio": "Yeah, well, you know, that's just, like, your opinion, man.",
    "prompt": "(Большой Лебовски). Как звучит эта реплика?",
    "explain": "Слова-паразиты (`well, you know, like, man`) и снисходительное `just your opinion` — это предельно разговорный стиль."
   },
   {
    "id": "b1-30-q07",
    "type": "dialog",
    "tag": "functional language",
    "options": [
     "Tell me",
     "Could you tell me",
     "What is",
     "Say me"
    ],
    "answer": 1,
    "prompt": "Дополни диалог на собеседовании:",
    "lines": [
     {
      "who": "Interviewer",
      "en": "Do you have any questions for us?"
     },
     {
      "who": "Candidate",
      "en": "Yes. ___ what a typical day in this role looks like?"
     },
     {
      "who": "Interviewer",
      "en": "Of course. Most days start with a short team meeting…"
     }
    ],
    "explain": "Вежливый вопрос на собеседовании — косвенный: `Could you tell me + what … looks like?`."
   },
   {
    "id": "b1-30-q08",
    "type": "fill",
    "tag": "functional language",
    "options": [
     "Hi",
     "Hey",
     "Dear",
     "Hello dear"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ Mr Johnson, I am writing to ask about the internship programme.",
    "explain": "Формальное письмо начинается с `Dear + титул + фамилия`."
   },
   {
    "id": "b1-30-q09",
    "type": "build",
    "tag": "functional language",
    "prompt": "Собери фразу: «Боюсь, мы не сможем прийти в пятницу».",
    "tiles": [
     "I'm",
     "afraid",
     "we",
     "won't be able",
     "to come on Friday.",
     "of",
     "scared"
    ],
    "extra": 2,
    "answer": "I'm afraid we won't be able to come on Friday.",
    "explain": "`I'm afraid` без `of` — вежливый смягчитель плохой новости («к сожалению»)."
   },
   {
    "id": "b1-30-q10",
    "type": "choice",
    "tag": "functional language",
    "options": [
     "Yours sincerely,",
     "I look forward to your reply",
     "Kind regards,",
     "Talk soon! Cheers,"
    ],
    "answer": 3,
    "prompt": "Какое завершение подходит для **неформального** сообщения другу?",
    "explain": "`Talk soon` и `Cheers` — дружеские завершения; остальные варианты — для формальной переписки."
   }
  ],
  "summary": {
   "text": "Мнение — одной формулой (`I think… / In my opinion, …`), несогласие — через признание (`I see what you mean, but…`), жалоба — через смягчитель (`I'm sorry to bother you, but I'm afraid…`) и вопрос-просьбу (`Would it be possible to…?`). В формальном письме: `Dear Ms…`, `I am writing to…`, без сокращений, финал — `I look forward to hearing from you. Kind regards,`.",
   "example": {
    "en": "I see your point, but I'm afraid I see it differently — could we discuss it on Monday? I look forward to hearing your thoughts.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Yeah, well, you know, that's just, like, your opinion, man.",
     "src": "Чувак (Джеффри Лебовски), «Большой Лебовски» (*The Big Lebowski*, 1998)",
     "ru": "«Ну да, знаешь, это просто, типа, твоё мнение, чувак».",
     "why": "максимально расслабленный способ не согласиться — через слово `opinion`. Слова-паразиты `well`, `you know`, `like` превращают спор в шутку. На собеседовании так лучше не говорить!"
    },
    {
     "en": "If we're kind and polite, the world will be right.",
     "src": "Паддингтон (девиз тёти Люси), «Приключения Паддингтона 2» (*Paddington 2*, 2017)",
     "ru": "«Если мы добры и вежливы, мир будет в порядке».",
     "why": "главная идея урока в одной фразе — вежливость решает. Грамматически это First Conditional: `If + Present Simple, will + V1`."
    }
   ],
   "dialogue": {
    "intro": "Гость отеля жалуется на ресепшене.",
    "lines": [
     {
      "who": "Guest",
      "en": "Good evening. **I'm sorry to bother you, but I'm afraid** there's a problem with my room.",
      "ru": "Добрый вечер. Извините за беспокойство, но, боюсь, с моим номером проблема."
     },
     {
      "who": "Receptionist",
      "en": "Oh, I'm sorry to hear that. What seems to be the problem?",
      "ru": "Ой, мне жаль это слышать. В чём проблема?"
     },
     {
      "who": "Guest",
      "en": "The air conditioning isn't working, and it's really hot. **Would it be possible to** change rooms?",
      "ru": "Не работает кондиционер, и очень жарко. Можно ли поменять номер?"
     },
     {
      "who": "Receptionist",
      "en": "Let me check… **I'm afraid** we're fully booked tonight. But I can send a technician right away.",
      "ru": "Сейчас проверю… К сожалению, сегодня всё занято. Но я могу сразу отправить техника."
     },
     {
      "who": "Guest",
      "en": "**I see what you mean, but** I have an early flight tomorrow and I really need to sleep.",
      "ru": "Понимаю, но у меня завтра ранний рейс, и мне очень нужно выспаться."
     },
     {
      "who": "Receptionist",
      "en": "**That's a fair point.** How about a free upgrade to a suite on the top floor?",
      "ru": "Справедливо. Как насчёт бесплатного перевода в люкс на верхнем этаже?"
     },
     {
      "who": "Guest",
      "en": "Oh, that sounds great. **Thank you so much for your help.**",
      "ru": "О, звучит отлично. Большое спасибо за помощь."
     },
     {
      "who": "Receptionist",
      "en": "You're welcome. Here's your new key. **Have a good night!**",
      "ru": "Пожалуйста. Вот ваш новый ключ. Спокойной ночи!"
     }
    ]
   },
   "monologue": {
    "intro": "Кандидат отвечает на вопрос «Tell me about yourself» на онлайн-собеседовании.",
    "en": "Sure. **I've been working as** a junior graphic designer for two years now, mostly on social media content for small brands. **Before that, I** studied design at college and did an internship at a printing company. **I'd say I'm** good at working under pressure — **for example, I once** made a full campaign in three days when a colleague got sick. **My biggest weakness is that I sometimes** spend too long on small details, **but I've been working on it by** setting strict deadlines for each task. **I'm really interested in** this position because I'd love to work on bigger projects. **Could you tell me** what the team looks like?",
    "ru": "Конечно. Я уже два года работаю младшим графическим дизайнером, в основном делаю контент для соцсетей небольших брендов. До этого я учился на дизайнера в колледже и проходил стажировку в типографии. Я бы сказал, что хорошо работаю под давлением — например, однажды я сделал целую рекламную кампанию за три дня, когда коллега заболел. Моя главная слабость — иногда я слишком долго вожусь с мелкими деталями, но я работаю над этим: ставлю строгие дедлайны на каждую задачу. Мне очень интересна эта позиция, потому что я хотел бы работать над более крупными проектами. Не могли бы вы рассказать, как устроена команда?"
   }
  }
 }
]);
