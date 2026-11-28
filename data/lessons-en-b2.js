/*
   Библиотека уроков школы: английский B2, уроков: 30.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LESSONS_EN = (window.LESSONS_EN || []).concat([
 {
  "id": "b2-01",
  "level": "B2",
  "title": "Past Perfect Continuous и обзор всех прошедших времён",
  "goal": "Использую Past Perfect Continuous и все прошедшие времена",
  "match": [
   "Past Perfect Continuous",
   "прошедшее совершённо-длительное",
   "had been doing",
   "обзор прошедших времён",
   "past tenses review",
   "длительность до момента в прошлом",
   "Past Perfect Continuous и обзор всех прошедших времён"
  ],
  "tags": [
   "tenses",
   "past perfect continuous",
   "narrative tenses"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь: ты открываешь дверь, а твой друг стоит мокрый с головы до ног и тяжело дышит. Ты спрашиваешь, что случилось, и он объясняет: «Я **бежал** под дождём полчаса до того, как поймал такси». В обычной истории на B1 ты уже умеешь расставлять события по порядку с помощью Past Simple, Past Continuous и Past Perfect. Но без **Past Perfect Continuous** у тебя выпадает важнейший слой смысла: **сколько времени длился процесс до точки в прошлом** и **какой видимый след этот процесс оставил**. Это время делает твои рассказы, объяснения на работе и жалобы объёмными и точными."
   },
   {
    "type": "h",
    "text": "Как это устроено"
   },
   {
    "type": "p",
    "text": "**Past Perfect Continuous** показывает действие, которое началось раньше какой-то точки в прошлом, **тянулось** какое-то время и либо завершилось прямо перед этой точкой, либо всё ещё шло в тот момент."
   },
   {
    "type": "p",
    "text": "Ключевая формула:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ ==Subject + had been + V-ing==",
      "audio": "b2-01-01.mp3"
     },
     {
      "en": "➖ ==Subject + hadn't been + V-ing==",
      "audio": "b2-01-02.mp3"
     },
     {
      "en": "❓ ==Had + subject + been + V-ing?==",
      "audio": "b2-01-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "В живой речи `had` почти всегда сокращается до `'d`: *I'd been working*, *She'd been waiting*, *They'd been arguing*. Не путай с `would` — после `would` идёт инфинитив без `to` (*I'd work*), а здесь всегда стоит `been + V-ing`."
   },
   {
    "type": "p",
    "text": "Две главные ситуации, когда нужен именно **Past Perfect Continuous**:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Длительность до момента в прошлом** (отвечает на вопрос *How long?*):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __had been working__ at the agency for five years before I decided to go freelance.",
      "ru": "Я проработал в агентстве пять лет, прежде чем решил уйти на фриланс.",
      "audio": "b2-01-04.mp3"
     },
     {
      "en": "How long __had you been waiting__ when the train finally showed up?",
      "ru": "Как долго ты ждал, когда поезд наконец пришёл?",
      "audio": "b2-01-05.mp3"
     },
     {
      "en": "They __had been dating__ since university before they moved in together.",
      "ru": "Они встречались ещё со времён университета до того, как съехались.",
      "audio": "b2-01-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Видимая причина или последствие в прошлом** (действие только что закончилось, и его результат был очевиден в тот момент):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Her eyes were red because she __had been crying__.",
      "ru": "Её глаза были красными, потому что она плакала.",
      "audio": "b2-01-07.mp3"
     },
     {
      "en": "The streets were flooded — it __had been pouring__ all night. — *Улицы были затоплены",
      "ru": "всю ночь лил ливень.*",
      "audio": "b2-01-08.mp3"
     },
     {
      "en": "He was out of breath because he __had been sprinting__ to catch the last ferry.",
      "ru": "Он задыхался, потому что бежал изо всех сил, чтобы успеть на последний паром.",
      "audio": "b2-01-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение всех четырёх прошедших времён"
   },
   {
    "type": "table",
    "head": [
     "Время",
     "Формула",
     "Фокус",
     "Типичные маркеры",
     "Пример"
    ],
    "rows": [
     [
      "**Past Simple**",
      "V2 / did",
      "Факт, цепочка завершённых действий",
      "*yesterday, in 2022, then, ago*",
      "I **sent** the pitch and **closed** my laptop."
     ],
     [
      "**Past Continuous**",
      "was/were + V-ing",
      "Фон, незавершённый процесс в конкретный момент",
      "*at 6 p.m., while, as, when*",
      "I **was editing** the slides when the Wi-Fi died."
     ],
     [
      "**Past Perfect**",
      "had + V3",
      "Завершённый результат до точки в прошлом, количество",
      "*by the time, already, before, twice*",
      "By noon, I **had finished** three reports."
     ],
     [
      "**Past Perfect Continuous**",
      "had been + V-ing",
      "Длительность процесса до точки в прошлом или его видимый след",
      "*for two hours, since morning, all day, how long*",
      "I **had been staring** at the screen for hours, so my head ached."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Past Perfect Simple или Past Perfect Continuous?"
   },
   {
    "type": "p",
    "text": "Это любимая дилемма уровня B2. Всё решает фокус: **результат и счёт** против **процесса и времени**."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Результат / сколько штук** → Past Perfect Simple:"
    ]
   },
   {
    "type": "p",
    "text": "She __had written__ ten emails by lunchtime. — *К обеду она написала десять писем.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Процесс / как долго** → Past Perfect Continuous:"
    ]
   },
   {
    "type": "p",
    "text": "She __had been writing__ emails all morning, so her wrists hurt. — *Она писала письма всё утро, так что у неё разболелись запястья.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Завершённое действие** → Past Perfect Simple:"
    ]
   },
   {
    "type": "p",
    "text": "We __had repaired__ the bike, so we went for a ride. — *Мы починили велосипед и поехали кататься.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Незавершённое действие / след процесса** → Past Perfect Continuous:"
    ]
   },
   {
    "type": "p",
    "text": "His hands were covered in grease because he __had been repairing__ the bike. — *Его руки были в смазке, потому что он чинил велосипед.*"
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "p",
    "text": "В русском языке для всех четырёх английских оттенков часто используется одно и то же прошедшее время несовершенного вида: «я ждал», «она плакала», «шёл дождь»."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Фраза «Когда он пришёл, я **ждал** уже час» провоцирует русскоязычного сказать *I was waiting for an hour* ❌. Но в английском **Past Continuous** не любит указания длительности до точки (`for an hour`, `since 8 a.m.`). Как только появилась длительность **до** прошлого события — переключайся на **Past Perfect Continuous**: *When he arrived, I __had been waiting__ for an hour* ✅.",
     "Отрицание + количество почти всегда тянут к **Past Perfect Simple**, а не Continuous: *I __hadn't seen__ him for ages* (а не *hadn't been seeing*), *I __had visited__ Lisbon twice before* (а не *had been visiting*)."
    ]
   },
   {
    "type": "h",
    "text": "Тонкости и исключения"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Глаголы состояния (stative verbs)** — *know, own, belong, believe, understand* — обычно не ставятся в Continuous, даже если есть `for` или `since`:"
    ]
   },
   {
    "type": "p",
    "text": "We __had known__ each other for ten years before we started a business. — *Мы знали друг друга десять лет до того, как открыли бизнес.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Повторяющиеся действия в прошлом** тоже отлично звучат в Past Perfect Continuous:"
    ]
   },
   {
    "type": "p",
    "text": "He __had been trying__ to reach customer support all week before someone finally picked up. — *Он всю неделю пытался дозвониться в поддержку, прежде чем кто-то наконец взял трубку.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "💡 **Учебник vs живая речь:** в формальном письменном английском и на экзаменах (B2 First, IELTS) разница между *Past Continuous* и *Past Perfect Continuous* строго соблюдается. В быстрой разговорной речи носители (особенно в США) иногда упрощают Past Perfect Continuous до Past Simple или Past Continuous, если последовательность понятна из слов `before` или `after`, например: *I was waiting there for ages before he showed up*. Но если нужно чётко объяснить причину (*Why were your clothes dirty? — I'd been gardening*), носители почти всегда используют именно **Past Perfect Continuous**."
    ]
   },
   {
    "type": "p",
    "text": "Ещё пара живых примеров:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The podcast __had been running__ for three seasons before it went viral.",
      "ru": "Подкаст выходил три сезона, прежде чем стал вирусным.",
      "audio": "b2-01-10.mp3"
     },
     {
      "en": "I __had been meaning__ to text you all week, but work got crazy.",
      "ru": "Я всю неделю собирался тебе написать, но на работе начался завал.",
      "audio": "b2-01-11.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "When the bus came, I was waiting for 40 minutes",
      "good": "**When the bus came, I had been waiting for 40 minutes.**",
      "why": "С длительностью (`for 40 minutes`) до момента в прошлом вместо Past Continuous нужен Past Perfect Continuous."
     },
     {
      "bad": "We had been knowing each other for years before the wedding",
      "good": "**We had known each other for years before the wedding.**",
      "why": "Глагол состояния `know` не употребляется в Continuous."
     },
     {
      "bad": "She had been writing five articles before the deadline",
      "good": "**She had written five articles before the deadline.**",
      "why": "Когда указано точное количество завершённых результатов (`five articles`), нужен Past Perfect Simple."
     },
     {
      "bad": "I was tired because I worked all night",
      "good": "**I was tired because I had been working all night.**",
      "why": "Past Simple не подчёркивает, что процесс тянулся *до* момента усталости и вызвал её."
     },
     {
      "bad": "Had you been ever living abroad before 2020?",
      "good": "**Had you ever lived abroad before 2020?**",
      "why": "Опыт до точки в прошлом с `ever/never` передаётся через Past Perfect Simple."
     },
     {
      "bad": "He had been breaking his leg, so he couldn't ski",
      "good": "**He had broken his leg, so he couldn't ski.**",
      "why": "Мгновенное однократное действие (`break a leg`) не бывает длительным процессом."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-01-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Это привычка в прошлом",
     "Процесс в прошлом объясняет видимое последствие в тот момент",
     "Говорящий кричал в момент, когда у него уже пропал голос",
     "Это вежливая форма прошедшего времени"
    ],
    "answer": 1,
    "prompt": "В примере про голос (*My voice was completely gone because I'd been shouting...*) почему использовано `'d been shouting`?",
    "explain": "Past Perfect Continuous указывает на длительную причину, следствие которой проявилось в прошлом."
   },
   {
    "id": "b2-01-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "By Friday, she had been reading three books",
     "By Friday, she had read three books",
     "By Friday, she was reading three books",
     "By Friday, she read three books already"
    ],
    "answer": 1,
    "prompt": "Какой вариант верно передаёт фокус на завершённом количестве?",
    "explain": "Точное количество законченных объектов требует Past Perfect Simple."
   },
   {
    "id": "b2-01-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "painted",
     "was painting",
     "had been painting",
     "had painted"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "His clothes were covered in paint because he ___ the hallway all afternoon.",
    "explain": "Видимый след процесса (одежда в краске) и маркер длительности `all afternoon` до точки в прошлом требуют Past Perfect Continuous."
   },
   {
    "id": "b2-01-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "had been knowing",
     "were knowing",
     "knew",
     "had known"
    ],
    "answer": 3,
    "prompt": "Вставь слово",
    "text": "They ___ each other since college before they decided to launch a studio together.",
    "explain": "`know` — глагол состояния, поэтому при длительности до момента в прошлом используется Past Perfect Simple."
   },
   {
    "id": "b2-01-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Она жила в Берлине три года, прежде чем получила ту работу»)",
    "tiles": [
     "she",
     "had",
     "been",
     "living",
     "in Berlin",
     "for three years",
     "before",
     "she got",
     "that job",
     "was",
     "since"
    ],
    "extra": 2,
    "answer": "She had been living in Berlin for three years before she got that job.",
    "explain": "Период (`for three years`) до прошлого события (`got`) требует `had been + V-ing`."
   },
   {
    "id": "b2-01-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вопрос («Как долго ты ждал, когда он наконец написал?»)",
    "tiles": [
     "How long",
     "had",
     "you",
     "been",
     "waiting",
     "when",
     "he",
     "finally",
     "texted?",
     "did",
     "were"
    ],
    "extra": 2,
    "answer": "How long had you been waiting when he finally texted?",
    "explain": "В вопросе Past Perfect Continuous вспомогательный `had` выносится перед подлежащим."
   },
   {
    "id": "b2-01-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «We were driving for six hours before we saw a single petrol station.»",
    "answer": "We had been driving for six hours before we saw a single petrol station.",
    "accept": [],
    "explain": "Длительность до прошлого события не сочетается с Past Continuous.",
    "wasFix": true
   },
   {
    "id": "b2-01-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «У неё болели глаза, потому что она читала в темноте».",
    "answer": "Her eyes hurt because she had been reading in the dark.",
    "accept": [
     "Her eyes were hurting because she'd been reading in the dark.",
     "Her eyes were sore because she'd been reading in the dark."
    ],
    "explain": "Причина физического состояния в прошлом передаётся через Past Perfect Continuous."
   },
   {
    "id": "b2-01-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Я успешно починил раковину до того, как пришёл сантехник",
     "Я какое-то время возился с ремонтом раковины, и из-за этого на кухне был бардак",
     "Я собираюсь починить раковину, когда уберу на кухне",
     "Я бы починил раковину, если бы на кухне было чисто"
    ],
    "answer": 1,
    "audio": "I'd been trying to fix the sink myself, so the kitchen was a total mess.",
    "prompt": "Что означает эта фраза?",
    "explain": "`'d been trying` — это сокращение от `had been trying`, объясняющее причину беспорядка."
   },
   {
    "id": "b2-01-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "looked",
     "was looking",
     "had been looking",
     "has been looking"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Sam",
      "en": "Why did Tom quit so suddenly?"
     },
     {
      "who": "Nina",
      "en": "Honestly, it wasn't sudden at all. He ___ for another job for months before he handed in his notice."
     },
     {
      "who": "Sam",
      "en": "Really? He didn't say a word to me."
     }
    ],
    "explain": "Поиск работы длился месяцы до момента увольнения в прошлом (`handed in`)."
   }
  ],
  "summary": {
   "text": "Используй **Past Perfect Continuous** (`had been + V-ing`), чтобы показать длительность действия до точки в прошлом или объяснить его видимый след. Если важен результат, количество или перед тобой глагол состояния — выбирай **Past Perfect Simple** (`had + V3`).",
   "example": {
    "en": "Her hands were freezing because she'd been waiting outside for almost an hour.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "…he knew he had done nothing wrong but, one morning, he was arrested.",
     "src": "Франц Кафка, «Процесс» (*The Trial*, 1925; англ. перевод Дэвида Уилли, Project Gutenberg), первая фраза романа",
     "ru": "«…он знал, что ничего плохого не сделал, но однажды утром его арестовали.»",
     "why": "три прошедших слоя в одной фразе: `knew` (Past Simple — точка истории), `had done` (Past Perfect — то, что было ещё раньше) и пассив `was arrested`."
    },
    {
     "en": "I had a farm in Africa, at the foot of the Ngong Hills.",
     "src": "Карен Бликсен (Мерил Стрип), «Из Африки» (*Out of Africa*, 1985) — первая фраза фильма и книги",
     "ru": "«У меня была ферма в Африке, у подножия холмов Нгонг.»",
     "why": "классический зачин рассказа: Past Simple `had` открывает историю, после него рассказчик может «нырять» глубже — в Past Perfect и Past Perfect Continuous."
    }
   ],
   "dialogue": {
    "intro": "Лена и Марк встречаются в кофейне после тяжёлого запуска проекта.",
    "lines": [
     {
      "who": "Mark",
      "en": "You look way more relaxed today. Did you finally get some sleep?",
      "ru": "Ты сегодня выглядишь куда спокойнее. Наконец выспалась?"
     },
     {
      "who": "Lena",
      "en": "Honestly, I slept for eleven hours straight. Before yesterday's launch, I **had been surviving** on cold brew and five hours of sleep a night.",
      "ru": "Честно, я проспала одиннадцать часов подряд. До вчерашнего запуска я держалась на колд-брю и пяти часах сна в сутки."
     },
     {
      "who": "Mark",
      "en": "No wonder you looked like a zombie on Monday. Wait — didn't the client change the design at the last minute?",
      "ru": "Неудивительно, что в понедельник ты выглядела как зомби. Погоди — клиент же вроде поменял дизайн в последний момент?"
     },
     {
      "who": "Lena",
      "en": "Don't remind me. We **had been testing** the final version for two weeks when they suddenly asked for a brand-new colour scheme.",
      "ru": "Не напоминай. Мы тестировали финальную версию две недели, когда они вдруг попросили совершенно новую цветовую схему."
     },
     {
      "who": "Mark",
      "en": "Come on, you're joking. What did Alex say?",
      "ru": "Да ладно, ты шутишь. И что сказал Алекс?"
     },
     {
      "who": "Lena",
      "en": "He was furious, obviously. He **had already sent** the files to the developers, and they **were getting** ready to push the update.",
      "ru": "Он был в ярости, понятно дело. Он уже отправил файлы разработчикам, а те уже готовились выкатывать обновление."
     },
     {
      "who": "Mark",
      "en": "So how did you pull it off?",
      "ru": "И как вы выкрутились?"
     },
     {
      "who": "Lena",
      "en": "Well, turns out Maya **had been quietly saving** an alternative palette on her laptop just in case. She literally saved the whole release.",
      "ru": "Ну, оказалось, Майя всё это время тихонько хранила запасную палитру у себя на ноутбуке на всякий случай. Она буквально спасла весь релиз."
     },
     {
      "who": "Mark",
      "en": "Buy that woman dinner immediately. By the way, how long **had you been working** with that client before this happened?",
      "ru": "Немедленно своди её на ужин. Кстати, как долго вы работали с этим клиентом до этого случая?"
     },
     {
      "who": "Lena",
      "en": "Almost a year, and they **had never pulled** anything like that before. Anyway, it's live now, so I'm officially off duty.",
      "ru": "Почти год, и они никогда раньше ничего такого не выкидывали. В общем, всё уже в проде, так что я официально отдыхаю."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение подруге о неожиданной поездке в горы.",
    "en": "\"So I finally made it back from Georgia, and honestly, the trip was wild. I **had been planning** that hike for almost six months, checking the weather every single day. When I landed in Tbilisi, it **had been raining** non-stop for two days, so the trails were basically mud slides. I was ready to give up and just eat khinkali all week. Luckily, I met two locals at the hostel who **had been waiting** for a fourth person to split a car to Kazbegi. By the time we drove up into the mountains, the clouds **had cleared**, and the view was unreal. My legs were shaking the next morning because we **had been climbing** uphill for five hours, but it was totally worth it.\"",
    "ru": "*Перевод:* «В общем, я наконец вернулась из Грузии, и честно — поездка была сумасшедшей. Я планировала этот поход почти полгода и каждый день проверяла погоду. Когда я приземлилась в Тбилиси, дождь лил без остановки уже два дня, так что тропы превратились в грязевые горки. Я уже была готова сдаться и просто есть хинкали всю неделю. К счастью, в хостеле я познакомилась с двумя местными, которые ждали четвёртого человека, чтобы разделить машину до Казбеги. К тому моменту, как мы поднялись в горы, тучи разошлись, и вид был нереальный. На следующее утро у меня тряслись ноги, потому что мы поднимались в гору пять часов, но оно того полностью стоило»."
   }
  }
 },
 {
  "id": "b2-02",
  "level": "B2",
  "title": "Future Perfect, Future Continuous и Future Perfect Continuous",
  "goal": "Говорю о будущем точно: will have done, will be doing",
  "match": [
   "Future Perfect",
   "Future Continuous",
   "Future Perfect Continuous",
   "will have done",
   "will be doing",
   "By 2030",
   "будущее совершённое",
   "Future Perfect, Future Continuous и Future Perfect Continuous"
  ],
  "tags": [
   "tenses",
   "future perfect",
   "future continuous",
   "future perfect continuous"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне B1 ты научился говорить о планах и прогнозах (*I'll call you*, *I'm going to move*). Но как сказать коллеге, что **к пятнице ты уже закончишь презентацию**, или другу, что **в это время в субботу ты будешь лететь над Атлантикой**, или на собеседовании, что **к концу года ты проработаешь в IT уже семь лет**? Именно для таких точных «координат в будущем» в английском есть три продвинутых времени: **Future Continuous**, **Future Perfect** и **Future Perfect Continuous**."
   },
   {
    "type": "h",
    "text": "Механика трёх «дальнобойных» времён будущего"
   },
   {
    "type": "p",
    "text": "Представь линию времени и поставь флажок в будущем — например, **пятница, 18:00** или **2030 год**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Future Continuous** (`will be + V-ing`): ты подлетаешь к флажку на камере",
      "ru": "действие **в самом разгаре** ровно в этот момент.",
      "audio": "b2-02-01.mp3"
     },
     {
      "en": "**Future Perfect** (`will have + V3`): ты подлетаешь к флажку",
      "ru": "действие **уже завершено** раньше него, есть готовый результат.",
      "audio": "b2-02-02.mp3"
     },
     {
      "en": "**Future Perfect Continuous** (`will have been + V-ing`): ты подлетаешь к флажку",
      "ru": "ты считаешь, **как долго к этому моменту** тянется процесс.",
      "audio": "b2-02-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Формулы-схемы"
   },
   {
    "type": "table",
    "head": [
     "Время",
     "➕ Утверждение",
     "➖ Отрицание",
     "❓ Вопрос"
    ],
    "rows": [
     [
      "**Future Continuous**",
      "==will be + V-ing==",
      "==won't be + V-ing==",
      "==Will + S + be + V-ing?=="
     ],
     [
      "**Future Perfect**",
      "==will have + V3==",
      "==won't have + V3==",
      "==Will + S + have + V3?=="
     ],
     [
      "**Future Perfect Continuous**",
      "==will have been + V-ing==",
      "==won't have been + V-ing==",
      "==Will + S + have been + V-ing?=="
     ]
    ]
   },
   {
    "type": "h",
    "text": "Когда какое время выбирать"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Future Continuous — процесс в точке будущего и вежливые вопросы о планах"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This time next week, I__'ll be lying__ on a beach in Crete.",
      "ru": "В это время на следующей неделе я буду лежать на пляже на Крите.",
      "audio": "b2-02-04.mp3"
     },
     {
      "en": "Don't call between two and three — we__'ll be recording__ the podcast. — *Не звони с двух до трёх",
      "ru": "мы будем записывать подкаст.*",
      "audio": "b2-02-05.mp3"
     },
     {
      "en": "__Will you be using__ the car tonight? — *Ты будешь пользоваться машиной сегодня вечером?* (⚡ Вежливый, ненавязчивый вопрос о планах без давления",
      "ru": "мягче, чем *Can I borrow your car?*).",
      "audio": "b2-02-06.mp3"
     },
     {
      "en": "I__'ll be passing__ by your office anyway, so I can drop off the charger.",
      "ru": "Я всё равно буду проходить мимо твоего офиса, так что могу занести зарядку.",
      "audio": "b2-02-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Future Perfect — результат к дедлайну"
   },
   {
    "type": "p",
    "text": "Главный маркер — предлог **by** (*by Friday, by 2030, by the time you wake up, by the end of the month*)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "By 2030, most cities __will have switched__ to electric buses.",
      "ru": "К 2030 году большинство городов перейдёт на электробусы.",
      "audio": "b2-02-08.mp3"
     },
     {
      "en": "__Will you have finished__ the draft by 5 p.m.?",
      "ru": "Ты закончишь черновик к пяти вечера?",
      "audio": "b2-02-09.mp3"
     },
     {
      "en": "By the time we reach the gate, the plane __will have already taken__ off.",
      "ru": "К тому моменту, как мы дойдём до выхода, самолёт уже взлетит.",
      "audio": "b2-02-10.mp3"
     },
     {
      "en": "I hope I__'ll have paid__ off my student loan before I turn thirty.",
      "ru": "Надеюсь, я выплачу учебный кредит до того, как мне исполнится тридцать.",
      "audio": "b2-02-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Future Perfect Continuous — стаж и длительность к точке в будущем"
   },
   {
    "type": "p",
    "text": "Всегда нужны **два** элемента: точка в будущем (`by June`, `next month`) и длительность (`for ten years`, `for three hours`)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "By June, I__'ll have been living__ in Berlin for five years.",
      "ru": "К июню будет уже пять лет, как я живу в Берлине.",
      "audio": "b2-02-12.mp3"
     },
     {
      "en": "By the time the marathon ends, they__'ll have been running__ for over four hours.",
      "ru": "К концу марафона они будут бежать уже больше четырёх часов.",
      "audio": "b2-02-13.mp3"
     },
     {
      "en": "Next Tuesday, we__'ll have been dating__ for exactly two years.",
      "ru": "В следующий вторник будет ровно два года, как мы встречаемся.",
      "audio": "b2-02-14.mp3"
     },
     {
      "en": "She__'ll be__ exhausted — she__'ll have been teaching__ back-to-back classes since 8 a.m. — *Она будет без сил",
      "ru": "к тому моменту она будет вести уроки подряд с восьми утра.*",
      "audio": "b2-02-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«К пятнице я сделаю» → *By Friday I will do* ❌.** В русском нет отдельной формы для «сделаю к сроку», поэтому мы ставим обычное будущее. В английском связка `by + время` почти автоматически требует **Future Perfect**: *By Friday I __will have done__ it* ✅.",
     "**Придаточное времени с `by the time` / `when` / `before`:** после них **нельзя** ставить `will`! Даже если речь про 2050 год, в придаточном стоит **Present Simple**:"
    ]
   },
   {
    "type": "p",
    "text": "*By the time you __get__ (не will get!) home, I__'ll have cooked__ dinner.*"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Глаголы состояния в Future Perfect Continuous:** с *know, own, be, have (владеть)* вместо `will have been + V-ing` ставь **Future Perfect Simple**:"
    ]
   },
   {
    "type": "p",
    "text": "*By December, I__'ll have known__ her for ten years* (а не *will have been knowing*)."
   },
   {
    "type": "h",
    "text": "Тонкости и живой английский"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "💡 **Предположения о настоящем:** и Future Continuous, и Future Perfect носители часто используют, чтобы **догадаться**, что происходит прямо сейчас!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't text Max now — he__'ll be driving__. — *Не пиши Максу сейчас",
      "ru": "он наверняка за рулём.*",
      "audio": "b2-02-16.mp3"
     },
     {
      "en": "They left two hours ago, so they__'ll have landed__ by now.",
      "ru": "Они вылетели два часа назад, так что уже наверняка приземлились.",
      "audio": "b2-02-17.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "🗣️ **В устной речи** `will have` сжимается в быстрое `/wɪləv/` (*I'll've finished*), а `won't have` — в `/woʊntəv/`. На письме двойное сокращение `I'll've` в деловых текстах не используют — пишут `I'll have` или `I will have`."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "By tomorrow I will finish the presentation",
      "good": "**By tomorrow I will have finished the presentation.**",
      "why": "С `by + время` для завершённого результата нужен Future Perfect, а не Future Simple."
     },
     {
      "bad": "By the time she will arrive, the meeting will have started",
      "good": "**By the time she arrives, the meeting will have started.**",
      "why": "После `by the time`, `when`, `before` будущее выражается через Present Simple, без `will`."
     },
     {
      "bad": "Next week I will have been owning this car for five years",
      "good": "**Next week I will have owned this car for five years.**",
      "why": "`Own` — глагол состояния, поэтому используется Future Perfect Simple."
     },
     {
      "bad": "This time tomorrow I will fly to Tokyo",
      "good": "**This time tomorrow I will be flying to Tokyo.**",
      "why": "Для процесса, который будет идти в конкретный момент в будущем, нужен Future Continuous."
     },
     {
      "bad": "Will you use the projector during the afternoon session? *(если цель — вежливо уточнить планы)*",
      "good": "**Will you be using the projector during the afternoon session?**",
      "why": "Future Simple здесь может прозвучать как просьба или проверка согласия, а Future Continuous — нейтральный вежливый вопрос о планах."
     },
     {
      "bad": "By 8 p.m. we will be driving for six hours",
      "good": "**By 8 p.m. we will have been driving for six hours.**",
      "why": "Как только добавляется длительность (`for six hours`) к будущей точке, Future Continuous меняется на Future Perfect Continuous."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-02-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Ведущий закончит шоу в следующем месяце",
     "Указана длительность процесса (`for ten years`) к конкретной точке в будущем (`next month`)",
     "Это вежливый вопрос о планах",
     "Действие происходит прямо сейчас"
    ],
    "answer": 1,
    "prompt": "В примере (*Next month I'll have been hosting this show for ten years*) почему выбрано Future Perfect Continuous?",
    "explain": "Сочетание будущей точки отсчёта и длительности процесса требует Future Perfect Continuous."
   },
   {
    "id": "b2-02-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Do you go past the post office today?",
     "Will you go past the post office today?",
     "Will you be going past the post office today?",
     "Will you have gone past the post office today?"
    ],
    "answer": 2,
    "prompt": "Какая фраза звучит как самый вежливый и ненавязчивый вопрос о планах коллеги?",
    "explain": "Future Continuous используется для тактичных вопросов о чьих-то планах без нажима."
   },
   {
    "id": "b2-02-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "will arrive",
     "arrive",
     "will have arrived",
     "arrived"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "By the time we ___ at the stadium, the opening act will have already finished.",
    "explain": "В придаточных времени после `by the time` используется Present Simple, а не `will`."
   },
   {
    "id": "b2-02-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "will have slept",
     "sleeps",
     "will be sleeping",
     "will have been sleeping"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Don't ring the doorbell at 9 p.m. — the baby ___.",
    "explain": "Действие будет в процессе в конкретный момент в будущем (9 вечера)."
   },
   {
    "id": "b2-02-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («К 2030 году они построят три новых моста»)",
    "tiles": [
     "By 2030,",
     "they",
     "will",
     "have",
     "built",
     "three",
     "new bridges.",
     "been",
     "building"
    ],
    "extra": 2,
    "answer": "By 2030, they will have built three new bridges.",
    "explain": "Завершённый результат с точным количеством к будущему сроку требует Future Perfect Simple."
   },
   {
    "id": "b2-02-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («К сентябрю я буду учить испанский уже два года»)",
    "tiles": [
     "By September,",
     "I",
     "will",
     "have",
     "been",
     "learning",
     "Spanish",
     "for",
     "two years.",
     "be",
     "since"
    ],
    "extra": 2,
    "answer": "By September, I will have been learning Spanish for two years.",
    "explain": "Точка в будущем + период `for two years` = `will have been + V-ing`."
   },
   {
    "id": "b2-02-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «By next Friday, we will have been knowing each other for a whole year.»",
    "answer": "By next Friday, we will have known each other for a whole year.",
    "accept": [],
    "explain": "Глагол состояния `know` не употребляется в форме Continuous.",
    "wasFix": true
   },
   {
    "id": "b2-02-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «К тому моменту, как ты прочтёшь это сообщение, я уже сяду в поезд» (используй *get on the train*).",
    "answer": "By the time you read this message, I will have already got on the train.",
    "accept": [
     "I'll have already gotten on the train",
     "I'll already have got on the train."
    ],
    "explain": "Present Simple после `by the time` и Future Perfect для завершённого действия до этого момента."
   },
   {
    "id": "b2-02-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "О далёком будущем",
     "О предположении, что действие уже завершилось к настоящему моменту",
     "О сожалении о прошлом",
     "О регулярном расписании"
    ],
    "answer": 1,
    "audio": "They left at six, so they'll have crossed the border by now.",
    "prompt": "О каком времени реально говорит спикер?",
    "explain": "`will have + V3` с маркером `by now` выражает уверенную догадку о том, что уже произошло."
   },
   {
    "id": "b2-02-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "will have run",
     "will be running",
     "will have been running",
     "run"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "Can we do a quick call at 4 p.m.?"
     },
     {
      "who": "Tanya",
      "en": "Sorry, I can't — I ___ a client demo from 3:30 to 4:30."
     },
     {
      "who": "Max",
      "en": "No worries, let's aim for 5 then."
     }
    ],
    "explain": "В 16:00 презентация будет в самом разгаре, нужен Future Continuous."
   }
  ],
  "summary": {
   "text": "Смотри на точку в будущем: если действие будет **в процессе** — бери **Future Continuous** (`will be doing`), если **уже завершится к сроку (`by`)** — **Future Perfect** (`will have done`), если считаешь **длительность процесса к сроку** — **Future Perfect Continuous** (`will have been doing`). После `by the time / when` всегда ставь Present Simple, без `will`.",
   "example": {
    "en": "By the end of this year, I'll have been living abroad for three years, and this time next month I'll be celebrating with friends.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Winter is coming.",
     "src": "девиз дома Старков, «Игра престолов» (*Game of Thrones*, 2011)",
     "ru": "«Зима близко.»",
     "why": "`is coming` — Present Continuous для неизбежного будущего, которое уже «в пути». Сравни с формами урока: *By March, winter **will have come*** (результат к моменту) и *This time next week we **will be fighting** the cold* (процесс в точке будущего)."
    }
   ],
   "dialogue": {
    "intro": "Оля и Дэн обсуждают переезд Оли в Лиссабон в рабочем зуме.",
    "lines": [
     {
      "who": "Dan",
      "en": "Wait, you're actually flying out on Sunday? That came around so fast!",
      "ru": "Погоди, ты реально улетаешь в воскресенье? Как быстро время пролетело!"
     },
     {
      "who": "Olya",
      "en": "Tell me about it. This time on Monday, I**'ll be unpacking** boxes in a tiny flat with no Wi-Fi.",
      "ru": "И не говори. В это время в понедельник я буду разбирать коробки в крошечной квартире без вайфая."
     },
     {
      "who": "Dan",
      "en": "Classic. **Will you have finished** handing over your current accounts before you leave?",
      "ru": "Классика. Ты успеешь закончить передачу текущих клиентов до отъезда?"
     },
     {
      "who": "Olya",
      "en": "Yep, by Friday afternoon I**'ll have wrapped up** all three projects and updated the docs.",
      "ru": "Ага, к вечеру пятницы я закрою все три проекта и обновлю документацию."
     },
     {
      "who": "Dan",
      "en": "Impressive. And **will you be working** from the Lisbon co-working space right away, or taking a few days off?",
      "ru": "Впечатляет. А ты сразу будешь работать из лиссабонского коворкинга или возьмёшь пару выходных?"
     },
     {
      "who": "Olya",
      "en": "I'm taking Monday and Tuesday off. By Wednesday morning, I**'ll have been living** out of a suitcase for two weeks, so I really need forty-eight hours to feel human again.",
      "ru": "Беру понедельник и вторник. К утру среды я буду жить на чемоданах уже две недели, так что мне реально нужны сорок восемь часов, чтобы снова почувствовать себя человеком."
     },
     {
      "who": "Dan",
      "en": "Fair enough. Hey, **will you be coming** back for the company retreat in October?",
      "ru": "Справедливо. Слушай, а ты приедешь обратно на корпоративный выезд в октябре?"
     },
     {
      "who": "Olya",
      "en": "Definitely. By the time the retreat starts, I**'ll have settled** in completely — and hopefully I**'ll have learned** enough Portuguese to order coffee without panicking.",
      "ru": "Обязательно. К началу выезда я уже полностью обоснуюсь — и, надеюсь, выучу достаточно португальского, чтобы заказывать кофе без паники."
     },
     {
      "who": "Dan",
      "en": "Well, if you don't reply on Monday, I**'ll assume** you**'ll be eating** pastel de nata by the river.",
      "ru": "Ну, если не ответишь в понедельник, я решу, что ты в этот момент ешь паштел-де-ната у реки."
     }
    ]
   },
   "monologue": {
    "intro": "Ответ на вопрос «Где ты видишь себя через пять лет?» на тренировке перед собеседованием.",
    "en": "\"Honestly, five years feels like a lifetime in tech, so I try to think in concrete milestones. By the end of next year, I **will have led** at least two full product launches from discovery to release. Three years from now, I **will have been working** in product analytics for almost a decade, so I'd love to be mentoring junior analysts rather than just pulling data myself. By 2031, I hope AI tools **will have automated** most of the repetitive reporting, which means teams **will be spending** far more time on actual user research. Whatever happens, I definitely **won't be sitting** still in the same role doing the exact same tasks.\"",
    "ru": "*Перевод:* «Честно говоря, пять лет в технологиях кажутся целой вечностью, поэтому я стараюсь думать конкретными вехами. К концу следующего года я проведу как минимум два полных запуска продукта от исследования до релиза. Через три года будет почти десять лет, как я работаю в продуктовой аналитике, поэтому мне бы хотелось наставлять джуниоров, а не просто самой выгружать данные. Надеюсь, к 2031 году ИИ-инструменты автоматизируют большую часть рутинной отчётности, а значит, команды будут тратить гораздо больше времени на реальные исследования пользователей. Что бы ни случилось, я точно не буду сидеть на месте в той же роли, делая одни и те же задачи»."
   }
  }
 },
 {
  "id": "b2-03",
  "level": "B2",
  "title": "Future in the past: was going to / would / was about to / was due to",
  "goal": "Говорю о будущем в прошлом: was going to, was about to",
  "match": [
   "Future in the past",
   "будущее в прошедшем",
   "was going to",
   "was about to",
   "would",
   "was due to",
   "несбывшиеся планы",
   "Future in the past: was going to / would / was about to / was due to"
  ],
  "tags": [
   "tenses",
   "future in the past",
   "modals"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Мы постоянно рассказываем о планах, которые сорвались, о предчувствиях из прошлого или о том, что **вот-вот должно было случиться**: «Я собирался тебе позвонить, но сел телефон», «Я уже собирался выходить, когда пошёл град», «Тогда я ещё не знал, что этот случай изменит мою жизнь». В английском для этого работает целая система — **Future in the past** («будущее с точки зрения прошлого»). На уровне B2 она нужна каждый день: в сторителлинге, в деловых оправданиях, в пересказах и в новостях."
   },
   {
    "type": "h",
    "text": "Как это устроено"
   },
   {
    "type": "p",
    "text": "Правило простое и элегантное: ты берёшь привычные способы говорить о будущем из настоящего времени и **сдвигаешь их на шаг назад в прошлое**."
   },
   {
    "type": "table",
    "head": [
     "Будущее из настоящего",
     "Будущее из прошлого (Future in the past)",
     "Главный оттенок смысла"
    ],
    "rows": [
     [
      "`am/is/are going to`",
      "==was / were going to + V1==",
      "Намерение или план в прошлом (часто не сбывшийся)"
     ],
     [
      "`will`",
      "==would + V1==",
      "Прогноз, обещание, судьба/поворот в рассказе"
     ],
     [
      "`am/is/are about to`",
      "==was / were about to + V1==",
      "Действие «вот-вот через секунду» (часто прерванное)"
     ],
     [
      "`am/is/are doing`",
      "==was / were + V-ing==",
      "Твёрдая договорённость (билеты, запись, встреча)"
     ],
     [
      "`am/is/are due to`",
      "==was / were due to + V1==",
      "Официальное расписание, график, дедлайн"
     ],
     [
      "`am/is/are to` (формал.)",
      "==was / were to + V1==",
      "Судьбоносное событие в биографии / официальный приказ"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем каждый инструмент с примерами"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `was / were going to` — намерение (чаще всего сорвавшееся)"
   },
   {
    "type": "p",
    "text": "Если ты говоришь `I was going to...`, собеседник почти автоматически ждёт `...but`!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __was going to__ text you back, but I got stuck in back-to-back calls.",
      "ru": "Я собирался тебе ответить, но застрял на созвонах один за другим.",
      "audio": "b2-03-01.mp3"
     },
     {
      "en": "We __were going to__ rent a flat near the park, but the landlord raised the price.",
      "ru": "Мы собирались снять квартиру у парка, но хозяин поднял цену.",
      "audio": "b2-03-02.mp3"
     },
     {
      "en": "__Were you going to__ tell me about the job offer, or keep it a secret?",
      "ru": "Ты собирался рассказать мне про оффер или держать это в секрете?",
      "audio": "b2-03-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `was / were about to` — «уже занёс руку», за секунду до действия"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __was just about to__ press \"Send\" when I spotted a typo in the CEO's name.",
      "ru": "Я уже буквально собирался нажать «Отправить», когда заметил опечатку в имени гендиректора.",
      "audio": "b2-03-04.mp3"
     },
     {
      "en": "The concert __was about to__ start when the lights went out.",
      "ru": "Концерт вот-вот должен был начаться, как вдруг погас свет.",
      "audio": "b2-03-05.mp3"
     },
     {
      "en": "Don't worry, I __wasn't about to__ let him pay for the whole table.",
      "ru": "*Не переживай, я вовсе не собирался позволить ему платить за весь стол.* (⚡ В отрицании `wasn't about to` означает категорический отказ: «и не думал этого делать!»).",
      "audio": "b2-03-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `would` — взгляд вперёд из рассказа, обещания и «знак судьбы»"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Little did we know that this tiny side project __would become__ our main income.",
      "ru": "Мы тогда и не подозревали, что этот крошечный пет-проект станет нашим главным доходом.",
      "audio": "b2-03-07.mp3"
     },
     {
      "en": "He promised he __would be__ back before midnight.",
      "ru": "Он пообещал, что вернётся до полуночи.",
      "audio": "b2-03-08.mp3"
     },
     {
      "en": "She left the town at eighteen and __would never return__.",
      "ru": "Она уехала из города в восемнадцать лет и больше туда не вернулась.",
      "audio": "b2-03-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. `was / were due to` и `was / were supposed to` — график и ожидания"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The flight __was due to__ depart at 7:15, but fog delayed it by three hours.",
      "ru": "Рейс должен был вылететь по расписанию в 7:15, но туман задержал его на три часа.",
      "audio": "b2-03-10.mp3"
     },
     {
      "en": "The new policy __was due to__ take effect in April.",
      "ru": "Новые правила должны были вступить в силу в апреле.",
      "audio": "b2-03-11.mp3"
     },
     {
      "en": "We __were supposed to__ meet at the station, but he went to the wrong exit.",
      "ru": "Мы должны были встретиться на вокзале, но он пошёл не к тому выходу.",
      "audio": "b2-03-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "5. `was / were + V-ing` — сорвавшаяся договорённость"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I couldn't stay late because I __was meeting__ my sister at the airport.",
      "ru": "Я не мог задержаться, потому что встречал сестру в аэропорту (была твёрдая договорённость).",
      "audio": "b2-03-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "В русском «я сказал, что **приду**» звучит в будущем времени. Русскоязычные автоматически переводят *I said I will come* ❌. Если главное предложение в прошлом (`said`, `knew`, `thought`, `promised`), в придаточном включается **Future in the past**: *I said I __would come__* ✅.",
     "**Тонкость с `was going to` vs `would`:** нельзя заменить `was going to` на `would` в простом независимом предложении про личный план! Нельзя сказать *I would call you, but I forgot* ❌ (это звучит как неполное условное «я бы позвонил...»). Для незавершённого намерения говори только *I __was going to__ call you, but I forgot* ✅.",
     "**Усиление «я собирался, но точно не сделал»:** в книжном и деловом стиле встречается перфектный инфинитив `was going to have done` / `was due to have started`:"
    ]
   },
   {
    "type": "p",
    "text": "*We __were going to have__ finished by May, but the supplier pulled out.* — *Мы планировали закончить ещё к маю, но поставщик отказался.* В повседневной речи чаще хватает обычного `was going to finish`."
   },
   {
    "type": "h",
    "text": "US vs UK и живая речь"
   },
   {
    "type": "tip",
    "emoji": "🗣️",
    "text": "В разговорном английском (и в США, и в Британии) `was going to` звучит как **`was gonna`** (`/wəz ˈɡʌnə/`): *I was gonna call you!* Писать `gonna` в деловых письмах и эссе нельзя, а вот узнавать на слух обязательно — в фильмах и подкастах полная форма `was going to` почти не звучит в быстром темпе."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I would buy milk, but the shop was closed",
      "good": "**I was going to buy milk, but the shop was closed.**",
      "why": "`Would` нельзя использовать для обычного сорвавшегося намерения в независимом предложении."
     },
     {
      "bad": "She promised she will send the contract today",
      "good": "**She promised she would send the contract today.**",
      "why": "После глагола в прошлом (`promised`) будущее `will` сдвигается в `would`."
     },
     {
      "bad": "The train was about to leave at 14:30 according to the timetable",
      "good": "**The train was due to leave at 14:30 according to the timetable.**",
      "why": "Для официального расписания используется `was due to`, а `was about to` описывает момент «прямо через секунду» (без точного времени на часах)."
     },
     {
      "bad": "I was about to starting dinner when you knocked",
      "good": "**I was about to start dinner when you knocked.**",
      "why": "После `about to` всегда идёт инфинитив `V1`, а не `-ing`."
     },
     {
      "bad": "We were going to went to Rome, but tickets got too pricey",
      "good": "**We were going to go to Rome, but tickets got too pricey.**",
      "why": "После `was/were going to` стоит базовая форма глагола (`V1`), не прошедшая."
     },
     {
      "bad": "He wasn't about to apologize — значит «он собирался извиниться чуть позже»",
      "good": "**He wasn't about to apologize — значит «он и не думал / категорически отказывался извиняться».**",
      "why": "Отрицательная форма `not about to` выражает твёрдое нежелание, а не время."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-03-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Официальное расписание закрытия через год",
     "Момент за секунду до действия, которое было прервано",
     "Привычку закрывать компании",
     "Вежливое предположение"
    ],
    "answer": 1,
    "prompt": "В примере (*We were literally about to shut the company down...*) какой оттенок передаёт `were about to`?",
    "explain": "`was/were about to` обозначает действие на самом пороге совершения."
   },
   {
    "id": "b2-03-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I would email him, but I lost his address",
     "I will going to email him, but I lost his address",
     "I was going to email him, but I lost his address",
     "I was due to email him, but I lost his address"
    ],
    "answer": 2,
    "prompt": "Выбери верное предложение о сорвавшемся намерении:",
    "explain": "Для личных намерений, которые не состоялись, используется `was/were going to`."
   },
   {
    "id": "b2-03-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "was due to",
     "would",
     "was about",
     "was going"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "The conference ___ start on Monday, but the venue had a power cut.",
    "explain": "Запланированное по графику мероприятие передаётся через `was due to + V1`."
   },
   {
    "id": "b2-03-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "is going to",
     "will",
     "would",
     "was about to"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Nobody realized at the time that the tiny startup ___ change the whole industry.",
    "explain": "Для взгляда в будущее из точки рассказа (`realized at the time`) используется `would`."
   },
   {
    "id": "b2-03-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Я уже собирался выходить, когда зазвонил телефон»)",
    "tiles": [
     "I",
     "was",
     "just",
     "about",
     "to",
     "leave",
     "when",
     "the phone",
     "rang.",
     "leaving",
     "would"
    ],
    "extra": 2,
    "answer": "I was just about to leave when the phone rang.",
    "explain": "Конструкция `was (just) about to + V1` описывает прерванный момент перед действием."
   },
   {
    "id": "b2-03-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Мы не собирались тратить столько денег»)",
    "tiles": [
     "We",
     "weren't",
     "going",
     "to",
     "spend",
     "that much",
     "money.",
     "spent",
     "wouldn't"
    ],
    "extra": 2,
    "answer": "We weren't going to spend that much money.",
    "explain": "После `weren't going to` идёт инфинитив `spend`."
   },
   {
    "id": "b2-03-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "He told me he will pick me up from the airport.",
    "answer": 4,
    "fixed": "He told me he would pick me up from the airport.",
    "explain": "После `told` в прошлом будущее переходит в `would`."
   },
   {
    "id": "b2-03-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Он и не думал сдаваться» (используй конструкцию с *about to*).",
    "answer": "He wasn't about to give up.",
    "accept": [
     "He was not about to give up."
    ],
    "explain": "`wasn't about to + V1` означает категорический отказ что-либо делать."
   },
   {
    "id": "b2-03-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Купил билеты по двойной цене",
     "Хотел забронировать билеты вчера вечером, но не стал из-за роста цены",
     "Собирается купить билеты сегодня вечером",
     "Отменил уже купленные билеты"
    ],
    "answer": 1,
    "audio": "I was gonna book the flights last night, but the price doubled.",
    "prompt": "Что сделал говорящий?",
    "explain": "`was gonna` = разговорное `was going to`, обозначающее несостоявшееся намерение."
   },
   {
    "id": "b2-03-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "would",
     "was going to",
     "was due to",
     "am going to"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Ben",
      "en": "Did you watch the match last night?"
     },
     {
      "who": "Leo",
      "en": "Not live. I ___ watch it with Sam, but he caught a cold, so I watched the highlights this morning."
     },
     {
      "who": "Ben",
      "en": "Good call, the first half was boring anyway."
     }
    ],
    "explain": "Личный план с другом, который отменился, передаётся через `was going to`."
   }
  ],
  "summary": {
   "text": "Чтобы говорить о будущем из точки в прошлом, сдвигай формы назад: **`was going to`** — намерение (обычно сорвавшееся), **`was about to`** — за секунду до действия, **`was due to`** — официальное расписание, **`would`** — прогнозы, обещания и повороты судьбы в рассказе. Отрицание **`wasn't about to`** значит «и не думал этого делать».",
   "example": {
    "en": "I was just about to leave the office when my boss told me the deadline would be moved to Friday.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "When I said I would never leave you.",
     "src": "Ильза Лунд, «Касабланка» (*Casablanca*, 1942)",
     "ru": "«Когда я сказала, что никогда тебя не оставлю.»",
     "why": "`said I would never leave` — будущее в прошлом: в момент обещания уход был «будущим», поэтому `will` сдвигается в `would`. Рик отвечает: *\"And you never will.\"* — возвращаясь из прошлого в настоящее."
    }
   ],
   "dialogue": {
    "intro": "Тим звонит Кате после того, как опоздал на её день рождения.",
    "lines": [
     {
      "who": "Tim",
      "en": "Kate, I am so sorry! I **was going to** be there by seven, I swear.",
      "ru": "Катя, мне так жаль! Я собирался быть там к семи, клянусь."
     },
     {
      "who": "Kate",
      "en": "Tim, it's half past eight. Where on earth have you been?",
      "ru": "Тим, уже половина девятого. Где тебя вообще носило?"
     },
     {
      "who": "Tim",
      "en": "Okay, don't laugh. I **was just about to** lock my front door when my neighbour's cat bolted right into my flat.",
      "ru": "Ладно, не смейся. Я буквально собирался запирать входную дверь, когда соседский кот влетел прямо ко мне в квартиру."
     },
     {
      "who": "Kate",
      "en": "Wait, what? Couldn't you just pick it up?",
      "ru": "Погоди, что? Ты не мог просто взять его на руки?"
     },
     {
      "who": "Tim",
      "en": "I tried! It hid under the sofa, and it **wasn't about to** come out for anything less than smoked salmon.",
      "ru": "Я пытался! Он забился под диван и даже не думал вылезать ни за что дешевле копчёного лосося."
     },
     {
      "who": "Kate",
      "en": "Classic. And I **was going to** save you a seat next to Sarah, too — she asked about you.",
      "ru": "Классика. А я ещё собиралась приберечь тебе место рядом с Сарой — она про тебя спрашивала."
     },
     {
      "who": "Tim",
      "en": "No way! Well, the train **was due to** leave at 7:20, so once I finally caught the cat, I missed it by two minutes.",
      "ru": "Да ладно! Ну, поезд должен был уйти в 7:20, так что, когда я наконец поймал кота, я опоздал на него на две минуты."
     },
     {
      "who": "Kate",
      "en": "You could've texted! I thought you **weren't going to** show up at all.",
      "ru": "Мог бы написать! Я думала, ты вообще не придёшь."
     },
     {
      "who": "Tim",
      "en": "My phone died right as I **was boarding** the next train. Look, I'm two streets away — save me a slice of cake?",
      "ru": "Телефон сел ровно в тот момент, когда я садился в следующий поезд. Слушай, я в двух улицах — оставишь мне кусочек торта?"
     },
     {
      "who": "Kate",
      "en": "You're lucky I knew you **would bring** some absurd story with you. Hurry up!",
      "ru": "Тебе повезло, что я знала, что ты принесёшь с собой какую-нибудь абсурдную историю. Поторопись!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в сторис о спонтанной смене карьеры.",
    "en": "\"Three years ago, I **was about to** sign a lease on a bigger office and commit to another five years in accounting. Everything was set — the contract **was due to** start on the first of October, and I **was meeting** the landlord that Friday. On Thursday night, though, an old friend called and asked if I wanted to help build a small coffee roastery. At first I laughed — I **wasn't about to** throw away a stable salary for coffee beans. Still, I couldn't sleep. Little did I know that one phone call **would completely reshape** my life. The next morning, I cancelled the lease. Best terrible decision I've ever made.\"",
    "ru": "*Перевод:* «Три года назад я уже собирался подписывать аренду офиса побольше и привязать себя ещё на пять лет к бухгалтерии. Всё было готово — договор должен был вступить в силу первого октября, и в ту пятницу я встречался с арендодателем. Но в четверг вечером позвонил старый друг и спросил, не хочу ли я помочь запустить маленькую обжарку кофе. Сначала я рассмеялся — я и не думал бросать стабильную зарплату ради кофейных зёрен. Но уснуть я так и не смог. Тогда я и не подозревал, что один звонок полностью перевернёт мою жизнь. На следующее утро я отменил аренду. Лучшее «ужасное» решение в моей жизни»."
   }
  }
 },
 {
  "id": "b2-04",
  "level": "B2",
  "title": "Глаголы состояния в Continuous: когда носители так говорят и оттенки смысла",
  "goal": "Понимаю, когда глаголы состояния идут в Continuous",
  "match": [
   "глаголы состояния в Continuous",
   "stative verbs in continuous",
   "I'm loving it",
   "I'm thinking of",
   "динамические и стативные глаголы",
   "оттенки Continuous",
   "Глаголы состояния в Continuous: когда носители так говорят и оттенки смысла"
  ],
  "tags": [
   "tenses",
   "stative verbs",
   "continuous",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На A1 тебе строго сказали: «Глаголы *love, think, have, be, see, taste* не ставятся в `-ing`!». А потом ты включаешь сериал или заходишь в кофейню и слышишь на каждом шагу: *I'm loving this playlist!*, *You're being ridiculous!*, *I'm seeing someone new*, *I'm thinking of quitting*. Это не «безграмотные носители» — на уровне B2 пора узнать настоящее правило. Стативность — это свойство **не слова, а конкретного значения и ситуации**. Понимая это, ты перестанешь звучать как робот из учебника и начнёшь улавливать тонкие эмоции, иронию и временные оттенки речи."
   },
   {
    "type": "h",
    "text": "Почему так устроено"
   },
   {
    "type": "p",
    "text": "В английском форма **Simple** — это «паспортные данные» (постоянный факт, мнение, свойство). Форма **Continuous** (`be + V-ing`) — это «кадр из видео» (временный процесс, активное действие, живое переживание прямо сейчас или необычное поведение). Как только ты хочешь перевести глагол из состояния-факта в **процесс, временное поведение или острую эмоцию момента**, Continuous открывается."
   },
   {
    "type": "h",
    "text": "Два больших случая: смена значения vs эмоциональный акцент"
   },
   {
    "type": "p",
    "text": "**Группа 1. Глаголы, у которых реально меняется смысл** (повторяем сложные B1-случаи и добавляем B2-нюансы):"
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "Simple (состояние / факт)",
     "Continuous (действие / временный процесс)"
    ],
    "rows": [
     [
      "**be**",
      "Характер вообще: *He __is__ selfish.* (он эгоист)",
      "Поведение сейчас: *He__'s being__ selfish.* (он сейчас ведёт себя эгоистично)"
     ],
     [
      "**think**",
      "Мнение: *I __think__ it's fair.* (я считаю...)",
      "Обдумывание / планы: *I__'m thinking__ of moving.* (подумываю переехать)"
     ],
     [
      "**see**",
      "Видеть / понимать: *I __see__ your point.*",
      "Встречаться (врач / роман): *She__'s seeing__ a therapist / a guy from work.*"
     ],
     [
      "**have**",
      "Владеть: *They __have__ a flat in Rome.*",
      "Процесс / опыт: *We__'re having__ a nightmare with the contractor.*"
     ],
     [
      "**taste / smell**",
      "Иметь вкус/запах: *The soup __tastes__ great.*",
      "Пробовать / нюхать: *The chef __is tasting__ the sauce.*"
     ],
     [
      "**feel**",
      "Иметь мнение / на ощупь: *Silk __feels__ soft.*",
      "Самочувствие сейчас: *I__'m feeling__ much better today.* (можно и Simple!)"
     ],
     [
      "**weigh**",
      "Весить: *The suitcase __weighs__ 22 kg.*",
      "Взвешивать: *The clerk __is weighing__ our bags.*"
     ],
     [
      "**appear**",
      "Казаться: *He __appears__ calm.*",
      "Выступать / появляться: *She__'s appearing__ on a podcast tonight.*"
     ],
     [
      "**expect**",
      "Полагать: *I __expect__ he's stuck in traffic.*",
      "Ждать (гостя / ребёнка): *We__'re expecting__ our first baby!*"
     ],
     [
      "**depend**",
      "Зависеть вообще: *It __depends__ on the weather.*",
      "Полагаться прямо сейчас: *I__'m depending__ on you to send that file.*"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Группа 2. Глаголы чувств и желаний в Continuous (`love, enjoy, hate, want, hope, wonder, feel`)"
   },
   {
    "type": "p",
    "text": "Вот где начинается настоящий уровень B2:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Яркое переживание «здесь и сейчас»** (особенно в разговорной речи):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I__'m loving__ this new series — I've already binged four episodes! — *Я прямо кайфую от этого нового сериала",
      "ru": "уже посмотрел четыре серии залпом!*",
      "audio": "b2-04-01.mp3"
     },
     {
      "en": "She__'s really enjoying__ her new role, even though the hours are long.",
      "ru": "Ей реально в кайф новая должность, хоть часы и долгие.",
      "audio": "b2-04-02.mp3"
     },
     {
      "en": "Honestly, I__'m hating__ every minute of this heatwave.",
      "ru": "Честно, я ненавижу каждую минуту этой жары.",
      "audio": "b2-04-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Смягчение просьбы и вежливость (tentative / polite tone):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I__'m hoping__ we can wrap this up by Friday.",
      "ru": "*Я очень надеюсь, что мы сможем закрыть это к пятнице.* (Мягче, чем прямолинейное *I hope*.)",
      "audio": "b2-04-04.mp3"
     },
     {
      "en": "I __was wondering__ if you had a minute to look over my CV.",
      "ru": "Я вот подумал, нет ли у тебя минутки взглянуть на моё резюме?",
      "audio": "b2-04-05.mp3"
     },
     {
      "en": "I__'m wanting__ to check in on the invoice.",
      "ru": "*Хотел уточнить статус счёта.* (Чаще в американском и разговорном бизнес-английском; в строгом британском учебнике предпочтут *I wanted to*.)",
      "audio": "b2-04-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Постепенное изменение (evolving state):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I__'m understanding__ the system much better now.",
      "ru": "Я уже гораздо лучше начинаю разбираться в этой системе.",
      "audio": "b2-04-07.mp3"
     },
     {
      "en": "It__'s costing__ more and more to rent a studio here.",
      "ru": "Снимать студию здесь обходится всё дороже и дороже.",
      "audio": "b2-04-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Схема-ориентир для выбора"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "==Постоянный факт / мнение / свойство== → **Simple** (*I think she's right. He is rude.*)",
     "==Временное поведение / процесс / эмоция прямо сейчас / вежливое смягчение== → **Continuous** (*I'm thinking about it. He's being rude today. I'm loving it!*)"
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**«Ты сегодня странный»:** в русском мы просто говорим «ты сегодня странный / грубый», без глагола «вести себя». В английском *You are rude today* звучит грубее и менее естественно, чем **You're being rude** (= ты сейчас так себя ведёшь, хотя обычно ты не такой).",
     "**Осторожно с `being` + чувства/физические состояния!** Нельзя сказать *He is being tired* ❌ или *She is being happy* ❌! Конструкция `be + being + adjective` работает **только с качествами поведения**, которые человек может контролировать (*selfish, polite, silly, stubborn, dramatic, helpful*), а не с усталостью, ростом или настроением.",
     "**Глаголы, которые почти НИКОГДА не идут в Continuous:** *know, believe (в значении «считать правдой»), belong, own, consist of, contain, seem*. Сказать *I'm knowing him* ❌ или *This box is containing books* ❌ нельзя даже в самом неформальном разговоре."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (и US vs UK)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В экзаменах вроде **B2 First (Use of English)** лучше строго держаться правила: ставь *love / like / want / need* в **Simple**, если тест проверяет базовую грамматику. А вот в устной части (Speaking) или неформальном письме *I'm really loving my new neighbourhood* покажет естественное владение живым языком.",
     "Формула *I'm liking / I'm wanting* заметно чаще встречается в американском и шотландском/ирландском разговорном английском, чем в стандартном британском письменном стиле."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I'm thinking that remote work is more productive",
      "good": "**I think that remote work is more productive.**",
      "why": "Для выражения мнения используется только Simple; `I'm thinking` означает «обдумываю / планирую»."
     },
     {
      "bad": "Why is she being so tired today?",
      "good": "**Why is she so tired today?**",
      "why": "`Be being` используется только с контролируемым поведением (*rude, silly, helpful*), а не с физическими состояниями или чувствами."
     },
     {
      "bad": "This bag is belonging to my colleague",
      "good": "**This bag belongs to my colleague.**",
      "why": "Глаголы владения и принадлежности (`belong, own, possess`) не употребляются в Continuous."
     },
     {
      "bad": "The perfume is smelling amazing on you!",
      "good": "**The perfume smells amazing on you!**",
      "why": "Когда предмет *имеет* запах (свойство), нужен Simple; `is smelling` значит «активно нюхает»."
     },
     {
      "bad": "I'm knowing what you mean",
      "good": "**I know what you mean.**",
      "why": "`Know` не используется в Continuous ни в каком регистре."
     },
     {
      "bad": "We are having two dogs and a cat",
      "good": "**We have two dogs and a cat.**",
      "why": "В значении «владеть» `have` ставится только в Simple; Continuous нужен для событий и процессов (*having lunch, having a great time*)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-04-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Это постоянная черта характера",
     "Речь о временном поведении прямо сейчас",
     "Глагол `be` всегда ставится в Continuous со словом `just`",
     "Это прошедшее время"
    ],
    "answer": 1,
    "prompt": "В примере (*you're just being stubborn*) почему стоит `are being`, а не просто `are`?",
    "explain": "`be being + прилагательное` подчёркивает, что человек ведёт себя так именно в данный момент."
   },
   {
    "id": "b2-04-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "I see what you're trying to say",
     "Do you see that red building?",
     "She's seeing a physiotherapist for her knee",
     "I don't see the problem here"
    ],
    "answer": 2,
    "prompt": "В каком предложении глагол `see` означает «встречаться (романтически или по записи)»?",
    "explain": "В Continuous глагол `see` меняет значение со «зреть/понимать» на «посещать/встречаться»."
   },
   {
    "id": "b2-04-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "are",
     "are being",
     "were being",
     "being"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Stop it, you ___ really childish right now — just apologize and move on!",
    "explain": "Критика временного контролируемого поведения в моменте передаётся через `are being`."
   },
   {
    "id": "b2-04-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "think",
     "am thought",
     "am thinking",
     "was think"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I ___ of taking a sabbatical next spring, though I haven't told my manager yet.",
    "explain": "Обдумывание плана передаётся через `am thinking of + V-ing`."
   },
   {
    "id": "b2-04-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Шеф-повар пробует соус, чтобы проверить соль»)",
    "tiles": [
     "The chef",
     "is",
     "tasting",
     "the sauce",
     "to check",
     "the salt.",
     "tastes",
     "being"
    ],
    "extra": 2,
    "answer": "The chef is tasting the sauce to check the salt.",
    "explain": "Активное действие («пробует на вкус») требует Present Continuous."
   },
   {
    "id": "b2-04-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери вежливую фразу («Я тут подумал, не мог бы ты мне помочь»)",
    "tiles": [
     "I",
     "was",
     "wondering",
     "if",
     "you",
     "could",
     "help me.",
     "wonder",
     "am"
    ],
    "extra": 2,
    "answer": "I was wondering if you could help me.",
    "explain": "`I was wondering if...` — стандартная мягкая формула вежливой просьбы в Past Continuous."
   },
   {
    "id": "b2-04-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «Does this smoothie is containing any nuts?»",
    "answer": "Does this smoothie contain any nuts?",
    "accept": [],
    "explain": "`contain` — глагол состояния, он не употребляется в Continuous.",
    "wasFix": true
   },
   {
    "id": "b2-04-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «Этот кофе пахнет невероятно!»",
    "answer": "This coffee smells amazing!",
    "accept": [
     "This coffee smells incredible",
     "This coffee smells fantastic!"
    ],
    "explain": "Описание свойства («имеет запах») требует Present Simple."
   },
   {
    "id": "b2-04-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Он вообще молчаливый человек по натуре",
     "Сегодня он ведёт себя непривычно тихо, хотя обычно другой",
     "Он специально молчит каждую ночь",
     "Его заставили замолчать"
    ],
    "answer": 1,
    "audio": "He's being unusually quiet tonight — did something happen?",
    "prompt": "Что имеет в виду говорящий?",
    "explain": "`is being + прилагательное` контрастирует текущее поведение с обычным характером."
   },
   {
    "id": "b2-04-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "am loving",
     "am knowing",
     "am owning",
     "am belonging"
    ],
    "answer": 0,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Mia",
      "en": "How's the new gym?"
     },
     {
      "who": "Alex",
      "en": "Honestly, I ___ it! The trainers are super friendly and it's never crowded."
     },
     {
      "who": "Mia",
      "en": "Send me the link, I need a change too."
     }
    ],
    "explain": "`am loving` естественно передаёт яркое удовольствие в текущий период; остальные глаголы не употребляются в Continuous."
   }
  ],
  "summary": {
   "text": "Глаголы состояния ставят в **Simple** для фактов, мнений и свойств, но переводят в **Continuous**, когда меняется значение на действие (*I'm thinking of*, *she's seeing someone*), описывается временное поведение (*you're being stubborn*) или подчёркивается живая эмоция момента (*I'm loving this!*). С `know, own, belong, contain` Continuous не работает никогда.",
   "example": {
    "en": "I think he's a great manager, though he's being a bit impatient today because we're expecting a big audit.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I'm lovin' it.",
     "src": "рекламный слоган McDonald's (с 2003 года)",
     "ru": "«Мне это нравится (прямо сейчас).»",
     "why": "`love` — глагол состояния, по правилу без `-ing`. Слоган нарочно ставит его в Continuous, чтобы передать живую эмоцию «в моменте». Именно этот оттенок и разбирается в уроке."
    }
   ],
   "dialogue": {
    "intro": "Соня и Крис обсуждают нового коллегу и планы на отпуск за обедом.",
    "lines": [
     {
      "who": "Chris",
      "en": "Wait, why is Jake ignoring everyone in Slack today? He's usually super chill."
     },
     {
      "who": "Sonya",
      "en": "Honestly, I think he**'s just being** dramatic because his pitch didn't get picked."
     },
     {
      "who": "Chris",
      "en": "Oh, come on. He **is** normally the most reasonable guy on the team."
     },
     {
      "who": "Sonya",
      "en": "Exactly — that's why it's weird. Anyway, how's the new flat? Still glad you moved?"
     },
     {
      "who": "Chris",
      "en": "Oh, I**'m loving** it! The street is super quiet, and I**'m feeling** way more rested in the mornings."
     },
     {
      "who": "Sonya",
      "en": "Nice! And are you still **seeing** that architect you met in Lisbon?"
     },
     {
      "who": "Chris",
      "en": "Actually, yeah — we**'re having** dinner tonight. Look, I **was wondering** if you could cover my morning stand-up tomorrow? I have a dentist appointment at nine."
     },
     {
      "who": "Sonya",
      "en": "Sure, no problem. Wait — why does this pasta **taste** so spicy? Did they change the recipe?"
     },
     {
      "who": "Chris",
      "en": "Let me try."
     },
     {
      "who": "Chris",
      "en": "Hmm, I**'m tasting** a lot of chilli oil here. Definitely new!"
     },
     {
      "who": "Sonya",
      "en": "Well, I**'m thinking** of switching back to my usual salad next time."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение брату о смене обстановки.",
    "en": "\"Hey! Just wanted to send a quick update from Valencia. Two weeks in and I**'m loving** every single second of it. At first, I **was feeling** a bit overwhelmed because my Spanish is still rusty, and I **kept thinking** I'd made a mistake. Now, though, I**'m understanding** way more when people talk at normal speed, and it**'s feeling** like home already. My flatmate **is being** super helpful — she even introduced me to her running club. I**'m also expecting** a package from Mum this week, so wish me luck with the local post office. Oh, and I**'m thinking** of extending my stay until November — what do you think?\"",
    "ru": "*Перевод:* «Привет! Просто хотел скинуть быстрый апдейт из Валенсии. Прошло две недели, и я кайфую от каждой секунды. Сначала я чувствовал себя немного потерянным, потому что мой испанский всё ещё заржавел, и я всё думал, что совершил ошибку. Но сейчас я уже понимаю гораздо больше, когда люди говорят в обычном темпе, и здесь уже ощущается как дома. Соседка по квартире невероятно помогает — даже познакомила меня со своим беговым клубом. Ещё я жду посылку от мамы на этой неделе, так что пожелай мне удачи с местной почтой. А, и я подумываю продлить поездку до ноября — как думаешь?»"
   }
  }
 },
 {
  "id": "b2-05",
  "level": "B2",
  "title": "Время в новостях и рассказах: Present Perfect → Past Simple; Present Simple в заголовках",
  "goal": "Читаю и пишу новости: заголовки и смена времён",
  "match": [
   "время в новостях",
   "Present Perfect для новости",
   "Present Simple в заголовках",
   "tenses in news and stories",
   "headline grammar",
   "драматическое настоящее",
   "Время в новостях и рассказах: Present Perfect → Past Simple; Present Simple в заголовках"
  ],
  "tags": [
   "tenses",
   "present perfect",
   "past simple",
   "news english"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Открой BBC, The Guardian или NYT — и ты сразу заметишь странную на первый взгляд картину: заголовок написан в **Present Simple** (*Tech Giant Launches New Chip*), первый абзац прыгает в **Present Perfect** (*The company has unveiled...*), а уже со второго предложения текст спокойно идёт в **Past Simple** (*Engineers spent three years developing it...*). То же самое происходит в живых разговорах, когда ты делишься новостью с другом или рассказываешь анекдот («Прихожу я вчера домой, открываю дверь...»). Понимая эту «архитектуру времён», ты будешь читать заголовки с лёту и рассказывать истории так, как это делают носители."
   },
   {
    "type": "h",
    "text": "Правило №1. Новостная воронка: Present Perfect → Past Simple"
   },
   {
    "type": "p",
    "text": "Когда мы сообщаем **свежую новость** (в СМИ или в чате с другом), английский работает как зум на камере:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вспышка новости (что случилось?)** → ==Present Perfect== (без точного времени, важен сам факт и его связь с настоящим).",
     "**Подробности (когда, где, как это было?)** → ==Past Simple== (как только мы переходим к деталям, время «закрывается» в прошлом)."
    ]
   },
   {
    "type": "p",
    "text": "Посмотри, как естественно происходит переключение в одной фразе:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Guess what? Maya __has quit__ her job! She __handed__ in her notice on Tuesday and __booked__ a one-way ticket to Bali.",
      "ru": "Угадай что? Майя уволилась! Она подала заявление во вторник и купила билет в один конец на Бали.",
      "audio": "b2-05-01.mp3"
     },
     {
      "en": "Police __have arrested__ two suspects. Officers __stopped__ their van near the port at 3 a.m.",
      "ru": "Полиция арестовала двух подозреваемых. Сотрудники остановили их фургон у порта в три часа ночи.",
      "audio": "b2-05-02.mp3"
     },
     {
      "en": "A new coffee shop __has opened__ on our street. I __tried__ their flat white this morning — it __was__ unreal. — *На нашей улице открылась новая кофейня. Я попробовал их флэт уайт сегодня утром",
      "ru": "было нереально вкусно.*",
      "audio": "b2-05-03.mp3"
     },
     {
      "en": "Scientists __have discovered__ a new species of frog. The team __found__ it during an expedition last autumn.",
      "ru": "Учёные открыли новый вид лягушек. Команда нашла его во время экспедиции прошлой осенью.",
      "audio": "b2-05-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Правило №2. Грамматика заголовков (Headlinese)"
   },
   {
    "type": "p",
    "text": "Заголовки экономят место и создают ощущение срочности («прямо сейчас на твоих глазах!»). У них свои строгие законы:"
   },
   {
    "type": "table",
    "head": [
     "Что реально произошло",
     "Как пишут в заголовке",
     "Пример заголовка",
     "Полный смысл"
    ],
    "rows": [
     [
      "Недавнее прошлое (новость)",
      "==Present Simple==",
      "*Mayor __Resigns__ Over Budget Scandal*",
      "Мэр подал в отставку из-за скандала с бюджетом"
     ],
     [
      "Пассив в прошлом",
      "==Только V3== (без *is/was/has been*)",
      "*Rare Painting __Found__ in Attic*",
      "Редкую картину нашли на чердаке"
     ],
     [
      "Будущий план / прогноз",
      "==to + V1== (инфинитив)",
      "*City __to Ban__ Diesel Cars by 2028*",
      "Город запретит дизельные авто к 2028 году"
     ],
     [
      "Процесс прямо сейчас",
      "==V-ing== (без *is/are*)",
      "*Prices __Rising__ Ahead of Holidays*",
      "Цены растут перед праздниками"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Кроме того, в заголовках почти всегда **выбрасывают артикли** (`a/an/the`) и глагол `be`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Train Strike __Hits__ Commuters* = *A train strike has hit commuters.*",
      "ru": "Забастовка на железной дороге ударила по пассажирам.",
      "audio": "b2-05-05.mp3"
     },
     {
      "en": "*CEO __Quits__ After Data Leak* = *The CEO has quit after a data leak.*",
      "ru": "Гендиректор ушёл в отставку после утечки данных.",
      "audio": "b2-05-06.mp3"
     },
     {
      "en": "*New Metro Line __to Open__ Next Month* = *A new metro line is going to open next month.*",
      "ru": "Новая ветка метро откроется в следующем месяце.",
      "audio": "b2-05-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Правило №3. «Драматическое настоящее» в устных рассказах и обзорах"
   },
   {
    "type": "p",
    "text": "Носители постоянно переключаются на **Present Simple** и **Present Continuous**, когда пересказывают сюжет фильма, шутку или очень яркую историю из жизни, чтобы слушатель почувствовал себя внутри сцены:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "So I__'m standing__ at the checkout, right, and suddenly this guy __turns__ around and __says__, \"Didn't we go to school together?\"",
      "ru": "И вот стою я на кассе, прикинь, и вдруг этот парень оборачивается и говорит: «А мы не в одной школе учились?»",
      "audio": "b2-05-08.mp3"
     },
     {
      "en": "In the second act, the detective __realizes__ the witness __is lying__. — *Во втором акте детектив понимает, что свидетель врёт.* (Для пересказа сюжетов фильмов, книг и сериалов **Present Simple**",
      "ru": "строгий стандарт!)",
      "audio": "b2-05-09.mp3"
     },
     {
      "en": "A man __walks__ into a library and __asks__ for a burger...",
      "ru": "Заходит как-то мужик в библиотеку и просит бургер...",
      "audio": "b2-05-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение: US vs UK в новостях"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Важное расхождение!**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **британских** СМИ (BBC, The Guardian) и британской речи схема **Present Perfect → Past Simple** работает почти железно: *The singer __has announced__ a world tour. She __posted__ the dates on Monday.*",
     "В **американских** СМИ и разговорном американском часто сразу используют **Past Simple**, особенно со словами *just, already, yet*: *The singer just __announced__ a world tour!* На экзаменах Cambridge (B2 First) безопаснее держаться классической британской схемы «новость в Present Perfect → детали в Past Simple», а в речи понимать оба варианта."
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Русскоязычные часто **тянут Present Perfect во второе и третье предложение** рассказа: *I've bought a new laptop. I've found a great deal online and I've ordered it yesterday* ❌. Как только ты начал объяснять **как/где/когда** (даже без слова `yesterday`!), переключайся на **Past Simple**: *I__'ve bought__ a new laptop. I __found__ a great deal online and __ordered__ it yesterday* ✅.",
     "При пересказе фильма русскоязычные часто сбиваются на Past Simple (*In this movie, the hero went to Mars and met...*). В английском рецензии и пересказы сюжетов идут в **Present Simple**: *In this movie, the hero __goes__ to Mars and __meets__...* ✅."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I've lost my keys! I've dropped them on the subway ten minutes ago",
      "good": "**I've lost my keys! I dropped them on the subway ten minutes ago.**",
      "why": "Новость в Present Perfect, но детали с указанием места и времени (`ten minutes ago`) требуют Past Simple."
     },
     {
      "bad": "Заголовок *\"Airline to Cut 500 Jobs\"* переводят как «Авиакомпания сократила 500 рабочих мест»",
      "good": "**«Авиакомпания планирует сократить / сократит 500 рабочих мест».**",
      "why": "Инфинитив `to + V1` в заголовках всегда обозначает будущее."
     },
     {
      "bad": "Заголовок *\"Stolen Bike Found in River\"* переводят как «Украденный велосипед нашёл что-то в реке»",
      "good": "**«Украденный велосипед нашли в реке» (пассив).**",
      "why": "В заголовках опускают `was/has been`, оставляя только третью форму `V3`."
     },
     {
      "bad": "In the novel, the main character moved to Paris and fell in love with a painter",
      "good": "**In the novel, the main character moves to Paris and falls in love with a painter.**",
      "why": "Сюжет книг и фильмов принято пересказывать в Present Simple."
     },
     {
      "bad": "Have you seen the news? Prices have risen yesterday!",
      "good": "**Have you seen the news? Prices rose yesterday!**",
      "why": "С конкретным прошлым временем (`yesterday`) Present Perfect невозможен."
     },
     {
      "bad": "The company has launched the app, and it has got 10,000 downloads in the first hour",
      "good": "**The company has launched the app, and it got 10,000 downloads in the first hour.**",
      "why": "Переход к конкретному прошлому отрезку (`in the first hour`) требует Past Simple."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-05-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Центробанк уже поднял ставки вчера",
     "Центробанк собирается поднять ставки в будущем",
     "Центробанк поднимает ставки прямо сейчас",
     "Центробанк отказался поднимать ставки"
    ],
    "answer": 1,
    "prompt": "Что означает новостной заголовок *\"Central Bank to Raise Interest Rates\"*?",
    "explain": "Конструкция `to + V1` в заголовках всегда обозначает запланированное будущее действие."
   },
   {
    "id": "b2-05-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Это ошибка спикера",
     "Потому что глагол `confirm` не употребляется в Perfect",
     "Первое предложение сообщает новость, а второе даёт конкретные детали в прошлом (`last night`)",
     "Второе событие случилось раньше первого"
    ],
    "answer": 2,
    "prompt": "В примере (*They've finally greenlit the sequel! The studio confirmed it last night...*) почему во втором предложении время сменилось с Present Perfect на Past Simple?",
    "explain": "Новостная воронка вводит факт через Present Perfect и раскрывает подробности через Past Simple."
   },
   {
    "id": "b2-05-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "won",
     "has won",
     "wins",
     "was winning"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Guess what — Anna ___ a scholarship! She got the email an hour ago.",
    "explain": "Свежее объявление новости без указания времени в самой фразе даётся в Present Perfect (а деталь `got` — в Past Simple)."
   },
   {
    "id": "b2-05-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "discovered",
     "has discovered",
     "discovers",
     "was discovering"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "In the final episode, the hero ___ the truth and leaves the city forever.",
    "explain": "При пересказе сюжета сериалов и книг используется Present Simple."
   },
   {
    "id": "b2-05-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу-новость с деталью («Они отменили рейс. Они прислали сообщение пять минут назад»)",
    "tiles": [
     "They've",
     "cancelled",
     "the flight.",
     "They",
     "sent",
     "a message",
     "five minutes ago.",
     "have sent",
     "did"
    ],
    "extra": 2,
    "answer": "They've cancelled the flight. They sent a message five minutes ago.",
    "explain": "Факт отмены — Present Perfect, деталь с `five minutes ago` — Past Simple."
   },
   {
    "id": "b2-05-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери заголовок («Правительство запретит одноразовый пластик»)",
    "tiles": [
     "Government",
     "to",
     "Ban",
     "Single-Use",
     "Plastic",
     "The",
     "will"
    ],
    "extra": 2,
    "answer": "Government to Ban Single-Use Plastic",
    "explain": "В заголовках опускают артикли и заменяют `will` на `to + V1`."
   },
   {
    "id": "b2-05-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «Police have arrested the thief. They have caught him at the border last night.»",
    "answer": "Police have arrested the thief. They caught him at the border last night.",
    "accept": [],
    "explain": "Маркер конкретного прошлого `last night` несовместим с Present Perfect.",
    "wasFix": true
   },
   {
    "id": "b2-05-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Расшифруй заголовок в полное нормальное предложение (в пассиве): *\"Rare Coin Found on Beach\"*",
    "answer": "A rare coin has been found on a beach.",
    "accept": [
     "A rare coin was found on the beach."
    ],
    "explain": "`Found` в заголовке — сокращённый пассив (`has been found / was found`), плюс возвращаем артикли."
   },
   {
    "id": "b2-05-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "О том, что случается со спикером каждый день",
     "О забавной истории, которая произошла в прошлом",
     "О планах на прогулку завтра",
     "О сне, который ещё не приснился"
    ],
    "answer": 1,
    "audio": "So I'm walking down the street, minding my own business, and this dog just grabs my sandwich.",
    "prompt": "О каком времени на самом деле идёт речь?",
    "explain": "Это «драматическое настоящее» для эмоционального пересказа случая из прошлого."
   },
   {
    "id": "b2-05-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "has closed",
     "closed yesterday",
     "is closing last week",
     "had closed"
    ],
    "answer": 0,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Olga",
      "en": "Have you heard the news? Our favourite ramen place ___!"
     },
     {
      "who": "Pete",
      "en": "No way! Why?"
     },
     {
      "who": "Olga",
      "en": "The building owners doubled the rent last month."
     }
    ],
    "explain": "Сообщение горячей новости без указания времени требует Present Perfect (`has closed`), а детали даются ниже в Past Simple (`doubled`)."
   }
  ],
  "summary": {
   "text": "Сообщай свежую новость в **Present Perfect**, а все подробности («когда, где, как») сразу переводи в **Past Simple**. В заголовках СМИ Present Simple означает недавнее прошлое, `V3` — пассив, а `to + V1` — будущее. Для пересказа сюжетов фильмов и живых устных историй смело используй **Present Simple / Continuous**.",
   "example": {
    "en": "Scientists have discovered a new exoplanet; researchers spotted it using a space telescope in March.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Houston, Tranquility Base here. The Eagle has landed.",
     "src": "Нил Армстронг, радиосвязь «Аполлона-11» (20 июля 1969)",
     "ru": "«Хьюстон, говорит база «Спокойствие». «Орёл» сел.»",
     "why": "`has landed` — Present Perfect для горячей новости: результат важен прямо сейчас. Подробности потом пойдут в Past Simple (*We landed at 20:17 UTC*)."
    },
    {
     "en": "Dewey Defeats Truman",
     "src": "заголовок газеты *Chicago Daily Tribune* (3 ноября 1948)",
     "ru": "«Дьюи побеждает Трумэна.»",
     "why": "Present Simple в заголовке о событии в прошлом, без артиклей. Знаменит тем, что оказался ошибкой: выборы выиграл Трумэн."
    }
   ],
   "dialogue": {
    "intro": "Дима и Клэр листают новости за утренним кофе.",
    "lines": [
     {
      "who": "Dima",
      "en": "Whoa, look at this headline: \"City **to Launch** Night Metro on Weekends.\"",
      "ru": "Ого, глянь на этот заголовок: «Город запустит ночное метро по выходным»."
     },
     {
      "who": "Claire",
      "en": "Wait, seriously? Let me see! Oh, nice — it says the mayor **has approved** the budget, and officials **signed** the final deal yesterday afternoon.",
      "ru": "Погоди, серьёзно? Дай посмотреть! О, круто — пишут, мэр утвердил бюджет, а чиновники подписали финальное соглашение вчера днём."
     },
     {
      "who": "Dima",
      "en": "About time! Taking a cab home at 2 a.m. **has become** ridiculously expensive lately.",
      "ru": "Давно пора! Ездить домой на такси в два ночи в последнее время стало неприлично дорого."
     },
     {
      "who": "Claire",
      "en": "Tell me about it. Speaking of news — **have you heard** about Liam? He**'s sold** his flat!",
      "ru": "И не говори. Кстати о новостях — ты слышал про Лиама? Он продал свою квартиру!"
     },
     {
      "who": "Dima",
      "en": "No way! When did that happen?",
      "ru": "Да ладно! Когда это случилось?"
     },
     {
      "who": "Claire",
      "en": "Last week! A couple **viewed** it on Monday and **made** a cash offer the very same evening.",
      "ru": "На прошлой неделе! Какая-то пара посмотрела её в понедельник и сделала предложение наличными в тот же вечер."
     },
     {
      "who": "Dima",
      "en": "That's wild. Oh, that reminds me of what happened to me on the bus this morning. So I**'m half-asleep**, staring out the window, and the driver suddenly **stops** in the middle of the road, **gets** out, and **buys** himself a croissant.",
      "ru": "Жесть. О, это напомнило мне, что со мной случилось в автобусе сегодня утром. Короче, сижу я полусонный, смотрю в окно, и водитель вдруг останавливается посреди дороги, выходит и покупает себе круассан."
     },
     {
      "who": "Claire",
      "en": "You're making that up!",
      "ru": "Ты это выдумываешь!"
     },
     {
      "who": "Dima",
      "en": "I swear! Everyone on the bus just **claps** when he **comes** back. Honestly, only in this city.",
      "ru": "Клянусь! Весь автобус просто начинает хлопать, когда он возвращается. Честно, только в этом городе."
     }
    ]
   },
   "monologue": {
    "intro": "Короткий пересказ фильма для друга в голосовом сообщении (пример использования Present Simple для сюжета + новостной воронки).",
    "en": "\"Hey, I**'ve just watched** that Korean thriller everyone's been talking about, and you seriously need to see it. I **put** it on last night thinking I'd watch twenty minutes, and I **ended up** staying awake till 2 a.m. Basically, the story **follows** a retired translator who **finds** a coded message inside an old cookbook. At first she **ignores** it, but then strangers **start** following her around the city. Halfway through, she **discovers** her late father **was** involved in the whole thing. I won't spoil the ending, but trust me — the twist **hits** out of nowhere.\"",
    "ru": "*Перевод:* «Привет, я только что посмотрел тот корейский триллер, о котором все говорят, и тебе реально надо его увидеть. Я включил его вчера вечером, думая глянуть минут двадцать, и в итоге не спал до двух ночи. В общем, история крутится вокруг переводчицы на пенсии, которая находит зашифрованное сообщение внутри старой кулинарной книги. Сначала она его игнорирует, но потом незнакомцы начинают следить за ней по городу. На полпути она узнаёт, что её покойный отец был во всё это замешан. Спойлерить концовку не буду, но поверь — поворот бьёт как гром среди ясного неба»."
   }
  }
 },
 {
  "id": "b2-06",
  "level": "B2",
  "title": "Повтор-синтез: выбор времени в сложных текстах",
  "goal": "Выбираю время в сложном тексте без подсказок",
  "match": [
   "выбор времени",
   "повтор времён B2",
   "tenses review",
   "tenses in context",
   "смешанные времена",
   "синтез времён",
   "Повтор-синтез: выбор времени в сложных текстах"
  ],
  "tags": [
   "tenses",
   "review",
   "narrative tenses",
   "future"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В учебнике ты всегда знаешь, какое время сейчас отрабатываешь — оно написано в заголовке страницы. Но в реальном письме клиенту, на собеседовании или в длинном рассказе за ужином времена **переплетаются в одном абзаце**: ты начинаешь с настоящего результата, ныряешь в прошлое, вспоминаешь сорвавшийся план, делаешь прогноз к дедлайну — и всё это за 40 секунд. Этот урок собирает воедино весь Блок 1 и даёт тебе понятный алгоритм, который работает без подсказок."
   },
   {
    "type": "h",
    "text": "Алгоритм выбора времени за 3 секунды"
   },
   {
    "type": "p",
    "text": "Всякий раз, когда сомневаешься, задай себе **три вопроса**:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Где точка отсчёта?** (Сейчас / В прошлом / В будущем)",
     "**Это факт или процесс?** (Простой вид Simple vs Длительный Continuous — и помни про глаголы состояния!)",
     "**Есть ли связь с точкой «ДО»?** (Есть результат или длительность к этой точке → включай Perfect!)"
    ]
   },
   {
    "type": "h",
    "text": "Карта-синтез всех ключевых времён B2"
   },
   {
    "type": "table",
    "head": [
     "Задача в речи",
     "Время / конструкция",
     "Ключевой маркер / триггер",
     "Пример"
    ],
    "rows": [
     [
      "Новость сейчас → детали в прошлом",
      "==Present Perfect → Past Simple==",
      "Нет времени → *yesterday, at 5, in May*",
      "I**'ve booked** the venue. I **paid** the deposit an hour ago."
     ],
     [
      "Процесс до момента в прошлом / видимый след",
      "==Past Perfect Continuous==",
      "*for / since / all day* + точка в прошлом",
      "We**'d been negotiating** for months before they signed."
     ],
     [
      "Результат / количество до точки в прошлом",
      "==Past Perfect Simple==",
      "*by the time, already, three times*",
      "By midnight, she **had edited** four chapters."
     ],
     [
      "Сорвавшийся план / «вот-вот» в прошлом",
      "==was going to / was about to / was due to==",
      "*...but, when suddenly, according to schedule*",
      "I **was about to** leave when the alert popped up."
     ],
     [
      "Поворот судьбы / прогноз из прошлого",
      "==would + V1==",
      "*promised, knew, little did I know*",
      "Nobody guessed the app **would hit** a million users."
     ],
     [
      "Временное поведение / живая эмоция",
      "==Continuous с «обычно стативным» глаголом==",
      "*right now, lately, unusually*",
      "You**'re being** way too hard on yourself today."
     ],
     [
      "Процесс в будущей точке / вежливый вопрос",
      "==Future Continuous==",
      "*this time tomorrow, at 6 p.m.*",
      "**Will you be joining** the call from home?"
     ],
     [
      "Результат к будущему дедлайну",
      "==Future Perfect==",
      "*by Friday, by 2030, by the time + Present*",
      "By noon, we**'ll have finalized** the budget."
     ],
     [
      "Стаж / длительность к будущей точке",
      "==Future Perfect Continuous==",
      "*by + точка* + *for + период*",
      "By May, I**'ll have been teaching** for ten years."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем один сложный абзац по косточкам"
   },
   {
    "type": "p",
    "text": "Посмотри, как в реальном рабочем письме соседствуют сразу семь времён — и каждое на своём месте:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I__'ve just reviewed__ the Q3 report.*",
      "ru": "**Present Perfect** (свежая новость, результат актуален сейчас).",
      "audio": "b2-06-01.mp3"
     },
     {
      "en": "*We __were due to__ publish it on Monday, but the design team __ran__ into a bug.*",
      "ru": "**Future in the past** (сорвавшийся график) + **Past Simple** (факт в прошлом).",
      "audio": "b2-06-02.mp3"
     },
     {
      "en": "*They __had been testing__ the charts all weekend before they __spotted__ the error.*",
      "ru": "**Past Perfect Continuous** (длительный процесс до момента) + **Past Simple** (момент обнаружения).",
      "audio": "b2-06-03.mp3"
     },
     {
      "en": "*Luckily, Alex __is being__ super flexible and __is working__ on a quick fix right now.*",
      "ru": "**Continuous** с *be* (временное поведение) + процесс прямо сейчас.",
      "audio": "b2-06-04.mp3"
     },
     {
      "en": "*By 5 p.m. today, we__'ll have uploaded__ the corrected PDF.*",
      "ru": "**Future Perfect** (завершённый результат к дедлайну).",
      "audio": "b2-06-05.mp3"
     },
     {
      "en": "*This time tomorrow, the board __will be discussing__ our numbers.*",
      "ru": "**Future Continuous** (процесс в точке будущего).",
      "audio": "b2-06-06.mp3"
     },
     {
      "en": "*By next Friday, we__'ll have been preparing__ for this audit for six straight weeks!*",
      "ru": "**Future Perfect Continuous** (длительность к будущей точке).",
      "audio": "b2-06-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Частые «развилки», на которых ошибаются даже сильные ученики"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Развилка 1: `for + период` — но в каком времени?**",
     "Всё ещё продолжается сейчас → **Present Perfect Continuous**: *I__'ve been living__ here for two years.*",
     "Закончилось раньше, период закрыт → **Past Simple**: *I __lived__ in Prague for two years (from 2019 to 2021).*",
     "Тянулось до другой точки в прошлом → **Past Perfect Continuous**: *I __had been living__ there for two years when I met Sam.*",
     "Наберётся к точке в будущем → **Future Perfect Continuous**: *By June, I__'ll have been living__ here for two years.*",
     "**Развилка 2: `by the time` — прошлое или будущее?**",
     "Если после `by the time` стоит **Past Simple** → в главной части **Past Perfect (Simple / Continuous)**:"
    ]
   },
   {
    "type": "p",
    "text": "*By the time he __called__, I __had already left__.*"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Если после `by the time` стоит **Present Simple** → в главной части **Future Perfect (Simple / Continuous)** или **Future Continuous**:"
    ]
   },
   {
    "type": "p",
    "text": "*By the time he __calls__, I__'ll have already left__.*"
   },
   {
    "type": "h",
    "text": "💡 Учебник vs реальная речь"
   },
   {
    "type": "p",
    "text": "В длинных историях носители не пытаются впихнуть максимально сложное время в каждое предложение. Правило хорошего стиля на B2: **не перегружай текст Perfect-формами**. Как только ты один раз задал точку в прошлом с помощью Past Perfect (*We'd been driving for hours and had already missed two exits*), следующие последовательные события спокойно рассказывай в простом **Past Simple** (*So we pulled over, checked the map, and found a tiny diner*)."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "By the time we got to the cinema, the film will have started",
      "good": "**By the time we got to the cinema, the film had started.**",
      "why": "Не смешивай временные оси: если `by the time` в прошлом (`got`), главная часть тоже в прошлом (`had started`)."
     },
     {
      "bad": "I lived in Madrid for three years now, and I love it",
      "good": "**I've been living in Madrid for three years now, and I love it.**",
      "why": "Если действие с `for` продолжается в настоящем (`now`), нужен Present Perfect (Continuous), а не Past Simple."
     },
     {
      "bad": "She has visited Paris in 2023 and has fallen in love with it",
      "good": "**She visited Paris in 2023 and fell in love with it.**",
      "why": "Закрытая дата в прошлом (`in 2023`) требует Past Simple."
     },
     {
      "bad": "By next July, I am working here for five years",
      "good": "**By next July, I will have been working here for five years.**",
      "why": "Present Continuous не передаёт накопленную длительность к будущей точке; нужен Future Perfect Continuous."
     },
     {
      "bad": "He said he will be waiting outside when I will arrive",
      "good": "**He said he would be waiting outside when I arrived.**",
      "why": "После `said` сдвигаем оба глагола в прошлое (`would be waiting` и `arrived`)."
     },
     {
      "bad": "I was thinking that the movie was boring",
      "good": "**I thought that the movie was boring.**",
      "why": "Мнение о фильме — это состояние (`thought`), а не процесс обдумывания."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-06-q01",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Здание всё ещё пустует сейчас",
     "Десятилетний процесс длился до момента покупки в прошлом",
     "Покупка произошла раньше, чем здание опустело",
     "Оба действия относятся к будущему"
    ],
    "answer": 1,
    "prompt": "В примере (*It had been sitting empty for a decade before a local group bought it*) почему стоят именно `had been sitting` и `bought`?",
    "explain": "Длительность до прошлого события передаётся через Past Perfect Continuous, а само событие — через Past Simple."
   },
   {
    "id": "b2-06-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "By the time the guests will arrive, we'll have set the table",
     "By the time the guests arrived, we'll have set the table",
     "By the time the guests arrive, we'll have set the table",
     "By the time the guests arrive, we had set the table"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически безупречное предложение с `by the time`:",
    "explain": "Для будущего после `by the time` ставится Present Simple, а в главной части — Future Perfect."
   },
   {
    "id": "b2-06-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "would",
     "was going",
     "had been going",
     "am going"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I ___ to call you yesterday, but I got pulled into an urgent meeting and completely forgot.",
    "explain": "Незавершённое намерение в прошлом передаётся через `was going to`."
   },
   {
    "id": "b2-06-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "will work",
     "is working",
     "will be working",
     "will have been working"
    ],
    "answer": 3,
    "prompt": "Вставь слово",
    "text": "By the end of this month, Mark ___ at the same hospital for twenty years.",
    "explain": "Будущая точка (`by the end of this month`) + длительность (`for twenty years`) требуют Future Perfect Continuous."
   },
   {
    "id": "b2-06-q05",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Он сказал, что рейс должен был вылететь в шесть»)",
    "tiles": [
     "He",
     "said",
     "the flight",
     "was",
     "due",
     "to",
     "leave",
     "at six.",
     "will",
     "leaving"
    ],
    "extra": 2,
    "answer": "He said the flight was due to leave at six.",
    "explain": "Расписание в прошлом после `said` передаётся конструкцией `was due to + V1`."
   },
   {
    "id": "b2-06-q06",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери фразу («Она уволилась! Она сказала боссу в понедельник»)",
    "tiles": [
     "She's",
     "quit",
     "her job!",
     "She",
     "told",
     "her boss",
     "on Monday.",
     "has told",
     "did"
    ],
    "extra": 2,
    "answer": "She's quit her job! She told her boss on Monday.",
    "explain": "Новость — в Present Perfect, конкретный день в прошлом (`on Monday`) — в Past Simple."
   },
   {
    "id": "b2-06-q07",
    "type": "type",
    "tag": "tenses",
    "prompt": "Исправь предложение: «Why is Tom being knowing everyone at this party?»",
    "answer": "Why does Tom know everyone at this party?",
    "accept": [],
    "explain": "`know` — глагол состояния, он никогда не ставится в Continuous и не сочетается с `being`.",
    "wasFix": true
   },
   {
    "id": "b2-06-q08",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи на английский: «В это время завтра я уже сдам экзамен и буду сидеть в кафе».",
    "answer": "By this time tomorrow, I will have finished the exam and will be sitting in a café.",
    "accept": [
     "I'll have taken the exam and I'll be sitting in a cafe.",
     "I'll have passed the exam and I'll be sitting in a cafe."
    ],
    "explain": "Завершённый результат к моменту — Future Perfect, процесс в этот момент — Future Continuous."
   },
   {
    "id": "b2-06-q09",
    "type": "listen",
    "tag": "tenses",
    "options": [
     "Говорящий открыл дверь, а потом собака начала грызть кроссовки",
     "Собака некоторое время грызла кроссовки до того, как говорящий открыл дверь",
     "Собака обычно грызёт кроссовки каждый день",
     "Собака собиралась сгрызть кроссовки"
    ],
    "answer": 1,
    "audio": "When I opened the door, the dog was guilty-looking because it'd been chewing my new sneakers.",
    "prompt": "Что произошло раньше?",
    "explain": "`it'd been chewing` (`it had been chewing`) объясняет видимую причину в прошлом до момента `opened`."
   },
   {
    "id": "b2-06-q10",
    "type": "dialog",
    "tag": "tenses",
    "options": [
     "will have picked up",
     "will be picking up",
     "had been picking up",
     "was picking up"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Nadia",
      "en": "Are we still on for dinner at eight?"
     },
     {
      "who": "Viktor",
      "en": "Actually, could we make it nine? At eight I ___ my parents from the airport."
     },
     {
      "who": "Nadia",
      "en": "Totally fine, see you at nine!"
     }
    ],
    "explain": "Ровно в восемь вечера действие будет в процессе, нужен Future Continuous."
   }
  ],
  "summary": {
   "text": "При выборе времени всегда держи в голове три координаты: **ось** (прошлое / настоящее / будущее), **вид** (факт Simple или процесс Continuous) и **привязку к точке «ДО»** (Perfect). Не смешивай оси внутри одной связки и не перегружай рассказ Perfect-формами там, где события идут просто друг за другом.",
   "example": {
    "en": "I've finally finished the course — I had been putting it off for months, and by next Monday I'll be using the new skills at work.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "We'll always have Paris.",
     "src": "Рик Блейн, «Касабланка» (*Casablanca*, 1942)",
     "ru": "«У нас всегда будет Париж.»",
     "why": "`will` + `always` — уверенное будущее о прошлом, которое никуда не денется. Хороший пример того, как время выбирают по смыслу, а не по «маркеру»."
    },
    {
     "en": "My health. I came to Casablanca for the waters.",
     "src": "Рик Блейн, «Касабланка» (*Casablanca*, 1942)",
     "ru": "«Здоровье. Я приехал в Касабланку на воды.»",
     "why": "ответ на вопрос капитана Рено «Что привело вас в Касабланку?»: точное событие в прошлом — `came` (Past Simple). Дальше шутка: «Какие воды? Мы в пустыне!» — *\"I was misinformed.\"* (пассив в Past Simple)."
    }
   ],
   "dialogue": {
    "intro": "Ира и Пол обсуждают подготовку к полумарафону и общие новости.",
    "lines": [
     {
      "who": "Paul",
      "en": "Wait — **have you signed up** for the autumn half-marathon yet?",
      "ru": "Погоди — ты уже записалась на осенний полумарафон?"
     },
     {
      "who": "Ira",
      "en": "Yep! I **registered** last night. Actually, I **was going to** skip it this year, because my knee **had been bothering** me all spring.",
      "ru": "Ага! Вчера вечером зарегистрировалась. Вообще-то я собиралась пропустить его в этом году, потому что колено беспокоило меня всю весну."
     },
     {
      "who": "Paul",
      "en": "Oh no, is it better now?",
      "ru": "О нет, сейчас уже лучше?"
     },
     {
      "who": "Ira",
      "en": "Much better. I**'ve been seeing** a great sports physio since May, and honestly, I**'m feeling** stronger than ever.",
      "ru": "Гораздо лучше. С мая я хожу к отличному спортивному физиотерапевту и, честно, чувствую себя сильнее, чем когда-либо."
     },
     {
      "who": "Paul",
      "en": "That's awesome. You know, by race day in October, we**'ll have been training** together for three years!",
      "ru": "Это круто. Знаешь, к дню забега в октябре будет уже три года, как мы тренируемся вместе!"
     },
     {
      "who": "Ira",
      "en": "No way, has it really been that long? Remember our first 5K? We **were about to** drop out at kilometre three!",
      "ru": "Да ладно, неужели уже столько прошло? Помнишь наши первые 5 км? Мы чуть не сошли на третьем километре!"
     },
     {
      "who": "Paul",
      "en": "Don't remind me — I **had never run** more than two kilometres in my life before that morning.",
      "ru": "Не напоминай — я до того утра в жизни больше двух километров не пробегал."
     },
     {
      "who": "Ira",
      "en": "Well, this time next Sunday we**'ll be doing** our first long hill session. You ready?",
      "ru": "Ну что ж, в это время в следующее воскресенье мы будем бежать нашу первую длинную тренировку в горку. Готов?"
     },
     {
      "who": "Paul",
      "en": "Ask me again after coffee. By the time we **finish** that route, I**'ll have burned** off an entire week of croissants.",
      "ru": "Спроси ещё раз после кофе. К тому моменту, как мы закончим этот маршрут, я сожгу недельный запас круассанов."
     }
    ]
   },
   "monologue": {
    "intro": "Итоги года в посте для профессионального блога (или короткое выступление на командной встрече).",
    "en": "\"Looking back at this year, it's wild how much **has changed**. Last January, I **was about to** accept a safe corporate transfer, even though I **had been feeling** burnt out for months. Then our current director **reached out** with a crazy idea for a new product line. At the time, nobody **thought** we **would hit** our targets before winter. Yet here we are: by Friday, the team **will have shipped** four major releases, and I **am loving** every challenge that comes with it. Next week, while everyone **is wrapping** up their year-end decks, I**'ll be sketching** our roadmap for spring — and I couldn't be more excited.\"",
    "ru": "*Перевод:* «Оглядываясь на этот год, поражаюсь, как много изменилось. В прошлом январе я уже собирался принять спокойный перевод внутри корпорации, хотя выгорал уже несколько месяцев. А потом наш нынешний директор написал с безумной идеей новой линейки продуктов. Тогда никто не думал, что мы выполним цели до зимы. И вот мы здесь: к пятнице команда выпустит четыре крупных релиза, и я кайфую от каждого вызова, который с этим связан. На следующей неделе, пока все будут доделывать годовые презентации, я буду набрасывать дорожную карту на весну — и меня это невероятно вдохновляет»."
   }
  }
 },
 {
  "id": "b2-07",
  "level": "B2",
  "title": "Third Conditional: нереальное прошлое",
  "goal": "Говорю о нереальном прошлом: If I had known…",
  "match": [
   "Third Conditional",
   "третий тип условных",
   "нереальное прошлое",
   "If I had known",
   "would have done",
   "условные предложения 3 типа",
   "Third Conditional: нереальное прошлое"
  ],
  "tags": [
   "conditionals",
   "third conditional",
   "past perfect",
   "modals"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь классический момент после провала или удачи: «Если бы я вышел на пять минут раньше, я бы успел на поезд», «Если бы она не сохранила бэкап, мы бы потеряли всю презентацию». Это и есть **Third Conditional** — инструмент для «альтернативной истории». Мы используем его, когда событие уже произошло, изменить его нельзя, и мы прокручиваем в голове, **что бы случилось, если бы всё пошло иначе**. Без этой конструкции невозможно нормально анализировать ошибки на работе, сочувствовать друзьям, шутить о нелепых совпадениях или обсуждать историю."
   },
   {
    "type": "h",
    "text": "Механика и формулы"
   },
   {
    "type": "p",
    "text": "В Third Conditional обе части описывают **нереальное прошлое**. Поэтому в условии (`if`-части) время уходит на максимальную глубину — в **Past Perfect**, а в результате стоит модальный глагол с **перфектным инфинитивом** (`have + V3`)."
   },
   {
    "type": "p",
    "text": "Ключевые формулы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ ==If + S + had + V3, S + would / could / might + have + V3==",
      "audio": "b2-07-01.mp3"
     },
     {
      "en": "➖ ==If + S + hadn't + V3, S + wouldn't / couldn't / might not + have + V3==",
      "audio": "b2-07-02.mp3"
     },
     {
      "en": "❓ ==What would + S + have + V3 + if + S + had + V3?==",
      "audio": "b2-07-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Порядок частей свободный. Если предложение начинается с `If`, между частями ставится запятая; если `If` в середине — запятая не нужна:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If you __had told__ me earlier, I __would have booked__ a bigger table.",
      "ru": "Если бы ты сказал мне раньше, я бы забронировал столик побольше.",
      "audio": "b2-07-04.mp3"
     },
     {
      "en": "I __would have booked__ a bigger table if you __had told__ me earlier.",
      "ru": "Я бы забронировал столик побольше, если бы ты сказал мне раньше.",
      "audio": "b2-07-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Выбор модального глагола в результате"
   },
   {
    "type": "p",
    "text": "В учебниках часто зацикливаются только на `would have`, но носители активно меняют модальный глагол, чтобы передать степень уверенности или возможность:"
   },
   {
    "type": "table",
    "head": [
     "Модальный в результате",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "**would have + V3**",
      "Уверенный результат («точно бы случилось»)",
      "If I __had seen__ your message, I __would have replied__ immediately. — *Если бы я увидел твоё сообщение, я бы сразу ответил.*"
     ],
     [
      "**could have + V3**",
      "Возможность / способность («смог бы / мог бы»)",
      "If we __had left__ at six, we __could have caught__ the sunset. — *Если бы мы выехали в шесть, мы смогли бы застать закат.*"
     ],
     [
      "**might have + V3**",
      "Вероятность («возможно, случилось бы»)",
      "If he __hadn't interrupted__, she __might have agreed__ to our terms. — *Если бы он не перебил, она, возможно, согласилась бы на наши условия.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Continuous в Third Conditional"
   },
   {
    "type": "p",
    "text": "Если речь о длительном процессе в прошлом, спокойно используй `had been + V-ing` или `would have been + V-ing`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If he __had been wearing__ a helmet, he __wouldn't have been__ injured so badly.",
      "ru": "Если бы на нём был шлем, он бы не получил такую сильную травму.",
      "audio": "b2-07-06.mp3"
     },
     {
      "en": "If the flight __hadn't been delayed__, we __would have been having__ dinner in Rome by 8 p.m.",
      "ru": "Если бы рейс не задержали, мы бы уже ужинали в Риме к восьми вечера.",
      "audio": "b2-07-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение: Second Conditional или Third Conditional?"
   },
   {
    "type": "table",
    "head": [
     "Параметр",
     "Second Conditional (B1)",
     "Third Conditional (B2)"
    ],
    "rows": [
     [
      "**О каком времени речь**",
      "Настоящее или будущее (воображаемое)",
      "Прошлое (уже закрыто, не изменить)"
     ],
     [
      "**Формула**",
      "`If + Past Simple, would + V1`",
      "`If + Past Perfect, would have + V3`"
     ],
     [
      "**Пример**",
      "If I __knew__ her number, I __would call__ her. *(Не знаю сейчас)*",
      "If I __had known__ her number, I __would have called__ her. *(Не знал тогда)*"
     ],
     [
      "**Пример**",
      "If we __had__ more budget, we __would hire__ a designer. *(Нет сейчас)*",
      "If we __had had__ more budget, we __would have hired__ a designer. *(Не было тогда)*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Да, конструкция **had had** (например, *If I had had more time*) абсолютно грамотна! Первое `had` — вспомогательный глагол Past Perfect, второе `had` — третья форма глагола *have*."
   },
   {
    "type": "p",
    "text": "Ещё живые примеры из разных ситуаций:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "If she __hadn't double-checked__ the invoice, we __would have overpaid__ by two thousand euros.",
      "ru": "Если бы она не перепроверила счёт, мы бы переплатили две тысячи евро.",
      "audio": "b2-07-08.mp3"
     },
     {
      "en": "What __would you have done__ if the client __had rejected__ the prototype?",
      "ru": "Что бы ты сделал, если бы клиент отклонил прототип?",
      "audio": "b2-07-09.mp3"
     },
     {
      "en": "We __might never have met__ if my train __hadn't been cancelled__.",
      "ru": "Мы, возможно, никогда бы не встретились, если бы мой поезд не отменили.",
      "audio": "b2-07-10.mp3"
     },
     {
      "en": "If they __had listened__ to the locals, they __wouldn't have got__ stuck in the snow.",
      "ru": "Если бы они послушали местных, они бы не застряли в снегу.",
      "audio": "b2-07-11.mp3"
     },
     {
      "en": "I __could have finished__ the edit yesterday if my laptop __hadn't crashed__.",
      "ru": "Я смог бы закончить монтаж вчера, если бы у меня не завис ноутбук.",
      "audio": "b2-07-12.mp3"
     },
     {
      "en": "If you __hadn't reminded__ me, I __would have completely forgotten__ Mum's anniversary.",
      "ru": "Если бы ты мне не напомнил, я бы начисто забыл про мамину годовщину.",
      "audio": "b2-07-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "p",
    "text": "В русском частица **«бы»** стоит в **обеих** частях предложения: «Если **бы** я знал, я **бы** пришёл». Из-за этого русскоязычные поголовно тащат `would` в `if`-часть: *If I would have known* ❌. Запомни железное правило: **`if` и `would` в одном условии не дружат** (за редкими исключениями вежливости, не связанными с 3-м типом)."
   },
   {
    "type": "p",
    "text": "Вторая ловушка — произношение и сокращения:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`I'd` в `if`-части = **I had** (*If I'd known...*).",
      "audio": "b2-07-14.mp3"
     },
     {
      "en": "`I'd` в главной части = **I would** (*...I'd have gone*).",
      "audio": "b2-07-15.mp3"
     },
     {
      "en": "`would have` в живой речи звучит как **`would've`** (`/ˈwʊdəv/`). Из-за этого даже сами носители в чатах иногда ошибочно пишут *would of* ❌",
      "ru": "так писать категорически нельзя!",
      "audio": "b2-07-16.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (и US vs UK)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В неформальном американском разговорном английском ты действительно можешь услышать *If I would've known, I would've called*. Это распространённая разговорная особенность, но в письменном английском, в деловой переписке и на всех международных экзаменах (B2 First, IELTS) она считается **грамматической ошибкой**. Всегда используй стандарт: `If I had known, I would have called`.",
     "В более формальном или драматичном стиле (подробнее разберём в Блоке 4) слово `if` можно выбросить и сделать инверсию: *__Had I known__ about the traffic, I would have taken the metro.* — *Знай я про пробки, я бы поехал на метро.*"
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "If I would have known you were in town, I would have met you",
      "good": "**If I had known you were in town, I would have met you.**",
      "why": "В `if`-части Third Conditional ставится Past Perfect (`had + V3`), а не `would have`."
     },
     {
      "bad": "If she didn't miss the train, she would have arrived on time",
      "good": "**If she hadn't missed the train, she would have arrived on time.**",
      "why": "Прошлое нереальное условие требует Past Perfect, а не Past Simple."
     },
     {
      "bad": "We would of won the match if we had trained harder",
      "good": "**We would have (would've) won the match if we had trained harder.**",
      "why": "`Would of` — орфографическая ошибка из-за произношения `would've`."
     },
     {
      "bad": "If I had more money back then, I would have bought that flat",
      "good": "**If I had had more money back then, I would have bought that flat.**",
      "why": "Прошедшее время от `have` в Past Perfect — это `had had`, а не одиночное `had`."
     },
     {
      "bad": "If he had called me, I would help him yesterday",
      "good": "**If he had called me, I would have helped him yesterday.**",
      "why": "Для результата в прошлом нужен перфектный инфинитив `would have + V3`, а не `would + V1`."
     },
     {
      "bad": "What would have you done if you had failed?",
      "good": "**What would you have done if you had failed?**",
      "why": "В вопросе перед подлежащим выносится только модальный `would`, а `have` остаётся после подлежащего."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-07-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Потому что `might` используется только с отрицанием",
     "Чтобы показать вероятность, а не 100% уверенность",
     "Потому что речь идёт о будущем",
     "Потому что глагол `discover` не сочетается с `would`"
    ],
    "answer": 1,
    "prompt": "В реплике из **Монолога** (*\"If I hadn't made that silly mistake, I might never have discovered...\"*) почему автор выбрал `might have discovered` вместо `would have discovered`?",
    "explain": "`might have + V3` передаёт оттенок «возможно, так бы и вышло», а `would have` — полную уверенность."
   },
   {
    "id": "b2-07-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If we would have left earlier, we hadn't been late",
     "If we left earlier, we wouldn't have been late",
     "If we had left earlier, we wouldn't have been late",
     "If we had left earlier, we wouldn't be late yesterday"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильное предложение в Third Conditional:",
    "explain": "Классическая схема Third Conditional — `If + Past Perfect, would(n't) have + V3`."
   },
   {
    "id": "b2-07-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "had",
     "had had",
     "would have",
     "have had"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "If I ___ enough time last week, I would have edited the entire video myself.",
    "explain": "Past Perfect от глагола `have` образуется как `had had`."
   },
   {
    "id": "b2-07-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "would sign",
     "signed",
     "would have signed",
     "had signed"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "They ___ the contract if their lawyer hadn't spotted that hidden clause.",
    "explain": "Нереальный результат в прошлом требует `would have + V3`."
   },
   {
    "id": "b2-07-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Если бы она не забыла паспорт, мы бы успели на рейс»)",
    "tiles": [
     "If",
     "she",
     "hadn't",
     "forgotten",
     "her passport,",
     "we",
     "would",
     "have",
     "caught",
     "the flight.",
     "didn't",
     "catch"
    ],
    "extra": 2,
    "answer": "If she hadn't forgotten her passport, we would have caught the flight.",
    "explain": "`If + hadn't + V3`, затем `would have + V3`."
   },
   {
    "id": "b2-07-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери вопрос («Что бы ты сделал, если бы увидел ту ошибку?»)",
    "tiles": [
     "What",
     "would",
     "you",
     "have",
     "done",
     "if",
     "you",
     "had",
     "seen",
     "that mistake?",
     "did",
     "saw"
    ],
    "extra": 2,
    "answer": "What would you have done if you had seen that mistake?",
    "explain": "В вопросе порядок слов — `What + would + subject + have + V3`."
   },
   {
    "id": "b2-07-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «If he would have listened to my advice, he wouldn't have lost his deposit.»",
    "answer": "If he had listened to my advice, he wouldn't have lost his deposit.",
    "accept": [],
    "explain": "В стандартном английском `would have` в `if`-части не используется.",
    "wasFix": true
   },
   {
    "id": "b2-07-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Если бы мы знали о забастовке, мы бы поехали на машине».",
    "answer": "If we had known about the strike, we would have driven.",
    "accept": [
     "If we would have gone by car the car.",
     "If we would have gone by taken the car."
    ],
    "explain": "Обе части относятся к нереальному прошлому, поэтому используется Third Conditional."
   },
   {
    "id": "b2-07-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Первое — `would`, второе — `had`",
     "Оба — `would`",
     "Первое — `had`, второе — `would`",
     "Оба — `had`"
    ],
    "answer": 2,
    "audio": "If I'd heard the alarm, I'd have been on time.",
    "prompt": "Как расшифровываются два сокращения `'d` в этой фразе?",
    "explain": "В `if`-части стоит `had + V3`, а в главной части — `would + have + V3`."
   },
   {
    "id": "b2-07-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "brought",
     "would bring",
     "had brought",
     "have brought"
    ],
    "answer": 2,
    "prompt": "Выбери реплику (по мотивам диалога урока):",
    "lines": [
     {
      "who": "Sam",
      "en": "Why didn't you call a taxi from the station?"
     },
     {
      "who": "Anna",
      "en": "My battery was dead! If I ___ a power bank, I would have ordered one straight away."
     },
     {
      "who": "Sam",
      "en": "Fair enough, I forgot mine too."
     }
    ],
    "explain": "Нереальное условие в прошлом (`If + had + V3`) соотносится с результатом `would have ordered`."
   }
  ],
  "summary": {
   "text": "**Third Conditional** описывает нереальное прошлое: ==If + had + V3, would / could / might + have + V3==. Никогда не ставь `would` в `if`-часть и помни, что первое `'d` в условии — это `had`, а второе в результате — `would`.",
   "example": {
    "en": "If I'd checked the spam folder earlier, I would have seen the job offer on time.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "If he'd had any compassion for me, he would have sprained his ankle…",
     "src": "мистер Беннет, «Гордость и предубеждение» (*Pride & Prejudice*, 2005)",
     "ru": "«Если бы он хоть немного меня жалел, он подвернул бы лодыжку…»",
     "why": "образцовый Third Conditional: `If + had had` (Past Perfect) + `would have sprained` (would have + V3) — ироничное «что было бы, если бы» о прошлом."
    }
   ],
   "dialogue": {
    "intro": "Аня и Сэм обсуждают катастрофический поход на музыкальный фестиваль за кофе.",
    "lines": [
     {
      "who": "Sam",
      "en": "Honestly, looking back, I can't believe we actually survived that weekend.",
      "ru": "Честно, оглядываясь назад, не верится, что мы вообще пережили те выходные."
     },
     {
      "who": "Anna",
      "en": "Tell me about it. If we **had checked** the weather forecast properly, we **would have packed** waterproof boots instead of white trainers.",
      "ru": "И не говори. Если бы мы нормально проверили прогноз погоды, мы бы взяли непромокаемые ботинки вместо белых кроссовок."
     },
     {
      "who": "Sam",
      "en": "Hey, to be fair, if you **hadn't insisted** on taking that shortcut through the field, we **wouldn't have lost** your left shoe in the mud.",
      "ru": "Эй, справедливости ради, если бы ты не настояла пойти коротким путём через поле, мы бы не потеряли твой левый кроссовок в грязи."
     },
     {
      "who": "Anna",
      "en": "Oh, come on! You literally agreed to it! Besides, if we **hadn't taken** the shortcut, we **would have missed** the opening set completely.",
      "ru": "Да ладно тебе! Ты же сам согласился! К тому же, если бы мы не срезали, мы бы полностью пропустили выступление первой группы."
     },
     {
      "who": "Sam",
      "en": "True, that band was incredible. Still, what **would we have done** if that couple from Bristol **hadn't offered** us a lift back to the station?",
      "ru": "Правда, та группа была потрясающая. И всё же, что бы мы делали, если бы та пара из Бристоля не предложила подвезти нас до вокзала?"
     },
     {
      "who": "Anna",
      "en": "We **would have been waiting** for a shuttle bus until Monday morning, probably.",
      "ru": "Наверное, ждали бы шаттл до утра понедельника."
     },
     {
      "who": "Sam",
      "en": "Definitely. Wait — **had you ever been** to an outdoor festival before this one?",
      "ru": "Точно. Погоди — а ты раньше вообще бывала на фестивалях под открытым небом?"
     },
     {
      "who": "Anna",
      "en": "Never! And if someone **had told** me it would rain for thirty hours straight, I **might have stayed** home and watched the livestream.",
      "ru": "Никогда! И если бы мне кто-то сказал, что дождь будет лить тридцать часов подряд, я, возможно, осталась бы дома и посмотрела трансляцию."
     },
     {
      "who": "Sam",
      "en": "Same here. Though if we **had stayed** home, we **wouldn't have** the funniest story of the year.",
      "ru": "Я тоже. Хотя если бы мы остались дома, у нас не было бы самой смешной истории года."
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в подкасте о случайности, которая привела к новой профессии.",
    "en": "\"People always ask how I ended up working in sound design, and honestly, it was pure luck. Six years ago, I applied for a marketing internship at a small film studio. If I **had read** the email attachment carefully, I **would have noticed** they were actually looking for an audio assistant. I walked into the interview completely unprepared. If the producer **hadn't been** in such a good mood that day, he **would have shown** me the door in two minutes. Instead, we talked about films for an hour, and he gave me a trial week. If I **hadn't made** that silly mistake, I **might never have discovered** what I actually love doing.\"",
    "ru": "*Перевод:* «Люди всегда спрашивают, как я оказался в саунд-дизайне, и честно — это чистая случайность. Шесть лет назад я откликнулся на стажировку по маркетингу в маленькой киностудии. Если бы я внимательно прочитал вложение в письме, я бы заметил, что они на самом деле искали ассистента по звуку. Я пришёл на собеседование абсолютно неподготовленным. Если бы продюсер не был в тот день в таком хорошем настроении, он бы указал мне на дверь через две минуты. Вместо этого мы час проговорили о кино, и он дал мне пробную неделю. Если бы я не совершил ту глупую ошибку, я, возможно, никогда бы не открыл для себя то, что действительно люблю делать»."
   }
  }
 },
 {
  "id": "b2-08",
  "level": "B2",
  "title": "Mixed Conditionals (прошлое → настоящее и настоящее → прошлое)",
  "goal": "Смешиваю условия прошлого и настоящего",
  "match": [
   "Mixed Conditionals",
   "смешанные условные предложения",
   "прошлое и настоящее в условиях",
   "If I had done, I would be",
   "If I were, I would have",
   "Mixed Conditionals (прошлое → настоящее и настоящее → прошлое)"
  ],
  "tags": [
   "conditionals",
   "mixed conditionals",
   "tenses"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В реальной жизни время редко делится на аккуратные коробки «только прошлое» или «только настоящее». Гораздо чаще наши **прошлые решения бьют по сегодняшнему дню** («Если бы я лёг спать раньше, я бы сейчас не зевал на созвоне»), а наш **постоянный характер повлиял на то, что случилось вчера** («Если бы я не был таким упрямым, я бы извинился ещё на прошлой неделе»). Обычные Second и Third Conditional здесь бессильны — на сцену выходят **Mixed Conditionals** (смешанные условные). Это один из главных маркеров уверенного B2."
   },
   {
    "type": "h",
    "text": "Механика: просто скрести два знакомых типа"
   },
   {
    "type": "p",
    "text": "У смешанных условных нет никакой новой грамматики — ты просто берёшь `if`-часть из одного типа, а результат из другого, глядя на **время каждой половины отдельно**."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тип А. Прошлое условие → Настоящий результат (3rd + 2nd)"
   },
   {
    "type": "p",
    "text": "Самый частый смешанный тип в живой речи! Действие (или бездействие) в прошлом создало твою реальность прямо сейчас."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула: ==If + Past Perfect, would / could / might + V1 (или be + V-ing)==",
     "Частые маркеры результата: *now, today, still, right now, at the moment*."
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
      "en": "If I __had gone__ to bed earlier last night, I __wouldn't be__ so exhausted right now.",
      "ru": "Если бы я лёг спать раньше вчера вечером, я бы сейчас не был таким выжатым.",
      "audio": "b2-08-01.mp3"
     },
     {
      "en": "If she __had accepted__ that offer in 2023, she __would be living__ in Amsterdam now.",
      "ru": "Если бы она приняла тот оффер в 2023 году, она бы сейчас жила в Амстердаме.",
      "audio": "b2-08-02.mp3"
     },
     {
      "en": "We __wouldn't be__ lost if you __had downloaded__ the offline map!",
      "ru": "Мы бы сейчас не заблудились, если бы ты скачал офлайн-карту!",
      "audio": "b2-08-03.mp3"
     },
     {
      "en": "If he __hadn't invested__ in that startup, he __would still be working__ nine to five.",
      "ru": "Если бы он не вложился в тот стартап, он бы до сих пор работал с девяти до шести.",
      "audio": "b2-08-04.mp3"
     },
     {
      "en": "If we __had booked__ the tickets in March, we __could be sitting__ by the sea today.",
      "ru": "Если бы мы забронировали билеты в марте, мы могли бы сегодня сидеть у моря.",
      "audio": "b2-08-05.mp3"
     },
     {
      "en": "If I __had studied__ German at school instead of French, I __might understand__ this contract.",
      "ru": "Если бы я учил в школе немецкий вместо французского, я, возможно, понимал бы этот договор.",
      "audio": "b2-08-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тип Б. Постоянное / настоящее условие → Прошлый результат (2nd + 3rd)"
   },
   {
    "type": "p",
    "text": "Здесь в условии стоит черта характера, привычка, навык или постоянный факт о тебе **вообще** (настоящее время, которое верно и тогда, и сейчас), а в результате — конкретное событие **в прошлом**."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула: ==If + Past Simple (were), would / could / might + have + V3=="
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
      "en": "If I __weren't__ afraid of heights, I __would have tried__ zip-lining on holiday.",
      "ru": "Если бы я не боялся высоты (вообще), я бы попробовал зиплайн в отпуске (в прошлом).",
      "audio": "b2-08-07.mp3"
     },
     {
      "en": "If she __spoke__ better Italian, she __would have got__ that job in Milan last autumn.",
      "ru": "Если бы она лучше говорила по-итальянски (навык вообще), она бы получила ту работу в Милане прошлой осенью.",
      "audio": "b2-08-08.mp3"
     },
     {
      "en": "He __wouldn't have agreed__ to help if he __didn't genuinely care__ about the project.",
      "ru": "Он бы не согласился помочь (тогда), если бы ему действительно не был важен проект (вообще).",
      "audio": "b2-08-09.mp3"
     },
     {
      "en": "If they __weren't__ so disorganized, they __wouldn't have lost__ the original receipts.",
      "ru": "Если бы они не были такими неорганизованными (черта), они бы не потеряли оригиналы чеков (в прошлом).",
      "audio": "b2-08-10.mp3"
     },
     {
      "en": "If I __knew__ how to fix cars, I __wouldn't have paid__ €400 at the garage yesterday.",
      "ru": "Если бы я умел чинить машины, я бы не заплатил вчера 400 евро в сервисе.",
      "audio": "b2-08-11.mp3"
     },
     {
      "en": "If we __had__ a bigger car, we __could have taken__ your parents to the airport too.",
      "ru": "Если бы у нас была машина побольше (вообще), мы могли бы отвезти в аэропорт и твоих родителей (тогда).",
      "audio": "b2-08-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сводная таблица: как не запутаться за 5 секунд"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Условие (`if`)",
     "Результат",
     "Пример"
    ],
    "rows": [
     [
      "**2nd** (сейчас → сейчас)",
      "Past Simple",
      "`would + V1`",
      "If I **lived** closer, I **would walk** to work."
     ],
     [
      "**3rd** (прошлое → прошлое)",
      "Past Perfect",
      "`would have + V3`",
      "If I **had left** earlier, I **would have caught** the bus."
     ],
     [
      "**Mixed A** (прошлое → сейчас)",
      "Past Perfect",
      "`would + V1`",
      "If I **had bought** a coat, I **wouldn't be** freezing now."
     ],
     [
      "**Mixed B** (вообще → прошлое)",
      "Past Simple",
      "`would have + V3`",
      "If I **were** braver, I **would have asked** her out yesterday."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "p",
    "text": "В русском языке вообще нет формальной разницы между «я бы сейчас не мёрз» и «я бы тогда не замёрз» — и там, и там звучит прошедшая форма с «бы»! Поэтому русскоязычные часто на автомате ставят чистый Third Conditional там, где следствие длится **прямо сейчас**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If I had eaten breakfast, I wouldn't have been hungry now.*",
      "note": "Слово `now` кричит, что голоден ты **сейчас**, а не вчера!",
      "bad": true
     },
     {
      "en": "*If I had eaten breakfast, I wouldn't be hungry now.*",
      "good": true,
      "audio": "b2-08-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Обратная ошибка — в Типе Б:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*If I hadn't been allergic to nuts, I would have tried that cake yesterday.* (Такая фраза означает, что аллергия была *только в прошлом*, а сейчас прошла! Если аллергия у тебя до сих пор есть",
      "ru": "ставь Past Simple: *If I __weren't__ allergic to nuts, I would have tried...* ✅).",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "В условии Типа Б (`If I weren't...` / `If he weren't...`) форма **`were`** — стандарт для письменной речи, экзаменов и формального стиля. В повседневной речи (и в США, и в Британии) носители свободно говорят **`wasn't`**: *If I wasn't so clumsy, I wouldn't have dropped my phone.* На B2 полезно знать оба варианта: в эссе и тестах пиши `were/weren't`, в живой беседе `was/wasn't` звучит совершенно естественно."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "If I had taken my umbrella this morning, I wouldn't have been wet now",
      "good": "**If I had taken my umbrella this morning, I wouldn't be wet now.**",
      "why": "Маркер `now` указывает на настоящее состояние → во второй части нужно `wouldn't be`, а не `wouldn't have been`."
     },
     {
      "bad": "If she hadn't been so shy, she would have talked to the speaker after yesterday's lecture. *(если она вообще застенчивая до сих пор)*",
      "good": "**If she weren't so shy, she would have talked to the speaker after yesterday's lecture.**",
      "why": "Постоянная черта характера в условии передаётся через Past Simple (`weren't`), а не Past Perfect."
     },
     {
      "bad": "If I didn't break my wrist last month, I would play tennis today",
      "good": "**If I hadn't broken my wrist last month, I would be playing / would play tennis today.**",
      "why": "Конкретное событие в прошлом (`last month`) требует Past Perfect в `if`-части."
     },
     {
      "bad": "If he would have saved money earlier, he could afford a car now",
      "good": "**If he had saved money earlier, he could afford a car now.**",
      "why": "`Would` никогда не ставится в `if`-части, даже в смешанных условных."
     },
     {
      "bad": "If we had better internet, we wouldn't miss the call yesterday",
      "good": "**If we had better internet, we wouldn't have missed the call yesterday.**",
      "why": "Результат в прошлом (`yesterday`) требует `wouldn't have + V3`."
     },
     {
      "bad": "If you hadn't spent all night scrolling, you weren't so tired today",
      "good": "**If you hadn't spent all night scrolling, you wouldn't be so tired today.**",
      "why": "В главной части условного предложения обязателен модальный глагол (`would/could/might`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-08-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Оба действия относятся к будущему",
     "Текущая ситуация (копит сейчас и вообще) объясняет нереальное решение в прошлом (бронирование билета)",
     "Макс уже купил ноутбук в прошлом",
     "Это обычный Third Conditional"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"if I weren't saving up for a new laptop, I would have booked the midday flight\"*) почему использовано сочетание `weren't saving up` + `would have booked`?",
    "explain": "Это Mixed Conditional Типа Б — настоящее условие повлияло на выбор в прошлом."
   },
   {
    "id": "b2-08-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "If I charged my phone yesterday, it wouldn't be dead now",
     "If I had charged my phone yesterday, it wouldn't have been dead now",
     "If I had charged my phone yesterday, it wouldn't be dead now",
     "If I had charged my phone yesterday, it isn't dead now"
    ],
    "answer": 2,
    "prompt": "Какое предложение верно описывает ситуацию: «Вчера я не зарядил телефон, поэтому он сейчас разряжен»?",
    "explain": "Прошлое условие (`had charged`) + настоящее следствие (`wouldn't be ... now`)."
   },
   {
    "id": "b2-08-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "had been",
     "were",
     "would be",
     "am"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "If I ___ better at maths, I would have applied for that finance role last year.",
    "explain": "Речь о постоянном навыке вообще, который повлиял на решение в прошлом (Mixed B)."
   },
   {
    "id": "b2-08-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "wouldn't have been",
     "weren't",
     "wouldn't be",
     "won't be"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "We ___ stuck in this traffic jam right now if we had taken the ring road.",
    "explain": "Следствие происходит прямо сейчас (`right now`), поэтому нужна форма `wouldn't be`."
   },
   {
    "id": "b2-08-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Если бы она не провалила экзамен летом, она бы сейчас училась в Вене»)",
    "tiles": [
     "If",
     "she",
     "hadn't",
     "failed",
     "the exam",
     "in summer,",
     "she",
     "would",
     "be",
     "studying",
     "in Vienna",
     "now.",
     "have",
     "studied"
    ],
    "extra": 2,
    "answer": "If she hadn't failed the exam in summer, she would be studying in Vienna now.",
    "explain": "Прошлое условие (`hadn't failed`) + процесс в настоящем (`would be studying now`)."
   },
   {
    "id": "b2-08-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Если бы он не боялся летать, он бы поехал с нами в Японию»)",
    "tiles": [
     "If",
     "he",
     "weren't",
     "afraid",
     "of flying,",
     "he",
     "would",
     "have",
     "come",
     "to Japan",
     "with us.",
     "hadn't",
     "came"
    ],
    "extra": 2,
    "answer": "If he weren't afraid of flying, he would have come to Japan with us.",
    "explain": "Постоянный страх (`weren't`) + конкретная поездка в прошлом (`would have come`)."
   },
   {
    "id": "b2-08-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «If I hadn't eaten so much sushi an hour ago, I wouldn't have felt sick right now.»",
    "answer": "If I hadn't eaten so much sushi an hour ago, I wouldn't feel sick right now.",
    "accept": [],
    "explain": "Маркер `right now` требует настоящего результата (`wouldn't feel`), а не прошлого.",
    "wasFix": true
   },
   {
    "id": "b2-08-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Если бы я знал испанский, я бы понял, что он сказал вчера».",
    "answer": "If I spoke Spanish, I would have understood what he said yesterday.",
    "accept": [
     "If I knew Spanish, I would have understood what he said yesterday."
    ],
    "explain": "Постоянное знание языка (Past Simple) + конкретный момент в прошлом (`would have understood`)."
   },
   {
    "id": "b2-08-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Они послушали архитектора, но крыша всё равно течёт",
     "Они не послушали архитектора в прошлом, и из-за этого крыша течёт сейчас",
     "Они собираются послушать архитектора сегодня",
     "Крыша текла в прошлом, но сейчас её починили"
    ],
    "answer": 1,
    "audio": "If they'd listened to the architect, the roof wouldn't be leaking today.",
    "prompt": "Что реально произошло?",
    "explain": "Mixed Conditional (прошлое условие → настоящая проблема)."
   },
   {
    "id": "b2-08-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "hadn't been",
     "weren't",
     "wouldn't be",
     "am not"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Liza",
      "en": "Why did you turn down the freelance gig in Rome?"
     },
     {
      "who": "Igor",
      "en": "Honestly, if I ___ so busy with my thesis this semester, I would have said yes immediately."
     },
     {
      "who": "Liza",
      "en": "Makes sense, timing is everything."
     }
    ],
    "explain": "Занятость дипломом актуальна в течение текущего семестра (настоящее условие), а отказ случился в прошлом (`would have said`)."
   }
  ],
  "summary": {
   "text": "В **Mixed Conditionals** просто подбирай время для каждой половины по смыслу: **прошлое → сейчас** = ==If + Past Perfect, would + V1==; **постоянный факт → прошлое** = ==If + Past Simple (were), would have + V3==. Всегда смотри на слова-маячки времени (`now`, `today`, `yesterday`, `last year`).",
   "example": {
    "en": "If I had started learning English ten years ago, I would be speaking fluently today — and if I weren't so stubborn, I would have hired a tutor much earlier.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "…we shouldn't be here at all, if we'd known more about it…",
     "src": "Сэм Гэмджи, Дж. Р. Р. Толкин, «Две крепости» (*The Two Towers*, 1954)",
     "ru": "«…нас бы здесь вообще не было, если бы мы знали об этом больше…»",
     "why": "смешанное условие: условие о прошлом (`if we'd known`) → результат в настоящем (`shouldn't be here` = «не были бы здесь сейчас»). `should` здесь — старое британское `would` после `we`."
    },
    {
     "en": "I would have gotten away with it if it weren't for you meddling kids!",
     "src": "фраза разоблачённого злодея, мультсериал «Скуби-Ду» (*Scooby-Doo, Where Are You!*, с 1969)",
     "ru": "«Мне бы всё сошло с рук, если бы не вы, надоедливые детишки!»",
     "why": "обратный тип смешанного условия: постоянная ситуация (`if it weren't for you`) → результат в прошлом (`would have gotten away`)."
    }
   ],
   "dialogue": {
    "intro": "Никита и Макс застряли в очереди в аэропорту после бессонной ночи.",
    "lines": [
     {
      "who": "Max",
      "en": "Remind me again why we booked the 6 a.m. flight? I can barely keep my eyes open.",
      "ru": "Напомни мне ещё раз, зачем мы взяли рейс на шесть утра? Я едва глаза держу открытыми."
     },
     {
      "who": "Nikita",
      "en": "Because you said it was forty euros cheaper! If we **had paid** a bit extra, we **would still be sleeping** right now.",
      "ru": "Потому что ты сказал, что он на сорок евро дешевле! Если бы мы доплатили чуть-чуть, мы бы сейчас ещё спали."
     },
     {
      "who": "Max",
      "en": "Hey, if I **weren't** saving up for a new laptop, I **would have booked** the midday flight without thinking twice.",
      "ru": "Эй, если бы я не копил на новый ноутбук, я бы не раздумывая забронировал дневной рейс."
     },
     {
      "who": "Nikita",
      "en": "Fair enough. Wait — where's your boarding pass?",
      "ru": "Справедливо. Погоди — а где твой посадочный?"
     },
     {
      "who": "Max",
      "en": "Don't panic, it's in my email. Oh no, the airport Wi-Fi won't load.",
      "ru": "Без паники, он в почте. О нет, аэропортовый вайфай не грузится."
     },
     {
      "who": "Nikita",
      "en": "Seriously? If you **had saved** it to your wallet last night, we **wouldn't be holding** up the whole queue right now!",
      "ru": "Серьёзно? Если бы ты сохранил его в кошелёк вчера вечером, мы бы не задерживали сейчас всю очередь!"
     },
     {
      "who": "Max",
      "en": "Okay, okay, got it! Look, if I **were** as organized as you, I **wouldn't have forgotten** my neck pillow at home either.",
      "ru": "Ладно-ладно, открылось! Слушай, если бы я был таким же организованным, как ты, я бы и подушку для шеи дома не забыл."
     },
     {
      "who": "Nikita",
      "en": "You forgot your pillow too? Honestly, if you **hadn't stayed** up playing Elden Ring until 2 a.m., you **would be functioning** like a normal human being today.",
      "ru": "Ты ещё и подушку забыл? Честно, если бы ты не сидел в Elden Ring до двух ночи, ты бы сегодня функционировал как нормальный человек."
     },
     {
      "who": "Max",
      "en": "Come on, I finally beat that boss! If I **hadn't beaten** him last night, I **would be thinking** about it for the entire trip.",
      "ru": "Да ладно, я наконец прошёл того босса! Если бы я его вчера не победил, я бы думал об этом всю поездку."
     }
    ]
   },
   "monologue": {
    "intro": "Размышление в разговорном видео на YouTube о переезде в другой город.",
    "en": "\"People sometimes ask if I regret leaving my hometown three years ago. Honestly, it's complicated. If I **had stayed** there, I **would probably have** a much bigger flat right now, and I **would see** my family every Sunday. On the other hand, if I **weren't** naturally restless, I **would never have packed** two suitcases and moved across the country in the first place. Moving forced me to grow up fast. If I **hadn't taken** that leap back in 2023, I **wouldn't be running** my own studio today, and I **wouldn't know** half the people I call my closest friends.\"",
    "ru": "*Перевод:* «Люди иногда спрашивают, жалею ли я, что уехал из родного города три года назад. Честно говоря, всё неоднозначно. Если бы я остался там, у меня сейчас, наверное, была бы квартира намного больше, и я бы виделся с семьёй каждое воскресенье. С другой стороны, если бы я от природы не был непоседой, я бы вообще никогда не собрал два чемодана и не переехал через всю страну. Переезд заставил меня быстро повзрослеть. Если бы я не решился на тот прыжок в 2023-м, я бы не руководил сегодня собственной студией и не знал бы половины людей, которых называю своими самыми близкими друзьями»."
   }
  }
 },
 {
  "id": "b2-09",
  "level": "B2",
  "title": "wish / if only + Past Perfect; I'd rather + subject + past; it's (high) time + past",
  "goal": "Сожалею о прошлом и выражаю предпочтения: I'd rather",
  "match": [
   "wish и if only",
   "Past Perfect после wish",
   "I'd rather",
   "it's high time",
   "unreal past",
   "сожаления о прошлом",
   "wish / if only + Past Perfect; I'd rather + subject + past; it's (high) time + past"
  ],
  "tags": [
   "conditionals",
   "unreal past",
   "wish",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На B1 ты уже умеешь мечтать о настоящем (*I wish I had more free time*) и раздражаться привычками других (*I wish you wouldn't chew so loudly*). На B2 приходят три суперживые конструкции, которые носители используют каждый день:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Сожаление о прошлом:** «Эх, зря я не купил те акции / лучше бы я промолчал» (`wish / if only + Past Perfect`).",
     "**Вежливое, но твёрдое предпочтение к другому человеку:** «Я бы предпочёл, чтобы ты не звонил после десяти» (`I'd rather + subject + Past Simple`).",
     "**Упрёк «давно пора!»:** «Нам давно пора обновить сайт» (`It's high time + subject + Past Simple`)."
    ]
   },
   {
    "type": "p",
    "text": "Объединяет их всех один механизм — **Unreal Past** («нереальное прошедшее»): английский сдвигает время назад не потому, что действие было вчера, а чтобы показать дистанцию от реальности."
   },
   {
    "type": "h",
    "text": "1. Сожаления о прошлом: `wish` и `if only` + Past Perfect"
   },
   {
    "type": "p",
    "text": "Формула:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Subject + wish + Subject + had (not) + V3==",
      "audio": "b2-09-01.mp3"
     },
     {
      "en": "==If only + Subject + had (not) + V3!== *(намного эмоциональнее",
      "ru": "как русское «Эх, если бы только…!»)*",
      "audio": "b2-09-02.mp3"
     }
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
      "en": "I __wish I hadn't sent__ that angry email last night.",
      "ru": "Жаль, что я отправил то злое письмо вчера вечером.",
      "audio": "b2-09-03.mp3"
     },
     {
      "en": "__If only we had left__ ten minutes earlier — we wouldn't have missed the ferry! — *Эх, выйди мы на десять минут раньше",
      "ru": "мы бы не опоздали на паром!*",
      "audio": "b2-09-04.mp3"
     },
     {
      "en": "She __wishes she had studied__ computer science instead of law.",
      "ru": "Она жалеет, что не пошла учиться на информатику вместо права.",
      "audio": "b2-09-05.mp3"
     },
     {
      "en": "Do you ever __wish you had taken__ a gap year after school?",
      "ru": "Ты когда-нибудь жалел, что не взял год перерыва после школы?",
      "audio": "b2-09-06.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Быстрое сравнение всех трёх формул с `wish`:**"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "О чём речь",
     "Пример"
    ],
    "rows": [
     [
      "`wish + Past Simple`",
      "Хочу, чтобы **сейчас** было иначе",
      "I wish I **lived** closer to the sea."
     ],
     [
      "`wish + would + V1`",
      "Раздражает чужое поведение / хочу перемен",
      "I wish it **would stop** raining!"
     ],
     [
      "`wish + Past Perfect`",
      "Жалею о **прошлом** (уже не исправить)",
      "I wish I **had brought** a jacket."
     ]
    ]
   },
   {
    "type": "h",
    "text": "2. Предпочтения: `I'd rather` (себе vs другому человеку)"
   },
   {
    "type": "p",
    "text": "Здесь русскоязычные ошибаются в 9 из 10 случаев — запомни простую развилку по **количеству действующих лиц**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Один человек** (я сам что-то сделаю) → инфинитив без `to`:",
     "Настоящее/будущее: ==I'd rather (not) + V1== → *I__'d rather stay__ in tonight.* (*Я бы предпочёл остаться дома сегодня.*)",
     "Прошлое: ==I'd rather (not) + have + V3== → *I__'d rather have gone__ by train.* (*Лучше бы я поехал на поезде.*)",
     "**Два разных человека** (я хочу, чтобы **ты/он/они** сделали что-то) → **Unreal Past!**",
     "Настоящее/будущее: ==I'd rather + subject + Past Simple==",
     "Прошлое: ==I'd rather + subject + Past Perfect=="
    ]
   },
   {
    "type": "p",
    "text": "Примеры с другим субъектом:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I__'d rather you didn't tell__ anyone about my plans yet.",
      "ru": "Я бы предпочёл, чтобы ты пока никому не рассказывал о моих планах.",
      "audio": "b2-09-07.mp3"
     },
     {
      "en": "__Would you rather I came__ back tomorrow morning?",
      "ru": "Ты бы предпочёл, чтобы я вернулся завтра утром?",
      "audio": "b2-09-08.mp3"
     },
     {
      "en": "Honestly, I__'d rather we paid__ separately.",
      "ru": "Честно говоря, я бы предпочёл, чтобы мы заплатили раздельно.",
      "audio": "b2-09-09.mp3"
     },
     {
      "en": "I__'d rather you had asked__ me before borrowing my camera.",
      "ru": "Лучше бы ты спросил меня, прежде чем брать мою камеру (в прошлом).",
      "audio": "b2-09-10.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "Вместо `would rather` можно встретить **`would sooner`** (чуть более разговорно-выразительно): *I'd sooner we settled this today.*"
   },
   {
    "type": "h",
    "text": "3. «Давно пора!»: `It's (high / about) time`"
   },
   {
    "type": "p",
    "text": "Когда нужно сказать, что действие **уже запоздало** (с лёгким упрёком или нетерпением), используй Past Simple, даже если речь про прямо сейчас:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула: ==It's (high / about) time + subject + Past Simple=="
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
      "en": "__It's time we went__ home — it's almost midnight. — *Пора бы нам уже домой",
      "ru": "почти полночь.*",
      "audio": "b2-09-11.mp3"
     },
     {
      "en": "__It's high time the city fixed__ the bike lanes on this street.",
      "ru": "Городу давно пора починить велодорожки на этой улице.",
      "audio": "b2-09-12.mp3"
     },
     {
      "en": "__It's about time you got__ your eyes checked, you're squinting at the screen.",
      "ru": "Тебе давно пора проверить зрение, ты щуришься на экран.",
      "audio": "b2-09-13.mp3"
     },
     {
      "en": "__It's high time they stopped__ blaming the previous team.",
      "ru": "Им давно пора перестать винить предыдущую команду.",
      "audio": "b2-09-14.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Сравни с нейтральным `It's time to + V1`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It's time to go.*",
      "ru": "Просто констатация: «Время идти» (пора по расписанию).",
      "audio": "b2-09-15.mp3"
     },
     {
      "en": "*It's time we went.*",
      "ru": "«Нам уже давно пора идти» (немного засиделись).",
      "audio": "b2-09-16.mp3"
     },
     {
      "en": "*It's high time we left!*",
      "ru": "«Нам давным-давно пора уходить!» (сильный акцент на задержке).",
      "audio": "b2-09-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Я бы предпочёл, чтобы ты пошёл» → *I'd rather that you go / to go*** ❌. Русское «чтобы» провоцирует поставить *that + настоящее время* или *you to do*. В английском после `I'd rather + другой человек` нужен именно **Past Simple** (без `to`!): *I'd rather you __went__* ✅.",
     "**«Жаль, что я не сделал» → *I wish I would have done*** ❌. Как и в Third Conditional, `would have` после `wish` — ошибка. После `wish` для прошлого ставится только **Past Perfect**: *I wish I __had done__* ✅.",
     "**После `It's high time` НЕЛЬЗЯ ставить `to + V1`!** Нельзя сказать *It's high time to go* ❌ (или, по крайней мере, в стандартном британском B2/C1 это считается неестественным). Используй `It's time to go` (без `high`), либо `It's high time + subject + Past Simple` (*It's high time we went*) ✅."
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
     "После `I wish` для настоящего (`I wish I were...`) и `If only` в формальной речи используют `were` со всеми лицами, а в живой речи часто звучит `was`. Но в **Past Perfect** этой проблемы нет вообще — там для всех лиц одинаковое `had + V3`!",
     "В американском разговорном английском вместо `I'd rather you didn't` иногда используют `I'd prefer it if you didn't` (тоже с Past Simple) — обе конструкции полностью естественны на уровне B2."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I wish I would have bought that jacket when it was on sale",
      "good": "**I wish I had bought that jacket when it was on sale.**",
      "why": "После `wish` для сожалений о прошлом используется Past Perfect (`had + V3`), не `would have`."
     },
     {
      "bad": "I'd rather you don't smoke on the balcony",
      "good": "**I'd rather you didn't smoke on the balcony.**",
      "why": "Когда после `I'd rather` стоит другой субъект (`you`), нужен Unreal Past (`didn't smoke`), а не Present Simple."
     },
     {
      "bad": "I'd rather to walk than take the bus",
      "good": "**I'd rather walk than take the bus.**",
      "why": "После `would rather` частица `to` не ставится."
     },
     {
      "bad": "It's high time we buy a new mattress",
      "good": "**It's high time we bought a new mattress.**",
      "why": "Конструкция `It's (high/about) time + subject` всегда требует Past Simple."
     },
     {
      "bad": "I'd rather you haven't told Mark my secret yesterday",
      "good": "**I'd rather you hadn't told Mark my secret yesterday.**",
      "why": "Предпочтение о действии другого человека в прошлом требует Past Perfect (`hadn't told`)."
     },
     {
      "bad": "If only I didn't forget my umbrella yesterday!",
      "good": "**If only I hadn't forgotten my umbrella yesterday!**",
      "why": "Для сожаления о конкретном прошлом событии после `if only` нужен Past Perfect, не Past Simple."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-09-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "К прошлой зиме",
     "К настоящему и будущему (вежливое, но твёрдое предпочтение сейчас)",
     "К нереальному условию в прошлом",
     "К регулярной привычке в прошлом"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I'd rather you didn't touch the plumbing again\"*) к какому времени относится запрет Марины?",
    "explain": "`I'd rather + subject + Past Simple` — это Unreal Past, относящийся к настоящему или будущему."
   },
   {
    "id": "b2-09-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "I wish I lived in Spain",
     "I wish you would call me more often",
     "If only I hadn't deleted those raw photos!",
     "It's high time we backed up our files"
    ],
    "answer": 2,
    "prompt": "В каком предложении говорящий выражает сожаление о своём прошлом поступке?",
    "explain": "`If only + Past Perfect` выражает сильное сожаление о прошлом."
   },
   {
    "id": "b2-09-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "updates",
     "updated",
     "will update",
     "has updated"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "It's about time the company ___ its outdated onboarding process.",
    "explain": "После `It's about time + подлежащее` всегда используется Past Simple."
   },
   {
    "id": "b2-09-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "to join",
     "joined",
     "join",
     "joining"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'd rather ___ the meeting online today — I'm coming down with a cold.",
    "explain": "Субъект один (я сам), поэтому после `I'd rather` ставится чистый инфинитив `V1` без `to`."
   },
   {
    "id": "b2-09-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Жаль, что мы не забронировали столик заранее»)",
    "tiles": [
     "I",
     "wish",
     "we",
     "had",
     "booked",
     "a table",
     "in advance.",
     "would",
     "did"
    ],
    "extra": 2,
    "answer": "I wish we had booked a table in advance.",
    "explain": "Сожаление о прошлом после `wish` строится через `had + V3`."
   },
   {
    "id": "b2-09-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Я бы предпочёл, чтобы ты мне сначала написал»)",
    "tiles": [
     "I'd",
     "rather",
     "you",
     "texted",
     "me",
     "first.",
     "to",
     "text"
    ],
    "extra": 2,
    "answer": "I'd rather you texted me first.",
    "explain": "При смене субъекта (`I` → `you`) после `I'd rather` ставится Past Simple."
   },
   {
    "id": "b2-09-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «It's high time to go home — it's nearly 2 a.m. (переделай в форму с подлежащим `we`)»",
    "answer": "It's high time we went home — it's nearly 2 a.m.",
    "accept": [],
    "explain": "Конструкция `It's high time` в стандартном английском требует `subject + Past Simple`.",
    "wasFix": true
   },
   {
    "id": "b2-09-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Эх, если бы я только послушал твой совет!» (начни с *If only*).",
    "answer": "If only I had listened to your advice!",
    "accept": [
     "If only I'd listened to your advice!"
    ],
    "explain": "Сильное сожаление о прошлом передаётся через `If only + Past Perfect`."
   },
   {
    "id": "b2-09-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Прошу тебя сказать мне правду сейчас",
     "Лучше бы ты сказал мне правду с самого начала (но в прошлом ты этого не сделал)",
     "Я бы предпочёл сам рассказать тебе правду",
     "Ты сказал мне правду, и я рад"
    ],
    "answer": 1,
    "audio": "I'd rather you had told me the truth from the start.",
    "prompt": "Что означает эта фраза?",
    "explain": "`I'd rather + subject + Past Perfect` выражает сожаление о чужом действии в прошлом."
   },
   {
    "id": "b2-09-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "wear",
     "to wear",
     "wore",
     "have worn"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Ben",
      "en": "Can I play some music while we work?"
     },
     {
      "who": "Kate",
      "en": "To be honest, I'd rather you ___ headphones — I really need silence to finish this report."
     },
     {
      "who": "Ben",
      "en": "No problem at all!"
     }
    ],
    "explain": "Вежливое предпочтение о действии собеседника сейчас/в ближайшем будущем строится через `I'd rather + you + Past Simple`."
   }
  ],
  "summary": {
   "text": "Все три конструкции используют **Unreal Past** (сдвиг времени назад ради дистанции от реальности): **`wish / if only + Past Perfect`** — сожаление о прошлом; **`I'd rather + другой человек + Past Simple`** (сейчас) или **`Past Perfect`** (прошлое); **`It's (high/about) time + субъект + Past Simple`** — «давно пора». Если после `I'd rather` речь о тебе самом, ставь просто `V1` без `to`.",
   "example": {
    "en": "I wish I had started saving earlier, so it's high time I made a proper budget — and I'd rather you didn't tempt me with online sales!",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I wish the Ring had never come to me. I wish none of this had happened.",
     "src": "Фродо Бэггинс, «Властелин колец: Братство Кольца» (*The Fellowship of the Ring*, 2001)",
     "ru": "«Лучше бы Кольцо никогда ко мне не попадало. Лучше бы ничего этого не случилось.»",
     "why": "`I wish + Past Perfect` (`had never come`, `had happened`) — сожаление о том, что уже произошло и чего не изменить."
    }
   ],
   "dialogue": {
    "intro": "Олег и Марина обсуждают затянувшийся ремонт на кухне.",
    "lines": [
     {
      "who": "Marina",
      "en": "Look at this wall — the paint is already peeling! I **wish we had hired** a proper contractor instead of trying to do it ourselves.",
      "ru": "Посмотри на эту стену — краска уже облезает! Жаль, что мы не наняли нормального мастера вместо того, чтобы пытаться сделать всё сами."
     },
     {
      "who": "Oleg",
      "en": "Hey, we saved a fortune! Besides, **if only you hadn't picked** that weird eco-paint from Instagram, it would've stuck just fine.",
      "ru": "Эй, мы сэкономили целое состояние! К тому же, если бы только ты не выбрала ту странную эко-краску из соцсетей, всё бы отлично держалось."
     },
     {
      "who": "Marina",
      "en": "Oh, so now it's my fault? Honestly, I**'d rather you admitted** you skipped the primer!",
      "ru": "А, значит теперь это моя вина? Честно, я бы предпочла, чтобы ты признал, что пропустил грунтовку!"
     },
     {
      "who": "Oleg",
      "en": "Fine, okay — I **wish I hadn't rushed** the first coat. Happy now?",
      "ru": "Ладно, хорошо — жаль, что я поторопился с первым слоем. Теперь довольна?"
     },
     {
      "who": "Marina",
      "en": "A little. And look at the sink — it's still dripping. **It's high time we called** a plumber before we flood the downstairs neighbours.",
      "ru": "Немного. И посмотри на раковину — она всё ещё капает. Нам давно пора вызвать сантехника, пока мы не затопили соседей снизу."
     },
     {
      "who": "Oleg",
      "en": "I can tighten that pipe tonight!",
      "ru": "Я могу подтянуть ту трубу сегодня вечером!"
     },
     {
      "who": "Marina",
      "en": "Oleg, I**'d rather you didn't touch** the plumbing again. Remember what happened in the bathroom last winter?",
      "ru": "Олег, я бы предпочла, чтобы ты больше не трогал сантехнику. Помнишь, что случилось в ванной прошлой зимой?"
     },
     {
      "who": "Oleg",
      "en": "Fair point. I**'d rather we didn't bring** that up. I'll call a plumber in the morning.",
      "ru": "Справедливо. Я бы предпочёл, чтобы мы это не вспоминали. Утром вызову сантехника."
     },
     {
      "who": "Marina",
      "en": "Thank you! Actually, **it's about time we ordered** some dinner — I'm starving and the kitchen is a war zone.",
      "ru": "Спасибо! Вообще-то нам давно пора заказать ужин — я умираю с голоду, а кухня похожа на зону боевых действий."
     },
     {
      "who": "Oleg",
      "en": "Now that's something I definitely **wish you had suggested** an hour ago.",
      "ru": "Вот это точно то, о чём я жалею, что ты не предложила час назад."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение другу после неудачных переговоров о зарплате.",
    "en": "\"Ugh, I just got out of my annual review, and I **wish I had prepared** way better. I went in hoping my manager would bring up a raise on his own — **if only I hadn't been** so passive! When he asked how I felt about my workload, I just smiled and said everything was fine. I **wish I had brought** actual numbers from our last two launches. Honestly, **it's high time I stopped** waiting for people to notice my work and started speaking up. I**'d rather my manager saw** me as direct than endlessly polite. Next week I'm booking a follow-up meeting — no more chickening out.\"",
    "ru": "*Перевод:* «Фух, только что вышел с годового ревью, и жаль, что я не подготовился намного лучше. Я пошёл туда в надежде, что руководитель сам поднимет тему повышения — эх, если бы я не был таким пассивным! Когда он спросил, как я отношусь к своей нагрузке, я просто улыбнулся и сказал, что всё отлично. Жаль, что я не принёс реальные цифры по двум последним запускам. Честно, мне давно пора перестать ждать, что люди сами заметят мою работу, и начать говорить прямо. Я бы предпочёл, чтобы руководитель видел во мне прямолинейного человека, а не бесконечно вежливого. На следующей неделе назначу повторную встречу — хватит трусить»."
   }
  }
 },
 {
  "id": "b2-10",
  "level": "B2",
  "title": "Модальные в прошлом: must have / might have / can't have done",
  "goal": "Делаю догадки о прошлом: must have, can't have done",
  "match": [
   "модальные в прошлом",
   "past modals of deduction",
   "must have done",
   "can't have done",
   "might have done",
   "догадки о прошлом",
   "Модальные в прошлом: must have / might have / can't have done"
  ],
  "tags": [
   "modals",
   "past modals",
   "deduction"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь: ты заходишь на кухню, а торта в холодильнике нет. На столе крошки, и кот сидит с максимально невинным видом. Ты строишь версию: «Кот **наверняка** его съел» или «Аня **могла** забрать кусок на работу», или «Макс **точно не мог** его съесть — у него аллергия на шоколад!». В английском для таких детективных догадок о прошлом работает чёткая и очень частая шкала: **модальный глагол + перфектный инфинитив (`have + V3`)**. На B2 без неё никуда — она звучит в каждом втором разговоре, сериале и новости."
   },
   {
    "type": "h",
    "text": "Шкала уверенности: от «точно да» до «точно нет»"
   },
   {
    "type": "p",
    "text": "Базовая формула для всех догадок о завершённом прошлом:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Subject + modal + have + V3==",
      "audio": "b2-10-01.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Для процесса в прошлом (Continuous):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Subject + modal + have been + V-ing==",
      "audio": "b2-10-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Для пассива в прошлом:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==Subject + modal + have been + V3==",
      "audio": "b2-10-03.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Уверенность",
     "Конструкция",
     "Русский смысл",
     "Пример"
    ],
    "rows": [
     [
      "**95–100% ДА**",
      "==must have + V3==",
      "Наверняка / должно быть, сделал",
      "His phone is off — the battery __must have died__. — *Телефон выключен — батарея наверняка села.*"
     ],
     [
      "**40–60% ВОЗМОЖНО ДА**",
      "==might / may / could have + V3==",
      "Возможно / мог сделать",
      "She __might have missed__ the bus. — *Она, возможно, опоздала на автобус.*"
     ],
     [
      "**40–60% ВОЗМОЖНО НЕТ**",
      "==might not / may not have + V3==",
      "Возможно, не сделал",
      "He __may not have seen__ your text yet. — *Он, возможно, ещё не видел твоё сообщение.*"
     ],
     [
      "**95–100% НЕТ**",
      "==can't / couldn't have + V3==",
      "Не может быть, чтобы сделал / точно не мог",
      "You __can't have seen__ Tom in Paris — he's in Tokyo! — *Ты никак не мог видеть Тома в Париже — он в Токио!*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем нюансы на живых примерах"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `must have + V3` — логический вывод «точно да»"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Look at all those boxes — they __must have just moved__ in. — *Посмотри на все эти коробки",
      "ru": "они, должно быть, только что въехали.*",
      "audio": "b2-10-04.mp3"
     },
     {
      "en": "That hike was 25 kilometres? Your legs __must have been aching__!",
      "ru": "*Поход был 25 километров? У тебя, наверное, ужасно болели ноги!* (Continuous!)",
      "audio": "b2-10-05.mp3"
     },
     {
      "en": "Somebody __must have left__ the back window open.",
      "ru": "Кто-то наверняка оставил заднее окно открытым.",
      "audio": "b2-10-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `might / may / could have + V3` — открытые гипотезы"
   },
   {
    "type": "p",
    "text": "Все три почти взаимозаменяемы в утверждении, причём `may` звучит чуть формальнее, а `might / could` — разговорнее."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I can't find my AirPods — I __might have left__ them at the gym. — *Не могу найти наушники",
      "ru": "возможно, оставил их в зале.*",
      "audio": "b2-10-07.mp3"
     },
     {
      "en": "The package __could have been delivered__ to the wrong door.",
      "ru": "*Посылку могли доставить не к той двери.* (Пассив!)",
      "audio": "b2-10-08.mp3"
     },
     {
      "en": "Don't panic, she __may have been driving__ when you called.",
      "ru": "Не паникуй, она, возможно, была за рулём, когда ты звонил.",
      "audio": "b2-10-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `can't have` / `couldn't have` — железное отрицание «исключено!»"
   },
   {
    "type": "p",
    "text": "Обрати внимание: в отрицании `couldn't have` **меняет уровень уверенности**! Если `could have` = «возможно да» (50%), то `couldn't have` = «абсолютно невозможно» (99% нет — то же самое, что `can't have`!)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She __can't have written__ this code herself — it doesn't match her style at all. — *Не может быть, чтобы она сама написала этот код",
      "ru": "это вообще не её стиль.*",
      "audio": "b2-10-10.mp3"
     },
     {
      "en": "He __couldn't have forgotten__ the meeting — we talked about it an hour ago! — *Он никак не мог забыть про встречу",
      "ru": "мы говорили о ней час назад!*",
      "audio": "b2-10-11.mp3"
     },
     {
      "en": "It __can't have been__ easy to start over in a new country.",
      "ru": "Наверняка было непросто начинать всё с нуля в новой стране.",
      "audio": "b2-10-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. `might not have` / `may not have` — мягкое сомнение «возможно, не...»"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They __might not have received__ our updated invoice yet.",
      "ru": "Они, возможно, ещё не получили наш обновлённый счёт.",
      "audio": "b2-10-13.mp3"
     },
     {
      "en": "She __may not have heard__ the announcement because of her headphones.",
      "ru": "Она могла не услышать объявление из-за наушников.",
      "audio": "b2-10-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Главная ловушка №1: `mustn't have` вместо `can't have`!**"
    ]
   },
   {
    "type": "p",
    "text": "Русская логика шепчет: «Если 100% да = *must have*, значит 100% нет = *mustn't have*». **Нет!** В стандартном английском противоположность `must have` — это **`can't have`** (или `couldn't have`)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He mustn't have stolen the keys — he was with me.*",
      "bad": true
     },
     {
      "en": "*He __can't have stolen__ the keys — he was with me.*",
      "good": true,
      "audio": "b2-10-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Главная ловушка №2: путаница между обязанностью и догадкой!**"
    ]
   },
   {
    "type": "p",
    "text": "`Must have + V3` — это **ТОЛЬКО догадка** («наверняка сделал»), а **не** обязанность в прошлом! Если хочешь сказать «мне пришлось / я должен был остаться допоздна вчера», используй **`had to`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Yesterday I must have worked late.*",
      "bad": true
     },
     {
      "en": "*Yesterday I __had to work__ late.*",
      "good": true,
      "audio": "b2-10-16.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Главная ловушка №3: `couldn't have` ≠ `might not have`!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He __might not have__ read the email.* = Может быть, он его не читал (50/50).",
      "audio": "b2-10-17.mp3"
     },
     {
      "en": "*He __couldn't have__ read the email.* = Он физически не мог его прочитать (например, у него не было интернета",
      "ru": "99% нет).",
      "audio": "b2-10-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (US vs UK)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **американском** разговорном английском ты иногда услышишь *He must not have seen it* в значении «он, видимо, не заметил». В **британском** английском и на экзаменах Cambridge (B2 First) эта форма считается нестандартной — выбирай `can't have` / `couldn't have` (для уверенного отрицания) или `might not have` (для сомнения).",
     "В живой речи `have` в этой конструкции почти полностью редуцируется до `/əv/`: *must've* (`/ˈmʌstəv/`), *might've* (`/ˈmaɪtəv/`), *can't've* (`/ˈkɑːntəv/` или `/ˈkæntəv/`)."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She mustn't have taken your charger — she uses an Android",
      "good": "**She can't have taken your charger — she uses an Android.**",
      "why": "Для уверенного отрицания в прошлом используется `can't have` / `couldn't have`, а не `mustn't have`."
     },
     {
      "bad": "Yesterday I must have stayed at the office until 9 p.m",
      "good": "**Yesterday I had to stay at the office until 9 p.m.**",
      "why": "Обязанность в прошлом передаётся через `had to`, а `must have` — это только логическая догадка."
     },
     {
      "bad": "He couldn't have received my message yet, let's wait another hour. *(если это просто предположение 50/50)*",
      "good": "**He might not have received my message yet, let's wait another hour.**",
      "why": "`Couldn't have` значит «совершенно невозможно», а для «возможно, ещё не...» нужно `might not have` / `may not have`."
     },
     {
      "bad": "They must have been forget the address",
      "good": "**They must have forgotten the address.**",
      "why": "В активном залоге после `must have` сразу идёт `V3`, лишнее `been` не нужно."
     },
     {
      "bad": "The letter must have send to the wrong office",
      "good": "**The letter must have been sent to the wrong office.**",
      "why": "Если подлежащее само не совершает действие (пассив), нужна формула `modal + have been + V3`."
     },
     {
      "bad": "She can't have been knowing about the surprise",
      "good": "**She can't have known about the surprise.**",
      "why": "Глагол состояния `know` не ставится в Continuous даже внутри модальных конструкций."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-10-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "50% сомнения («возможно, не падал»)",
     "Почти 100% уверенность, что этого точно не произошло",
     "Сожаление о прошлом",
     "Совет на будущее"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"So his Wi-Fi couldn't have crashed\"*) какую степень уверенности выражает Лера?",
    "explain": "`couldn't have + V3` (как и `can't have + V3`) выражает уверенное логическое исключение события."
   },
   {
    "id": "b2-10-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "He can't have been invited",
     "He mustn't have been invited",
     "He might not have been invited",
     "He couldn't have invited"
    ],
    "answer": 2,
    "prompt": "Какая фраза правильно передаёт догадку «Его, возможно, не пригласили»?",
    "explain": "Сомнение в отрицании («возможно, не») + пассив = `might not have been + V3`."
   },
   {
    "id": "b2-10-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "can't have lain",
     "must have been lying",
     "had to lie",
     "might not have lain"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Look how red his face is — he ___ in the sun for hours!",
    "explain": "Логический вывод о длительном процессе в прошлом с видимым результатом требует `must have been + V-ing`."
   },
   {
    "id": "b2-10-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "mustn't have seen",
     "might not have seen",
     "can't have seen",
     "shouldn't have seen"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You ___ Alex at the concert last night — he's been in Canada all month!",
    "explain": "100% невозможность в прошлом передаётся через `can't have + V3`."
   },
   {
    "id": "b2-10-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери фразу («Она, возможно, оставила ключи в машине»)",
    "tiles": [
     "She",
     "might",
     "have",
     "left",
     "her keys",
     "in the car.",
     "been",
     "leave"
    ],
    "extra": 2,
    "answer": "She might have left her keys in the car.",
    "explain": "Активная догадка о прошлом = `might have + V3`."
   },
   {
    "id": "b2-10-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери фразу («Файл наверняка случайно удалили»)",
    "tiles": [
     "The file",
     "must",
     "have",
     "been",
     "deleted",
     "by mistake.",
     "deleting",
     "was"
    ],
    "extra": 2,
    "answer": "The file must have been deleted by mistake.",
    "explain": "Пассивная догадка о прошлом строится по схеме `must have been + V3`."
   },
   {
    "id": "b2-10-q07",
    "type": "type",
    "tag": "modals",
    "prompt": "Исправь предложение: «He mustn't have broken the vase — he wasn't even at home!»",
    "answer": "He can't have broken the vase — he wasn't even at home!",
    "accept": [],
    "explain": "Отрицательная дедукция о прошлом выражается через `can't / couldn't have`, а не `mustn't have`.",
    "wasFix": true
   },
   {
    "id": "b2-10-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский: «Она наверняка спала, когда я позвонил».",
    "answer": "She must have been sleeping when I called.",
    "accept": [
     "She must have been asleep when I called."
    ],
    "explain": "Уверенная догадка о процессе в конкретный момент прошлого = `must have been + V-ing`."
   },
   {
    "id": "b2-10-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Я точно не прикрепил PDF",
     "Я обязан был прикрепить PDF",
     "Есть вероятность, что я забыл прикрепить PDF (я не уверен)",
     "Я не мог физически прикрепить PDF"
    ],
    "answer": 2,
    "audio": "Wait — I may not have attached the PDF to that email!",
    "prompt": "Что имеет в виду говорящий?",
    "explain": "`may not have + V3` означает сомнение 50/50 («возможно, не...»)."
   },
   {
    "id": "b2-10-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "can't have had",
     "might have had",
     "mustn't have had",
     "had to have"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Misha",
      "en": "Why didn't Katya reply to our group chat?"
     },
     {
      "who": "Dasha",
      "en": "Don't overthink it — she ___ her phone on silent all afternoon."
     },
     {
      "who": "Misha",
      "en": "Yeah, you're right, she always does that during edits."
     }
    ],
    "explain": "Открытая вероятная версия о прошлом передаётся через `might have + V3` (`had`)."
   }
  ],
  "summary": {
   "text": "Для догадок о прошлом бери **`modal + have + V3`** (или `have been + V-ing` для процесса): **`must have`** = наверняка да, **`might / may / could have`** = возможно да, **`might not / may not have`** = возможно нет, **`can't / couldn't have`** = точно нет. Не используй `mustn't have` и не путай `must have` (догадка) с `had to` (обязанность).",
   "example": {
    "en": "His desk is completely clean, so he must have left early — though he might not have seen my last message.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I don't think you should be so proud of that, though I am sure it must have been very pleasant.",
     "src": "Сесили, Оскар Уайльд, «Как важно быть серьёзным» (*The Importance of Being Earnest*, 1895), акт 2",
     "ru": "«Не думаю, что этим стоит так гордиться, хотя уверена, что это, должно быть, было очень приятно.»",
     "why": "`must have been` — уверенная догадка о прошлом («наверняка было»): `must + have + V3`."
    },
    {
     "en": "I coulda had class. I coulda been a contender. I coulda been somebody.",
     "src": "Терри Маллой, «В порту» (*On the Waterfront*, 1954)",
     "ru": "«Я мог бы чего-то стоить. Я мог бы стать претендентом на титул. Я мог бы стать кем-то.»",
     "why": "`coulda` = разговорное `could have` + V3: возможность в прошлом, которая не сбылась. Реплика входит в топ-100 киноцитат AFI."
    }
   ],
   "dialogue": {
    "intro": "Лера и Кирилл пытаются понять, почему клиент не вышел на важный зум-звонок.",
    "lines": [
     {
      "who": "Lera",
      "en": "It's 10:15 already. Where is David? He's never late.",
      "ru": "Уже 10:15. Где Дэвид? Он никогда не опаздывает."
     },
     {
      "who": "Kirill",
      "en": "Hmm, he **might have got** the time zones mixed up. London switched clocks last weekend, remember?",
      "ru": "Хм, он мог перепутать часовые пояса. В Лондоне на прошлых выходных перевели часы, помнишь?"
     },
     {
      "who": "Lera",
      "en": "Wait — he **can't have mixed** up the time zones! Google Calendar adjusts automatically, and he accepted the invite yesterday.",
      "ru": "Погоди — он никак не мог перепутать часовые пояса! Google Календарь всё пересчитывает автоматически, и он принял приглашение вчера."
     },
     {
      "who": "Kirill",
      "en": "True. Then something urgent **must have come** up on his side. Or maybe his internet went down?",
      "ru": "Правда. Тогда у него наверняка вылезло что-то срочное. Или, может, пропал интернет?"
     },
     {
      "who": "Lera",
      "en": "Wait, look at Slack — he posted a message in the general channel two minutes ago. So his Wi-Fi **couldn't have crashed**.",
      "ru": "Постой, глянь в Slack — он написал сообщение в общий канал две минуты назад. Значит, вайфай у него точно не падал."
     },
     {
      "who": "Kirill",
      "en": "Oh! Then he **must have been working** on the pitch deck and lost track of time.",
      "ru": "О! Тогда он, должно быть, работал над презентацией и потерял счёт времени."
     },
     {
      "who": "Lera",
      "en": "Or he **may not have received** the updated Zoom link I emailed this morning!",
      "ru": "Или он мог не получить обновлённую ссылку на Zoom, которую я отправила сегодня утром!"
     },
     {
      "who": "Kirill",
      "en": "Bingo! Let me check — did you send it to his old address?",
      "ru": "В точку! Дай проверю — ты случайно не на старый адрес отправила?"
     },
     {
      "who": "Lera",
      "en": "*Проверяет отправленные.* Oh no... I sent it to `david@` without his surname. It **must have bounced** straight back, and I didn't notice!",
      "ru": "О нет… Я отправила на `david@` без фамилии. Письмо наверняка сразу вернулось обратно, а я не заметила!"
     },
     {
      "who": "Kirill",
      "en": "Well, mystery solved. Send him the link on Slack before he thinks we cancelled!",
      "ru": "Ну вот, загадка раскрыта. Кидай ему ссылку в Slack, пока он не подумал, что мы всё отменили!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ подруге о странной находке в съёмной квартире.",
    "en": "\"Okay, you won't believe what I found behind the wardrobe in my new flat today. I dropped an earring, pulled the cupboard out, and found an unopened Polaroid camera from the 90s and three postcards from Lisbon. The previous tenant **can't have left** them there — he was a twenty-year-old student who only lived here for six months. They **must have belonged** to someone who lived here decades ago! Whoever it was **must have been planning** a big trip, because the postcards have stamps on them, though they were never posted. Maybe they moved out in a rush and **might have forgotten** the bag behind the wall. Either way, I'm going to ask the landlord — it feels like a tiny time capsule.\"",
    "ru": "*Перевод:* «Так, ты не поверишь, что я сегодня нашла за шкафом в новой квартире. Я уронила серёжку, отодвинула шкаф и нашла нераспечатанный Polaroid из 90-х и три открытки из Лиссабона. Предыдущий жилец точно не мог их там оставить — это был двадцатилетний студент, который жил тут всего полгода. Они наверняка принадлежали кому-то, кто жил здесь десятилетия назад! Кем бы этот человек ни был, он, должно быть, планировал большое путешествие, потому что на открытках наклеены марки, хотя их так и не отправили. Может, они переезжали в спешке и могли забыть пакет за стенкой. В любом случае спрошу у хозяина — ощущение, будто нашла крошечную капсулу времени»."
   }
  }
 },
 {
  "id": "b2-11",
  "level": "B2",
  "title": "should have / ought to have / needn't have vs didn't need to",
  "goal": "Говорю, что стоило или не стоило делать",
  "match": [
   "should have",
   "ought to have",
   "needn't have",
   "didn't need to",
   "критика и сожаление в прошлом",
   "зря сделал",
   "should have / ought to have / needn't have vs didn't need to"
  ],
  "tags": [
   "modals",
   "past modals",
   "criticism",
   "regret"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В прошлом уроке мы строили детективные версии («наверняка забыл»). А в этом учимся **оценивать, критиковать и жалеть о сделанном или несделанном**: «Мне стоило забронировать билет вчера», «Тебе не стоило ему это говорить», «Ты зря нёс столько продуктов — я уже заказал пиццу». Это невероятно эмоциональные и нужные в жизни конструкции — плюс здесь прячется одна из самых любимых экзаменационных ловушек уровня B2: **`needn't have done`** против **`didn't need to do`**."
   },
   {
    "type": "h",
    "text": "1. Критика и сожаление: `should have` и `ought to have`"
   },
   {
    "type": "p",
    "text": "Формулы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ ==Subject + should have / ought to have + V3== *(надо было сделать, но не сделал)*",
      "audio": "b2-11-01.mp3"
     },
     {
      "en": "➖ ==Subject + shouldn't have / ought not to have + V3== *(зря сделал, не стоило)*",
      "audio": "b2-11-02.mp3"
     }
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
      "en": "I __should have backed__ up my hard drive before updating Windows.",
      "ru": "Мне стоило сделать бэкап диска перед обновлением Windows.",
      "audio": "b2-11-03.mp3"
     },
     {
      "en": "You __shouldn't have stayed__ up so late before a driving test.",
      "ru": "Тебе не стоило ложиться так поздно перед экзаменом по вождению.",
      "audio": "b2-11-04.mp3"
     },
     {
      "en": "We __ought to have checked__ the reviews before booking this hotel.",
      "ru": "Нам следовало проверить отзывы перед бронированием этого отеля.",
      "audio": "b2-11-05.mp3"
     },
     {
      "en": "They __should have been paying__ closer attention to the budget.",
      "ru": "*Им стоило внимательнее следить за бюджетом.* (Continuous!)",
      "audio": "b2-11-06.mp3"
     },
     {
      "en": "You __shouldn't have bought__ me such an expensive gift! — *Ну зачем ты купил мне такой дорогой подарок!* (⚡ Частая вежливая реакция на неожиданный подарок",
      "ru": "не реальная критика, а тёплая благодарность).",
      "audio": "b2-11-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Скрытый родственник: `could have + V3` как упрёк!"
   },
   {
    "type": "p",
    "text": "Помимо значения возможности («мог бы, но не стал»), с раздражённой интонацией `could have` превращается в классический упрёк — «мог бы и...»:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You __could have told__ me you were bringing three extra guests!",
      "ru": "Мог бы и предупредить, что приведёшь ещё троих гостей!",
      "audio": "b2-11-08.mp3"
     },
     {
      "en": "He __could have at least texted__ to say he was running late.",
      "ru": "Он мог бы хотя бы написать, что опаздывает.",
      "audio": "b2-11-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Главный бой урока: `needn't have + V3` vs `didn't need to + V1`"
   },
   {
    "type": "p",
    "text": "Посмотри внимательно на разницу — она простая, но критичная для смысла:"
   },
   {
    "type": "table",
    "head": [
     "Конструкция",
     "Действие реально произошло?",
     "Смысл",
     "Пример"
    ],
    "rows": [
     [
      "==needn't have + V3==",
      "**ДА, сделал (но зря!)**",
      "Потратил время/силы/деньги, а оказалось не нужно",
      "You __needn't have brought__ a jacket — it's 25 degrees! *(Ты притащил куртку, но она не нужна)*"
     ],
     [
      "==didn't need to + V1==",
      "**НЕТ, не делал** *(или не важно, чаще не делал)*",
      "Заранее знал, что не нужно, и не стал делать",
      "I __didn't need to cook__ because Tom brought sushi. *(Я не готовил, потому что не пришлось)*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Сравни пару на одной и той же ситуации, чтобы почувствовать разницу кожей:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I __didn't need to print__ my boarding pass because the airline accepted mobile QR codes. — *Мне не пришлось печатать посадочный (я этого и не делал",
      "ru": "спокойно прошёл по QR-коду).*",
      "audio": "b2-11-10.mp3"
     },
     {
      "en": "I __needn't have printed__ my boarding pass — the gate agent didn't even look at the paper!",
      "ru": "Я зря печатал посадочный (я его распечатал, потратил время, а он не пригодился).",
      "audio": "b2-11-11.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё примеры этой пары:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We __needn't have rushed__ to the station — the train was delayed by forty minutes. — *Мы зря неслись на вокзал",
      "ru": "поезд задержали на сорок минут.*",
      "audio": "b2-11-12.mp3"
     },
     {
      "en": "She __didn't need to take__ an exam because her average grade was already above 90%.",
      "ru": "Ей не пришлось сдавать экзамен, потому что её средний балл уже был выше 90%.",
      "audio": "b2-11-13.mp3"
     },
     {
      "en": "You __needn't have worried__ so much about the presentation — everyone loved it! — *Ты зря так переживал из-за презентации",
      "ru": "всем очень понравилось!*",
      "audio": "b2-11-14.mp3"
     },
     {
      "en": "We __didn't need to pay__ for parking since it was Sunday.",
      "ru": "Нам не пришлось платить за парковку, так как было воскресенье.",
      "audio": "b2-11-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Бонус-значение `should have`: «должен был уже…» (ожидание)"
   },
   {
    "type": "p",
    "text": "Иногда `should have + V3` — это не упрёк, а **ожидание по графику** (как «должно быть, уже»):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Their plane __should have landed__ by now.",
      "ru": "Их самолёт уже должен был приземлиться.",
      "audio": "b2-11-16.mp3"
     },
     {
      "en": "You __should have received__ the confirmation email within five minutes.",
      "ru": "Письмо с подтверждением уже должно было прийти вам в течение пяти минут.",
      "audio": "b2-11-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русское «не нужно было» одинаково для обоих случаев!** «Мне не нужно было печатать билет» в русском можно понять и как «я не печатал», и как «я зря напечатал». В английском эти смыслы жёстко разведены: не делал → `didn't need to V1`, сделал зря → `needn't have V3`.",
     "**Частица `to` после `should` и `needn't`:** после `should` и `needn't` `to` **никогда** не ставится (`should have done`, `needn't have done`), а вот после `ought` и `didn't need` частица `to` **обязательна** (`ought to have done`, `didn't need to do`).",
     "**Не путай `must have` и `should have`!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He __must have__ left.* = Я уверен, что он **ушёл** (догадка).",
      "audio": "b2-11-18.mp3"
     },
     {
      "en": "*He __should have__ left.* = Он **не ушёл** (или опоздал), а надо было уйти (критика).",
      "audio": "b2-11-19.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (US vs UK)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формы **`ought to have`** и особенно **`needn't have`** намного популярнее в **британском** английском и на экзаменах Cambridge (B2 First, C1 Advanced).",
     "В **американском** разговорном английском `needn't have` звучит довольно книжно; американцы чаще скажут **`didn't have to`** или **`didn't need to`** с логическим ударением на слове *need* (*You didn't NEED to bring all that food!*), либо **`shouldn't have bothered`** (*You shouldn't have bothered printing it*). Но понимать и уметь точно отличать `needn't have` от `didn't need to` на B2 обязательно."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I should to have studied more for the interview",
      "good": "**I should have studied more for the interview.**",
      "why": "После `should` частица `to` не ставится (она нужна только после `ought`: `ought to have studied`)."
     },
     {
      "bad": "We didn't need to bring our own mats — look, we carried them all the way here and the studio provides free ones!",
      "good": "**We needn't have brought our own mats — look, we carried them all the way here and the studio provides free ones!**",
      "why": "Если действие реально совершили, но оно оказалось лишним («зря тащили»), нужно `needn't have + V3`."
     },
     {
      "bad": "I needn't have gone to the bank yesterday, so I stayed home and did it online",
      "good": "**I didn't need to go to the bank yesterday, so I stayed home and did it online.**",
      "why": "Если ты заранее знал, что не нужно, и **не ходил**, используется `didn't need to + V1`."
     },
     {
      "bad": "You oughtn't have spoken to her like that",
      "good": "**You ought not to have spoken to her like that.** *(или естественнее: **You shouldn't have spoken...**)*",
      "why": "У `ought` частица `to` сохраняется и в отрицании, а в живой речи гораздо чаще используют `shouldn't have`."
     },
     {
      "bad": "He must have apologized to me yesterday, but he didn't!",
      "good": "**He should have apologized to me yesterday, but he didn't!**",
      "why": "Для критики несделанного нужен `should have`, а `must have` означает «я уверен, что он извинился»."
     },
     {
      "bad": "You shouldn't have tell him the password",
      "good": "**You shouldn't have told him the password.**",
      "why": "После `have` всегда стоит третья форма глагола (`V3`), не инфинитив."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-11-q01",
    "type": "choice",
    "tag": "modals",
    "options": [
     "Спикер вообще не переживал на прошлой неделе",
     "Спикер сильно переживал, но в итоге понял, что делал это зря",
     "Спикеру предстоит переживать на следующей неделе",
     "Спикеру запретили переживать"
    ],
    "answer": 1,
    "prompt": "В реплике из **Монолога** (*\"I needn't have stressed so much over the past week\"*) что реально произошло?",
    "explain": "`needn't have + V3` означает, что действие произошло, но оказалось напрасным."
   },
   {
    "id": "b2-11-q02",
    "type": "choice",
    "tag": "modals",
    "options": [
     "I needn't have washed the car — it poured an hour later!",
     "I shouldn't have washed the car",
     "I didn't need to wash the car because the rain cleaned it overnight",
     "I ought not to have washed the car"
    ],
    "answer": 2,
    "prompt": "Выбери предложение, из которого ясно, что человек **НЕ** мыл машину:",
    "explain": "`didn't need to + V1` показывает, что необходимости не было, поэтому действие не выполнялось."
   },
   {
    "id": "b2-11-q03",
    "type": "fill",
    "tag": "modals",
    "options": [
     "must have told",
     "could have told",
     "needn't have told",
     "didn't need to tell"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "You ___ me you weren't coming — I cooked enough pasta for four people!",
    "explain": "`could have + V3` выражает упрёк «мог бы и предупредить!»."
   },
   {
    "id": "b2-11-q04",
    "type": "fill",
    "tag": "modals",
    "options": [
     "didn't need to arrive",
     "needn't have arrived",
     "shouldn't arrive",
     "mustn't have arrived"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We ___ so early; the museum didn't open until 10 a.m., so we stood outside in the cold for an hour.",
    "explain": "Они реально приехали рано, но зря (`needn't have + V3`)."
   },
   {
    "id": "b2-11-q05",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери фразу («Нам следовало прочитать мелкий шрифт»)",
    "tiles": [
     "We",
     "ought",
     "to",
     "have",
     "read",
     "the",
     "small print.",
     "should",
     "reading"
    ],
    "extra": 2,
    "answer": "We ought to have read the small print.",
    "explain": "Конструкция `ought to have + V3` обязательно включает `to`."
   },
   {
    "id": "b2-11-q06",
    "type": "build",
    "tag": "modals",
    "prompt": "Собери фразу («Мне не пришлось платить за визу, поэтому я сэкономил €80»)",
    "tiles": [
     "I",
     "didn't",
     "need",
     "to",
     "pay",
     "for the visa,",
     "so I saved €80.",
     "needn't",
     "paid"
    ],
    "extra": 2,
    "answer": "I didn't need to pay for the visa, so I saved €80.",
    "explain": "Деньги не тратились (действие не совершалось), значит `didn't need to + V1`."
   },
   {
    "id": "b2-11-q07",
    "type": "fix",
    "tag": "modals",
    "prompt": "Найди ошибку",
    "text": "You shouldn't have leave the laptop on the back seat of the car.",
    "answer": 3,
    "fixed": "You shouldn't have left the laptop on the back seat of the car.",
    "explain": "После `shouldn't have` требуется третья форма глагола (`V3`)."
   },
   {
    "id": "b2-11-q08",
    "type": "type",
    "tag": "modals",
    "prompt": "Переведи на английский: «Ты зря купил столько хлеба — у нас ещё есть два батона!» (используй *needn't have*).",
    "answer": "You needn't have bought so much bread — we still have two loaves!",
    "accept": [
     "You needn't have bought that much bread — we've still got two loaves!"
    ],
    "explain": "Действие совершено напрасно → `needn't have + V3`."
   },
   {
    "id": "b2-11-q09",
    "type": "listen",
    "tag": "modals",
    "options": [
     "Злую критику курьера",
     "Разумное ожидание, что действие уже завершилось к этому моменту",
     "Сожаление говорящего о своей ошибке",
     "Запрет на доставку"
    ],
    "answer": 1,
    "audio": "The courier should have delivered the parcel by now — let me check the reception desk.",
    "prompt": "Что выражает `should have` здесь?",
    "explain": "В связке с `by now` конструкция `should have + V3` часто передаёт ожидание по расписанию."
   },
   {
    "id": "b2-11-q10",
    "type": "dialog",
    "tag": "modals",
    "options": [
     "didn't need to come",
     "needn't have come",
     "mustn't have come",
     "couldn't have come"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "I took three buses to get here because I thought the metro was closed!"
     },
     {
      "who": "Olga",
      "en": "Oh no, it reopened this morning! You ___ all that way by bus."
     },
     {
      "who": "Max",
      "en": "Seriously? Wish I'd checked the app first."
     }
    ],
    "explain": "Макс реально проделал этот путь на автобусах, но зря — значит `needn't have + V3`."
   }
  ],
  "summary": {
   "text": "Используй **`should have / ought to have + V3`** для сожалений и критики, **`could have + V3`** — для упрёка («мог бы и…»). Главное различие: **`needn't have + V3`** = сделал, но зря; **`didn't need to + V1`** = не было нужды, поэтому не делал.",
   "example": {
    "en": "I should have checked the forecast — I needn't have carried this heavy raincoat all day.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You should've gone for the head.",
     "src": "Танос, «Мстители: Война бесконечности» (*Avengers: Infinity War*, 2018)",
     "ru": "«Надо было бить в голову.»",
     "why": "`should've + V3` (`should have gone`) — упрёк: правильным было другое действие, но его не сделали."
    }
   ],
   "dialogue": {
    "intro": "Тимур и Настя разбирают последствия неудачной покупки б/у камеры.",
    "lines": [
     {
      "who": "Nastya",
      "en": "Wait, you actually bought that lens from a stranger without testing it first?",
      "ru": "Погоди, ты реально купил этот объектив у незнакомца, даже не проверив его?"
     },
     {
      "who": "Timur",
      "en": "Don't rub it in! I know I **should have checked** the autofocus before handing over the cash.",
      "ru": "Не сыпь соль на рану! Я знаю, что мне стоило проверить автофокус, прежде чем отдавать деньги."
     },
     {
      "who": "Nastya",
      "en": "You **ought to have brought** your camera body with you! Why didn't you?",
      "ru": "Тебе следовало взять с собой саму камеру! Почему ты этого не сделал?"
     },
     {
      "who": "Timur",
      "en": "Honestly, I was in such a hurry. And I **needn't have rushed** at all — the seller showed up twenty-five minutes late anyway!",
      "ru": "Честно, я так торопился. И вообще зря спешил — продавец всё равно пришёл на двадцать пять минут позже!"
     },
     {
      "who": "Nastya",
      "en": "Classic. And wait — did you pay for the express courier to send it to the repair shop?",
      "ru": "Классика. А погоди — ты заплатил за экспресс-курьера, чтобы отправить его в ремонт?"
     },
     {
      "who": "Timur",
      "en": "Luckily, no. I **didn't need to pay** for shipping because the workshop is two blocks from my gym, so I just dropped it off on foot.",
      "ru": "К счастью, нет. Мне не пришлось платить за доставку, потому что мастерская в двух кварталах от моего зала, так что я просто занёс его пешком."
     },
     {
      "who": "Nastya",
      "en": "At least that's something. Still, you **could have asked** me before meeting him — my cousin sells vintage gear and knows all the reliable local sellers.",
      "ru": "Хоть какой-то плюс. И всё равно, ты мог бы спросить меня перед встречей — мой двоюродный брат продаёт винтажную технику и знает всех надёжных местных продавцов."
     },
     {
      "who": "Timur",
      "en": "Seriously? Well, you **could have mentioned** that last week when I was complaining about prices!",
      "ru": "Серьёзно? Ну, ты могла бы упомянуть об этом на прошлой неделе, когда я жаловался на цены!"
     },
     {
      "who": "Nastya",
      "en": "Hey, I didn't think you were actually going to buy one on impulse! Look, the technician **should have looked** at it by now — why don't you call them?",
      "ru": "Эй, я не думала, что ты реально купишь его на эмоциях! Слушай, мастер уже должен был его посмотреть — почему бы им не позвонить?"
     },
     {
      "who": "Timur",
      "en": "Good call. And yeah, I definitely **shouldn't have trusted** a listing with two blurry photos.",
      "ru": "Хорошая мысль. И да, мне точно не стоило доверять объявлению с двумя размытыми фотками."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение коллеге после первого выступления на конференции.",
    "en": "\"Just stepped off the stage — my heart is still racing, but it went way better than expected! Honestly, I **needn't have stressed** so much over the past week. I spent three nights memorizing every single transition, and I **didn't need to use** my cue cards once because the audience was super engaged. Looking back, there are just two small things I'd tweak: I **should have slowed** down during the case study, and I **shouldn't have packed** quite so much text onto slide six. Also, the organizers **could have warned** us that the clicker battery was almost dead! Still, I'm proud I did it.\"",
    "ru": "*Перевод:* «Только что сошла со сцены — сердце до сих пор колотится, но всё прошло намного лучше, чем я ожидала! Честно, я зря так нервничала всю прошлую неделю. Я три ночи учила наизусть каждый переход, а карточки с подсказками мне ни разу не пришлось использовать, потому что аудитория была супервовлечённой. Оглядываясь назад, я бы поправила всего две мелочи: мне стоило помедленнее рассказывать кейс и не пихать столько текста на шестой слайд. А ещё организаторы могли бы предупредить нас, что батарейка в кликере почти села! Но всё равно я горжусь, что сделала это»."
   }
  }
 },
 {
  "id": "b2-12",
  "level": "B2",
  "title": "Альтернативы if: provided (that), as long as, supposing, otherwise, in case vs if",
  "goal": "Заменяю if: provided, supposing, otherwise",
  "match": [
   "альтернативы if",
   "alternatives to if",
   "provided that",
   "as long as",
   "supposing",
   "otherwise",
   "in case vs if",
   "условные союзы",
   "Альтернативы if: provided (that), as long as, supposing, otherwise, in case vs if"
  ],
  "tags": [
   "conditionals",
   "linking words",
   "in case",
   "vocabulary"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Если в каждом условии говорить только *if*, твоя речь на B2 звучит однообразно, а главное — ты теряешь важные оттенки смысла. Одно дело сказать нейтральное «если ты вернёшь деньги» (*if*), и совсем другое — поставить жёсткое условие на переговорах (*provided that*), договориться по-дружески (*as long as*), предупредить о последствиях (*otherwise*) или подстраховаться заранее (*in case*). Этот урок закрывает тему условных предложений и учит звучать точно, гибко и по-взрослому."
   },
   {
    "type": "h",
    "text": "Карта всех главных альтернатив `if`"
   },
   {
    "type": "table",
    "head": [
     "Союз / связка",
     "Оттенок смысла",
     "Регистр",
     "Формула / правило"
    ],
    "rows": [
     [
      "==provided (that) / providing (that)==",
      "Строгое условие: «при условии, что / только если»",
      "Нейтральный / деловой",
      "+ Present Simple (о будущем, без `will`!)"
     ],
     [
      "==as long as / so long as==",
      "Условие-договорённость: «пока / если только»",
      "Разговорный / нейтральный",
      "+ Present Simple (о будущем, без `will`!)"
     ],
     [
      "==on condition that==",
      "Официальное, почти юридическое условие",
      "Формальный",
      "+ Present Simple / Past Simple"
     ],
     [
      "==suppose / supposing / imagine (that)==",
      "Гипотетический сценарий: «предположим, что…»",
      "Разговорный / нейтральный",
      "Обычно в вопросах (1st, 2nd или 3rd Cond.)"
     ],
     [
      "==otherwise / or else==",
      "Последствие невыполнения: «иначе / а то»",
      "`otherwise` — любой; `or else` — разг.",
      "Часто тянет `will`, `would` или `would have`!"
     ],
     [
      "==even if==",
      "Усиление: «даже если» (результат не изменится)",
      "Любой",
      "Работает со всеми типами условных"
     ],
     [
      "==in case==",
      "Подстраховка заранее: «на случай, если»",
      "Любой",
      "+ Present Simple (будущее) / Past Simple (прошлое)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "1. Условия с «жёсткой рамкой»: `provided (that)`, `as long as`, `on condition that`"
   },
   {
    "type": "p",
    "text": "Слово `that` в `provided (that)` и `providing (that)` можно спокойно опускать."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You can borrow my car, __as long as__ you fill up the tank before Monday.",
      "ru": "Можешь взять мою машину при условии, что заправишь бак до понедельника.",
      "audio": "b2-12-01.mp3"
     },
     {
      "en": "We'll ship the order by Friday, __provided (that)__ payment clears today.",
      "ru": "Мы отправим заказ к пятнице при условии, что платёж пройдёт сегодня.",
      "audio": "b2-12-02.mp3"
     },
     {
      "en": "The landlord agreed to allow pets __on condition that__ we paid a higher deposit.",
      "ru": "Хозяин согласился на животных при условии, что мы внесём больший залог.",
      "audio": "b2-12-03.mp3"
     },
     {
      "en": "I don't mind working remotely, __so long as__ we have one in-person catch-up a month.",
      "ru": "Я не против удалёнки, если у нас будет хотя бы одна очная встреча в месяц.",
      "audio": "b2-12-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Гипотезы и мозговой штурм: `supposing / suppose / what if`"
   },
   {
    "type": "p",
    "text": "Отлично подходят, чтобы проверять сценарии на работе и в спорах:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__Supposing__ the client cuts the budget in half — what's our Plan B? — *Предположим, клиент урежет бюджет вдвое",
      "ru": "какой у нас план Б?*",
      "audio": "b2-12-05.mp3"
     },
     {
      "en": "__Suppose__ you __won__ a year of paid leave — how would you spend it? — *Допустим, ты выиграл год оплачиваемого отпуска",
      "ru": "как бы ты его провёл?* (2nd Conditional!)",
      "audio": "b2-12-06.mp3"
     },
     {
      "en": "__Supposing__ we __hadn't backed__ up the server — we would have lost everything. — *Представь, если бы мы не сделали бэкап сервера",
      "ru": "мы бы всё потеряли.* (3rd Conditional!)",
      "audio": "b2-12-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Последствия без `if`: `otherwise`"
   },
   {
    "type": "p",
    "text": "`Otherwise` заменяет целую фразу «если это не сделать / если бы этого не произошло». Смотри, как оно изящно «включает» условное наклонение во второй части:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Back up your slides to the cloud; __otherwise__, you__'ll__ regret it if the USB fails.",
      "ru": "Сохрани слайды в облако; иначе пожалеешь, если флешка сломается.",
      "audio": "b2-12-08.mp3"
     },
     {
      "en": "We had to take a cab; __otherwise__, we __would have missed__ the last train.",
      "ru": "*Нам пришлось взять такси; иначе мы бы опоздали на последний поезд.* (Скрытый Third Conditional!)",
      "audio": "b2-12-09.mp3"
     },
     {
      "en": "I'm glad I double-checked the dates; __otherwise__, I__'d be__ sitting at the airport right now.",
      "ru": "*Рад, что перепроверил даты; иначе я бы сейчас сидел в аэропорту.* (Скрытый Mixed Conditional!)",
      "audio": "b2-12-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "4. Критическая развилка B2: `in case` vs `if`"
   },
   {
    "type": "p",
    "text": "Здесь ошибаются даже сильные ученики! Запомни разницу намертво:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`if`** = **сначала случится X, и ТОЛЬКО ПОТОМ я сделаю Y.**",
      "audio": "b2-12-11.mp3"
     },
     {
      "en": "**`in case`** = **я делаю Y ЗАРАНЕЕ, чтобы подстраховаться на случай X (даже если X не случится!).**",
      "audio": "b2-12-12.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Посмотри на две пары, где замена одного слова полностью меняет смысл:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Buy travel insurance __in case__ you get sick abroad.*",
      "ru": "Купи страховку **заранее** на случай болезни. ✅",
      "audio": "b2-12-13.mp3"
     },
     {
      "en": "*Buy travel insurance __if__ you get sick abroad.*",
      "ru": "Купи страховку **уже после того, как заболеешь** (поздно и бессмысленно!). ❌",
      "audio": "b2-12-14.mp3"
     },
     {
      "en": "*Ring the emergency bell __if__ there's a fire.*",
      "ru": "Жми на кнопку, **если** начался пожар. ✅",
      "audio": "b2-12-15.mp3"
     },
     {
      "en": "*Ring the emergency bell __in case__ there's a fire.*",
      "ru": "Нажми пожарную тревогу **просто на всякий случай** (устроишь ложную тревогу!). ❌",
      "audio": "b2-12-16.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "А вот с прошлым временем `in case` объясняет, **почему** ты что-то сделал заранее:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I wrote down his address __in case__ my phone died.",
      "ru": "Я записал его адрес на случай, если сядет телефон.",
      "audio": "b2-12-17.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "⚠️ **Не путай `in case` (союз + предложение) и `in case of` (предлог + существительное)!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*__In case of__ fire, use the stairs.* — *В случае пожара пользуйтесь лестницей.* (Формальные таблички и инструкции",
      "ru": "это синоним `if there is a...`, а НЕ «на всякий случай заранее»!)",
      "audio": "b2-12-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "5. Коротко про `even if` и `unless` (напоминание уровня B2)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`Even if` подчёркивает, что условие **не изменит** результат: *I'll go for a run tomorrow __even if__ it rains.*",
      "ru": "Я пойду на пробежку завтра, даже если пойдёт дождь.",
      "audio": "b2-12-19.mp3"
     },
     {
      "en": "`Unless` = «если не / кроме случая, когда», но **нельзя** использовать `unless` в вопросах (*What will we do if he doesn't come?* ✅ — но НЕ *unless he comes* ❌) и в предложениях с эмоциональной реакцией на невыполненное условие (*I'd be surprised if she didn't pass* ✅",
      "ru": "но НЕ *unless she passed* ❌).",
      "audio": "b2-12-20.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Будущее время после `provided`, `as long as`, `in case`:** русское «на случай, если пойдёт дождь» тянет поставить `will` (*in case it will rain* ❌). Запрещено! После всех условных союзов о будущем ставится **Present Simple** (*in case it __rains__*, *as long as you __finish__*) ✅.",
     "**Калька `in case if`:** русское «в случае, если» заставляет лепить два союза подряд — *in case if you need help* ❌. Либо просто `in case`, либо просто `if`, вместе они не ставятся никогда!",
     "**Запятая и точка с запятой перед `otherwise`:** `otherwise` — это не союз вроде `and`, а наречие-связка; в письменном английском перед ним ставят точку или точку с запятой (`; otherwise, ...`), а не просто запятую."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "В разговорной речи фразу **`just in case`** часто ставят **в самый конец предложения вообще без продолжения** — и это звучит супернативно:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Take a power bank, __just in case__.*",
      "ru": "Возьми пауэрбанк, на всякий случай.",
      "audio": "b2-12-21.mp3"
     },
     {
      "en": "*I saved a local copy, __just in case__.*",
      "ru": "Я сохранил локальную копию, на всякий случай.",
      "audio": "b2-12-22.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Take a spare charger in case if your battery dies",
      "good": "**Take a spare charger in case your battery dies.**",
      "why": "Не соединяй `in case` и `if` вместе (русская калька «в случае, если»)."
     },
     {
      "bad": "I'll bring some cash in case the card machine won't work",
      "good": "**I'll bring some cash in case the card machine doesn't work.**",
      "why": "После `in case` о будущем используется Present Simple, без `will/won't`."
     },
     {
      "bad": "Call an ambulance in case he faints",
      "good": "**Call an ambulance if he faints.**",
      "why": "Вызывать скорую нужно *после* того, как человек упал в обморок (`if`), а не заранее «на всякий случай» (`in case`)."
     },
     {
      "bad": "We'll lend you the equipment provided that you will return it by Monday",
      "good": "**We'll lend you the equipment provided that you return it by Monday.**",
      "why": "После `provided (that)` и `as long as` будущее передаётся через Present Simple."
     },
     {
      "bad": "What will you do unless he replies today?",
      "good": "**What will you do if he doesn't reply today?**",
      "why": "`Unless` не используется в открытых вопросах со смыслом «если не»."
     },
     {
      "bad": "In case of it rains, the concert will move indoors",
      "good": "**In case of rain, the concert will move indoors.** *(или **If it rains, ...**)*",
      "why": "После `in case of` ставится существительное (`rain`, `emergency`), а не целое предложение с глаголом."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-12-q01",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Софи положит дождевики только после того, как начнётся ливень",
     "Софи собирает их заранее, чтобы подстраховаться до начала съёмки",
     "`If` нельзя использовать со словом `weather`",
     "Речь идёт о строгом юридическом условии"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I'll pack two extra microfiber cloths and rain covers in case the weather turns nasty\"*) почему выбрано `in case`, а не `if`?",
    "explain": "`in case` всегда обозначает превентивное действие заранее «на всякий случай»."
   },
   {
    "id": "b2-12-q02",
    "type": "choice",
    "tag": "conditionals",
    "options": [
     "Pull the emergency brake in case you see an obstacle on the tracks",
     "Pull the emergency brake if you see an obstacle on the tracks",
     "Pull the emergency brake in case of you see an obstacle on the tracks",
     "Pull the emergency brake unless you see an obstacle on the tracks"
    ],
    "answer": 1,
    "prompt": "Выбери логически и грамматически верное предложение:",
    "explain": "Нажимать стоп-кран нужно только при появлении препятствия (`if`), а не заранее (`in case`)."
   },
   {
    "id": "b2-12-q03",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "unless",
     "otherwise",
     "as long as",
     "in case of"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You can use the studio overnight, ___ you lock both doors when you leave.",
    "explain": "Условие-договорённость «при условии, что» передаётся через `as long as`."
   },
   {
    "id": "b2-12-q04",
    "type": "fill",
    "tag": "conditionals",
    "options": [
     "provided that",
     "otherwise",
     "supposing",
     "in case"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Luckily, she reminded me about the deadline; ___, I would have missed the submission window.",
    "explain": "`otherwise` вводит последствие, которое случилось бы при невыполнении первого факта (`would have missed`)."
   },
   {
    "id": "b2-12-q05",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Предположим, поезд отменят — как мы доберёмся до аэропорта?»)",
    "tiles": [
     "Supposing",
     "the train",
     "is",
     "cancelled,",
     "how",
     "will",
     "we",
     "get",
     "to the airport?",
     "will be",
     "if"
    ],
    "extra": 2,
    "answer": "Supposing the train is cancelled, how will we get to the airport?",
    "explain": "После `supposing` в реальном будущем сценарии используется Present Simple (`is cancelled`), без `will`."
   },
   {
    "id": "b2-12-q06",
    "type": "build",
    "tag": "conditionals",
    "prompt": "Собери фразу («Я записал номер на случай, если забуду его»)",
    "tiles": [
     "I",
     "wrote",
     "down",
     "the number",
     "in case",
     "I",
     "forgot",
     "it.",
     "if",
     "would"
    ],
    "extra": 2,
    "answer": "I wrote down the number in case I forgot it.",
    "explain": "Подстраховка в прошлом строится как `Past Simple + in case + Past Simple`."
   },
   {
    "id": "b2-12-q07",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Исправь предложение: «We'll approve the discount provided that you will sign a twelve-month contract.»",
    "answer": "We'll approve the discount provided that you sign a twelve-month contract.",
    "accept": [],
    "explain": "После условного союза `provided that` будущее время выражается через Present Simple.",
    "wasFix": true
   },
   {
    "id": "b2-12-q08",
    "type": "type",
    "tag": "conditionals",
    "prompt": "Переведи на английский: «Я пойду на эту встречу, даже если мне придётся встать в шесть утра».",
    "answer": "I'll go to that meeting even if I have to get up at 6 a.m.",
    "accept": [
     "I'll go to that meeting even if I have to wake up at six in the morning."
    ],
    "explain": "Усиленное условие «даже если» передаётся через `even if + Present Simple`."
   },
   {
    "id": "b2-12-q09",
    "type": "listen",
    "tag": "conditionals",
    "options": [
     "Как строгий запрет",
     "Как самостоятельная разговорная концовка со значением «на всякий случай»",
     "Как синоним «только если»",
     "Как формальное правило из инструкции"
    ],
    "answer": 1,
    "audio": "Take a photocopy of your passport, just in case.",
    "prompt": "Как используется `just in case` в этой фразе?",
    "explain": "В живой речи `just in case` часто завершает фразу без дополнительного придаточного."
   },
   {
    "id": "b2-12-q10",
    "type": "dialog",
    "tag": "conditionals",
    "options": [
     "if",
     "in case",
     "otherwise",
     "unless"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Dima",
      "en": "Do you think we need to book the restaurant for Tuesday?"
     },
     {
      "who": "Anya",
      "en": "Probably not, it's usually quiet on weekdays — though let's reserve a table ___ it's busy."
     },
     {
      "who": "Dima",
      "en": "Good point, takes ten seconds anyway."
     }
    ],
    "explain": "Бронь делается заранее как подстраховка на случай полной посадки (`in case`)."
   }
  ],
  "summary": {
   "text": "Меняй `if` на точные инструменты: **`provided (that) / as long as`** — «при условии, что», **`supposing`** — «предположим», **`otherwise`** — «иначе» (часто с `would / would have`), **`even if`** — «даже если». И железно разделяй **`in case`** (делаю заранее для подстраховки) и **`if`** (делаю только после того, как случится); после всех условных союзов о будущем ставь Present Simple, без `will`.",
   "example": {
    "en": "We can start filming at dawn as long as the fog clears; take a torch in case it's still dark, otherwise we'll lose half an hour.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "In case I don't see ya, good afternoon, good evening, and good night!",
     "src": "Трумэн Бёрбанк, «Шоу Трумэна» (*The Truman Show*, 1998)",
     "ru": "«На случай, если я вас больше не увижу, — добрый день, добрый вечер и спокойной ночи!»",
     "why": "`in case` = «на случай, если»: человек готовится заранее, а не ставит условие. Сравни: *if I don't see you* — «если не увижу», а *in case I don't see you* — «на всякий случай»."
    }
   ],
   "dialogue": {
    "intro": "Рома и Софи планируют выездную съёмку за городом.",
    "lines": [
     {
      "who": "Sophie",
      "en": "So, are we still shooting at the lake on Saturday?",
      "ru": "Ну что, мы всё ещё снимаем на озере в субботу?"
     },
     {
      "who": "Roma",
      "en": "Yep, **as long as** the wind stays below twenty kilometres an hour. **Otherwise**, the drone footage will be shaky.",
      "ru": "Ага, при условии, что ветер останется слабее двадцати километров в час. Иначе кадры с дрона будут трястись."
     },
     {
      "who": "Sophie",
      "en": "Makes sense. **Supposing** it starts drizzling halfway through — do we have an indoor backup location?",
      "ru": "Логично. Предположим, на полпути начнёт моросить — у нас есть запасная локация под крышей?"
     },
     {
      "who": "Roma",
      "en": "Yeah, my uncle owns an old greenhouse ten minutes away. He said we can use it **provided that** we leave everything spotless afterwards.",
      "ru": "Да, у моего дяди есть старая теплица в десяти минутах езды. Он сказал, мы можем там поснимать при условии, что потом оставим всё в идеальной чистоте."
     },
     {
      "who": "Sophie",
      "en": "Awesome! I'll pack two extra microfiber cloths and rain covers **in case** the weather turns nasty.",
      "ru": "Круто! Я возьму две запасные салфетки из микрофибры и дождевики на случай, если погода испортится."
     },
     {
      "who": "Roma",
      "en": "Smart. Also, bring a second memory card, **just in case**. Last month my main SD card corrupted mid-shoot; **otherwise**, I **would have finished** that edit in half the time.",
      "ru": "Умно. И захвати вторую карту памяти, на всякий случай. В прошлом месяце у меня основная SD-карта полетела прямо посреди съёмки; иначе я бы закончил тот монтаж в два раза быстрее."
     },
     {
      "who": "Sophie",
      "en": "Ouch, noted! Wait — what if the client asks for vertical clips too?",
      "ru": "Больно, записала! Погоди — а что, если клиент попросит ещё и вертикальные ролики?"
     },
     {
      "who": "Roma",
      "en": "We can shoot vertical frames easily, **on condition that** they confirm it before Friday noon. I'm not re-editing the whole project for free, **even if** they offer to extend the deadline.",
      "ru": "Мы легко снимем вертикалки при условии, что они подтвердят это до полудня пятницы. Бесплатно перемонтировать весь проект я не буду, даже если они предложат продлить дедлайн."
     },
     {
      "who": "Sophie",
      "en": "Totally fair. And **in case of** any last-minute changes, text me before 7 a.m. — I'm setting off early.",
      "ru": "Абсолютно справедливо. И в случае любых правок в последний момент пиши мне до семи утра — я выезжаю рано."
     }
    ]
   },
   "monologue": {
    "intro": "Советы новичкам-фрилансерам в коротком подкасте.",
    "en": "\"If you're just starting out as a freelancer, here's one rule that will save your sanity: always sign a simple scope agreement before touching a single file. Most clients are lovely, **as long as** expectations are crystal clear from day one. **Otherwise**, a quick two-day edit magically turns into three weeks of unpaid revisions. I always keep a 30% deposit policy, **even if** the client is a friend of a friend. Also, build a small emergency fund **in case** an invoice gets delayed — it happens more often than you'd think. **Supposing** a big retainer suddenly ends next month, you want breathing room to choose your next project calmly.\"",
    "ru": "*Перевод:* «Если ты только начинаешь работать на фрилансе, вот одно правило, которое сбережёт тебе нервы: всегда подписывай простое соглашение об объёме работ, прежде чем притронуться хоть к одному файлу. Большинство клиентов прекрасные люди, пока ожидания кристально ясны с первого дня. Иначе быстрый двухдневный монтаж волшебным образом превращается в три недели неоплачиваемых правок. Я всегда беру тридцатипроцентную предоплату, даже если клиент — друг друга. А ещё собери небольшую финансовую подушку на случай, если оплата счёта задержится — это случается чаще, чем кажется. Предположим, крупный постоянный заказ внезапно закончится в следующем месяце — тебе нужен запас воздуха, чтобы спокойно выбрать следующий проект»."
   }
  }
 },
 {
  "id": "b2-13",
  "level": "B2",
  "title": "Пассив повышенного уровня: с герундием/инфинитивом и get-passive",
  "goal": "Строю пассив с герундием, инфинитивом и get",
  "match": [
   "пассив с герундием и инфинитивом",
   "being done",
   "to be done",
   "get-passive",
   "advanced passive",
   "пассив повышенного уровня",
   "Пассив повышенного уровня: с герундием/инфинитивом и get-passive"
  ],
  "tags": [
   "passive",
   "gerund/infinitive",
   "get-passive"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На уровне B1 ты научился строить пассив в основных временах (*The report was sent*, *The office is being renovated*). Но в живой речи пассив постоянно прячется внутри других глаголов: «Я ненавижу, **когда мной командуют**», «Она надеется, **что её повысят**», «У меня **сломался** телефон / его **уволили**». Русскоязычные в таких фразах начинают громоздить тяжёлые придаточные с `when people tell me...` или `that they will promote her...`, хотя в английском всё это сворачивается в изящные конструкции **`being + V3`**, **`to be + V3`** и живой разговорный **`get-passive`**."
   },
   {
    "type": "h",
    "text": "1. Пассивный герундий (`being + V3`) и пассивный инфинитив (`to be + V3`)"
   },
   {
    "type": "p",
    "text": "Механика простая: ты уже знаешь, какие глаголы и предлоги требуют `-ing`, а какие — `to + V1`. Если действие направлено **на** подлежащее (пассив), ты просто меняешь активную форму на пассивную:"
   },
   {
    "type": "table",
    "head": [
     "Активная форма",
     "Пассивная форма",
     "Когда используется",
     "Пример"
    ],
    "rows": [
     [
      "`V-ing` (герундий)",
      "being + V3",
      "После глаголов чувств (`hate, enjoy, mind, avoid, risk, remember`), а также **после любых предлогов** (`without, after, before, of, about`)",
      "I hate being interrupted mid-sentence. — *Ненавижу, когда меня перебивают на полуслове.*"
     ],
     [
      "`to + V1` (инфинитив)",
      "to be + V3",
      "После глаголов намерения/ожидания (`want, hope, expect, need, refuse, pretend, would like`), после прилагательных и `too / enough`",
      "She wants to be taken seriously at board meetings. — *Она хочет, чтобы на советах директоров к ней относились серьёзно.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Отрицание образуется просто — частица `not` ставится **перед** всей конструкцией:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➖ not being + V3 → *He complained about not being invited to the launch.*",
      "ru": "Он пожаловался, что его не пригласили на запуск.",
      "audio": "b2-13-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➖ not to be + V3 → *I'd prefer not to be woken up before eight.*",
      "ru": "Я бы предпочёл, чтобы меня не будили до восьми.",
      "audio": "b2-13-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё живые примеры с `being + V3` и `to be + V3`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Nobody enjoys being told they're wrong in front of the whole team.",
      "ru": "Никому не нравится, когда ему указывают на ошибки перед всей командой.",
      "audio": "b2-13-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He walked right past security without being asked for his pass.",
      "ru": "Он прошёл прямо мимо охраны, и у него даже не спросили пропуск.",
      "audio": "b2-13-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I distinctly remember being promised a full refund within five days.",
      "ru": "Я отчётливо помню, что мне обещали полный возврат в течение пяти дней.",
      "audio": "b2-13-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The new prototype needs to be tested under extreme temperatures.",
      "ru": "Новый прототип нужно протестировать при экстремальных температурах.",
      "audio": "b2-13-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There is still a lot of work to be done before Friday's demo.",
      "ru": "До пятничного демо предстоит сделать ещё кучу работы.",
      "audio": "b2-13-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She's far too experienced to be fooled by a phishing email.",
      "ru": "Она слишком опытна, чтобы попасться на фишинговое письмо.",
      "audio": "b2-13-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "**Бонус B2 — `need + V-ing` как скрытый пассив!**"
   },
   {
    "type": "p",
    "text": "После `need` (а в британском английском ещё после `want` и `require`) обычный герундий `V-ing` имеет **пассивное значение** — это точный синоним `need to be + V3`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My bike chain needs oiling. = My bike chain needs to be oiled.",
      "ru": "Цепь на велосипеде нужно смазать.",
      "audio": "b2-13-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "These trousers need hemming before the wedding.",
      "ru": "Эти брюки нужно подшить до свадьбы.",
      "audio": "b2-13-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. `Get-passive`: живой пассив действия и перемен"
   },
   {
    "type": "p",
    "text": "Формула:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ Subject + get (в нужном времени) + V3",
      "audio": "b2-13-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➖ Subject + don't/doesn't/didn't get + V3",
      "audio": "b2-13-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "❓ Do/Does/Did + subject + get + V3?",
      "audio": "b2-13-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Почему носители обожают `get-passive`? Потому что `be + V3` звучит нейтрально и спокойно, а **`get + V3`** фокусируется на **событии, перемене, неожиданности** — часто неприятной (*get fired, get mugged, get stuck, get scratched*) или, наоборот, желанной (*get promoted, get hired, get paid, get invited*)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Two of my classmates got hired by the studio straight after the internship.",
      "ru": "Двух моих однокурсников взяли на работу в студию сразу после стажировки.",
      "audio": "b2-13-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "How did your camera lens get scratched?",
      "ru": "Как у тебя поцарапался объектив камеры?",
      "audio": "b2-13-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Don't leave your bag unattended or it'll get stolen.",
      "ru": "Не оставляй сумку без присмотра, а то её украдут.",
      "audio": "b2-13-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Did you get paid on time this month?",
      "ru": "Тебе в этом месяце вовремя заплатили?",
      "audio": "b2-13-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We got stuck in a three-hour tailback on the motorway.",
      "ru": "Мы застряли в трёхчасовой пробке на трассе.",
      "audio": "b2-13-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Сравнение: `be-passive` vs `get-passive`"
   },
   {
    "type": "table",
    "head": [
     "Критерий",
     "`be + V3`",
     "`get + V3`"
    ],
    "rows": [
     [
      "**Стиль**",
      "Любой (в том числе деловой и академический)",
      "Разговорный, живой, неформальный"
     ],
     [
      "**С глаголами состояния** (`know, love, own, believe`)",
      "✅ *She is known for her speed.*",
      "❌ *She gets known* — **нельзя!**"
     ],
     [
      "**С преднамеренным процессом / историческим фактом**",
      "✅ *The bridge was built in 1912.*",
      "❌ *The bridge got built in 1912* (звучит странно, если не подчёркивать «наконец достроили вопреки всему»)"
     ],
     [
      "**С внезапными событиями и переменами**",
      "✅ *He was fired yesterday.* (факт)",
      "✅ *He got fired yesterday!* (живее, эмоциональнее)"
     ],
     [
      "**С указанием исполнителя (`by ...`)**",
      "Очень часто: *was designed by...*",
      "Реже (акцент на самом событии, а не на том, кто сделал)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Тяжёлая калька «когда мне…»:** русское «Я не люблю, когда меня фотографируют» ученики переводят как *I don't like when people photograph me* (терпимо в разговоре, но громоздко и не на B2). Пассивный герундий делает фразу в два раза короче и нативнее: *I don't like being photographed* ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Путаница между активом и пассивом после предлогов:** *He left without noticing* (= он ушёл, **сам** никого не заметив) vs *He left without being noticed* (= он ушёл **незамеченным**, его не заметили!). Одно слово `being` переворачивает смысл на 180 градусов."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`get + V3` в вопросах:** русскоязычные иногда забывают `do/does/did` и строят вопрос как с `be`: *Got you invited?* ❌ → *Did you get invited?* ✅.",
      "audio": "b2-13-19.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "В деловых отчётах, академических эссе и официальной переписке **избегай `get-passive`**: пиши *The proposal was approved*, а не *got approved*. Зато в живом разговоре (включая устную часть B2 First / IELTS Speaking) `got stuck`, `got promoted`, `got delayed` звучат в разы естественнее сухого `was`."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I hate to being interrupted while I'm explaining a point",
      "good": "**I hate being interrupted while I'm explaining a point.**",
      "why": "Не смешивай `to` и `being`: либо пассивный герундий (`being interrupted`), либо пассивный инфинитив (`to be interrupted`)."
     },
     {
      "bad": "He escaped from the party without noticing. *(если его никто не заметил)*",
      "good": "**He escaped from the party without being noticed.**",
      "why": "Без `being` фраза означает, что он *сам* ничего не заметил."
     },
     {
      "bad": "This building got designed by a famous Swiss architect in 1924",
      "good": "**This building was designed by a famous Swiss architect in 1924.**",
      "why": "Исторические факты и официальный стиль требуют `be-passive`, а не `get-passive`."
     },
     {
      "bad": "She gets known for her minimalist style",
      "good": "**She is known for her minimalist style.**",
      "why": "Глаголы состояния (`know, believe, own`) не образуют `get-passive`."
     },
     {
      "bad": "The roof needs to repair before winter",
      "good": "**The roof needs to be repaired (или needs repairing) before winter.**",
      "why": "Крыша не чинит сама себя — нужен пассивный инфинитив или `need + V-ing`."
     },
     {
      "bad": "Got he invited to the conference?",
      "good": "**Did he get invited to the conference?**",
      "why": "`Get` в пассиве — обычный смысловой глагол, вопросы и отрицания строятся через `do/does/did`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-13-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Фраза стала бы более формальной",
     "Смысл поменялся бы на активный: «он ушёл, сам ничего не заметив»",
     "Предложение стало бы про будущее",
     "Ничего бы не изменилось"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"he left quietly without being noticed\"*) что изменилось бы, если убрать слово `being`?",
    "explain": "`without + V-ing` — активное действие подлежащего, а `without being + V3` — пассив («незамеченным»)."
   },
   {
    "id": "b2-13-q02",
    "type": "choice",
    "tag": "passive",
    "options": [
     "My luggage got lost on the way to Lisbon",
     "Did you get invited to Anna's wedding?",
     "That actor gets loved by millions of fans",
     "Watch out or your jacket will get stained"
    ],
    "answer": 2,
    "prompt": "В каком предложении `get-passive` употреблён **НЕПРАВИЛЬНО**?",
    "explain": "Глагол состояния `love` не сочетается с `get-passive`, нужно `is loved`."
   },
   {
    "id": "b2-13-q03",
    "type": "fill",
    "tag": "passive",
    "options": [
     "giving",
     "to be given",
     "being given",
     "get given"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "She doesn't mind ___ constructive feedback, as long as it's given privately.",
    "explain": "После `don't mind` используется герундий, а по смыслу обратную связь дают *ей* (пассив → `being given`)."
   },
   {
    "id": "b2-13-q04",
    "type": "fill",
    "tag": "passive",
    "options": [
     "to sign",
     "to be signed",
     "being signed",
     "getting signed"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "There are still three contracts ___ before we can close the quarter.",
    "explain": "Устойчивая модель «предстоит сделать» с пассивным значением — `something to be + V3`."
   },
   {
    "id": "b2-13-q05",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («Он ненавидит, когда ему говорят, что делать»)",
    "tiles": [
     "He",
     "hates",
     "being",
     "told",
     "what",
     "to",
     "do.",
     "to be",
     "telling"
    ],
    "extra": 2,
    "answer": "He hates being told what to do.",
    "explain": "После `hate` используется пассивный герундий `being + V3`."
   },
   {
    "id": "b2-13-q06",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («Эти кроссовки нужно как следует почистить» — через пассивный инфинитив)",
    "tiles": [
     "These",
     "trainers",
     "need",
     "to",
     "be",
     "cleaned",
     "properly.",
     "being",
     "clean"
    ],
    "extra": 2,
    "answer": "These trainers need to be cleaned properly.",
    "explain": "Пассивный инфинитив после `need` строится как `need to be + V3`."
   },
   {
    "id": "b2-13-q07",
    "type": "type",
    "tag": "passive",
    "prompt": "Исправь предложение: «She hopes being promoted to senior editor by the end of the year.»",
    "answer": "She hopes to be promoted to senior editor by the end of the year.",
    "accept": [],
    "explain": "Глагол `hope` требует инфинитива (`to be + V3`), а не герундия.",
    "wasFix": true
   },
   {
    "id": "b2-13-q08",
    "type": "type",
    "tag": "passive",
    "prompt": "Перепиши предложение, используя `need + V-ing`: *\"Your screen needs to be calibrated.\"*",
    "answer": "Your screen needs calibrating.",
    "accept": [],
    "explain": "Конструкция `need + V-ing` является прямым синонимом `need to be + V3`."
   },
   {
    "id": "b2-13-q09",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Что он сам не воспринимает других всерьёз",
     "Что окружающие не воспринимают его всерьёз из-за внешности",
     "Что его заставляют выглядеть моложе",
     "Что он устал работать с молодыми коллегами"
    ],
    "answer": 1,
    "audio": "I'm tired of not being taken seriously just because I look young.",
    "prompt": "Что раздражает говорящего?",
    "explain": "`not being taken seriously` — отрицательный пассивный герундий после предлога `of`."
   },
   {
    "id": "b2-13-q10",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "got scratched",
     "is getting scratch",
     "was scratching",
     "got to scratch"
    ],
    "answer": 0,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "Why are you taking the train instead of driving?"
     },
     {
      "who": "Lena",
      "en": "My car ___ in the car park yesterday, so it's at the body shop until Friday."
     },
     {
      "who": "Max",
      "en": "No way! Did the other driver leave a note?"
     }
    ],
    "explain": "Неожиданное неприятное событие в прошлом естественно передаётся через `get-passive` (`got scratched`)."
   }
  ],
  "summary": {
   "text": "После глаголов с `-ing` и любых предлогов пассив выглядит как being + V3, после глаголов с `to` — как to be + V3 (а `need + V-ing` заменяет `need to be + V3`). В живой речи для внезапных событий и перемен смело используй get + V3, но никогда не ставь его с глаголами состояния и в официальных текстах.",
   "example": {
    "en": "Nobody enjoys being blamed for a mistake, especially when the whole system needs to be redesigned.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Some are born great, some achieve greatness, and some have greatness thrust upon 'em.",
     "src": "письмо, которое читает Мальволио, Уильям Шекспир, «Двенадцатая ночь» (*Twelfth Night*, ок. 1601)",
     "ru": "«Одни рождаются великими, другие добиваются величия, а на третьих величие сваливается само.»",
     "why": "`are born` — пассив, у которого нет активной пары в этом смысле. `have greatness thrust upon` — каузативный пассив: «получают величие, которое на них взвалили»."
    }
   ],
   "dialogue": {
    "intro": "Кира и Женя обсуждают внезапные перестановки в офисе за обедом.",
    "lines": [
     {
      "who": "Zhenya",
      "en": "Did you hear what happened to Rob from the sales team? He **got fired** this morning!",
      "ru": "Слышала, что случилось с Робом из отдела продаж? Его сегодня утром уволили!"
     },
     {
      "who": "Kira",
      "en": "Wait, seriously? I thought he was about to **get promoted** after last quarter!",
      "ru": "Погоди, серьёзно? Я думала, его вот-вот должны были повысить после прошлого квартала!"
     },
     {
      "who": "Zhenya",
      "en": "Apparently, he shared an unreleased pricing sheet with a competitor by mistake. Nobody expected it **to be leaked** like that.",
      "ru": "Судя по всему, он по ошибке отправил конкуренту неопубликованный прайс-лист. Никто не ожидал, что это вот так утечёт."
     },
     {
      "who": "Kira",
      "en": "Ouch. Honestly, I'd hate **being escorted** out of the building in front of everyone — that's brutal.",
      "ru": "Ой. Честно, я бы ненавидела ситуацию, когда тебя выводят из здания на глазах у всех — это жёстко."
     },
     {
      "who": "Zhenya",
      "en": "Well, to be fair, he left quietly without **being noticed** by most of the floor. Still, it's a wake-up call.",
      "ru": "Ну, справедливости ради, он ушёл тихо, и большая часть этажа его даже не заметила. Но всё равно тревожный звоночек."
     },
     {
      "who": "Kira",
      "en": "Tell me about it. By the way, how's your laptop? You said it **needed fixing** yesterday.",
      "ru": "И не говори. Кстати, как твой ноутбук? Ты вчера говорил, что его нужно починить."
     },
     {
      "who": "Zhenya",
      "en": "Oh, IT finally looked at it. Turns out the battery **needs to be replaced**, so I'm working on a spare machine that's way too slow **to be used** for editing.",
      "ru": "О, айтишники наконец его посмотрели. Оказалось, батарею нужно заменить, так что я сижу за запасным ноутом, который слишком медленный, чтобы использовать его для монтажа."
     },
     {
      "who": "Kira",
      "en": "Classic IT. At least you didn't **get stuck** on that three-hour legal compliance call with me.",
      "ru": "Классика IT. Зато ты не застрял со мной на том трёхчасовом созвоне по юридическим правилам."
     },
     {
      "who": "Zhenya",
      "en": "Come on, you don't mind **being paid** to sit there and drink tea!",
      "ru": "Да ладно, ты же не против, чтобы тебе платили за то, что ты сидишь и пьёшь чай!"
     },
     {
      "who": "Kira",
      "en": "Fair point — though I'd rather **not be called** on to answer pop-quiz questions when I'm half-asleep.",
      "ru": "Справедливо — хотя я бы предпочла, чтобы меня не вызывали отвечать на внезапные вопросы, когда я полусонная."
     }
    ]
   },
   "monologue": {
    "intro": "Короткая история в подкасте о первом опыте фриланса.",
    "en": "\"When I first went freelance, I was terrified of **being rejected** by big agencies, so I undercharged everyone just to feel safe. Looking back, I completely failed to realize that clients actually want **to be guided** by someone confident. One project finally snapped me out of it: I spent two weeks building a brand deck, and then my invoice **got delayed** by almost three months. I hated **being ignored** every time I sent a polite follow-up. Eventually, I **got paid**, changed my contract terms, and stopped being afraid of **being turned down**. Funny enough, once I raised my rates, I started **getting booked** twice as fast.\"",
    "ru": "*Перевод:* «Когда я только ушёл на фриланс, я панически боялся, что крупные агентства мне откажут, поэтому занижал цены всем подряд, лишь бы чувствовать себя в безопасности. Оглядываясь назад, я вообще не понимал, что клиенты на самом деле хотят, чтобы их вёл уверенный специалист. Один проект наконец привёл меня в чувство: я две недели делал бренд-презентацию, а потом оплату моего счёта задержали почти на три месяца. Я ненавидел, когда меня игнорировали каждый раз, когда я отправлял вежливое напоминание. В итоге мне заплатили, я переписал условия договора и перестал бояться отказов. Забавно, но как только я поднял расценки, меня стали бронировать вдвое быстрее»."
   }
  }
 },
 {
  "id": "b2-14",
  "level": "B2",
  "title": "Безличный пассив: It is said that… / He is believed to have…",
  "goal": "Пишу безлично: It is said that…, He is believed to…",
  "match": [
   "безличный пассив",
   "impersonal passive",
   "It is said that",
   "He is believed to have",
   "passive reporting structures",
   "слухи и новости в пассиве",
   "Безличный пассив: It is said that… / He is believed to have…"
  ],
  "tags": [
   "passive",
   "impersonal passive",
   "reporting",
   "news english"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Открой любую статью в BBC, The Economist, научпоп-лонгрид или аналитический отчёт — ты почти не увидишь фраз вроде «Люди говорят, что…» или «Кто-то считает, что…». Вместо этого английский дистанцируется от слуха или оценки с помощью **безличного пассива (Passive Reporting Structures)**: «Считается, что…», «Предполагается, что он переехал…», «По сообщениям, переговоры уже идут». Эта конструкция нужна для деловых писем, эссе B2/IELTS, новостей, а в устной речи — чтобы аккуратно пересказывать факты, за которые ты не ручаешься лично."
   },
   {
    "type": "h",
    "text": "Механика: две равноправные формулы"
   },
   {
    "type": "p",
    "text": "В безличном пассиве работают глаголы мнения, передачи информации и оценки: **say, believe, think, know, expect, report, rumour, allege, consider, estimate, understand, claim, suppose**."
   },
   {
    "type": "p",
    "text": "Одна и та же мысль почти всегда выражается **двумя способами**:"
   },
   {
    "type": "p",
    "text": "**Способ 1. Безличное `It` + `that`-клауза** (проще и ближе к русскому «Говорят, что…»):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It + be (is / was / has been) + V3 + that + обычное предложение",
      "audio": "b2-14-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It is believed that the painting dates back to the 17th century.",
      "ru": "Считается, что картина относится к XVII веку.",
      "audio": "b2-14-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It was reported that three flights had been diverted due to fog.",
      "ru": "Сообщалось, что три рейса перенаправили из-за тумана.",
      "audio": "b2-14-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Способ 2. Личное подлежащее + инфинитив** (главная звезда уровня B2!):"
   },
   {
    "type": "p",
    "text": "Мы вытаскиваем героя из `that`-клаузы в начало предложения и прикрепляем к нему нужную форму инфинитива."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Subject + be + V3 + to-инфинитив",
      "audio": "b2-14-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Какой именно инфинитив выбрать? Всё зависит от времени действия **героя**:"
   },
   {
    "type": "table",
    "head": [
     "Время действия героя",
     "Формула инфинитива",
     "Пример с `It is said that…`",
     "Пример с личным подлежащим"
    ],
    "rows": [
     [
      "**Настоящее / факт вообще / будущее**",
      "to + V1 (Simple)",
      "It is said that she **owns** three cafés.",
      "She is said **to own** three cafés. — *Говорят, она владеет тремя кафе.*"
     ],
     [
      "**Процесс прямо сейчас**",
      "to be + V-ing (Continuous)",
      "It is believed that they **are negotiating** a deal.",
      "They are believed **to be negotiating** a deal. — *Считается, что они сейчас ведут переговоры о сделке.*"
     ],
     [
      "**Завершённое прошлое**",
      "to have + V3 (Perfect)",
      "It is thought that he **left** the country in May.",
      "He is thought **to have left** the country in May. — *Полагают, что он уехал из страны в мае.*"
     ],
     [
      "**Длительный процесс в прошлом**",
      "to have been + V-ing (Perfect Cont.)",
      "It is rumoured that she **was working** on a sequel.",
      "She is rumoured **to have been working** on a sequel. — *Ходят слухи, что она работала над сиквелом.*"
     ],
     [
      "**Пассив в прошлом**",
      "to have been + V3 (Perfect Passive)",
      "It is alleged that the files **were stolen** in 2024.",
      "The files are alleged **to have been stolen** in 2024. — *Предположительно, файлы были украдены в 2024 году.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Ещё живые примеры из новостей, бизнеса и быта"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The new metro extension is expected to reduce commute times by twenty minutes.",
      "ru": "Ожидается, что продление ветки метро сократит дорогу на двадцать минут.",
      "audio": "b2-14-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The founder is widely considered to be one of the sharpest minds in AI.",
      "ru": "Основателя широко считают одним из самых острых умов в сфере ИИ.",
      "audio": "b2-14-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Over forty percent of local startups are estimated to fail within two years.",
      "ru": "По оценкам, более сорока процентов местных стартапов закрываются в течение двух лет.",
      "audio": "b2-14-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The suspect is understood to have acted alone.",
      "ru": "Как полагают (по имеющимся данным), подозреваемый действовал в одиночку.",
      "audio": "b2-14-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Two senior engineers are rumoured to be leaving for a rival lab next month.",
      "ru": "Ходят слухи, что два ведущих инженера уходят в конкурирующую лабораторию в следующем месяце.",
      "audio": "b2-14-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "It is generally agreed that hybrid schedules boost employee retention.",
      "ru": "Общепризнано, что гибридный график повышает удержание сотрудников.",
      "audio": "b2-14-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The old cinema was thought to have been demolished decades ago.",
      "ru": "Считалось, что старый кинотеатр снесли десятилетия назад.",
      "audio": "b2-14-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Важная деталь: `There is said to be…`"
   },
   {
    "type": "p",
    "text": "Если в исходной фразе есть `there is / there are`, конструкция элегантно начинается с **`There`**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It is said that there are over 300 coffee roasters in the city.* → **There are said to be** over 300 coffee roasters in the city.",
      "ru": "Говорят, в городе больше 300 обжарщиков кофе.",
      "audio": "b2-14-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It is thought that there was a fire in the basement.* → **There is thought to have been** a fire in the basement.",
      "ru": "Полагают, что в подвале был пожар.",
      "audio": "b2-14-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Скрещивание двух схем в одного «мутанта»:** русское «О нём говорят, что он…» рождает ошибку *He is said that he lives in Rome* ❌. Запомни жёстко: если начал с **`It`** → дальше **`that`**; если начал с **человека/предмета (`He / The company`)** → дальше **ТОЛЬКО инфинитив `to`** (*He is said to live in Rome* ✅)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Ошибка с прошлым временем:** нельзя сказать *He is believed to left* ❌ или *He is believed that he left* ❌. Прошлое внутри инфинитива всегда строится через **`to have + V3`** (*He is believed to have left* ✅)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Запрет с `rumour`:** глагол `rumour` (ходить слухам) почти **не используется в активе**! Нельзя сказать *People rumour that...* ❌ — только в пассиве: *It is rumoured that... / She is rumoured to...* ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не путай время «мнения» и время «события»:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He **is** believed **to have invented** it.* = Сейчас считают (настоящее), что он изобрёл это в прошлом.",
      "audio": "b2-14-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He **was** believed **to be** innocent.* = Тогда в прошлом считали, что он невиновен.",
      "audio": "b2-14-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "Конструкции *He is believed to have...* и *It is alleged that...* — короли журналистики, деловых отчётов, подкастов-расследований и эссе B2/C1. В обычной дружеской болтовне они иногда звучат слишком «по-дикторски». В разговорной речи носители чаще берут **`be supposed to`** (*That new ramen bar is supposed to be amazing* — «Говорят, тот новый рамен-бар просто огонь»), **`apparently`** или **`they say`**. На B2 важно свободно владеть обоими регистрами!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He is said that he speaks six languages",
      "good": "**He is said to speak six languages.** *(или **It is said that he speaks six languages.**)*",
      "why": "Нельзя смешивать личное подлежащее (`He`) и союз `that`."
     },
     {
      "bad": "The hacker is believed to stole the data last week",
      "good": "**The hacker is believed to have stolen the data last week.**",
      "why": "Прошлое действие в инфинитивной конструкции требует перфектного инфинитива `to have + V3`."
     },
     {
      "bad": "People rumour that the director is quitting",
      "good": "**It is rumoured that the director is quitting.** *(или **The director is rumoured to be quitting.**)*",
      "why": "Глагол `rumour` употребляется в пассиве, а не в активе."
     },
     {
      "bad": "It is expected the prices to drop next quarter",
      "good": "**Prices are expected to drop next quarter.** *(или **It is expected that prices will drop next quarter.**)*",
      "why": "После `It is expected` идёт `that`-клауза, а инфинитив привязывается к личному подлежащему (`Prices`)."
     },
     {
      "bad": "The manuscript is thought to have destroyed in 1940",
      "good": "**The manuscript is thought to have been destroyed in 1940.**",
      "why": "Рукопись не уничтожала сама себя — нужен перфектный **пассивный** инфинитив (`to have been + V3`)."
     },
     {
      "bad": "There is said to be five hidden exits in the tunnel",
      "good": "**There are said to be five hidden exits in the tunnel.**",
      "why": "Глагол `be` в связке `There is/are said to be` согласуется с существительным после него (`five exits` → множественное число `are`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-14-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Потому что потеря случится в будущем",
     "Потому что сейчас считают, что потеря уже произошла в прошлом",
     "Потому что `believe` всегда требует `have`",
     "Потому что это пассивный залог"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"they are believed to have lost two huge enterprise clients\"*) почему использовано `to have lost`, а не `to lose`?",
    "explain": "Перфектный инфинитив `to have + V3` отсылает к событию, завершившемуся до момента мнения."
   },
   {
    "id": "b2-14-q02",
    "type": "choice",
    "tag": "passive",
    "options": [
     "The band is rumoured that it is recording a new album",
     "The band is rumoured to recorded a new album",
     "The band is rumoured to be recording a new album",
     "The band rumours to be recording a new album"
    ],
    "answer": 2,
    "prompt": "Какое предложение является грамматически верной переделкой фразы *\"It is rumoured that the band is recording a new album\"*?",
    "explain": "Процесс, идущий прямо сейчас, переводится в длительный инфинитив `to be + V-ing`."
   },
   {
    "id": "b2-14-q03",
    "type": "fill",
    "tag": "passive",
    "options": [
     "cutting",
     "to cut",
     "that it cuts",
     "to have cut"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The new battery technology is expected ___ charging times in half by 2028.",
    "explain": "Прогноз на будущее после `be expected` выражается простым инфинитивом `to + V1`."
   },
   {
    "id": "b2-14-q04",
    "type": "fill",
    "tag": "passive",
    "options": [
     "to hide",
     "to have hidden",
     "to have been hidden",
     "being hidden"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The ancient coins are thought ___ in a clay jar over two thousand years ago.",
    "explain": "Действие произошло в прошлом и является пассивным (монеты спрятали) → `to have been + V3`."
   },
   {
    "id": "b2-14-q05",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («Считается, что он переехал в Канаду в 2019 году»)",
    "tiles": [
     "He",
     "is",
     "believed",
     "to",
     "have",
     "moved",
     "to Canada",
     "in 2019.",
     "that",
     "moving"
    ],
    "extra": 2,
    "answer": "He is believed to have moved to Canada in 2019.",
    "explain": "Личное подлежащее + `is believed` + перфектный инфинитив `to have + V3`."
   },
   {
    "id": "b2-14-q06",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («Говорят, в этом здании есть секретный сад»)",
    "tiles": [
     "There",
     "is",
     "said",
     "to",
     "be",
     "a secret",
     "garden",
     "in this building.",
     "that",
     "are"
    ],
    "extra": 2,
    "answer": "There is said to be a secret garden in this building.",
    "explain": "`a secret garden` — единственное число, поэтому `There is said to be`."
   },
   {
    "id": "b2-14-q07",
    "type": "type",
    "tag": "passive",
    "prompt": "Исправь предложение: «She is considered that she is the best colorist in the region.»",
    "answer": "She is considered to be the best colorist in the region.",
    "accept": [],
    "explain": "После личного подлежащего с пассивным глаголом мнения используется инфинитив, а не `that`-клауза.",
    "wasFix": true
   },
   {
    "id": "b2-14-q08",
    "type": "type",
    "tag": "passive",
    "prompt": "Перепиши предложение, начав с **The company**: *\"It is reported that the company is testing a flying taxi.\"*",
    "answer": "The company is reported to be testing a flying taxi.",
    "accept": [],
    "explain": "Настоящее длительное действие (`is testing`) переходит в `to be + V-ing`."
   },
   {
    "id": "b2-14-q09",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Кафе обязано по закону варить эспрессо",
     "Люди говорят / считается, что там варят лучший эспрессо",
     "Кафе раньше варило эспрессо, но закрылось",
     "Владелец планирует начать варить эспрессо"
    ],
    "answer": 1,
    "audio": "That little café around the corner is supposed to make the best espresso in town.",
    "prompt": "Что означает `is supposed to` в этой реплике?",
    "explain": "В разговорной речи `be supposed to` часто выступает мягким синонимом `be said to`."
   },
   {
    "id": "b2-14-q10",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "is thought to damage",
     "is thought that it was",
     "is thought to have been",
     "thinks to have been"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Nadia",
      "en": "Do you know why the old bridge is still closed?"
     },
     {
      "who": "Viktor",
      "en": "Well, it ___ damaged during last month's flood, so engineers are checking the foundations."
     },
     {
      "who": "Nadia",
      "en": "Makes sense, better safe than sorry."
     }
    ],
    "explain": "Мост получил повреждения в прошлом (пассив в прошлом → `is thought to have been + V3`)."
   }
  ],
  "summary": {
   "text": "Безличный пассив работает в двух формах: It is + V3 + that + клауза (нейтрально) или Subject + is + V3 + инфинитив (более компактно и продвинуто). Инфинитив выбирай по времени события: `to do` (сейчас/будущее), `to be doing` (в процессе), `to have done` (прошлое), `to have been done` (пассив в прошлом).",
   "example": {
    "en": "The startup is rumoured to be launching a new app next month, and its founders are believed to have raised ten million dollars.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
     "src": "Джейн Остин, «Гордость и предубеждение» (*Pride and Prejudice*, 1813), первая фраза романа",
     "ru": "«Все знают, что молодой человек, располагающий средствами, должен подыскивать себе жену.»",
     "why": "безличная конструкция `It is a truth universally acknowledged that…` — родня `It is said / It is believed that…`: мнение «всех» без конкретного автора."
    }
   ],
   "dialogue": {
    "intro": "Тимур и Эмма обсуждают слухи о слиянии двух технологических компаний за кофе.",
    "lines": [
     {
      "who": "Emma",
      "en": "Did you read the tech newsletter this morning? Nova Labs **is rumoured to be acquiring** PixelWave!",
      "ru": "Читал утреннюю рассылку про технологии? Ходят слухи, что Nova Labs покупает PixelWave!"
     },
     {
      "who": "Timur",
      "en": "Wait, really? Last month **it was reported that** PixelWave was completely out of cash.",
      "ru": "Погоди, серьёзно? В прошлом месяце сообщалось, что у PixelWave совсем закончились деньги."
     },
     {
      "who": "Emma",
      "en": "Exactly — they **are believed to have lost** two huge enterprise clients in spring, so selling makes total sense.",
      "ru": "Вот именно — считается, что весной они потеряли двух крупных корпоративных клиентов, так что продажа вполне логична."
     },
     {
      "who": "Timur",
      "en": "Wild. Their CEO **is known to be** pretty stubborn about staying independent, though.",
      "ru": "Жесть. Хотя про их гендиректора известно, что он довольно упрямый насчёт независимости."
     },
     {
      "who": "Emma",
      "en": "Well, **there are said to be** at least three investors pushing him to sign by Friday.",
      "ru": "Ну, говорят, там минимум трое инвесторов давят на него, чтобы он подписал сделку к пятнице."
     },
     {
      "who": "Timur",
      "en": "Huh. And what about the design team? **Are they expected to keep** their roles?",
      "ru": "Хм. А что насчёт команды дизайна? Ожидается, что они сохранят свои должности?"
     },
     {
      "who": "Emma",
      "en": "Hard to tell yet. **It is understood that** the core product group will stay in Amsterdam, while marketing **is thought to be merging** with Nova's London office.",
      "ru": "Пока сложно сказать. По имеющимся данным, основная продуктовая группа останется в Амстердаме, а маркетинг, как полагают, объединяют с лондонским офисом Nova."
     },
     {
      "who": "Timur",
      "en": "Man, that's stressful. By the way, that new Georgian bakery across the street **is supposed to be** incredible — want to grab lunch there?",
      "ru": "Мда, нервная история. Кстати, говорят, та новая грузинская пекарня через дорогу просто невероятная — сходим туда на обед?"
     },
     {
      "who": "Emma",
      "en": "Definitely! **It's said to have** the best khachapuri in the district, and I'm starving.",
      "ru": "Однозначно! Говорят, у них лучшие хачапури в районе, а я умираю с голоду."
     }
    ]
   },
   "monologue": {
    "intro": "Фрагмент документального подкаста о загадочной истории городского особняка.",
    "en": "\"If you walk past number 42 on Oak Avenue, you'll see an abandoned brick villa covered in ivy. **It is widely believed that** the house was built in 1898 by a retired clockmaker, though the original blueprints **are thought to have been destroyed** in a fire thirty years later. Locally, the owner **is said to have designed** a hidden workshop beneath the courtyard. For decades, **there were rumoured to be** rare pocket watches sealed behind the basement walls. Last autumn, a restoration team bought the property, and architects **are expected to open** part of the building as a tiny museum next spring — so we might finally learn what's true.\"",
    "ru": "*Перевод:* «Если пройти мимо дома 42 по Оук-авеню, вы увидите заброшенную кирпичную виллу, заросшую плющом. Широко распространено мнение, что дом построил в 1898 году часовщик на пенсии, хотя оригинальные чертежи, как полагают, погибли в пожаре тридцать лет спустя. Среди местных говорят, что владелец спроектировал потайную мастерскую под внутренним двором. Десятилетиями ходили слухи, что за стенами подвала замурованы редкие карманные часы. Прошлой осенью здание выкупила команда реставраторов, и ожидается, что следующей весной архитекторы откроют часть особняка как крошечный музей — так что мы, возможно, наконец узнаем, где правда»."
   }
  }
 },
 {
  "id": "b2-15",
  "level": "B2",
  "title": "Causative подробно: have / get something done, get someone to do",
  "goal": "Говорю, кому что поручили: have done, get someone to do",
  "match": [
   "causative",
   "каузатив",
   "have something done",
   "get something done",
   "have someone do",
   "get someone to do",
   "Causative подробно: have / get something done, get someone to do"
  ],
  "tags": [
   "passive",
   "causative",
   "have something done",
   "verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В русском мы спокойно говорим: «Я вчера **подстригся**», «Я **починил** машину», «Мы **покрасили** гостиную» — и всем понятно, что ты, скорее всего, не бегал с ножницами вокруг собственной головы и не перебирал двигатель во дворе. Но если перевести это дословно на английский (*I cut my hair*, *I repaired my car*), носитель искренне удивится твоим талантам мастера на все руки! В английском для действий, которые **кто-то делает для тебя** (за деньги, по просьбе, по поручению), а также для **неприятностей, случившихся с твоими вещами**, работает система **Causative** (побудительные конструкции). На B1 ты видел базовый `have something done`, а на B2 мы собираем всю систему целиком."
   },
   {
    "type": "h",
    "text": "Полная карта каузатива (5 главных моделей)"
   },
   {
    "type": "table",
    "head": [
     "Модель",
     "Формула",
     "Смысл и оттенок",
     "Пример"
    ],
    "rows": [
     [
      "**1. Услуга (стандарт)**",
      "have + объект + V3",
      "Организовать, чтобы профи сделал работу",
      "I'm having my brakes checked tomorrow. — *Завтра мне проверят тормоза (в сервисе).*"
     ],
     [
      "**2. Услуга / результат с усилием**",
      "get + объект + V3",
      "Более разговорно ИЛИ «наконец добился / закончил»",
      "I finally got the contract signed! — *Я наконец добился, чтобы договор подписали!*"
     ],
     [
      "**3. Неприятность с тобой**",
      "have / get + объект + V3",
      "Что-то плохое случилось **не по твоей воле**",
      "She had her bike stolen outside the gym. — *У неё украли велосипед у спортзала.*"
     ],
     [
      "**4. Поручить человеку**",
      "have + человек + V1 *(БЕЗ `to`!)*",
      "Дать задачу / попросить специалиста или подчинённого",
      "I'll have my assistant email you the slides. — *Я попрошу ассистента скинуть тебе слайды.*"
     ],
     [
      "**5. Убедить / уговорить человека**",
      "get + человек + to + V1 *(С `to`!)*",
      "Уговорить, заставить мягко, добиться согласия",
      "How did you get the landlord to lower the rent? — *Как тебе удалось уговорить хозяина снизить аренду?*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Разбираем тонкости с живыми примерами"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `have something done` vs `get something done`"
   },
   {
    "type": "p",
    "text": "Обе формы легко меняются по любым временам — меняется только `have` или `get`, а `V3` остаётся неизменным!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We had the kitchen tiles replaced last autumn.",
      "ru": "Прошлой осенью нам поменяли плитку на кухне.",
      "audio": "b2-15-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "How often do you have your eyes tested?",
      "ru": "Как часто ты проверяешь зрение?",
      "audio": "b2-15-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You really need to get that tooth looked at before the trip.",
      "ru": "Тебе реально нужно показать этот зуб врачу до поездки.",
      "audio": "b2-15-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm trying to get all my edits finished before 6 p.m.",
      "ru": "*Я пытаюсь добить весь монтаж до шести вечера.* (⚡ Особое значение `get something done` = «сделать самому, довести дело до конца»!)",
      "audio": "b2-15-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Неприятные события (Unplanned / Unpleasant experiences)"
   },
   {
    "type": "p",
    "text": "Здесь ты точно НЕ заказывал услугу — просто английский ставит **пострадавшего** на место подлежащего:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He had his passport confiscated at the border because of a torn page.",
      "ru": "У него изъяли паспорт на границе из-за порванной страницы.",
      "audio": "b2-15-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We had our flight cancelled twice in the same weekend.",
      "ru": "Нам дважды отменили рейс за одни и те же выходные.",
      "audio": "b2-15-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Be careful on the ice or you'll get your ankle twisted.",
      "ru": "Осторожнее на льду, а то подвернёшь лодыжку.",
      "audio": "b2-15-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `have someone do` (без `to`) vs `get someone to do` (с `to`)"
   },
   {
    "type": "p",
    "text": "Вот где на экзаменах B2 чаще всего теряют баллы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The manager had the tech team run a full security check.",
      "ru": "*Менеджер поручил техкоманде провести полную проверку безопасности.* (Служебное поручение, без `to`).",
      "audio": "b2-15-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I couldn't get my printer to connect to the new Wi-Fi. — *Я никак не мог заставить принтер подключиться к новому вайфаю.* (`get + объект/человек + to + V1`",
      "ru": "преодолеть сопротивление, добиться результата!).",
      "audio": "b2-15-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Can you get Mark to proofread the press release before noon?",
      "ru": "Сможешь попросить/уговорить Марка вычитать пресс-релиз до полудня?",
      "audio": "b2-15-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Коротко: `have / get + объект + V-ing`"
   },
   {
    "type": "p",
    "text": "Если речь о **процессе**, который ты «запустил», используется `-ing`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The comedian had the entire audience laughing within thirty seconds.",
      "ru": "Комик рассмешил весь зал за тридцать секунд.",
      "audio": "b2-15-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Give me ten minutes — I'll get this old PC running smoothly again. — *Дай мне десять минут",
      "ru": "я снова заставлю этот старый ПК работать плавно.*",
      "audio": "b2-15-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Ловушка порядка слов: `had repaired my car` ≠ `had my car repaired`!**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I had repaired my car before the trip.* = Past Perfect (**сам** починил до поездки).",
      "audio": "b2-15-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I had my car repaired before the trip.* = Causative (сдал в автосервис, **мастер** починил).",
      "audio": "b2-15-14.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "В каузативе объект **ВСЕГДА стоит между `have/get` и `V3`**!"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Частица `to` после `have someone` и `get someone`:** русскоязычные либо ставят `to` везде (*had him to fix* ❌), либо забывают везде (*got him fix* ❌). Запомни рифму-связку: **`have` + человек + голый глагол** (`have him call`), **`get` + человек + `to`** (`get him to call`)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вопросы и отрицания с `have something done`:** здесь `have` — смысловой глагол, поэтому нужен `do/does/did`, а НЕ *Have you your hair cut?* ❌ → *Did you have your hair cut?* ✅."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK и живая речь"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Конструкция **`have someone do`** заметно чаще звучит в **американском** английском (*I'll have Sarah give you a call*). В **британском** английском в деловой и бытовой речи чуть чаще скажут *I'll ask Sarah to call you* или *I'll get Sarah to call you*."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В разговорной речи по обе стороны Атлантики **`get something done`** постепенно вытесняет `have something done` в бытовых темах (*get a haircut / get my nails done / get the AC fixed*), а `have something done` остаётся золотым стандартом для нейтрального и делового стиля."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I'm going to cut my hair at the salon tomorrow",
      "good": "**I'm going to have / get my hair cut at the salon tomorrow.**",
      "why": "`Cut my hair` означает, что ты стрижёшь себя сам."
     },
     {
      "bad": "She had repaired her watch last week at a boutique",
      "good": "**She had her watch repaired last week at a boutique.**",
      "why": "В каузативе объект (`her watch`) стоит **между** `had` и `repaired`, иначе получается Past Perfect (чинила сама)."
     },
     {
      "bad": "I'll have the designer to update the logo by Monday",
      "good": "**I'll have the designer update the logo by Monday.**",
      "why": "В модели `have + человек + V1` частица `to` **не ставится**."
     },
     {
      "bad": "How did you get him agree to such a tight deadline?",
      "good": "**How did you get him to agree to such a tight deadline?**",
      "why": "В модели `get + человек + to + V1` частица `to` **обязательна**."
     },
     {
      "bad": "Have you your passport renewed yet?",
      "good": "**Have you had your passport renewed yet?** *(или **Did you have your passport renewed?**)*",
      "why": "В Present Perfect смысловой глагол `have` тоже нужен (`have + had`), а в Past Simple — `Did you have...`."
     },
     {
      "bad": "He had his wallet steal on the tram",
      "good": "**He had his wallet stolen on the tram.**",
      "why": "После объекта в каузативе стоит третья форма `V3` (`stolen`), а не инфинитив."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-15-q01",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Это ошибка в диалоге",
     "Эта конструкция также описывает неприятные события, случившиеся с вещами говорящего не по его воле",
     "Артём сам специально разрядил аккумулятор",
     "Это Past Perfect"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I had my car battery drained\"*) почему использован каузатив `have + object + V3`, если Артём явно не заказывал эту услугу?",
    "explain": "`have/get something done` используется и для услуг, и для незапланированных неприятностей."
   },
   {
    "id": "b2-15-q02",
    "type": "choice",
    "tag": "passive",
    "options": [
     "Они полностью идентичны по смыслу",
     "А — будущее время, B — прошедшее",
     "A — я сам покрасил квартиру до момента в прошлом (Past Perfect); B — я нанял кого-то покрасить квартиру (Causative)",
     "A — более вежливый вариант B"
    ],
    "answer": 2,
    "prompt": "Чем отличаются фразы **A:** *I had painted the flat* и **B:** *I had the flat painted*?",
    "explain": "Место дополнения (`the flat`) определяет, это Past Perfect или каузатив."
   },
   {
    "id": "b2-15-q03",
    "type": "fill",
    "tag": "passive",
    "options": [
     "to deliver",
     "deliver",
     "delivered",
     "delivering"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'll have the courier ___ the parcel directly to your studio.",
    "explain": "Модель поручения `have + человек + V1` употребляется без частицы `to`."
   },
   {
    "id": "b2-15-q04",
    "type": "fill",
    "tag": "passive",
    "options": [
     "work",
     "worked",
     "to work",
     "works"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "After an hour of troubleshooting, we finally got the microphone ___ properly.",
    "explain": "Конструкция `get + объект/человек + to + V1` требует `to`."
   },
   {
    "id": "b2-15-q05",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («Нам нужно, чтобы проверили кондиционер до лета»)",
    "tiles": [
     "We",
     "need",
     "to",
     "have",
     "the AC",
     "checked",
     "before",
     "summer.",
     "checking",
     "check"
    ],
    "extra": 2,
    "answer": "We need to have the AC checked before summer.",
    "explain": "`have + объект + V3` для заказа услуги."
   },
   {
    "id": "b2-15-q06",
    "type": "build",
    "tag": "passive",
    "prompt": "Собери фразу («У него вчера украли рюкзак в метро»)",
    "tiles": [
     "He",
     "had",
     "his",
     "backpack",
     "stolen",
     "on the metro",
     "yesterday.",
     "steal",
     "stole"
    ],
    "extra": 2,
    "answer": "He had his backpack stolen on the metro yesterday.",
    "explain": "Неприятное происшествие с имуществом строится через `had + объект + V3`."
   },
   {
    "id": "b2-15-q07",
    "type": "type",
    "tag": "passive",
    "prompt": "Исправь предложение: «She got her brother to fixing the leaky tap.»",
    "answer": "She got her brother to fix the leaky tap.",
    "accept": [],
    "explain": "После `get + человек` ставится инфинитив `to + V1`, а не `-ing`.",
    "wasFix": true
   },
   {
    "id": "b2-15-q08",
    "type": "type",
    "tag": "passive",
    "prompt": "Переведи на английский: «Где ты сшил этот костюм?» (используй *have … made*).",
    "answer": "Where did you have this suit made?",
    "accept": [
     "Where did you get this suit made?"
    ],
    "explain": "Вопрос в Past Simple строится через `did + have + объект + V3`."
   },
   {
    "id": "b2-15-q09",
    "type": "listen",
    "tag": "passive",
    "options": [
     "Точно налоговый инспектор",
     "Сам говорящий (он старается закончить задачу к сроку)",
     "Его начальник",
     "Никто, он их отменил"
    ],
    "answer": 1,
    "audio": "I'm trying to get all my tax forms sorted out before Friday.",
    "prompt": "Кто будет разбираться с налоговыми формами?",
    "explain": "В значении «добить/завершить дело» `get something done` часто относится к собственной работе говорящего."
   },
   {
    "id": "b2-15-q10",
    "type": "dialog",
    "tag": "passive",
    "options": [
     "had replaced the lenses",
     "had the lenses replaced",
     "got the lenses to replace",
     "replaced myself the lenses"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Mila",
      "en": "Your glasses look brand new!"
     },
     {
      "who": "Denis",
      "en": "Thanks, I just ___ yesterday — the old ones were completely scratched."
     },
     {
      "who": "Mila",
      "en": "Good call, they suit you."
     }
    ],
    "explain": "Услуга в оптике передаётся через `had + объект + V3`."
   }
  ],
  "summary": {
   "text": "Если работу для тебя делает профи (или с твоими вещами случилась неприятность) — ставь объект внутрь: have / get + объект + V3. Если называешь самого исполнителя, помни жёсткое правило про `to`: have + человек + V1 (поручить, без `to`), но get + человек + to + V1 (уговорить/добиться, с `to`).",
   "example": {
    "en": "I'm having my brakes checked tomorrow, and I finally got the mechanic to give me an early morning slot.",
    "ru": ""
   }
  },
  "live": {
   "dialogue": {
    "intro": "Артём и Хлоя обмениваются новостями после сумасшедшей недели.",
    "lines": [
     {
      "who": "Chloe",
      "en": "Whoa, love the haircut! Did you finally **get your hair cut** at that place near the market?",
      "ru": "Ого, крутая стрижка! Ты наконец постригся в том месте у рынка?"
     },
     {
      "who": "Artem",
      "en": "Thanks! Yeah, I **had it trimmed** yesterday — first time I didn't walk out regretting it.",
      "ru": "Спасибо! Да, вчера подравнял — первый раз вышел оттуда без сожалений."
     },
     {
      "who": "Chloe",
      "en": "Nice! By the way, how did your flat move go?",
      "ru": "Круто! Кстати, как прошёл переезд?"
     },
     {
      "who": "Artem",
      "en": "Honestly, it was chaos. On Tuesday I **had my car battery drained** right in the middle of loading boxes, so I had to call roadside assistance.",
      "ru": "Честно, сплошной хаос. Во вторник у меня полностью сел аккумулятор прямо посреди погрузки коробок, так что пришлось вызывать техпомощь на дороге."
     },
     {
      "who": "Chloe",
      "en": "No way! What a nightmare.",
      "ru": "Да ладно! Вот кошмар."
     },
     {
      "who": "Artem",
      "en": "Tell me about it. Then I couldn't **get the internet provider to send** a technician before Friday, so I worked off my mobile hotspot for three days.",
      "ru": "И не говори. Потом я никак не мог добиться от интернет-провайдера, чтобы они прислали мастера до пятницы, поэтому три дня работал с мобильной точки доступа."
     },
     {
      "who": "Chloe",
      "en": "Ugh, classic. How did you even **get them to show up** before the weekend?",
      "ru": "Фу, классика. Как тебе вообще удалось заставить их приехать до выходных?"
     },
     {
      "who": "Artem",
      "en": "I called support three times and politely **had a supervisor review** my ticket. That finally worked!",
      "ru": "Я трижды позвонил в поддержку и вежливо попросил супервайзера пересмотреть мою заявку. Это наконец сработало!"
     },
     {
      "who": "Chloe",
      "en": "Smart move. Anyway, I need to **have my bike tyres pumped** and **get my coat dry-cleaned** before Monday. Want to grab coffee after?",
      "ru": "Умный ход. Слушай, мне надо подкачать шины на велосипеде и сдать пальто в химчистку до понедельника. Выпьем потом кофе?"
     },
     {
      "who": "Artem",
      "en": "Sure, just give me an hour to **get these last two emails sent** and I'm free.",
      "ru": "Конечно, дай мне час, чтобы доотправлять последние два письма, и я свободен."
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в сторис о восстановлении старой мебели для домашнего офиса.",
    "en": "\"Last month I picked up a 1970s walnut desk at a flea market, and I'm obsessed with how it turned out. The surface was pretty beat up, so I **had the tabletop sanded** and varnished by a local carpenter — no way was I risking ruining solid wood myself. I also **got a friend to weld** two custom matte-black brackets for the cable tray underneath. The funniest part? When the delivery guys carried it up, they accidentally **had the hallway mirror cracked**? No, wait — luckily nothing broke! Once I **got the whole setup assembled**, I even **had an electrician install** an extra socket right behind the desk. Zero messy wires now.\"",
    "ru": "*Перевод:* «В прошлом месяце я купил на барахолке ореховый стол 1970-х годов, и я в восторге от того, как он получился. Поверхность была довольно потрёпанной, поэтому я отдал столешницу местному столяру на шлифовку и лакировку — ни за что не стал бы сам рисковать испортить массив дерева. Ещё я попросил друга сварить два кастомных матово-чёрных кронштейна для кабель-канала снизу. Самое смешное? Когда грузчики заносили стол, они чуть не разбили зеркало в коридоре — но, к счастью, ничего не пострадало! Как только я собрал всю конструкцию, я ещё вызвал электрика поставить дополнительную розетку прямо за столом. Теперь ни одного лишнего провода»."
   }
  }
 },
 {
  "id": "b2-16",
  "level": "B2",
  "title": "Reported speech продвинуто: reporting verbs с паттернами, отказ от сдвига времён",
  "goal": "Пересказываю тонко: глаголы речи и время без сдвига",
  "match": [
   "reporting verbs",
   "глаголы косвенной речи",
   "reported speech B2",
   "accuse of",
   "deny doing",
   "когда не сдвигать время",
   "Reported speech продвинуто: reporting verbs с паттернами, отказ от сдвига времён"
  ],
  "tags": [
   "reported speech",
   "reporting verbs",
   "gerund/infinitive",
   "tenses"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На B1 любой пересказ звучит одинаково: *He said that... Then she told me that... Then he asked...* На уровне B2 ты перестаёшь быть «стенографистом» и начинаешь передавать **намерение и эмоцию** сказанного одним точным глаголом: он не просто «сказал» — он **отрицал** (`denied`), **настоял** (`insisted`), **предупредил** (`warned`), **обвинил** (`accused`), **извинился** (`apologized`). А ещё на B2 пора перестать слепо сдвигать времена назад там, где носители этого не делают."
   },
   {
    "type": "h",
    "text": "1. Пять главных грамматических паттернов reporting verbs"
   },
   {
    "type": "p",
    "text": "Главная сложность этой темы — не значения глаголов, а **то, что идёт сразу после них**. Не зубри их по алфавиту — запомни **5 чётких коробок**:"
   },
   {
    "type": "table",
    "head": [
     "Паттерн",
     "Глаголы",
     "Примеры"
    ],
    "rows": [
     [
      "**1. `verb + to + V1`**",
      "agree, offer, promise, refuse, threaten, claim, demand",
      "She refused to sign the NDA without her lawyer. — *Она отказалась подписывать NDA без юриста.*"
     ],
     [
      "**2. `verb + object + to + V1`**",
      "advise, ask, beg, encourage, invite, order, persuade, remind, urge, warn",
      "He reminded me to back up the raw footage. — *Он напомнил мне сделать бэкап исходников.*"
     ],
     [
      "**3. `verb + V-ing`**",
      "admit, deny, recommend, suggest, regret, mention",
      "They denied copying the competitor's interface. — *Они отрицали, что скопировали интерфейс конкурента.*"
     ],
     [
      "**4. `verb + prep + V-ing`**",
      "apologize **for**, boast **about**, complain **about**, confess **to**, insist **on**, object **to**",
      "She insisted on paying for the entire table. — *Она настояла на том, чтобы заплатить за весь стол.*"
     ],
     [
      "**5. `verb + object + prep + V-ing`**",
      "accuse sb **of**, blame sb **for**, congratulate sb **on**, criticize sb **for**, thank sb **for**, warn sb **against**",
      "The client accused us of missing the brief. — *Клиент обвинил нас в том, что мы не попали в бриф.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "**Отрицания в паттернах 1–3:** частица `not` ставится прямо перед `to` или `V-ing`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He warned us not to invest all our savings in one stock.",
      "ru": "Он предупредил нас не вкладывать все сбережения в одну акцию.",
      "audio": "b2-16-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She regretted not taking the earlier flight.",
      "ru": "Она пожалела, что не взяла более ранний рейс.",
      "audio": "b2-16-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Особая группа: `suggest / recommend / insist / demand` + `that`-клауза"
   },
   {
    "type": "p",
    "text": "Эти глаголы **НИКОГДА** не идут по схеме *verb + object + to + V1*! Нельзя сказать *He suggested me to try* ❌ или *She recommended me to read* ❌. Есть только три правильных пути:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`+ V-ing`** (если ясно, о ком речь): *He suggested meeting at noon.*",
      "audio": "b2-16-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`+ that + subject + (should) + V1`**:",
      "audio": "b2-16-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He suggested that we (should) meet at noon.*",
      "ru": "Он предложил, чтобы мы встретились в полдень.",
      "audio": "b2-16-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The doctor recommended that he cut down on caffeine.* — *Врач рекомендовал ему сократить кофеин.* (⚡ Обрати внимание: `he cut`, без `-s`! Это формальный сослагательный оборот",
      "ru": "**subjunctive**, особенно любимый американцами и экзаменами B2/C1).",
      "audio": "b2-16-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`+ that + subject + Past Simple`** (чаще в британской разговорной речи): *He suggested that we met at noon.*",
      "audio": "b2-16-07.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё живые примеры на все паттерны:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "My coach encouraged me to enter the regional competition.",
      "ru": "Тренер подбодрил меня заявиться на региональные соревнования.",
      "audio": "b2-16-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He apologized for keeping us waiting in the lobby.",
      "ru": "Он извинился за то, что заставил нас ждать в холле.",
      "audio": "b2-16-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They blamed the supplier for delaying the whole shipment.",
      "ru": "Они обвинили поставщика в задержке всей поставки.",
      "audio": "b2-16-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She claimed to have seen the document a week earlier. — *Она утверждала, что видела документ неделей ранее.* (Перфектный инфинитив",
      "ru": "для события в прошлом!)",
      "audio": "b2-16-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I congratulated him on landing the senior role.",
      "ru": "Я поздравил его с получением позиции сеньора.",
      "audio": "b2-16-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The neighbour threatened to call the council if the noise didn't stop.",
      "ru": "Сосед пригрозил позвонить в муниципалитет, если шум не прекратится.",
      "audio": "b2-16-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Когда НЕ нужно сдвигать время (No Backshift)"
   },
   {
    "type": "p",
    "text": "На B1 тебя научили автоматически сдвигать `am → was`, `will → would` после `said`. Но в реальной речи **сдвиг часто НЕ нужен** (а иногда даже звучит странно!)."
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вводящий глагол в настоящем, Present Perfect или будущем:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She says she's moving to Prague next month.*",
      "note": "Никакого сдвига!",
      "audio": "b2-16-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He has promised that he'll fix the bug tonight.*",
      "audio": "b2-16-15.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Факт всё ещё верен прямо сейчас (или это вечная истина):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He told me he lives in Berlin.* (= он и сейчас там живёт! *He told me he lived in Berlin* тоже грамматически верно, но с Present Simple ты подчёркиваешь актуальность сегодня).",
      "audio": "b2-16-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The guide explained that the river freezes every January.* (Общий факт).",
      "audio": "b2-16-17.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Мгновенный пересказ (только что сказали):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "— *What did Alex just say?* — *He said he's running five minutes late.*",
      "audio": "b2-16-18.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Модальные глаголы и времена, которым некуда сдвигаться:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`would, could, might, should, ought to, had better`** остаются как есть!",
      "audio": "b2-16-19.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*«You should check the logs.» → She said I should check the logs.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Past Perfect**, а также **Second и Third Conditionals** не меняются:",
      "audio": "b2-16-20.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*«If I had more time, I'd help.» → He said that if he had more time, he'd help.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Past Simple в придаточных времени (`when / while`)** часто оставляют без сдвига в Past Perfect, если последовательность очевидна: *She said she met him while she was studying in Leeds.*",
      "audio": "b2-16-21.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`explain / suggest / recommend` + кому:** русское «объяснил мне / предложил мне» заставляет писать *explained me* ❌ и *suggested me* ❌. С `explain` нужен предлог **`to`** (*explained to me that...*), а `suggest` вообще не берёт `me to do` (*suggested going* / *suggested that I go*).",
      "audio": "b2-16-22.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Предлоги-кальки:**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "обвинить **в** → НЕ *accuse in* ❌, а **`accuse OF`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "извиниться **за** → НЕ *apologize about* ❌, а **`apologize FOR`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "поздравить **с** → НЕ *congratulate with* ❌, а **`congratulate ON`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "настаивать **на** → НЕ *insist in* ❌, а **`insist ON`** ✅."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`deny` vs `refuse`:** оба переводятся близко, но значат разное!",
      "audio": "b2-16-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`refuse to do`** = отказаться делать что-то (*He refused to pay*",
      "ru": "отказался платить).",
      "audio": "b2-16-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`deny doing`** = отрицать факт (*He denied stealing the file*",
      "ru": "отрицал, что украл файл).",
      "audio": "b2-16-25.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK"
   },
   {
    "type": "p",
    "text": "После `insist / suggest / recommend / demand + that` в **американском** английском почти всегда ставят чистый **subjunctive** (*She insisted that he be there on time*), тогда как в **британском** английском наряду с ним очень любят **`should`** (*She insisted that he should be there on time*). На B2 оба варианта полностью принимаются."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He suggested me to take the night train",
      "good": "**He suggested taking the night train.** *(или **He suggested that I (should) take the night train.**)*",
      "why": "После `suggest` нельзя ставить `object + to + V1`."
     },
     {
      "bad": "She accused him in leaking the confidential report",
      "good": "**She accused him of leaking the confidential report.**",
      "why": "Русский предлог «в» даёт ложный `in`; с `accuse` всегда идёт **`of`**."
     },
     {
      "bad": "They congratulated us with winning the tender",
      "good": "**They congratulated us on winning the tender.**",
      "why": "После `congratulate` всегда используется предлог **`on`** (не `with`)."
     },
     {
      "bad": "He explained me why the server crashed",
      "good": "**He explained to me why the server crashed.**",
      "why": "Глаголу `explain` перед человеком всегда нужен предлог **`to`**."
     },
     {
      "bad": "She refused stealing the password",
      "good": "**She denied stealing the password.**",
      "why": "Отрицание совершённого факта — `deny + V-ing`; `refuse + to V1` означает «отказаться сделать»."
     },
     {
      "bad": "The doctor advised me to not lift anything heavy",
      "good": "**The doctor advised me not to lift anything heavy.**",
      "why": "Отрицание `not` в стандартном английском ставится **перед** частицей `to`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-16-q01",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "Потому что глагол `want` никогда не сдвигается",
     "Потому что вводящий глагол `says` стоит в настоящем времени, и ситуация актуальна сейчас",
     "Потому что речь о ноябре прошлого года",
     "Это ошибка разговорной речи"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"She also says they want to book us for November's campaign\"*) почему `want` не сдвинуто в `wanted`?",
    "explain": "Когда вводящий глагол в Present Simple (`says`), сдвиг времён не производится."
   },
   {
    "id": "b2-16-q02",
    "type": "choice",
    "tag": "reported speech",
    "options": [
     "She recommended me to watch that documentary",
     "She recommended to watch me that documentary",
     "She recommended watching that documentary",
     "She recommended me watching that documentary"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильную фразу с глаголом `recommend`:",
    "explain": "`recommend` требует либо `V-ing`, либо `that + subject + (should) + V1`."
   },
   {
    "id": "b2-16-q03",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "of causing",
     "for causing",
     "to cause",
     "on causing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The manager blamed the new software ___ the payment delay.",
    "explain": "Устойчивый паттерн — `blame someone/something for + V-ing`."
   },
   {
    "id": "b2-16-q04",
    "type": "fill",
    "tag": "reported speech",
    "options": [
     "to pay",
     "in paying",
     "on paying",
     "for paying"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "He insisted ___ for the Uber because he'd been the one who suggested the bar.",
    "explain": "Глагол `insist` сочетается с предлогом `on + V-ing`."
   },
   {
    "id": "b2-16-q05",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери фразу («Она предупредила нас не открывать подозрительную ссылку»)",
    "tiles": [
     "She",
     "warned",
     "us",
     "not",
     "to",
     "open",
     "the suspicious",
     "link.",
     "opening",
     "don't"
    ],
    "extra": 2,
    "answer": "She warned us not to open the suspicious link.",
    "explain": "`warn + object + not to + V1`."
   },
   {
    "id": "b2-16-q06",
    "type": "build",
    "tag": "reported speech",
    "prompt": "Собери фразу («Он отрицал, что делился паролем с кем-либо»)",
    "tiles": [
     "He",
     "denied",
     "sharing",
     "the password",
     "with",
     "anyone.",
     "to share",
     "refused"
    ],
    "extra": 2,
    "answer": "He denied sharing the password with anyone.",
    "explain": "`deny` всегда требует герундия `V-ing`."
   },
   {
    "id": "b2-16-q07",
    "type": "fix",
    "tag": "reported speech",
    "prompt": "Найди ошибку",
    "text": "I apologized about forgetting to attach the invoice.",
    "answer": 2,
    "fixed": "I apologized for forgetting to attach the invoice.",
    "explain": "Правильное управление — `apologize for + V-ing`."
   },
   {
    "id": "b2-16-q08",
    "type": "type",
    "tag": "reported speech",
    "prompt": "Передай фразу в косвенной речи, начав с **He threatened**: *\"If you don't pay by Friday, I'll cancel the order.\"*",
    "answer": "He threatened to cancel the order if we didn't pay by Friday.",
    "accept": [
     "He threatened to cancel the order if they didn't pay I didn't pay by Friday.",
     "He threatened to cancel the order if they didn't if I didn't pay by Friday."
    ],
    "explain": "`threaten` строится по схеме `threaten + to + V1`."
   },
   {
    "id": "b2-16-q09",
    "type": "listen",
    "tag": "reported speech",
    "options": [
     "Это разговорное упрощение",
     "Это научный факт / общая истина, которая всегда верна",
     "Глагол `explain` запрещает сдвиг времён",
     "Учитель сказал это сегодня"
    ],
    "answer": 1,
    "audio": "The teacher explained to us that sound travels faster in water than in air.",
    "prompt": "Почему глагол `travels` остался в Present Simple после прошедшего `explained`?",
    "explain": "Для общих и научных истин сдвиг времени назад не требуется."
   },
   {
    "id": "b2-16-q10",
    "type": "dialog",
    "tag": "reported speech",
    "options": [
     "accused me in",
     "blamed me of",
     "accused me of",
     "denied me of"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Katya",
      "en": "Why is Mark still mad at you?"
     },
     {
      "who": "Dima",
      "en": "He ___ taking credit for his slides, even though I put his name on the very first page!"
     },
     {
      "who": "Katya",
      "en": "Seriously? Just send him the recording of the meeting."
     }
    ],
    "explain": "Правильная модель обвинения — `accuse + object + of + V-ing`."
   }
  ],
  "summary": {
   "text": "Заменяй скучные `said/told` на точные **reporting verbs** и держи под рукой 5 паттернов (`to V1`, `obj + to V1`, `V-ing`, `prep + V-ing`, `obj + prep + V-ing`). Помни про главные исключения: `suggest/recommend` не берут `me to do`, а `explain` требует `to me`. Не сдвигай время, если вводящий глагол в настоящем, факт до сих пор актуален или перед тобой `would/could/might/should`.",
   "example": {
    "en": "She apologized for missing the deadline, denied ignoring our messages, and suggested that we meet tomorrow to finalize the deck.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "My momma always said, \"Life was like a box of chocolates. You never know what you're gonna get.\"",
     "src": "Форрест Гамп, «Форрест Гамп» (*Forrest Gump*, 1994)",
     "ru": "«Мама всегда говорила: «Жизнь была как коробка конфет. Никогда не знаешь, что тебе попадётся».»",
     "why": "`said` + `was` — сдвиг времени в пересказе. Но вторая часть (`You never know`) остаётся в Present Simple: это вечная истина, и носители часто не сдвигают такие фразы."
    }
   ],
   "dialogue": {
    "intro": "Лена пересказывает другу Игорю конфликтную встречу с заказчиком.",
    "lines": [
     {
      "who": "Igor",
      "en": "So, how did the call with the agency go? Did they finally approve the final cut?",
      "ru": "Ну что, как прошёл созвон с агентством? Они наконец утвердили финальный монтаж?"
     },
     {
      "who": "Lena",
      "en": "Not quite. At first, their creative director **accused us of ignoring** their brand colours.",
      "ru": "Не совсем. Сначала их креативный директор обвинил нас в том, что мы проигнорировали их фирменные цвета."
     },
     {
      "who": "Igor",
      "en": "Wait, what? You literally used the hex codes they sent!",
      "ru": "Погоди, что? Ты же буквально использовала те hex-коды, которые они прислали!"
     },
     {
      "who": "Lena",
      "en": "Exactly! I **reminded him to check** his own email from two weeks ago, and he immediately went quiet.",
      "ru": "Вот именно! Я напомнила ему проверить его же собственное письмо двухнедельной давности, и он сразу притих."
     },
     {
      "who": "Igor",
      "en": "Classic. Did he at least **apologize for wasting** half the meeting?",
      "ru": "Классика. Он хоть извинился за то, что потратил полвстречи впустую?"
     },
     {
      "who": "Lena",
      "en": "Sort of — he **blamed his intern for sending** us the outdated guide, though he **denied knowing** about the mix-up himself.",
      "ru": "Вроде того — он обвинил своего стажёра в том, что тот прислал нам устаревший гайд, хотя сам отрицал, что знал о путанице."
     },
     {
      "who": "Igor",
      "en": "Unbelievable. So what's the plan now?",
      "ru": "Невероятно. И какой теперь план?"
     },
     {
      "who": "Lena",
      "en": "Well, they **asked us to tweak** the intro titles, and I **refused to do** a full re-render for free.",
      "ru": "Ну, они попросили нас подправить вступительные титры, а я отказалась делать полный перерендер бесплатно."
     },
     {
      "who": "Igor",
      "en": "Good for you! What did they say to that?",
      "ru": "Молодец! И что они на это сказали?"
     },
     {
      "who": "Lena",
      "en": "Their producer stepped in, **thanked us for staying** patient, and **suggested adding** an extra day to the budget. She also **says** they **want** to book us for November's campaign, so it actually ended well!",
      "ru": "Вмешалась их продюсер, поблагодарила нас за терпение и предложила добавить дополнительный день в бюджет. А ещё она говорит, что они хотят забронировать нас на ноябрьскую кампанию, так что всё закончилось хорошо!"
     },
     {
      "who": "Igor",
      "en": "Nice! Honestly, I **warned you not to take** on rush edits without a strict revision clause — looks like it paid off.",
      "ru": "Круто! Честно, я предупреждал тебя не браться за срочный монтаж без жёсткого пункта о правках — похоже, это окупилось."
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ подруге о том, как неожиданно получилось попасть на стажировку.",
    "en": "\"Remember how I almost didn't apply for that design fellowship? My former tutor actually **persuaded me to send** my portfolio two hours before the deadline. During the interview, the panel **congratulated me on building** a real app from scratch, though one director **criticized me for overcomplicating** the onboarding flow. Instead of getting defensive, I **admitted making** that mistake early on and **explained to them** how I'd simplify it today. At the end, they **offered to cover** my relocation costs and **insisted on giving** me a full mentor. My flatmate **says** I still look shocked — honestly, I am!\"",
    "ru": "*Перевод:* «Помнишь, как я чуть не отказалась подаваться на ту дизайнерскую стипендию? Мой бывший преподаватель буквально уговорил меня отправить портфолио за два часа до дедлайна. На собеседовании комиссия поздравила меня с тем, что я собрала реальное приложение с нуля, хотя один директор раскритиковал меня за то, что я переусложнила онбординг. Вместо того чтобы защищаться, я признала, что допустила эту ошибку на старте, и объяснила им, как упростила бы всё сегодня. В конце они предложили покрыть расходы на переезд и настояли на том, чтобы дать мне полноценного ментора. Соседка говорит, у меня до сих пор шокированный вид — честно, так и есть!»"
   }
  }
 },
 {
  "id": "b2-17",
  "level": "B2",
  "title": "Relative clauses продвинуто: предлоги, reduced relatives, which для всей клаузы",
  "goal": "Строю сложные придаточные и сокращаю их",
  "match": [
   "relative clauses B2",
   "определительные придаточные продвинуто",
   "предлоги в relative clauses",
   "reduced relative clauses",
   "which для всего предложения",
   "to whom",
   "Relative clauses продвинуто: предлоги, reduced relatives, which для всей клаузы"
  ],
  "tags": [
   "relative clauses",
   "prepositions",
   "formal/informal"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На B1 ты освоил разницу между defining и non-defining relative clauses (*the friend who lives in Rome* vs *my brother, who lives in Rome*). На уровне B2 определительные придаточные выходят на новый уровень выразительности: ты учишься элегантно обращаться с **предлогами** (выбирая между живым разговором и деловым письмом), комментировать **целую ситуацию одним словом `which`**, сокращать громоздкие фразы до компактных **reduced relative clauses** и звучать как носитель в эссе и рабочих отчётах."
   },
   {
    "type": "h",
    "text": "1. Предлоги в Relative Clauses: разговорный vs формальный стиль"
   },
   {
    "type": "p",
    "text": "Когда глагол в придаточном требует предлога (*talk to, work on, depend on, apply for, look forward to*), у тебя есть **два совершенно правильных варианта** — выбор зависит только от регистра:"
   },
   {
    "type": "table",
    "head": [
     "Стиль",
     "Где стоит предлог?",
     "Какие союзные слова можно?",
     "Пример"
    ],
    "rows": [
     [
      "**Неформальный / разговорный** (90% живой речи)",
      "**В конце** придаточного",
      "`who`, `that`, `which` или **вообще опустить** (в defining)",
      "The colleague (who/that) I spoke to was super helpful. — *Коллега, с которым я говорил, очень помог.*"
     ],
     [
      "**Формальный / письменный** (эссе, юриспруденция, деловые письма)",
      "**Сразу перед** союзным словом",
      "**ТОЛЬКО `whom`** (люди) и **`which`** (предметы/явления)",
      "The colleague to whom I spoke was extremely helpful. — *Коллега, к которому я обратился, оказался крайне полезен.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Железный запрет:** после предлога **НИКОГДА** нельзя ставить `who` или `that`!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The client to who we emailed...* / ❌ *The project on that we work...*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The client to whom we emailed...* / ✅ *The project on which we work...*",
      "good": true,
      "audio": "b2-17-01.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ещё примеры пар «живая речь ↔ деловой стиль»:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The software we rely on crashed again.* ↔ *The software on which we rely has experienced an outage.*",
      "audio": "b2-17-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*That's the recruiter I sent my CV to.* ↔ *That is the recruiter to whom I submitted my application.*",
      "audio": "b2-17-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The reason why / for which they cancelled remains unclear.*",
      "ru": "Причина, по которой они всё отменили, остаётся неясной.",
      "audio": "b2-17-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Квантификаторы + `of whom / of which / of whose`"
   },
   {
    "type": "p",
    "text": "Очень красивый B2-инструмент для отчётов, презентаций и точных описаний (всегда через запятую — non-defining!):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "all / most / some / many / several / none / both / neither / half + of whom (люди) / of which",
      "note": "вещи",
      "audio": "b2-17-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We interviewed twelve candidates, three of whom had experience with DaVinci Resolve.",
      "ru": "Мы провели собеседования с двенадцатью кандидатами, трое из которых имели опыт в DaVinci Resolve.",
      "audio": "b2-17-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He owns four vintage cameras, none of which actually work properly.",
      "ru": "У него четыре винтажных фотоаппарата, ни один из которых толком не работает.",
      "audio": "b2-17-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The course includes thirty lessons, most of which take fifteen minutes.",
      "ru": "Курс включает тридцать уроков, большинство из которых занимают пятнадцать минут.",
      "audio": "b2-17-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Комментарий ко всему предложению: `, which …`"
   },
   {
    "type": "p",
    "text": "Когда нужно отреагировать **на всю предыдущую мысль целиком** («…, что меня ужасно обрадовало / …, что всё усложнило»), в английском работает **ТОЛЬКО запятая + `which`**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Основное предложение, which + глагол в ед. ч."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They moved the deadline forward by a week, which caught everyone off guard.",
      "ru": "Они сдвинули дедлайн на неделю раньше, что застало всех врасплох.",
      "audio": "b2-17-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She passed the driving test on her first try, which was a huge relief.",
      "ru": "Она сдала экзамен по вождению с первой попытки, что стало огромным облегчением.",
      "audio": "b2-17-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He didn't even read the contract before signing, which explains why he's panicking now.",
      "ru": "Он даже не прочитал договор перед подписью, что объясняет, почему он сейчас паникует.",
      "audio": "b2-17-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "4. Reduced Relative Clauses (сокращённые придаточные)"
   },
   {
    "type": "p",
    "text": "Если союзное слово (`who / which / that`) является **подлежащим**, а после него идёт `be + V-ing` (актив) или `be + V3` (пассив), носители просто выбрасывают `who/which/that + be`, чтобы речь стала быстрее и плотнее:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Актив (`V-ing`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The guy who is sitting in the corner is our sound engineer.* → The guy sitting in the corner is our sound engineer. — *Парень, сидящий в углу,",
      "ru": "наш звукорежиссёр.*",
      "audio": "b2-17-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Anyone who wishes to join should reply by noon.* → Anyone wishing to join should reply by noon.",
      "ru": "*Все, желающие присоединиться, должны ответить до полудня.* (Работает и для общих состояний/привычек!).",
      "audio": "b2-17-13.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Пассив (`V3`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The invoices that were sent yesterday contain an error.* → The invoices sent yesterday contain an error.",
      "ru": "Счета, отправленные вчера, содержат ошибку.",
      "audio": "b2-17-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Products which are made locally tend to cost more.* → Products made locally tend to cost more.",
      "ru": "Товары, произведённые локально, обычно стоят дороже.",
      "audio": "b2-17-15.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Когда сокращать НЕЛЬЗЯ:**"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Для **однократного завершённого действия в прошлом в активе**:"
    ]
   },
   {
    "type": "p",
    "text": "❌ *The person calling me yesterday was my boss.* → ✅ *The person who called me yesterday was my boss.*"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Если союзное слово — **не подлежащее, а дополнение**:"
    ]
   },
   {
    "type": "p",
    "text": "*The book (that) I read* — тут уже нечего сокращать до причастия."
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Главная ошибка русскоязычных — `what` вместо `, which`!**"
    ]
   },
   {
    "type": "p",
    "text": "Русское «Он опоздал, **что** меня разозлило» намертво приклеивает слово `what`: *He was late, what made me angry* ❌. Запомни навсегда: **`what` = «то, что»** (*I know what made him angry*), а после запятой для отсылки ко всей фразе ставится **ТОЛЬКО `, which`** (*He was late, which made me angry* ✅)."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`most of them` вместо `most of which / whom` через запятую:**",
      "audio": "b2-17-16.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "❌ *I bought five shirts, most of them didn't fit.* (Запятая не может склеивать два полных независимых предложения — это comma splice!). Либо ставь точку (`...five shirts. Most of them...`), либо относительное местоимение: *I bought five shirts, most of which didn't fit* ✅."
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Задвоение местоимения:** русское «человек, с которым я говорил о нём» иногда вылезает в *the client to whom I spoke to* ❌ (предлог продублирован дважды!). Предлог ставится **один раз** — либо в начале, либо в конце."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "В разговорной речи слово **`whom`** почти вымерло — даже образованные носители в живом диалоге скажут *The person I was talking to*, а не *The person to whom I was talking*. Но если предлог всё-таки вынесен вперёд (например, в деловом письме, мотивационном эссе или на экзамене B2/C1), `whom` **обязателен**: *To whom it may concern*, *the manager with whom I worked*."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He cancelled at the last minute, what ruined our plans",
      "good": "**He cancelled at the last minute, which ruined our plans.**",
      "why": "Для ссылки на всё предыдущее предложение ставится **`, which`**, никогда `what` и никогда `that`."
     },
     {
      "bad": "The manager to who I sent the report is on leave",
      "good": "**The manager to whom I sent the report is on leave.** *(или разг.: **The manager (who) I sent the report to...**)*",
      "why": "Сразу после предлога допустимо только `whom` (не `who`)."
     },
     {
      "bad": "That's the policy about that I wanted to ask",
      "good": "**That's the policy about which I wanted to ask.** *(или разг.: **That's the policy (that) I wanted to ask about.**)*",
      "why": "`That` никогда не ставится после предлога."
     },
     {
      "bad": "She wrote ten drafts, all of them were rejected",
      "good": "**She wrote ten drafts, all of which were rejected.**",
      "why": "После запятой в одном предложении нужно относительное местоимение (`all of which`), а не `all of them`."
     },
     {
      "bad": "The emails sending yesterday never arrived",
      "good": "**The emails sent yesterday never arrived.**",
      "why": "Письма не отправляли сами себя (пассив → сокращаем до `V3`, а не `V-ing`)."
     },
     {
      "bad": "The client to whom I spoke to agreed to the price",
      "good": "**The client to whom I spoke agreed to the price.**",
      "why": "Не дублируй предлог `to` одновременно в начале и в конце придаточного."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-17-q01",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "К слову `it` (документ)",
     "К слову `half`",
     "Ко всей предыдущей ситуации целиком (тому, что они не прочитали половину документа)",
     "К команде"
    ],
    "answer": 2,
    "prompt": "В реплике из **Диалога** (*\"they clearly hadn't read half of it, which drove our whole team crazy\"*) к чему относится слово `which`?",
    "explain": "Запятая + `which` (sentential relative clause) комментирует всю предшествующую клаузу целиком."
   },
   {
    "id": "b2-17-q02",
    "type": "choice",
    "tag": "relative clauses",
    "options": [
     "The committee to who we presented the data approved it",
     "The committee to that we presented the data approved it",
     "The committee to whom we presented the data approved it",
     "The committee to whom we presented the data to approved it"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически безупречный **формальный** вариант предложения:",
    "explain": "В формальном стиле предлог ставится перед `whom` (для людей) и не дублируется в конце."
   },
   {
    "id": "b2-17-q03",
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
    "text": "The marathon was postponed due to a storm, ___ disappointed thousands of runners.",
    "explain": "Для комментария ко всему предыдущему предложению используется только `, which`."
   },
   {
    "id": "b2-17-q04",
    "type": "fill",
    "tag": "relative clauses",
    "options": [
     "of them",
     "of which",
     "of whom",
     "of that"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "She applied to six universities, four ___ offered her a scholarship.",
    "explain": "Университеты — организации/не люди, поэтому используется `of which` (а `of them` создало бы ошибку склейки предложений)."
   },
   {
    "id": "b2-17-q05",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери фразу («Документы, подписанные директором, хранятся в сейфе» — сокращённое придаточное)",
    "tiles": [
     "The documents",
     "signed",
     "by",
     "the director",
     "are kept",
     "in the safe.",
     "signing",
     "were"
    ],
    "extra": 2,
    "answer": "The documents signed by the director are kept in the safe.",
    "explain": "Пассивное reduced relative clause сокращается до третьей формы `V3` (`signed`)."
   },
   {
    "id": "b2-17-q06",
    "type": "build",
    "tag": "relative clauses",
    "prompt": "Собери фразу («Он упомянул трёх соавторов, ни одного из которых я не знал»)",
    "tiles": [
     "He",
     "mentioned",
     "three",
     "co-authors,",
     "none",
     "of",
     "whom",
     "I knew.",
     "which",
     "them"
    ],
    "extra": 2,
    "answer": "He mentioned three co-authors, none of whom I knew.",
    "explain": "Для людей после предлога `of` в non-defining clause нужно `whom`."
   },
   {
    "id": "b2-17-q07",
    "type": "fix",
    "tag": "relative clauses",
    "prompt": "Найди ошибку",
    "text": "Anyone wanted to join the workshop must register by Friday.",
    "answer": 1,
    "fixed": "Anyone wanting / wishing to join the workshop must register by Friday.",
    "explain": "Активное значение («желающий присоединиться») в reduced relative clause требует `V-ing`, а не `V3`."
   },
   {
    "id": "b2-17-q08",
    "type": "type",
    "tag": "relative clauses",
    "prompt": "Сократи придаточное (убери лишние слова): *\"The train which is arriving on platform four goes to Bristol.\"*",
    "answer": "The train arriving on platform four goes to Bristol.",
    "accept": [],
    "explain": "Активное длительное придаточное сокращается до `V-ing` путём удаления `which is`."
   },
   {
    "id": "b2-17-q09",
    "type": "listen",
    "tag": "relative clauses",
    "options": [
     "Официальный стиль, предложение с ошибкой",
     "Естественный разговорный стиль: предлог `from` ушёл в конец, а `that/which` опущено",
     "Сокращённое пассивное придаточное",
     "Вопрос с предлогом"
    ],
    "answer": 1,
    "audio": "The café we usually work from is closed for renovations this week.",
    "prompt": "Какой это стиль и куда пропало союзное слово?",
    "explain": "В неформальной речи в defining relative clause союзное слово-дополнение опускают, а предлог оставляют в конце."
   },
   {
    "id": "b2-17-q10",
    "type": "dialog",
    "tag": "relative clauses",
    "options": [
     "of whom",
     "of which",
     "of them",
     "of what"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "How was the photography exhibition?"
     },
     {
      "who": "Irina",
      "en": "Amazing! There were fifty prints on display, most ___ were shot on 35mm film."
     },
     {
      "who": "Max",
      "en": "I definitely need to go before it closes."
     }
    ],
    "explain": "`prints` (отпечатки) — неодушевлённые объекты, в едином предложении после запятой нужно `most of which`."
   }
  ],
  "summary": {
   "text": "В разговоре оставляй предлог в конце (`the tool we rely on`), а в официальном стиле выноси его строго перед **`whom`** или **`which`** (никогда перед `who/that`!). Комментируя всю предыдущую мысль целиком, ставь только **`, which`** (не `what`!), а длинные придаточные смело сжимай в **`V-ing`** (актив) или **`V3`** (пассив).",
   "example": {
    "en": "We tested five microphones, two of which were made in Germany, which completely solved our background noise problem.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "…that cause for which they gave the last full measure of devotion…",
     "src": "Авраам Линкольн, Геттисбергская речь (19 ноября 1863)",
     "ru": "«…то дело, за которое они отдали последнюю меру преданности…»",
     "why": "`for which` — предлог перед относительным местоимением: формальный регистр (разговорный вариант — *the cause which they gave everything **for***)."
    }
   ],
   "dialogue": {
    "intro": "Оля и Сэм обсуждают неудачный найм подрядчика для сайта.",
    "lines": [
     {
      "who": "Sam",
      "en": "So, how's the website redesign going? Any luck with that agency **you were talking to** last week?",
      "ru": "Ну что, как идёт редизайн сайта? Есть подвижки с тем агентством, с которым ты общалась на прошлой неделе?"
     },
     {
      "who": "Olya",
      "en": "Don't even ask. They sent over three design concepts, **none of which** matched our brief!",
      "ru": "Даже не спрашивай. Они прислали три дизайн-концепта, ни один из которых не соответствовал нашему брифу!"
     },
     {
      "who": "Sam",
      "en": "Seriously? Didn't you send them a detailed document?",
      "ru": "Серьёзно? Ты разве не отправляла им подробный документ?"
     },
     {
      "who": "Olya",
      "en": "Of course I did — they clearly hadn't read half of it, **which drove** our whole team crazy.",
      "ru": "Конечно отправляла — они явно и половины не прочитали, что свело с ума всю нашу команду."
     },
     {
      "who": "Sam",
      "en": "Ugh, what a waste of time. What about the freelancers **recommended** by your friend Kate?",
      "ru": "Фу, какая трата времени. А что насчёт фрилансеров, которых порекомендовала твоя подруга Катя?"
     },
     {
      "who": "Olya",
      "en": "Way better! We interviewed four designers, **two of whom** have built language apps before.",
      "ru": "Намного лучше! Мы прособеседовали четырёх дизайнеров, двое из которых раньше уже делали языковые приложения."
     },
     {
      "who": "Sam",
      "en": "Awesome! Who's the top pick?",
      "ru": "Круто! Кто фаворит?"
     },
     {
      "who": "Olya",
      "en": "A guy **living** in Porto right now — actually, he's the one **whose** portfolio we loved most. The only catch is he's booked until the fifteenth, **which means** we'd push the beta launch back by a week.",
      "ru": "Парень, живущий сейчас в Порту — собственно, это тот самый, чьё портфолио нам понравилось больше всего. Единственный нюанс — он занят до пятнадцатого, что значит, нам придётся сдвинуть бета-запуск на неделю."
     },
     {
      "who": "Sam",
      "en": "Honestly, one extra week for someone **you can actually rely on** is a bargain.",
      "ru": "Честно, одна лишняя неделя ради человека, на которого реально можно положиться, — это подарок."
     },
     {
      "who": "Olya",
      "en": "Totally agree. I'm sending him the formal contract today — the terms **on which** we agreed are super fair.",
      "ru": "Полностью согласна. Отправляю ему сегодня официальный договор — условия, о которых мы договорились, очень справедливые."
     }
    ]
   },
   "monologue": {
    "intro": "Отзыв о переезде на новую квартиру в голосовом сообщении.",
    "en": "\"Okay, quick update on the new place! We finally moved into the flat **built** back in the 1930s, right near the botanical garden. The building has only six apartments, **most of which** have huge south-facing windows — **which means** I barely need artificial light during the day. The landlord, **with whom** I signed the lease on Monday, even left us a giant oak bookshelf **made** by his grandfather. There's a little bakery **sitting** right on the corner **that** smells unreal at 7 a.m., **which is** definitely bad news for my diet. Still, finding a quiet place **you feel completely at home in** was worth every bit of stress.\"",
    "ru": "*Перевод:* «Так, быстрый апдейт по новому жилью! Мы наконец въехали в квартиру, построенную ещё в 1930-х, прямо у ботанического сада. В доме всего шесть квартир, в большинстве из которых огромные окна на юг — что означает, мне днём почти не нужен искусственный свет. Хозяин, с которым я подписал договор в понедельник, даже оставил нам огромный дубовый стеллаж, сделанный его дедом. Прямо на углу примостилась маленькая пекарня, которая нереально пахнет в семь утра, что однозначно плохие новости для моей диеты. Но всё равно найти тихое место, в котором чувствуешь себя абсолютно как дома, стоило всех потраченных нервов»."
   }
  }
 },
 {
  "id": "b2-18",
  "level": "B2",
  "title": "Participle clauses: Having finished…, Feeling tired…, Built in 1900…",
  "goal": "Сжимаю фразы причастиями: Having finished…",
  "match": [
   "participle clauses",
   "причастные и деепричастные обороты",
   "Having finished",
   "Feeling tired",
   "Built in 1900",
   "причастные конструкции",
   "Participle clauses: Having finished…, Feeling tired…, Built in 1900…"
  ],
  "tags": [
   "participle clauses",
   "linking words",
   "writing",
   "style"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Посмотри на два варианта одной и той же истории:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Because I felt exhausted, I closed my laptop. After I had finished the edit, I went straight to bed.* (Уровень B1: правильно, но рублено и тяжеловато).",
      "audio": "b2-18-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Feeling exhausted, I closed my laptop. Having finished the edit, I went straight to bed.* (Уровень B2: гладко, плотно, как в хорошей статье, книге или выверенной речи).",
      "audio": "b2-18-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Participle clauses** — это английский аналог русских причастных и деепричастных оборотов («Чувствуя усталость…», «Закончив монтаж…», «Построенный в 1900 году…»). Они позволяют сжать два предложения в одно, показав **причину, время, условие или результат** без лишних союзов *because / when / after / if*. Это один из самых быстрых способов поднять оценку за Writing (эссе, отчёты, рецензии) на B2 First и IELTS!"
   },
   {
    "type": "h",
    "text": "Три главных типа Participle Clauses"
   },
   {
    "type": "table",
    "head": [
     "Тип причастия",
     "Формула",
     "Залог и время",
     "Что выражает",
     "Пример"
    ],
    "rows": [
     [
      "**Present Participle**",
      "V-ing",
      "**Актив** · одновременно с главным действием или причина",
      "Когда / Потому что / И при этом",
      "Feeling nervous, she took a deep breath. — *Нервничая, она глубоко вздохнула.*"
     ],
     [
      "**Past Participle**",
      "V3",
      "**Пассив** · фон, причина или условие",
      "Будучи сделанным / Если сделать",
      "Built in 1900, the bridge still carries daily traffic. — *Построенный в 1900 году, мост до сих пор выдерживает ежедневный поток.*"
     ],
     [
      "**Perfect Participle**",
      "Having + V3 *(актив)* · Having been + V3 *(пассив)*",
      "**Строго ДО** главного действия",
      "После того как сделал / Будучи уже сделанным",
      "Having checked the numbers twice, he hit send. — *Дважды проверив цифры, он нажал «отправить».*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Как выглядят все 4 оттенка смысла на живых примерах"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. Причина (вместо `because / since`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Not knowing anyone at the conference, I spent the break checking emails.",
      "ru": "Никого не зная на конференции, я провёл перерыв в почте.",
      "audio": "b2-18-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Exhausted by the twelve-hour flight, we skipped dinner and crashed immediately.",
      "ru": "Измотанные двенадцатичасовым перелётом, мы пропустили ужин и сразу отрубились.",
      "audio": "b2-18-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Having lived in Tokyo for five years, she understands the work culture inside out.",
      "ru": "Прожив в Токио пять лет, она изнутри понимает местную рабочую культуру.",
      "audio": "b2-18-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. Последовательность и одновременность (вместо `when / while / after`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Walking along the canal, we stumbled upon a tiny vinyl shop.",
      "ru": "Гуляя вдоль канала, мы наткнулись на крошечный магазин винила.",
      "audio": "b2-18-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Having been warned about the steep climb, they packed light backpacks.",
      "ru": "Будучи заранее предупреждёнными о крутом подъёме, они взяли лёгкие рюкзаки.",
      "audio": "b2-18-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He sat on the balcony, listening to rain hit the roof.",
      "ru": "Он сидел на балконе, слушая, как дождь стучит по крыше.",
      "audio": "b2-18-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. Условие (вместо `if` — часто с пассивным `V3`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Used correctly, this lens produces razor-sharp portraits.",
      "ru": "При правильном использовании (= Если использовать его правильно) этот объектив даёт бритвенно резкие портреты.",
      "audio": "b2-18-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Kept in a cool place, the sauce stays fresh for two weeks.",
      "ru": "Если хранить его в прохладном месте, соус остаётся свежим две недели.",
      "audio": "b2-18-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "4. Предлоги и союзы перед причастием (`on / before / after / while / once / when`):"
   },
   {
    "type": "p",
    "text": "Чтобы сделать связь по времени ещё яснее, перед `V-ing` или `V3` часто оставляют короткое слово:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "On hearing the news, the entire studio erupted into cheers.",
      "ru": "Услышав (= сразу как услышала) новость, вся студия взорвалась аплодисментами.",
      "audio": "b2-18-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Before signing any contract, read the cancellation terms carefully.",
      "ru": "Прежде чем подписывать любой договор, внимательно читай условия отмены.",
      "audio": "b2-18-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Once opened, the bottle should be refrigerated.",
      "ru": "После вскрытия (= будучи однажды открытой) бутылку нужно хранить в холодильнике.",
      "audio": "b2-18-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Отрицание в Participle Clauses"
   },
   {
    "type": "p",
    "text": "Слово **`Not`** ставится **в самое начало** оборота:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Not wanting to wake the baby, he whispered from the doorway.",
      "ru": "Не желая будить ребёнка, он прошептал с порога.",
      "audio": "b2-18-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Not having slept a wink, I wasn't in the mood for small talk.",
      "ru": "Не сомкнув глаз, я был не в настроении для светских бесед.",
      "audio": "b2-18-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "⚡ Золотое правило №1: ОДНО подлежащее! (Остерегайся «висячих причастий»)"
   },
   {
    "type": "p",
    "text": "В английском (точно так же, как в знаменитой русской шутке Чехова «Подъезжая к станции, у меня слетела шляпа») **действие в причастном обороте ОБЯЗАТЕЛЬНО относится к подлежащему главного предложения!**"
   },
   {
    "type": "p",
    "text": "Посмотри, какие комичные ошибки получаются, если нарушить это правило:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Walking through the forest, a deer suddenly jumped out.*",
      "note": "= Олень прогуливался по лесу и сам выскочил?!",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Walking through the forest, we suddenly saw a deer jump out.*",
      "good": true,
      "audio": "b2-18-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Having cooked dinner, the doorbell rang.*",
      "note": "= Дверной звонок приготовил ужин?!",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Having cooked dinner, she heard the doorbell ring.*",
      "good": true,
      "audio": "b2-18-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Driven at high speed, the driver lost control.*",
      "note": "= Водителя вели на высокой скорости?!",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Driven at high speed, the car became hard to control.*",
      "good": true,
      "audio": "b2-18-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Путаница `V-ing` и `Having + V3`:** если два действия **моментально сменяют друг друга** (*Opening the envelope, she pulled out the letter*), допустим простой `V-ing`. Но если первое действие **длилось и явно завершилось раньше** второго (*Having saved money for three years, he bought a studio*), нужен именно **Perfect Participle (`Having + V3`)**, а не *Saving money for three years, he bought...* ❌."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не путай `V3` (пассив) и `V-ing` (актив):** русское «Построенный в 1900 году» — это пассивное причастие, поэтому **`Built in 1900`**, а не *Building in 1900* ❌ (это означало бы «Строя что-то в 1900 году…»)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Место `not`:** нельзя говорить *Having not finished* ❌ (в современном стандарте) — ставь `Not` строго на первое место: **`Not having finished`** ✅."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "Сложные причастные обороты вроде `Having been informed...` или `Seen from this angle...` — это преимущественно **письменный, публицистический и презентационный стиль** (эссе, статьи, блоги, выступления на конференциях). В непринуждённом разговоре за ужином носители чаще скажут *After I finished...* или *Because I didn't know...* Но короткие обороты (*Feeling lazy, I ordered pizza*; *Honestly speaking...*; *Strictly speaking...*; *Considering the price...*) звучат в живой речи постоянно!"
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Driving home late at night, a fox ran across the road",
      "good": "**Driving home late at night, I saw a fox run across the road.**",
      "why": "Подлежащие должны совпадать, иначе получается, что машину вела лиса!"
     },
     {
      "bad": "Building in 1920, the cinema is now a cultural landmark",
      "good": "**Built in 1920, the cinema is now a cultural landmark.**",
      "why": "Кинотеатр был *построен* (пассив → `V3`), а не строил сам."
     },
     {
      "bad": "Having not received a reply, she decided to call directly",
      "good": "**Not having received a reply, she decided to call directly.**",
      "why": "Отрицание `Not` ставится строго перед `having`."
     },
     {
      "bad": "Finishing his degree in 2022, he immediately moved to Seoul",
      "good": "**Having finished his degree in 2022, he immediately moved to Seoul.**",
      "why": "Когда первое действие длилось и явно завершилось *до* второго, нужен Perfect Participle (`Having + V3`)."
     },
     {
      "bad": "Seen the price tag, he put the jacket straight back on the rack",
      "good": "**Seeing / On seeing the price tag, he put the jacket straight back on the rack.**",
      "why": "Он *сам* увидел ценник (актив → `V-ing`), а не его увидели."
     },
     {
      "bad": "Exhausting after the hike, we fell asleep on the bus",
      "good": "**Exhausted after the hike, we fell asleep on the bus.**",
      "why": "`Exhausted` (пассивное причастие = «вымотанные»); `exhausting` значило бы «изматывающие других»."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-18-q01",
    "type": "choice",
    "tag": "participle clauses",
    "options": [
     "Потому что `give` — неправильный глагол",
     "Потому что значение пассивное: ему *дали* кусок дуба (он не отдавал его сам)",
     "Потому что действие произойдёт в будущем",
     "Потому что после `Given` всегда идёт `I`"
    ],
    "answer": 1,
    "prompt": "В реплике из **Монолога** (*\"Given a block of raw oak and a hand plane, I had no idea...\"*) почему стоит именно `Given`, а не `Giving`?",
    "explain": "Пассивное причастие `V3` показывает, что действие было направлено на подлежащее."
   },
   {
    "id": "b2-18-q02",
    "type": "choice",
    "tag": "participle clauses",
    "options": [
     "Walking down the stairs, her phone slipped out of her pocket",
     "Having washed the dishes, the kitchen looked spotless",
     "Feeling dizzy, Mark sat down on the nearest bench",
     "Baked for forty minutes, she pulled the pie out of the oven"
    ],
    "answer": 2,
    "prompt": "В каком предложении **НЕТ** ошибки «висячего причастия» (подлежащие совпадают)?",
    "explain": "В варианте `c` именно Марк чувствовал головокружение и именно он сел; в остальных подлежащее главного предложения не совершало действие причастия."
   },
   {
    "id": "b2-18-q03",
    "type": "fill",
    "tag": "participle clauses",
    "options": [
     "Spending",
     "Spent",
     "Having spent",
     "Having been spent"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ all her savings on the trip, she decided to take on extra freelance projects.",
    "explain": "Трата сбережений завершилась строго *до* решения взять дополнительные проекты (активный Perfect Participle)."
   },
   {
    "id": "b2-18-q04",
    "type": "fill",
    "tag": "participle clauses",
    "options": [
     "Seeing",
     "Seen",
     "Having seen",
     "To see"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ from the hilltop, the entire bay looks like a postcard.",
    "explain": "Залив *виден* сверху (пассивное значение → `V3`)."
   },
   {
    "id": "b2-18-q05",
    "type": "build",
    "tag": "participle clauses",
    "prompt": "Собери фразу («Не желая показаться грубым, он вежливо улыбнулся»)",
    "tiles": [
     "Not",
     "wanting",
     "to",
     "seem",
     "rude,",
     "he",
     "smiled",
     "politely.",
     "Wanted",
     "Don't"
    ],
    "extra": 2,
    "answer": "Not wanting to seem rude, he smiled politely.",
    "explain": "Отрицание `Not` ставится прямо перед активным причастием `wanting`."
   },
   {
    "id": "b2-18-q06",
    "type": "build",
    "tag": "participle clauses",
    "prompt": "Собери фразу («Будучи дважды предупреждённой, команда наконец обновила сервер»)",
    "tiles": [
     "Having",
     "been",
     "warned",
     "twice,",
     "the team",
     "finally",
     "updated",
     "the server.",
     "warning",
     "was"
    ],
    "extra": 2,
    "answer": "Having been warned twice, the team finally updated the server.",
    "explain": "Завершённое предшествующее пассивное действие передаётся через `Having been + V3`."
   },
   {
    "id": "b2-18-q07",
    "type": "type",
    "tag": "participle clauses",
    "prompt": "Исправь предложение: «Waiting for the bus in the rain, my shoes got completely soaked.»",
    "answer": "Waiting for the bus in the rain, I got my shoes completely soaked.",
    "accept": [],
    "explain": "Туфли не могут ждать автобус сами — подлежащее главного предложения должно совпадать с тем, кто ждал.",
    "wasFix": true
   },
   {
    "id": "b2-18-q08",
    "type": "type",
    "tag": "participle clauses",
    "prompt": "Объедини два предложения с помощью **Perfect Participle (`Having + V3`)**: *\"She packed her suitcase. Then she called a taxi.\"*",
    "answer": "Having packed her suitcase, she called a taxi.",
    "accept": [],
    "explain": "Первое завершённое действие в активе сворачивается в `Having + V3`."
   },
   {
    "id": "b2-18-q09",
    "type": "listen",
    "tag": "participle clauses",
    "options": [
     "Как только гарантия сама что-то активирует",
     "Как только гарантия будет активирована (условие/время в пассиве)",
     "Активировав гарантию в прошлом году",
     "Несмотря на активацию"
    ],
    "answer": 1,
    "audio": "Once activated, the warranty covers accidental damage for two full years.",
    "prompt": "Как расшифровывается начало фразы `Once activated`?",
    "explain": "`Once + V3` — это сжатая пассивная клауза (`Once it is activated`)."
   },
   {
    "id": "b2-18-q10",
    "type": "dialog",
    "tag": "participle clauses",
    "options": [
     "Trying",
     "Tried",
     "Having been tried",
     "Not tried"
    ],
    "answer": 0,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Tanya",
      "en": "Why did you switch off your notifications?"
     },
     {
      "who": "Oleg",
      "en": "___ to finish this chapter before lunch, I didn't want any distractions."
     },
     {
      "who": "Tanya",
      "en": "Fair enough, I'll leave you to it!"
     }
    ],
    "explain": "Одновременная активная причина («пытаясь закончить…») передаётся через Present Participle `Trying`."
   }
  ],
  "summary": {
   "text": "Используй **Participle Clauses**, чтобы убирать лишние союзы и делать речь плотнее: V-ing — активный одновременный процесс/причина, V3 — пассивный фон/условие, Having + V3 — действие строго ДО главного. Главное правило: подлежащее в обеих частях предложения обязано совпадать, а `Not` всегда идёт в самое начало.",
   "example": {
    "en": "Having finished the presentation early, and feeling relieved, she stepped outside to enjoy the sun.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.",
     "src": "Авраам Линкольн, Геттисбергская речь (19 ноября 1863)",
     "ru": "«Восемьдесят семь лет назад наши отцы основали на этом континенте новую нацию, зачатую в свободе и посвящённую утверждению, что все люди созданы равными.»",
     "why": "`conceived in Liberty` и `dedicated to…` — причастные обороты вместо `which was conceived… and which was dedicated…`."
    }
   ],
   "dialogue": {
    "intro": "Дима и Клэр обсуждают статью Клэр для городского журнала и заодно делятся новостями.",
    "lines": [
     {
      "who": "Dima",
      "en": "Hey, I just read your draft on the old railway station — it reads so smoothly!",
      "ru": "Привет, только что прочитал твой черновик про старый вокзал — читается так легко и гладко!"
     },
     {
      "who": "Claire",
      "en": "Thanks! **Having spent** two weeks digging through city archives, I was worried it might sound too dry.",
      "ru": "Спасибо! Проведя две недели в городских архивах, я переживала, что текст получится слишком сухим."
     },
     {
      "who": "Dima",
      "en": "Not at all. I especially loved the opening line: \"**Built** in 1894, the station survived two floods and a fire.\" Instant hook.",
      "ru": "Вообще нет. Мне особенно понравилась первая строчка: «Построенный в 1894 году, вокзал пережил два наводнения и пожар». Мгновенно цепляет."
     },
     {
      "who": "Claire",
      "en": "Nice! Actually, **not knowing** how to wrap up the ending, I almost cut the whole last paragraph.",
      "ru": "Круто! Вообще, не зная, как красиво закрыть финал, я чуть не вырезала весь последний абзац."
     },
     {
      "who": "Dima",
      "en": "Glad you kept it. **Looking** at the photos you added, you can really feel how much the neighbourhood has changed.",
      "ru": "Рад, что ты его оставила. Глядя на фотографии, которые ты добавила, реально чувствуешь, как сильно изменился район."
     },
     {
      "who": "Claire",
      "en": "Totally. By the way, **speaking** of deadlines, did you finish your video edit for the café?",
      "ru": "Точно. Кстати, раз уж заговорили о дедлайнах, ты закончил монтаж ролика для кофейни?"
     },
     {
      "who": "Dima",
      "en": "Finally! **Having exported** the master file at 1 a.m., I collapsed straight onto the sofa.",
      "ru": "Наконец-то! Выгрузив мастер-файл в час ночи, я рухнул прямо на диван."
     },
     {
      "who": "Claire",
      "en": "Ouch. **Feeling** human again today, at least?",
      "ru": "Ой. Сегодня хоть снова чувствуешь себя человеком?"
     },
     {
      "who": "Dima",
      "en": "Mostly — though **not having slept** properly all week, I'm running on pure espresso right now.",
      "ru": "Почти — хотя, не высыпаясь толком всю неделю, я сейчас держусь на чистом эспрессо."
     },
     {
      "who": "Claire",
      "en": "Well, **once published**, this piece is my treat — let's celebrate with ramen on Friday!",
      "ru": "Ну что ж, как только материал опубликуют, я угощаю — давай отметим раменом в пятницу!"
     }
    ]
   },
   "monologue": {
    "intro": "Выступление на локальном митапе о том, как появилось хобби — столярное дело.",
    "en": "\"**Working** in front of two monitors ten hours a day, I started feeling completely disconnected from the physical world. **Having watched** dozens of woodworking videos late at night, I finally signed up for a weekend workshop. **Given** a block of raw oak and a hand plane, I had no idea what I was doing at first — my first shelf looked hilariously crooked. **Not wanting** to give up, I rented a tiny corner in a shared studio and kept practising. **Made** entirely with simple hand tools, my latest wall shelf actually holds twenty kilos without wobbling. **Looking** back now, picking up a physical craft was the best thing I ever did for my focus.\"",
    "ru": "*Перевод:* «Работая перед двумя мониторами по десять часов в день, я начал чувствовать себя полностью оторванным от физического мира. Пересмотрев десятки роликов по столярному делу по ночам, я наконец записался на мастер-класс выходного дня. Получив в руки кусок необработанного дуба и ручной рубанок, я сначала вообще не понимал, что делаю — моя первая полка вышла уморительно кривой. Не желая сдаваться, я снял крошечный уголок в общей мастерской и продолжил тренироваться. Сделанная полностью простыми ручными инструментами, моя последняя настенная полка реально держит двадцать килограммов и не шатается. Оглядываясь назад, могу сказать: освоить физическое ремесло было лучшим решением для моей концентрации»."
   }
  }
 },
 {
  "id": "b2-19",
  "level": "B2",
  "title": "Инверсия для эмфазы: Never have I…, Not only… but also, Hardly… when, No sooner… than, Only when",
  "goal": "Усиливаю инверсией: Never have I…, Not only…",
  "match": [
   "инверсия",
   "inversion",
   "Never have I",
   "Not only but also",
   "Hardly when",
   "No sooner than",
   "Only when",
   "эмфатическая инверсия",
   "Инверсия для эмфазы: Never have I…, Not only… but also, Hardly… when, No sooner… than, Only when"
  ],
  "tags": [
   "inversion",
   "word order",
   "emphasis",
   "style"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В русском языке ты можешь переставить слова как угодно, чтобы ударить по эмоциям: «Никогда в жизни я такого не видел!» или «Едва я закрыл ноутбук, как позвонил клиент». В английском порядок слов жёсткий — просто так переставить их нельзя. Но когда нужно **включить прожектор**, сделать речь драматичной, убедительной или блеснуть в эссе, презентации, сторителлинге или отзыве, англичане и американцы используют **эмфатическую инверсию**. С ней фраза звучит не как сухой отчёт, а как сильное выступление."
   },
   {
    "type": "h",
    "text": "Как это устроено (механика за 30 секунд)"
   },
   {
    "type": "p",
    "text": "Если ты выносишь **отрицательное или ограничивающее наречие** (*Never, Rarely, Little, Not only, Hardly, No sooner, Only when...*) в **самое начало** предложения, порядок слов после него меняется на **вопросительный** — при этом знак вопроса НЕ ставится!"
   },
   {
    "type": "p",
    "text": "Ключевая формула:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Отрицательное / ограничивающее слово + вспомогательный / модальный глагол + подлежащее + основной глагол**"
    ]
   },
   {
    "type": "p",
    "text": "Посмотри, как работает «переворот»:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I have never seen such a clean edit.* → Never have I seen such a clean edit!",
      "ru": "Никогда ещё я не видел настолько чистого монтажа!",
      "audio": "b2-19-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*She rarely misses a deadline.* → Rarely does she miss a deadline. — *Крайне редко она срывает дедлайны.* (В Present/Past Simple нет готового вспомогательного глагола",
      "ru": "значит, достаём `do / does / did`, а основной глагол возвращаем в `V1`!).",
      "audio": "b2-19-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*He didn't realize how expensive it was.* → Little did he realize how expensive it was.",
      "ru": "Он тогда и понятия не имел, насколько это дорого.",
      "audio": "b2-19-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Таблица всех базовых форм инверсии уровня B2"
   },
   {
    "type": "table",
    "head": [
     "Триггер в начале",
     "С чем идёт в паре",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "**Never (before)**",
      "—",
      "Никогда (прежде)",
      "Never before had we faced such a tight schedule. — *Никогда прежде мы не сталкивались с таким плотным графиком.*"
     ],
     [
      "**Rarely / Seldom**",
      "—",
      "Редко / крайне редко",
      "Seldom do you find a quiet café right in the city centre. — *Редко найдёшь тихое кафе прямо в центре города.*"
     ],
     [
      "**Little**",
      "обычно с `know / realize / suspect / imagine`",
      "И не подозревал / мало кто знал",
      "Little did I know that this side project would pay my rent. — *Я и не подозревал, что этот пет-проект будет оплачивать мне аренду.*"
     ],
     [
      "**Not only**",
      "**… but (also)**",
      "Не только…, но и…",
      "Not only did he fix the bug, but he also rewrote the guide. — *Он не только исправил баг, но и переписал инструкцию.*"
     ],
     [
      "**Hardly / Scarcely**",
      "**… when**",
      "Едва…, как…",
      "Hardly had I stepped inside when the downpour started. — *Едва я переступил порог, как хлынул ливень.*"
     ],
     [
      "**No sooner**",
      "**… than**",
      "Не успел…, как…",
      "No sooner had we launched the site than the server crashed. — *Не успели мы запустить сайт, как сервер лёг.*"
     ],
     [
      "**Only when / Only after / Only by / Not until**",
      "инверсия во **ВТОРОЙ** части!",
      "Только когда / после / благодаря / не раньше чем",
      "Only when I checked the receipt did I notice the mistake. — *Только проверив чек, я заметил ошибку.*"
     ],
     [
      "**Under no circumstances / At no time**",
      "—",
      "Ни при каких обстоятельствах / ни в какой момент",
      "Under no circumstances should you share your login details. — *Ни при каких обстоятельствах нельзя делиться данными для входа.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Главная тонкость: «отложенная инверсия» (`Only when / Only after / Not until`)"
   },
   {
    "type": "p",
    "text": "Здесь спотыкаются 80% учеников на экзаменах B2/C1! После `Only when`, `Only after`, `Only if` и `Not until` идёт целое придаточное времени/условия. **Внутри самого придаточного порядок слов ОБЫЧНЫЙ, а инверсия срабатывает в ГЛАВНОМ предложении (во второй части)!**"
   },
   {
    "type": "p",
    "text": "Посмотри внимательно:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Only when did the meeting end, we felt relieved.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Only when the meeting ended did we feel relieved.**",
      "ru": "Только когда встреча закончилась, мы почувствовали облегчение.",
      "good": true,
      "audio": "b2-19-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Not until did he move abroad, he appreciated his hometown.*",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Not until he moved abroad did he appreciate his hometown.**",
      "ru": "Лишь переехав за границу, он оценил свой родной город.",
      "good": true,
      "audio": "b2-19-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Only after double-checking every slide did she send the deck.**",
      "ru": "Только дважды проверив каждый слайд, она отправила презентацию.",
      "good": true,
      "audio": "b2-19-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Only by practising every day can you build real fluency.**",
      "ru": "Только практикуясь каждый день, можно развить настоящую беглость.",
      "good": true,
      "audio": "b2-19-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Ещё живые примеры из разных сфер"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Not only does this microphone cut background noise, but it also plugs straight into USB.",
      "ru": "Этот микрофон не только отсекает фоновый шум, но и подключается напрямую по USB.",
      "audio": "b2-19-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "No sooner had she sat down with her coffee than her manager called.",
      "ru": "Не успела она сесть с кофе, как позвонил её руководитель.",
      "audio": "b2-19-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Hardly had the train pulled out of the station when I realized my keys were on the kitchen table.",
      "ru": "Едва поезд тронулся со станции, как я понял, что ключи остались на кухонном столе.",
      "audio": "b2-19-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Rarely have I heard such an honest answer in a job interview.",
      "ru": "Редко я слышал настолько честный ответ на собеседовании.",
      "audio": "b2-19-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "At no time during the flight were passengers informed about the delay.",
      "ru": "Ни в один момент во время полёта пассажиров не проинформировали о задержке.",
      "audio": "b2-19-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Забытый вспомогательный глагол `do/does/did`:** в русском инверсия — это просто перестановка слов («Никогда я не видел»). В английском нельзя сказать *Never I saw* ❌ или *Not only he broke the screen* ❌ — обязательно вытаскивай `did` и ставь смысловой глагол в базовую форму: *Never did I see*, *Not only did he break* ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Путаница пар `Hardly … when` и `No sooner … than`:** `sooner` — это сравнительная степень (как *faster, better*), поэтому после него **всегда** идёт **`than`** (как в «быстрее, чем»). А после `Hardly` и `Scarcely` — всегда **`when`** (реже `before`). Сказать *No sooner had I left when...* ❌ — классическая экзаменационная ошибка."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Двойное отрицание:** `Never`, `Rarely`, `Seldom`, `Hardly`, `Little` уже несут отрицательный заряд, поэтому добавлять `not` нельзя! ❌ *Rarely doesn't he complain* → ✅ *Rarely does he complain*."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Помни про `had + V3` в `Hardly` и `No sooner`:** эти две конструкции почти всегда описывают два мгновенных события в прошлом, поэтому в первой части классически стоит **Past Perfect** (`Hardly had I…`, `No sooner had we…`), а во второй — **Past Simple**. (В разговорном американском иногда встречается Past Simple в первой части — `No sooner did we sit down than…`, но для B2 и экзаменов держись Past Perfect)."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь"
   },
   {
    "type": "p",
    "text": "Полная инверсия (`Seldom have we observed...`, `Under no circumstances shall...`) — это мощный инструмент для **эссе, презентаций, рецензий и официальных предупреждений**. В обычном дружеском чате её используют дозированно — иначе будешь звучать как шекспировский актёр. Зато три выражения живут в повседневной речи носителей постоянно:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Never have I ever...`** (и популярная игра, и эмоциональная фраза в разговоре);",
      "audio": "b2-19-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Little did I know...`** (любимая связка в подкастах и сторителлинге);",
      "audio": "b2-19-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`Not only did..., but...`** (обожают в спорах, обзорах и рабочих обсуждениях).",
      "audio": "b2-19-15.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Never I have met such a disorganized client",
      "good": "**Never have I met such a disorganized client.**",
      "why": "Вынос `Never` в начало требует вопросительного порядка слов (`have I`, а не `I have`)."
     },
     {
      "bad": "Not only he forgot my birthday, but he also cancelled dinner",
      "good": "**Not only did he forget my birthday, but he also cancelled dinner.**",
      "why": "В Past Simple нужен вспомогательный глагол `did`, а основной глагол возвращается в `V1` (`forget`)."
     },
     {
      "bad": "No sooner had we boarded the plane when the pilot announced a delay",
      "good": "**No sooner had we boarded the plane than the pilot announced a delay.**",
      "why": "После сравнительного `No sooner` всегда ставится **`than`**, а `when` идёт в паре с `Hardly / Scarcely`."
     },
     {
      "bad": "Only when did she read the email, she realized her mistake",
      "good": "**Only when she read the email did she realize her mistake.**",
      "why": "После `Only when` инверсия происходит строго во **второй (главной)** части предложения."
     },
     {
      "bad": "Rarely doesn't it snow here in January",
      "good": "**Rarely does it snow here in January.**",
      "why": "`Rarely` уже имеет отрицательное значение, поэтому `not` в глаголе не добавляется."
     },
     {
      "bad": "Little I knew what was waiting for us around the corner",
      "good": "**Little did I know what was waiting for us around the corner.**",
      "why": "С `Little` в начале фразы обязателен вспомогательный `did` (`Little did I know / realize`)."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-19-q01",
    "type": "choice",
    "tag": "inversion",
    "options": [
     "Потому что `get` не участвует в инверсии",
     "Потому что после `Only when` инверсия всегда происходит в главной (второй) части предложения",
     "Потому что это вопрос",
     "Потому что во второй части Present Simple"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"Only when we got the bill did we notice a fifteen-percent 'ambience fee'\"*) почему инверсия стоит именно в `did we notice`, а не в `when we got`?",
    "explain": "Придаточное времени с `Only when` сохраняет прямой порядок слов, а инверсия срабатывает в главном предложении."
   },
   {
    "id": "b2-19-q02",
    "type": "choice",
    "tag": "inversion",
    "options": [
     "Hardly had I left than it started raining",
     "No sooner had I left when it started raining",
     "No sooner had I left than it started raining",
     "Scarcely had I left than it started raining"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически правильную пару связок для инверсии:",
    "explain": "Правильные пары — `No sooner … than` и `Hardly / Scarcely … when`."
   },
   {
    "id": "b2-19-q03",
    "type": "fill",
    "tag": "inversion",
    "options": [
     "she cleaned",
     "did she cleaned",
     "did she clean",
     "has she clean"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Not only ___ the entire flat, but she also cooked dinner before we arrived.",
    "explain": "Инверсия в Past Simple строится через `did + подлежащее + V1`."
   },
   {
    "id": "b2-19-q04",
    "type": "fill",
    "tag": "inversion",
    "options": [
     "I suspected",
     "did I suspect",
     "I did suspect",
     "have I suspect"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Little ___ that our casual conversation would lead to a full-time job offer.",
    "explain": "Ограничительное `Little` в начале предложения запускает инверсию `did + S + V1`."
   },
   {
    "id": "b2-19-q05",
    "type": "build",
    "tag": "inversion",
    "prompt": "Собери фразу («Никогда ещё я не видел такого яркого заката»)",
    "tiles": [
     "Never",
     "have",
     "I",
     "seen",
     "such",
     "a",
     "bright",
     "sunset.",
     "saw",
     "did"
    ],
    "extra": 2,
    "answer": "Never have I seen such a bright sunset.",
    "explain": "Опыт «никогда ещё» в Present Perfect с инверсией = `Never + have + I + V3`."
   },
   {
    "id": "b2-19-q06",
    "type": "build",
    "tag": "inversion",
    "prompt": "Собери фразу («Едва я закрыл глаза, как зазвенел будильник»)",
    "tiles": [
     "Hardly",
     "had",
     "I",
     "closed",
     "my eyes",
     "when",
     "the alarm",
     "went off.",
     "than",
     "did"
    ],
    "extra": 2,
    "answer": "Hardly had I closed my eyes when the alarm went off.",
    "explain": "Связка `Hardly + had + S + V3 + when + Past Simple`."
   },
   {
    "id": "b2-19-q07",
    "type": "type",
    "tag": "inversion",
    "prompt": "Исправь предложение: «Under no circumstances you should click on unknown attachments.»",
    "answer": "Under no circumstances should you click on unknown attachments.",
    "accept": [],
    "explain": "После отрицательного оборота `Under no circumstances` модальный `should` выносится перед подлежащим.",
    "wasFix": true
   },
   {
    "id": "b2-19-q08",
    "type": "type",
    "tag": "inversion",
    "prompt": "Перепиши предложение с инверсией, начав со слов **Not until**: *\"I didn't understand the rule until I tried it in practice.\"*",
    "answer": "Not until I tried it in practice did I understand the rule.",
    "accept": [],
    "explain": "В придаточном после `Not until` прямой порядок слов, а в главной части — инверсия (`did I understand`)."
   },
   {
    "id": "b2-19-q09",
    "type": "listen",
    "tag": "inversion",
    "options": [
     "Звучит как вопрос к слушателю",
     "Звучит эмоциональнее и сильнее подчёркивает, насколько это редкое достижение",
     "Означает, что режиссёр провалился",
     "Это неформальный сленг"
    ],
    "answer": 1,
    "audio": "Rarely does a first-time director pull off such a complex script.",
    "prompt": "Как меняется тон фразы из-за инверсии?",
    "explain": "Инверсия с `Rarely` усиливает выразительность и акцент на редкости события."
   },
   {
    "id": "b2-19-q10",
    "type": "dialog",
    "tag": "inversion",
    "options": [
     "she had exited",
     "had she exited",
     "did she exited",
     "she exited"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Dima",
      "en": "Did you manage to hand over the drive before the client left?"
     },
     {
      "who": "Sara",
      "en": "Barely! No sooner ___ the building than her taxi pulled up outside."
     },
     {
      "who": "Dima",
      "en": "Good thing you ran downstairs in time."
     }
    ],
    "explain": "После `No sooner` в начале предложения требуется инверсия в Past Perfect (`had + подлежащее + V3`)."
   }
  ],
  "summary": {
   "text": "Выносишь отрицательное или ограничивающее слово в начало (`Never, Rarely, Little, Not only, Hardly, No sooner, Under no circumstances`) — переворачивай порядок слов, как в вопросе (`вспомогательный + подлежащее + глагол`). Помни жёсткие пары **`Hardly … when`** / **`No sooner … than`**, а после **`Only when / Only after / Not until`** делай инверсию только во **второй** части предложения.",
   "example": {
    "en": "Not only did he finish the edit ahead of schedule, but only after checking every frame did he finally close his laptop.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Never in the field of human conflict was so much owed by so many to so few.",
     "src": "Уинстон Черчилль, речь в Палате общин (20 августа 1940)",
     "ru": "«Никогда ещё в истории человеческих конфликтов столь многие не были так обязаны столь немногим.»",
     "why": "`Never … was so much owed` — инверсия после отрицательного наречия в начале: вспомогательный `was` встаёт перед подлежащим `so much`."
    }
   ],
   "dialogue": {
    "intro": "Макс и Катя обсуждают катастрофический ужин в модном новом ресторане.",
    "lines": [
     {
      "who": "Katya",
      "en": "So, how was that hyped-up rooftop restaurant you booked for your anniversary?"
     },
     {
      "who": "Max",
      "en": "Oh, don't get me started. **Never have I** paid so much money to leave a restaurant hungry!"
     },
     {
      "who": "Katya",
      "en": "Wait, seriously? The reviews looked amazing!"
     },
     {
      "who": "Max",
      "en": "Yeah, well, **little did we know** half of those reviews were from influencers invited for free. **No sooner had we sat** down **than** the waiter told us they were out of three main dishes."
     },
     {
      "who": "Katya",
      "en": "No way! What did you order instead?"
     },
     {
      "who": "Max",
      "en": "Some tiny salmon starter. **Not only did** it take fifty minutes to arrive, **but** it was **also** lukewarm!"
     },
     {
      "who": "Katya",
      "en": "Ugh, that's brutal. Did you complain to the manager?"
     },
     {
      "who": "Max",
      "en": "I tried! **Hardly had I mentioned** the cold food **when** he basically blamed us for coming during peak hour."
     },
     {
      "who": "Katya",
      "en": "Unbelievable. And I bet they still added a giant service charge."
     },
     {
      "who": "Max",
      "en": "Of course they did! **Only when we got** the bill **did we notice** a fifteen-percent \"ambience fee\" at the bottom."
     },
     {
      "who": "Katya",
      "en": "An ambience fee?! **Under no circumstances am I** ever setting foot in that place. Let's stick to our usual ramen spot next time."
     }
    ]
   },
   "monologue": {
    "intro": "История в подкасте о том, как сломавшийся ноутбук спас важный проект.",
    "en": "\"Two years ago, I accepted a rush colour-grading job for a documentary with a four-day turnaround. **Little did I realize** that my main workstation was already on its last legs. **No sooner had I imported** two terabytes of raw footage **than** the graphics card completely died. Panic mode! **Not only did I** have zero backup hardware at home, **but** every local repair shop was **also** closed for a public holiday. **Only after calling** a friend across town **did I manage** to borrow a spare PC. **Hardly had I finished** exporting the final timeline **when** the director asked for two tweaks — which I turned around in an hour. **Never before had I** felt so relieved to hit 'upload', and **under no circumstances will I** ever skip a hardware stress test again.\"",
    "ru": "*Перевод:* «Два года назад я взял срочный заказ на цветокоррекцию документалки со сроком в четыре дня. Тогда я и не подозревал, что мой основной компьютер уже дышит на ладан. Не успел я импортировать два терабайта исходников, как видеокарта полностью умерла. Режим паники! Мало того что у меня дома не было никакого запасного железа, так ещё и все местные мастерские были закрыты из-за праздника. Только обзвонив знакомых и позвонив другу на другом конце города, я сумел одолжить запасной ПК. Едва я закончил экспорт финального таймлайна, как режиссёр попросил две правки — которые я закрыл за час. Никогда раньше я не чувствовал такого облегчения, нажимая «загрузить», и ни при каких обстоятельствах я больше не пропущу проверку техники перед проектом»."
   }
  }
 },
 {
  "id": "b2-20",
  "level": "B2",
  "title": "Cleft sentences: What I need is…, It was Tom who…, All I want is…",
  "goal": "Выделяю главное: What I need is…, It was Tom who…",
  "match": [
   "cleft sentences",
   "расщеплённые предложения",
   "What I need is",
   "It was Tom who",
   "All I want is",
   "эмфатические конструкции",
   "Cleft sentences: What I need is…, It was Tom who…, All I want is…"
  ],
  "tags": [
   "cleft sentences",
   "emphasis",
   "word order",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "В русском мы выделяем главное слово просто голосом или перестановкой: «Это **Том** разбил кружку (не я!)», «Всё, что мне сейчас нужно, — **чашка крепкого кофе**», «Именно **в Берлине** мы познакомились». В английском свободной перестановки слов нет, а в переписке и эссе голос вообще не слышно. Поэтому носители «расщепляют» одно обычное предложение на две части, чтобы направить луч софита ровно на одно слово или идею. Это и есть **Cleft sentences** (от глагола *cleave* — «раскалывать»). В живой речи они звучат постоянно — в спорах, оправданиях, презентациях и советах."
   },
   {
    "type": "h",
    "text": "Три главные конструкции Cleft Sentences"
   },
   {
    "type": "h",
    "sub": true,
    "text": "1. `It-clefts`: «Именно X сделал Y»"
   },
   {
    "type": "p",
    "text": "Берём обычную фразу *Tom broke the tripod yesterday in the park* и можем подсветить **любой** её кусок:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула: **It + is / was + [то, что выделяем] + who / that + остаток фразы**"
    ]
   },
   {
    "type": "table",
    "head": [
     "Что подсвечиваем",
     "Пример `It-cleft`",
     "Перевод"
    ],
    "rows": [
     [
      "**Кто (подлежащее)**",
      "**It was Tom who/that** broke the tripod.",
      "*Это именно Том сломал штатив (а не Аня).*"
     ],
     [
      "**Что (дополнение)**",
      "**It was the tripod that** Tom broke.",
      "*Том сломал именно штатив (а не камеру).*"
     ],
     [
      "**Когда (время)**",
      "**It was yesterday that** Tom broke it.",
      "*Он сломал его именно вчера (а не неделю назад).*"
     ],
     [
      "**Где (место)**",
      "**It was in the park that** Tom broke it.",
      "*Он сломал его именно в парке (а не в студии).*"
     ],
     [
      "**Почему (причина)**",
      "**It was because of the wind that** it fell.",
      "*Он упал именно из-за ветра.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "Важная деталь: в `It-cleft` глагол `be` всегда стоит в **единственном числе** (`It is` / `It was`), даже если выделяемый объект во множественном!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**It was my friends who** helped me move. *(НЕ *It were my friends* ❌!)*",
      "ru": "Именно мои друзья помогли мне переехать.",
      "audio": "b2-20-01.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "2. `Wh-clefts (What-clefts)`: «То, что мне нужно, — это…»"
   },
   {
    "type": "p",
    "text": "Абсолютный хит разговорной и деловой речи. Работает как тизер: первая часть создаёт интригу, а после `is / was` ты выдаёшь главный ответ."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула для предмета/идеи: **What + S + V + is / was + [фокус]**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What I really need right now is eight hours of uninterrupted sleep. — *То, что мне реально нужно прямо сейчас,",
      "ru": "это восемь часов непрерывного сна.*",
      "audio": "b2-20-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What annoys me most is when people leave voice notes longer than five minutes.",
      "ru": "Больше всего меня бесит, когда люди оставляют голосовые длиннее пяти минут.",
      "audio": "b2-20-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What surprised the team was how fast the new update took off.",
      "ru": "Что удивило команду, так это то, как быстро взлетело новое обновление.",
      "audio": "b2-20-04.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула для выделения **действия** (очень частая на B2!): **What + S + do/did + is/was + (to) + V1**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What I did was (to) back up the files and restart the router.",
      "ru": "Я вот что сделал: сохранил файлы и перезагрузил роутер.",
      "audio": "b2-20-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What you should do is (to) ask for a written quote first.",
      "ru": "Тебе вот что стоит сделать: сначала попросить письменную смету.",
      "audio": "b2-20-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула для выделения **целой ситуации**: **What happened was (that)…**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What happened was that the courier delivered the box to the wrong entrance.",
      "ru": "Случилось вот что: курьер доставил коробку не в тот подъезд.",
      "audio": "b2-20-07.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "3. `All-clefts` и конструкции с опорным существительным (`The thing / The reason / The place`)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Формула: **All (that) + S + V + is / was + [фокус]**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "All I want is a quiet weekend with zero notifications. — *Всё, чего я хочу,",
      "ru": "это тихие выходные без единого уведомления.*",
      "audio": "b2-20-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "All she did was ask one simple question, and the whole argument ended. — *Всё, что она сделала,",
      "ru": "задала один простой вопрос, и весь спор закончился.*",
      "audio": "b2-20-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "All you have to do is press confirm. — *Всё, что тебе нужно сделать,",
      "ru": "нажать «подтвердить».*",
      "audio": "b2-20-10.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Опорные существительные** (когда вместо `What` хочется назвать категорию — человека, причину, место, время):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The person who** really saved the shoot was our sound guy.",
      "ru": "Человеком, который реально спас съёмку, был наш звукорежиссёр.",
      "audio": "b2-20-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The reason (why)** I turned down the role was the two-hour commute.",
      "ru": "Причиной, по которой я отказался от должности, была двухчасовая дорога.",
      "audio": "b2-20-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The thing (that)** I love about Lisbon is the light in the late afternoon. — *То, что мне нравится в Лиссабоне,",
      "ru": "это свет ближе к вечеру.*",
      "audio": "b2-20-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The place where** we first met is now a tiny bookshop.",
      "ru": "Место, где мы впервые встретились, теперь крошечный книжный магазин.",
      "audio": "b2-20-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Калька `All what I want` ❌!** Русское «Всё, **что** я хочу» провоцирует вставить `what` после `all`. Запомни навсегда: после `all` слово `what` **запрещено**! Ставь либо `that`, либо вообще ничего: **`All (that) I want is…`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Пропущенная связка `is / was`:** в русском мы ставим тире («То, что мне нужно, — пауза»). Русскоязычные переносят тире в английский и забывают глагол: *What I need — a break* ❌ → **`What I need is a break`** ✅."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`It was in Rome where…` ❌ вместо `that`:** в строгом стандарте и на экзаменах (B2 First / IELTS) в `It-cleft` с местом и временем используется **`that`**, а не `where/when`:",
      "audio": "b2-20-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It was in 2022 **that** I started editing videos.* ✅",
      "audio": "b2-20-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It was in Rome **that** we got lost.* ✅",
      "audio": "b2-20-17.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*(А вот с опорным существительным — `The year **when**…`, `The city **where**…` — всё наоборот!)*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`It were…` для множественного числа:** ❌ *It were the interns who fixed it* → ✅ **`It was the interns who fixed it`**.",
      "audio": "b2-20-18.mp3"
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
     "В `What-cleft` перед множественным существительным носители используют и **`is`**, и **`are`**: *What we need **is / are** better headphones.* Оба варианта встречаются в корпусах (COCA/BNC), но в письменном стиле согласование `are` с множественным числом выглядит аккуратнее."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В `It-cleft` после `It was` с личным местоимением в живой речи почти всегда говорят объектную форму: *It was **me** who sent it* (а не сверхформальное *It was **I** who sent it*)."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "All what I want is a clear answer by Friday",
      "good": "**All (that) I want is a clear answer by Friday.**",
      "why": "После `All` слово `what` никогда не используется."
     },
     {
      "bad": "What really bothers me — the lack of transparency",
      "good": "**What really bothers me is the lack of transparency.**",
      "why": "После `What`-клаузы обязателен глагол-связка `is / was`, тире его не заменяет."
     },
     {
      "bad": "It were my parents who paid for my first guitar",
      "good": "**It was my parents who paid for my first guitar.**",
      "why": "В `It-cleft` глагол `be` всегда стоит в единственном числе (`It is / It was`)."
     },
     {
      "bad": "It was in Prague where I met my business partner",
      "good": "**It was in Prague that I met my business partner.**",
      "why": "В стандартном `It-cleft` с местом и временем ставится **`that`**, а `where` идёт в паре с `The place where...`."
     },
     {
      "bad": "What I did was called the bank immediately",
      "good": "**What I did was (to) call the bank immediately.**",
      "why": "После `What I did was` используется инфинитив `(to) + V1`, а не Past Simple (`called`)."
     },
     {
      "bad": "The reason why I'm late is because my bus broke down",
      "good": "**The reason why I'm late is that my bus broke down.**",
      "why": "В письменном и экзаменационном B2 связка `The reason is because` считается плеоназмом («причина в том, потому что»); используй **`The reason is that…`**."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-20-q01",
    "type": "choice",
    "tag": "cleft sentences",
    "options": [
     "Смягчает критику",
     "Подсвечивает конкретное предпринятое действие и делает на нём смысловой акцент",
     "Передаёт пассивный залог",
     "Описывает нереальное условие"
    ],
    "answer": 1,
    "prompt": "В реплике из **Монолога** (*\"What I did was turn off every single non-urgent notification\"*) какую роль играет конструкция `What I did was...`?",
    "explain": "`Wh-cleft` с глаголом `do` выделяет именно само действие."
   },
   {
    "id": "b2-20-q02",
    "type": "choice",
    "tag": "cleft sentences",
    "options": [
     "It were the designers who spotted the error",
     "It was in 2021 when they launched the app",
     "It was the marketing team that came up with the slogan",
     "It was yesterday when we signed the lease"
    ],
    "answer": 2,
    "prompt": "Выбери грамматически безупречное `It-cleft` предложение:",
    "explain": "`It was` (ед. ч.) + выделяемый элемент + `that` (а для времени/места в стандарте тоже используется `that`, не `when`)."
   },
   {
    "id": "b2-20-q03",
    "type": "fill",
    "tag": "cleft sentences",
    "options": [
     "That",
     "What",
     "Which",
     "All what"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ I need right now is ten minutes of silence and a glass of cold water.",
    "explain": "`What + S + V + is...` — классический `Wh-cleft` («То, что мне нужно, — это…»)."
   },
   {
    "id": "b2-20-q04",
    "type": "fill",
    "tag": "cleft sentences",
    "options": [
     "what you",
     "you",
     "which you",
     "what you'll"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "All ___ have to do is upload your passport scan and wait for approval.",
    "explain": "После `All` допустимо либо `that`, либо ноль (`All you have to do`), но никогда `what`."
   },
   {
    "id": "b2-20-q05",
    "type": "build",
    "tag": "cleft sentences",
    "prompt": "Собери фразу («Именно Анна предложила перенести встречу»)",
    "tiles": [
     "It",
     "was",
     "Anna",
     "who",
     "suggested",
     "moving",
     "the meeting.",
     "were",
     "what"
    ],
    "extra": 2,
    "answer": "It was Anna who suggested moving the meeting.",
    "explain": "`It was + человек + who + глагол`."
   },
   {
    "id": "b2-20-q06",
    "type": "build",
    "tag": "cleft sentences",
    "prompt": "Собери фразу («Меня в этом курсе больше всего впечатлила практика»)",
    "tiles": [
     "What",
     "impressed",
     "me",
     "most",
     "about",
     "this course",
     "was",
     "the practice.",
     "that",
     "were"
    ],
    "extra": 2,
    "answer": "What impressed me most about this course was the practice.",
    "explain": "`What-cleft` в прошлом требует связки `was` перед фокусом `the practice`."
   },
   {
    "id": "b2-20-q07",
    "type": "type",
    "tag": "cleft sentences",
    "prompt": "Исправь предложение: «All what she said was that she needed more time to think.»",
    "answer": "All she said was that she needed more time to think.",
    "accept": [],
    "explain": "Сочетание `All what` грамматически неверно — ставь `All` или `All that`.",
    "wasFix": true
   },
   {
    "id": "b2-20-q08",
    "type": "type",
    "tag": "cleft sentences",
    "prompt": "Переделай фразу в `It-cleft`, сделав акцент на **the lighting** (используй `that`): *\"The lighting ruined the final shot.\"*",
    "answer": "It was the lighting that ruined the final shot.",
    "accept": [],
    "explain": "Прошедшее время `ruined` требует `It was` + фокус + `that`."
   },
   {
    "id": "b2-20-q09",
    "type": "listen",
    "tag": "cleft sentences",
    "options": [
     "Сообщает о том, что случилось вчера",
     "Даёт чёткий, сфокусированный совет, выделяя главное действие",
     "Жалуется на обновление",
     "Выражает сожаление о прошлом"
    ],
    "answer": 1,
    "audio": "What you should do is back up the project before installing the update.",
    "prompt": "Что делает эта конструкция?",
    "explain": "`What you should do is (to) + V1` выделяет ключевой рекомендуемый шаг."
   },
   {
    "id": "b2-20-q10",
    "type": "dialog",
    "tag": "cleft sentences",
    "options": [
     "what the reason",
     "the reason why",
     "it is because",
     "all what"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Oleg",
      "en": "So you're quitting because the salary is too low?"
     },
     {
      "who": "Nadia",
      "en": "Not really — ___ I'm leaving is that there's zero room to grow here."
     },
     {
      "who": "Oleg",
      "en": "Ah, totally get that."
     }
    ],
    "explain": "Конструкция `The reason why + S + V + is that…` точно и естественно выделяет причину."
   }
  ],
  "summary": {
   "text": "Чтобы поставить логический акцент без крика и курсива, расщепи фразу: **It is/was + [фокус] + who/that…** (подсвечиваем кто/что/где/когда), **What + S + V + is/was + [фокус]** (интрига → главный ответ) или **All (that) + S + V + is/was…** («всё, что…»). Никогда не пиши `All what`, не забывай `is/was` и не ставь `It were`.",
   "example": {
    "en": "It wasn't the price that stopped us — what we really needed was a reliable deadline, and all we asked for was honesty.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "What we've got here is failure to communicate.",
     "src": "Капитан, «Хладнокровный Люк» (*Cool Hand Luke*, 1967)",
     "ru": "«Что мы здесь имеем — так это неспособность договориться.»",
     "why": "псевдо-расщеплённое предложение `What + S + V + is…`: сначала интрига, потом главное (`failure to communicate`). Цитата входит в топ-100 AFI."
    }
   ],
   "dialogue": {
    "intro": "Соня и Тим спорят, кто виноват в том, что они чуть не опоздали на поезд.",
    "lines": [
     {
      "who": "Tim",
      "en": "Come on, we made it onto the train! Why are you still glaring at me?",
      "ru": "Да ладно, мы же успели на поезд! Почему ты всё ещё сверлишь меня взглядом?"
     },
     {
      "who": "Sonya",
      "en": "Because we had to sprint across the entire station! **What drives me crazy is** how you always leave packing until the last ten minutes.",
      "ru": "Потому что нам пришлось нестись бегом через весь вокзал! Больше всего меня выводит из себя то, как ты всегда откладываешь сборы на последние десять минут."
     },
     {
      "who": "Tim",
      "en": "Hey, **it wasn't me who** couldn't find the power adapter! You spent twenty minutes looking under the sofa.",
      "ru": "Эй, это не я не мог найти зарядку! Ты двадцать минут искала её под диваном."
     },
     {
      "who": "Sonya",
      "en": "Well, **the reason why** I couldn't find it was that you borrowed it last night and left it in your gym bag!",
      "ru": "Ну, причина, по которой я не могла её найти, в том, что ты взял её вчера вечером и оставил в своей спортивной сумке!"
     },
     {
      "who": "Tim",
      "en": "Okay, fair point. **What happened was** I threw it in there after work and totally forgot.",
      "ru": "Ладно, справедливое замечание. Случилось вот что: я кинул её туда после работы и начисто забыл."
     },
     {
      "who": "Sonya",
      "en": "See? **All I'm asking for is** a tiny bit of planning before early trips.",
      "ru": "Видишь? Всё, о чём я прошу, — это хоть капелька планирования перед ранними поездками."
     },
     {
      "who": "Tim",
      "en": "You're right, my bad. Look — **what I'll do is** buy two coffees when the dining car opens, deal?",
      "ru": "Ты права, мой косяк. Слушай — я вот что сделаю: куплю два кофе, когда откроется вагон-ресторан, по рукам?"
     },
     {
      "who": "Sonya",
      "en": "Make it a flat white and a croissant, and we're even. Actually, **the thing I love about** taking the train is that once you're on board, you can just relax.",
      "ru": "Флэт уайт и круассан, и мы в расчёте. Вообще, что мне нравится в поездах — как только сел, можно просто расслабиться."
     },
     {
      "who": "Tim",
      "en": "Totally. And **it's only when** we're finally seated **that** I remember why we hate airports so much.",
      "ru": "Точно. И именно когда мы наконец садимся на места, я вспоминаю, почему мы так ненавидим аэропорты."
     }
    ]
   },
   "monologue": {
    "intro": "Короткое видео-размышление о том, как выстроить рабочий график без выгорания.",
    "en": "\"A lot of people think **it's** working long hours **that** causes burnout, but in my experience, that's only half the story. **What actually drains** your energy **is** constant context-switching — checking Slack every five minutes while trying to edit or write code. Last year I was exhausted even on quiet weeks. **What I did was** turn off every single non-urgent notification and block two-hour focus windows in my calendar. **All I needed was** uninterrupted time to finish one task before jumping to the next. **The person who** really pushed me to try it was my brother, and honestly, **it's** the best productivity tweak I've ever made.\"",
    "ru": "*Перевод:* «Многие думают, что выгорание вызывает именно долгий рабочий день, но по моему опыту это лишь половина правды. Что реально высасывает энергию — так это постоянное переключение контекста: проверять Slack каждые пять минут, пока пытаешься монтировать или писать код. В прошлом году я был выжат даже в спокойные недели. Я вот что сделал: отключил все несрочные уведомления и забронировал в календаре двухчасовые окна фокуса. Всё, что мне было нужно, — это непрерывное время, чтобы закончить одну задачу до перехода к следующей. Человеком, который реально подтолкнул меня попробовать это, был мой брат, и честно — это лучший лайфхак для продуктивности, который я когда-либо применял»."
   }
  }
 },
 {
  "id": "b2-21",
  "level": "B2",
  "title": "Эмфатические do/does/did, the thing is, the point is",
  "goal": "Делаю акцент: I do like it, the thing is…",
  "match": [
   "эмфатический do",
   "emphatic do does did",
   "the thing is",
   "the point is",
   "усиление речи",
   "разговорный акцент",
   "Эмфатические do/does/did, the thing is, the point is"
  ],
  "tags": [
   "emphasis",
   "auxiliaries",
   "real-life phrases",
   "discourse"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Инверсия из урока 19 хороша в текстах и торжественных речах, но в обычном разговоре с коллегой или другом тебе нужны **быстрые, тёплые и естественные** способы усилить свою мысль. Как сказать «Да **отправил** я тебе это письмо!», «Мне **правда** нравится твоя идея, но…», «**Заходи** же!», «**Дело в том**, что мы не успеваем» или «**Суть в том**, что бюджет уже утверждён»? Для этого в живом английском работают два главных инструмента: **эмфатические `do / does / did`** и **разговорные рамки `the thing is / the point is / the fact is`**."
   },
   {
    "type": "h",
    "text": "1. Эмфатические `do / does / did` в утверждениях"
   },
   {
    "type": "p",
    "text": "Обычно в утвердительных предложениях Present Simple и Past Simple вспомогательные глаголы прячутся (`I like it`, `She called`). Но если ты хочешь **усилить** глагол, ты вытаскиваешь `do / does / did` наружу и **голосом ударяешь именно на него**!"
   },
   {
    "type": "p",
    "text": "Ключевые формулы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Present Simple: **Subject + DO / DOES + V1** *(глагол `V1` теряет `-s`!)*",
      "audio": "b2-21-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Past Simple: **Subject + DID + V1** *(глагол возвращается из `V2` в `V1`!)*",
      "audio": "b2-21-02.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Императив (приглашение / просьба): **DO + V1!**"
    ]
   },
   {
    "type": "p",
    "text": "Четыре живые ситуации, когда носители это включают:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Опровергнуть сомнение или спор («Да сделал я!»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "— *You didn't lock the back door!* — *I **did** lock it! Go check!* — *«Ты не запер заднюю дверь!»",
      "ru": "«Да запер я её! Иди проверь!»*",
      "audio": "b2-21-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "— *She doesn't seem interested.* — *Actually, she **does** want the job — she's just shy.* — *«Кажется, ей неинтересно». — «Вообще-то она правда хочет эту работу",
      "ru": "просто стесняется».*",
      "audio": "b2-21-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **did** try calling you twice, but it went straight to voicemail.",
      "ru": "Я правда пытался дозвониться тебе дважды, но сразу включалась голосовая почта.",
      "audio": "b2-21-05.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Уступка перед `but` («Я правда ценю, НО…»)** — идеальный инструмент вежливой аргументации на B2!"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **do** appreciate your feedback, but we can't change the whole layout two days before launch.",
      "ru": "Я действительно ценю твой фидбек, но мы не можем менять весь макет за два дня до запуска.",
      "audio": "b2-21-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He **does** work hard, I'll give him that — he just struggles with priorities. — *Он правда много работает, отдам ему должное",
      "ru": "просто ему тяжело с приоритетами.*",
      "audio": "b2-21-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Сильная искренняя эмоция («Как же мне нравится / как же ты выглядишь!»):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You **do** look exhausted — why don't you call it a day? — *Ты и правда выглядишь выжатым",
      "ru": "может, хватит на сегодня?*",
      "audio": "b2-21-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **do** hope the weather holds up for Saturday's hike!",
      "ru": "Как же я надеюсь, что погода продержится до субботнего похода!",
      "audio": "b2-21-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Тёплое приглашение или настойчивая просьба (императив с `Do`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** come in and make yourself at home!",
      "ru": "Проходи же, располагайся как дома!",
      "audio": "b2-21-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** let me know if you need a hand with the slides.",
      "ru": "Обязательно дай знать, если понадобится помощь со слайдами.",
      "audio": "b2-21-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** be careful on those icy steps! — *Будь же осторожен на этих обледенелых ступеньках!* (⚡ Единственный случай, когда `do` дружит с глаголом `be`",
      "ru": "в повелительном наклонении!).",
      "audio": "b2-21-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Разговорные «якоря смысла»: `the thing is`, `the point is` и компания"
   },
   {
    "type": "p",
    "text": "Когда нужно перевести разговор к самой сути, мягко возразить или объяснить неудобную правду, носители не рубят сплеча — они открывают фразу короткой «рамкой внимания»."
   },
   {
    "type": "table",
    "head": [
     "Фраза",
     "Когда использовать",
     "Пример"
    ],
    "rows": [
     [
      "**The thing is (that)…**",
      "Мягко ввести реальную причину, отказ или нюанс («Дело в том, что…»)",
      "I'd love to join, **the thing is** I've got an early flight tomorrow. — *Я бы с радостью пошёл, но дело в том, что у меня завтра ранний рейс.*"
     ],
     [
      "**The point is (that)…**",
      "Вернуть спор к главному аргументу («Суть в том, что…»)",
      "Look, **the point is** we're losing users on the signup screen. — *Слушай, суть в том, что мы теряем пользователей на экране регистрации.*"
     ],
     [
      "**The truth / fact is (that)…**",
      "Признаться честно или привести жёсткий факт («Правда/факт в том, что…»)",
      "**The truth is**, I haven't even opened the textbook this week. — *Правда в том, что я на этой неделе даже учебник не открывал.*"
     ],
     [
      "**The trouble / problem is (that)…**",
      "Обозначить главную загвоздку («Проблема/беда в том, что…»)",
      "**The trouble is**, every decent venue is already booked for July. — *Беда в том, что все приличные площадки уже заняты на июль.*"
     ],
     [
      "**The funny / weird / best thing is (that)…**",
      "Подогреть интерес в истории («Самое смешное/странное/крутое то, что…»)",
      "**The funny thing is**, we lived two streets apart for three years and never met. — *Самое смешное, что мы три года жили через две улицы друг от друга и ни разу не встретились.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Двойное время и лишнее `-s` после `does / did`:** самая частая оговорка в потоке речи — *I did sent it* ❌ или *He does knows* ❌. Вспомогательный глагол **забирает на себя** всё время и окончание `-s`, поэтому после него стоит абсолютно чистая первая форма: **`I did send it`**, **`He does know`** ✅."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`do` с глаголом `be` или модальными в обычных предложениях:** нельзя сказать *I do am sorry* ❌ или *I do can help* ❌! Если в фразе уже есть `be`, `have` (в Perfect) или модальный (`can, will, should`), усиление делается просто **голосом на сам этот глагол** (на письме",
      "ru": "курсивом): *I **am** sorry!*, *I **can** help!*, *She **has** finished!* ✅.",
      "audio": "b2-21-13.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Дословный перевод «Дело в том, что…»:** русскоязычные часто переводят это как *The business is that…* ❌ или *The case is that…* ❌. В английском это всегда **`The thing is…`** (или чуть более формально **`The fact of the matter is…`**)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Не перебарщивай с `do/does/did`:** если вставлять его в каждое предложение подряд, речь звучит так, будто ты постоянно с кем-то споришь или оправдываешься. Используй его именно там, где есть **контраст, сомнение или яркая эмоция**."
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
     "В живом **американском** (и всё чаще британском) разговорном английском ты услышишь феномен **двойного `is`** — *The thing is, **is** that we don't have enough time*. Лингвисты называют это *double-is*. Узнавать на слух это суперполезно (в подкастах звучит постоянно!), но **на письме и на экзаменах** так делать нельзя — пиши строго одно `is`: *The thing is (that) we don't have enough time*."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "`Do` в императиве (*Do sit down! Do try the cake!*) звучит очень тепло и вежливо",
      "ru": "особенно в **британском** английском. В американском его часто заменяют на *Please sit down / Definitely try the cake*.",
      "audio": "b2-21-14.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I did told you about the time change yesterday!",
      "good": "**I did tell you about the time change yesterday!**",
      "why": "После эмфатического `did` основной глагол всегда стоит в первой форме (`V1`)."
     },
     {
      "bad": "She does wants to come, she's just stuck at work",
      "good": "**She does want to come, she's just stuck at work.**",
      "why": "Окончание `-s` уходит в `does`, у смыслового глагола его быть не должно."
     },
     {
      "bad": "I do am grateful for everything you've done",
      "good": "**I *am* grateful for everything you've done.** — Эмфатическое `do` не ставится перед `am / is / are / was / were` в утверждениях (исключение — только повелительное `Do be careful!`)",
      "why": ""
     },
     {
      "bad": "The business is that our flight got moved to 5 a.m",
      "good": "**The thing is (that) our flight got moved to 5 a.m.**",
      "why": "Русское «Дело в том, что…» переводится как `The thing is…`, а не `The business is…`."
     },
     {
      "bad": "Do you come in and have some tea! *(как тёплое приглашение)*",
      "good": "**Do come in and have some tea!**",
      "why": "В эмфатическом приглашении (императиве) подлежащее `you` не ставится — иначе получается обычный вопрос."
     },
     {
      "bad": "The thing is, is that we ran out of time. *(в письменном эссе или деловом письме)*",
      "good": "**The thing is (that) we ran out of time.**",
      "why": "Двойное `is` встречается в быстрой устной речи, но в письменном тексте это ошибка."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-21-q01",
    "type": "choice",
    "tag": "emphasis",
    "options": [
     "Обычный вопрос без знака вопроса",
     "Вежливо подчёркивает согласие и искренность перед возражением (`but / the trouble is`)",
     "Обозначает регулярную привычку",
     "Заменяет прошедшее время"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I do see your point, honestly. The trouble is...\"*) какую функцию выполняет `do`?",
    "explain": "Эмфатическое `do` в связке с контрастом показывает, что ты искренне признаёшь аргумент собеседника."
   },
   {
    "id": "b2-21-q02",
    "type": "choice",
    "tag": "emphasis",
    "options": [
     "He does be tired after long shifts",
     "I did be at the office on Monday",
     "Do be quiet for a second — I'm recording audio!",
     "They do are happy with the new design"
    ],
    "answer": 2,
    "prompt": "В каком предложении эмфатическое `do` употреблено **ПРАВИЛЬНО** с глаголом `be`?",
    "explain": "С глаголом `be` эмфатическое `do` грамматически возможно только в повелительном наклонении (императиве)."
   },
   {
    "id": "b2-21-q03",
    "type": "fill",
    "tag": "emphasis",
    "options": [
     "does",
     "do",
     "is",
     "did caring"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "You think he doesn't care, but he ___ care — he just never shows it in meetings.",
    "explain": "Present Simple, 3-е лицо ед. ч. (`he`) → эмфатическое `does + V1`."
   },
   {
    "id": "b2-21-q04",
    "type": "fill",
    "tag": "emphasis",
    "options": [
     "the business",
     "the thing",
     "the case",
     "the matter thing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'd love to upgrade my monitor, ___ is, I'm saving up for a summer trip right now.",
    "explain": "Идиоматическая разговорная рамка «дело в том, что…» — `the thing is`."
   },
   {
    "id": "b2-21-q05",
    "type": "build",
    "tag": "emphasis",
    "prompt": "Собери фразу («Да проверил я твой файл вчера вечером!»)",
    "tiles": [
     "I",
     "did",
     "check",
     "your",
     "file",
     "last",
     "night!",
     "checked",
     "was"
    ],
    "extra": 2,
    "answer": "I did check your file last night!",
    "explain": "Эмфатический Past Simple = `did + V1` (`check`, без `-ed`)."
   },
   {
    "id": "b2-21-q06",
    "type": "build",
    "tag": "emphasis",
    "prompt": "Собери тёплое приглашение («Обязательно дай мне знать, когда доберёшься домой»)",
    "tiles": [
     "Do",
     "let",
     "me",
     "know",
     "when",
     "you",
     "get",
     "home.",
     "to",
     "did"
    ],
    "extra": 2,
    "answer": "Do let me know when you get home.",
    "explain": "Мягкий эмфатический императив = `Do + V1`."
   },
   {
    "id": "b2-21-q07",
    "type": "fix",
    "tag": "emphasis",
    "prompt": "Найди ошибку",
    "text": "She really does loves that old guitar her dad gave her.",
    "answer": 3,
    "fixed": "She really does love that old guitar her dad gave her.",
    "explain": "После `does` глагол стоит в начальной форме без `-s`."
   },
   {
    "id": "b2-21-q08",
    "type": "type",
    "tag": "emphasis",
    "prompt": "Переведи на английский: «Суть в том, что мы не можем позволить себе ещё одну задержку».",
    "answer": "The point is we can't afford another delay.",
    "accept": [
     "The point that we can't afford another delay."
    ],
    "explain": "«суть в том, что…» = `The point is (that)…`."
   },
   {
    "id": "b2-21-q09",
    "type": "listen",
    "tag": "emphasis",
    "options": [
     "Чтобы возразить оппоненту",
     "Чтобы привлечь внимание к неожиданному или ироничному факту в рассказе",
     "Чтобы отказаться от приглашения",
     "Чтобы сделать официальное заявление"
    ],
    "answer": 1,
    "audio": "The funny thing is, I actually failed my first English exam back in high school.",
    "prompt": "Зачем говорящий начинает с `The funny thing is`?",
    "explain": "`The funny thing is` готовит слушателя к забавному или неожиданному повороту."
   },
   {
    "id": "b2-21-q10",
    "type": "dialog",
    "tag": "emphasis",
    "options": [
     "did told",
     "was tell",
     "did tell",
     "do told"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Liza",
      "en": "Why didn't you tell me the concert moved to Thursday?"
     },
     {
      "who": "Artur",
      "en": "Hey, I ___ you! Check our WhatsApp chat from Tuesday afternoon!"
     },
     {
      "who": "Liza",
      "en": "Oops — I totally muted the group chat."
     }
    ],
    "explain": "Опровержение упрёка в прошлом строится через `did + V1` (`did tell`)."
   }
  ],
  "summary": {
   "text": "Вставляй ударные **`do / does / did`** перед чистым `V1`, чтобы опровергнуть сомнение (*I did send it!*), мягко уступить перед `but` (*I do like it, but…*) или сделать приглашение теплее (*Do come in!*). А чтобы мягко ввести причину, загвоздку или главный аргумент в живой речи, открывай фразу рамками **`The thing is…`**, **`The point is…`**, **`The truth is…`** и **`The trouble is…`**.",
   "example": {
    "en": "I do want to join you tonight — the thing is, I did promise my boss I'd finish this edit before morning.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I do believe in spooks. I do believe in spooks. I do! I do! I do!",
     "src": "Трусливый Лев, «Волшебник страны Оз» (*The Wizard of Oz*, 1939)",
     "ru": "«Я верю в привидения! Правда верю! Верю! Верю! Верю!»",
     "why": "эмфатическое `do` в утверждении (`I do believe`) — «я действительно, честно верю». Повтор `I do!` работает как короткий усиленный ответ."
    }
   ],
   "dialogue": {
    "intro": "Оля и Макс обсуждают, стоит ли брать срочный коммерческий заказ на выходные.",
    "lines": [
     {
      "who": "Max",
      "en": "Wait, you're thinking of turning down the sneaker ad? I thought you needed extra cash this month!",
      "ru": "Погоди, ты думаешь отказаться от рекламы кроссовок? Я думал, тебе в этом месяце нужны лишние деньги!"
     },
     {
      "who": "Olya",
      "en": "I **do** need the money, Max — **the thing is**, their brief is a complete mess and they want three cuts by Monday morning.",
      "ru": "Мне правда нужны деньги, Макс — дело в том, что их бриф — полный бардак, а они хотят три версии монтажа к утру понедельника."
     },
     {
      "who": "Max",
      "en": "Come on, you didn't even ask them to move the deadline!",
      "ru": "Да ладно, ты даже не попросила их подвинуть дедлайн!"
     },
     {
      "who": "Olya",
      "en": "Actually, I **did** ask! I emailed the producer an hour ago, and she said the campaign goes live at noon on Monday.",
      "ru": "Вообще-то я правда просила! Я написала продюсеру час назад, и она сказала, что кампания выходит в полдень в понедельник."
     },
     {
      "who": "Max",
      "en": "Oh, rough. Still, **the point is**, they're a huge brand — having them in your showreel could open serious doors.",
      "ru": "Ой, жёстко. И всё же суть в том, что это крупный бренд — такой кейс в шоуриле может открыть серьёзные двери."
     },
     {
      "who": "Olya",
      "en": "I **do** see your point, honestly. **The trouble is**, I've barely slept this week, and if I rush the colour grade, it won't even be reel-worthy.",
      "ru": "Я действительно понимаю твою мысль, честно. Проблема в том, что я на этой неделе почти не спала, и если я сделаю цветокоррекцию впопыхах, она даже для портфолио не сгодится."
     },
     {
      "who": "Max",
      "en": "Fair enough. Wait — what if I help you with the rough assembly on Saturday?",
      "ru": "Справедливо. Погоди — а что, если я помогу тебе с черновой сборкой в субботу?"
     },
     {
      "who": "Olya",
      "en": "Would you really? **The truth is**, cutting down four hours of raw footage is the part I dread most.",
      "ru": "Правда поможешь? Честно говоря (правда в том, что), отсмотр четырёх часов исходников — та часть, которой я боюсь больше всего."
     },
     {
      "who": "Max",
      "en": "**Do** send me the folder link tonight, and I'll knock out the selects tomorrow morning.",
      "ru": "Обязательно скинь мне ссылку на папку сегодня вечером, и завтра утром я сделаю отборку."
     },
     {
      "who": "Olya",
      "en": "You're a lifesaver! **The best thing is**, if we split the fee fairly, we both win.",
      "ru": "Ты спаситель! А самое крутое — если честно поделим гонорар, выиграем оба."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение другу о попытке вернуться в спортзал после перерыва.",
    "en": "\"Look, I know I skipped the gym all last week, and you probably think I've given up on my routine. I **did** plan to go on Wednesday, I swear! **The thing is**, my work schedule went completely off the rails, and by 8 p.m. I was barely awake. **The truth is**, I **do** feel ten times better when I train consistently — my focus at the desk is way sharper. **The problem is** trying to make every single session perfect instead of just showing up for forty minutes. Anyway, **the point is** I'm back on track tomorrow morning. **Do** text me at seven if I haven't sent you a gym selfie — I need the accountability!\"",
    "ru": "*Перевод:* «Слушай, я знаю, что пропустил зал всю прошлую неделю, и ты наверняка думаешь, что я забросил тренировки. Я правда планировал пойти в среду, клянусь! Дело в том, что мой рабочий график полностью слетел с катушек, и к восьми вечера я еле держал глаза открытыми. Правда в том, что я действительно чувствую себя в десять раз лучше, когда тренируюсь стабильно — концентрация за столом намного выше. Проблема в том, что я пытаюсь сделать каждую тренировку идеальной вместо того, чтобы просто прийти на сорок минут. В общем, суть в том, что завтра утром я возвращаюсь в строй. Обязательно напиши мне в семь, если я не пришлю селфи из зала — мне нужен контроль!»"
   }
  }
 },
 {
  "id": "b2-22",
  "level": "B2",
  "title": "Артикли продвинуто: обобщение, the + прилагательное, география, абстракции",
  "goal": "Ставлю артикли в обобщениях, географии и абстракциях",
  "match": [
   "артикли B2",
   "advanced articles",
   "the + прилагательное",
   "артикли с географическими названиями",
   "обобщение артикли",
   "артикли с абстрактными существительными",
   "Артикли продвинуто: обобщение, the + прилагательное, география, абстракции"
  ],
  "tags": [
   "articles",
   "nouns",
   "geography",
   "writing"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На A1–B1 ты выучил базу: «первый раз — `a`, уже знаем — `the`, во множественном числе — ничего». Но на уровне B2 начинаются самые коварные случаи, на которых «сыплются» даже люди, свободно говорящие по-английски годами: почему *the rich* требует глагол во множественном числе? Почему *Mount Everest* без артикля, а *the Alps* — с `the`? Почему *Life is short*, но *the life of a freelancer*, и почему в одних статьях пишут *The smartphone has changed our habits*, а в других — *Smartphones have changed our habits*? Разберём все четыре зоны B2 системно, без зубрёжки вслепую."
   },
   {
    "type": "h",
    "text": "1. Три способа обобщать (Generic reference)"
   },
   {
    "type": "p",
    "text": "Когда ты говоришь о целом классе предметов, животных или изобретений:"
   },
   {
    "type": "table",
    "head": [
     "Способ",
     "Формула",
     "Стиль и нюанс",
     "Пример"
    ],
    "rows": [
     [
      "**1. Множественное число без артикля**",
      "Ø + Plural",
      "Самый естественный в 90% случаев",
      "**Dolphins** are remarkably social animals. — *Дельфины — удивительно социальные животные.*"
     ],
     [
      "**2. `a / an` + единственное число**",
      "a/an + Singular",
      "Определения, «любой представитель вида»",
      "**A good editor** knows when to cut a scene. — *Хороший монтажёр знает, когда вырезать сцену.*"
     ],
     [
      "**3. `the` + единственное число**",
      "the + Singular",
      "Формальный/научный стиль: **виды животных, изобретения, музыкальные инструменты, части тела**",
      "**The smartphone** has reshaped how we read news. — *Смартфон изменил то, как мы читаем новости.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Примеры с `the + singular`:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The snow leopard** is classified as a vulnerable species.",
      "ru": "Снежный барс относится к уязвимым видам.",
      "audio": "b2-22-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She plays **the guitar** and **the piano** fluently. — *Она свободно играет на гитаре и фортепиано.* (Музыкальные инструменты — всегда с `the`, в американском иногда опускают в джазе/роке, но стандарт B2",
      "ru": "с `the`!).",
      "audio": "b2-22-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Who invented **the printing press**?",
      "ru": "Кто изобрёл печатный станок?",
      "audio": "b2-22-03.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Нельзя использовать `the + singular` для **людей** в обобщении: ❌ *The teenager loves TikTok* → ✅ *Teenagers love TikTok* (или *A teenager...*)."
   },
   {
    "type": "h",
    "text": "2. `the + прилагательное`: группы людей и абстрактные понятия"
   },
   {
    "type": "p",
    "text": "Когда ты ставишь **`the` перед прилагательным**, оно превращается в собирательное существительное «все такие люди как группа». **Глагол ВСЕГДА стоит во множественном числе!**"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**the rich, the poor, the elderly, the young, the unemployed, the homeless, the injured, the blind, the deaf, the famous**:",
      "audio": "b2-22-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The rich** are getting richer while **the unemployed** struggle to find stable work.",
      "ru": "Богатые становятся богаче, пока безработные с трудом ищут стабильную работу.",
      "audio": "b2-22-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The new tram has wider doors to help **the elderly** and **the disabled**.",
      "ru": "В новом трамвае более широкие двери, чтобы помогать пожилым и людям с инвалидностью.",
      "audio": "b2-22-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The injured** were taken to the nearest clinic.",
      "ru": "Пострадавших доставили в ближайшую клинику.",
      "audio": "b2-22-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Национальности** на `-sh`, `-ch`, `-ese`, `-ss` работают так же (глагол во мн. ч.!):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The Japanese** have one of the most punctual rail networks in the world.",
      "ru": "У японцев одна из самых пунктуальных железнодорожных сетей в мире.",
      "audio": "b2-22-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The French** take their lunch breaks seriously.",
      "ru": "Французы серьёзно относятся к обеденным перерывам.",
      "audio": "b2-22-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Критическое правило:** нельзя говорить *a homeless* ❌ или *two unemployed* ❌! Для одного или нескольких конкретных людей добавляй существительное: *a homeless person*, *two unemployed workers*."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Абстрактные `the + прилагательное`** (единственное число!): *the unknown* (неизвестное), *the impossible* (невозможное), *the unexpected* (неожиданное):"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Fear of **the unknown** holds many freelancers back.",
      "ru": "Страх перед неизвестным сдерживает многих фрилансеров.",
      "audio": "b2-22-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Географические названия: чёткая карта без хаоса"
   },
   {
    "type": "table",
    "head": [
     "**БЕЗ артикля (Ø)**",
     "**С артиклем `the`**"
    ],
    "rows": [
     [
      "Континенты: *Europe, Asia, South America*",
      "Водоёмы (всё, кроме озёр): океаны, моря, реки, каналы — *the Atlantic, the Black Sea, the Thames, the Suez Canal*"
     ],
     [
      "Страны (одно слово): *France, Japan, Brazil*",
      "Страны со словами *Republic, Kingdom, States, Emirates* или во мн. ч.: *the UK, the USA, the Czech Republic, the Netherlands, the Philippines*"
     ],
     [
      "Города и улицы: *Lisbon, Oxford Street, Central Park*",
      "Горные цепи и группы островов (мн. ч.): *the Alps, the Andes, the Canary Islands, the Maldives*"
     ],
     [
      "Одиночные горы и острова: *Mount Everest, Kilimanjaro, Sicily, Bali*",
      "Пустыни и регионы с определением: *the Sahara, the Gobi, the Middle East, the Far East, the Arctic*"
     ],
     [
      "Одиночные озёра: *Lake Baikal, Lake Como*",
      "Группы озёр: *the Great Lakes*"
     ],
     [
      "Аэропорты, вокзалы, мосты (обычно): *Heathrow Airport, Waterloo Station, Tower Bridge*",
      "Театры, музеи, газеты, знаменитые отели: *the British Museum, the Louvre, the Guardian, the Ritz*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "Хитрые исключения, которые обожают составители тестов: **The Hague** (Гаага), **the Gambia** (Гамбия), **the Matterhorn** (отдельная гора, но исторически с `the`), **the Golden Gate Bridge** (мост с `the`)."
   },
   {
    "type": "h",
    "text": "4. Абстрактные и неисчисляемые существительные: Ø vs `the` vs `a/an`"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**В общем смысле** — **без артикля (Ø):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Patience** matters more than raw talent.",
      "ru": "Терпение важнее врождённого таланта.",
      "audio": "b2-22-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Modern architecture** divides opinion.",
      "ru": "Современная архитектура разделяет мнения.",
      "audio": "b2-22-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Information** spreads faster than fact-checking.",
      "ru": "Информация распространяется быстрее, чем проверка фактов.",
      "audio": "b2-22-13.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Конкретное, ограниченное контекстом (часто с `of …` или придаточным)** — **`the`:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The patience** she showed during that crisis was incredible.",
      "ru": "Терпение, которое она проявила во время того кризиса, было невероятным.",
      "audio": "b2-22-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm reading a book about **the history of cinema**.",
      "ru": "Я читаю книгу об истории кино.",
      "audio": "b2-22-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**The advice** you gave me saved me three hours.",
      "ru": "Совет, который ты мне дал, сэкономил мне три часа.",
      "audio": "b2-22-16.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Конкретный оттенок/разновидность качества (с прилагательным)** — **`a / an`:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She has **a deep understanding** of colour theory.",
      "ru": "У неё глубокое понимание теории цвета.",
      "audio": "b2-22-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Moving abroad was **a huge relief** and **a great education** in independence.",
      "ru": "Переезд за границу стал огромным облегчением и отличной школой самостоятельности.",
      "audio": "b2-22-18.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "*Но осторожно!* Неисчисляемые «тяжеловесы» **`advice, information, news, equipment, furniture, progress, weather, luggage`** НИКОГДА не принимают `a/an`, даже с прилагательным! ❌ *a good advice / a useful information* → ✅ *good advice / a piece of good advice*."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK: учреждения (`hospital, university, prison, school`)"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Без артикля**, когда речь о **прямой функции** здания: *He's in hospital* (лежит как пациент — UK), *She goes to university* (учится как студент), *He's in prison* (отбывает срок)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**С артиклем `the`**, когда речь просто о **здании/визите**: *I went to **the** hospital to visit Tom.*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Разница US vs UK:** британцы говорят *in hospital / at university* (без `the`), а американцы почти всегда говорят **`in the hospital`** (даже про пациента!), хотя *in college / in school / in prison* оставляют без артикля."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "The life in a big city can be stressful, but the nature helps",
      "good": "**Life in a big city can be stressful, but nature helps.**",
      "why": "Абстрактные существительные в общем смысле (`life, nature, love, happiness`) идут **без** `the`."
     },
     {
      "bad": "The elderly needs better public transport options",
      "good": "**The elderly need better public transport options.**",
      "why": "Конструкция `the + прилагательное` для групп людей **всегда** требует глагола во множественном числе (`need`, `are`, `have`)."
     },
     {
      "bad": "We saw a homeless sleeping near the station",
      "good": "**We saw a homeless person sleeping near the station.**",
      "why": "Нельзя ставить `a/an` прямо перед прилагательным без существительного."
     },
     {
      "bad": "Last summer we climbed the Mount Elbrus and swam in the Lake Baikal",
      "good": "**Last summer we climbed Mount Elbrus and swam in Lake Baikal.**",
      "why": "Одиночные горы и одиночные озёра употребляются **без** артикля `the` (в отличие от горных цепей `the Alps` и групп озёр `the Great Lakes`)."
     },
     {
      "bad": "My friend moved to Netherlands after graduating from the university",
      "good": "**My friend moved to the Netherlands after graduating from university.**",
      "why": "Страны во множественном числе (`the Netherlands, the Philippines`) требуют `the`, а `university` как процесс обучения — без артикля."
     },
     {
      "bad": "Thank you for a great advice about the lighting!",
      "good": "**Thank you for the great advice (или some great advice) about the lighting!**",
      "why": "Неисчисляемое `advice` никогда не берёт артикль `a/an`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-22-q01",
    "type": "choice",
    "tag": "articles",
    "options": [
     "Глагол во множественном числе (`are / need / face`)",
     "Глагол в единственном числе (`is / needs / faces`)",
     "Зависит от того, сколько человек имеется в виду",
     "После таких фраз глагол не ставится"
    ],
    "answer": 0,
    "prompt": "В реплике из **Монолога** (*\"the gap between the privileged and the disadvantaged\"*) какой глагол нужно было бы поставить, если сделать `the disadvantaged` подлежащим?",
    "explain": "`the + прилагательное` для группы людей всегда согласуется с глаголом во множественном числе."
   },
   {
    "id": "b2-22-q02",
    "type": "choice",
    "tag": "articles",
    "options": [
     "Mount Kilimanjaro, Lake Geneva, France",
     "the Danube, the Maldives, the Czech Republic",
     "Asia, the Sahara, Oxford Street",
     "Sicily, the Pacific Ocean, the UK"
    ],
    "answer": 1,
    "prompt": "В какой группе **ВСЕ** географические названия требуют артикля **`the`**?",
    "explain": "Реки (`the Danube`), архипелаги (`the Maldives`) и страны со словом `Republic` (`the Czech Republic`) всегда идут с `the`."
   },
   {
    "id": "b2-22-q03",
    "type": "fill",
    "tag": "articles",
    "options": [
     "An",
     "Ø (ничего)",
     "The",
     "A"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ unemployed are being offered free retraining programmes this autumn.",
    "explain": "Группа людей по общему признаку с глаголом во мн. ч. (`are`) = `The + прилагательное`."
   },
   {
    "id": "b2-22-q04",
    "type": "fill",
    "tag": "articles",
    "options": [
     "Ø / the",
     "the / the",
     "the / Ø",
     "a / Ø"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I've always been fascinated by ___ history of ancient Rome, though ___ history wasn't my favourite subject at school.",
    "explain": "Конкретная история (`of ancient Rome`) требует `the`, а школьный предмет/наука в целом — без артикля."
   },
   {
    "id": "b2-22-q05",
    "type": "build",
    "tag": "articles",
    "prompt": "Собери фразу («Смартфон изменил то, как люди общаются» — обобщение через `the + singular`)",
    "tiles": [
     "The",
     "smartphone",
     "has",
     "changed",
     "how",
     "people",
     "communicate.",
     "a",
     "the people"
    ],
    "extra": 2,
    "answer": "The smartphone has changed how people communicate.",
    "explain": "Изобретения в обобщении берут `the + ед. ч.`, а «люди вообще» идут без артикля."
   },
   {
    "id": "b2-22-q06",
    "type": "build",
    "tag": "articles",
    "prompt": "Собери фразу («У неё глубокое понимание пользовательского опыта»)",
    "tiles": [
     "She",
     "has",
     "a",
     "deep",
     "understanding",
     "of",
     "user experience.",
     "the",
     "an"
    ],
    "extra": 2,
    "answer": "She has a deep understanding of user experience.",
    "explain": "Абстрактное `understanding` с описательным прилагательным `deep` требует неопределённого артикля `a`."
   },
   {
    "id": "b2-22-q07",
    "type": "fix",
    "tag": "articles",
    "prompt": "Найди ошибку",
    "text": "The rich has far better access to private healthcare than the poor.",
    "answer": 2,
    "fixed": "The rich have far better access to private healthcare than the poor.",
    "explain": "`The rich` обозначает группу людей во множественном числе → глагол `have`."
   },
   {
    "id": "b2-22-q08",
    "type": "type",
    "tag": "articles",
    "prompt": "Вставь артикли (`the` или `Ø`, если ничего не нужно): *\"We sailed across ___ Mediterranean Sea before flying to ___ Philippines.\"*",
    "answer": "the Mediterranean Sea ... the Philippines",
    "accept": [],
    "explain": "Моря (`the Mediterranean Sea`) и страны-архипелаги во мн. ч. (`the Philippines`) требуют `the`."
   },
   {
    "id": "b2-22-q09",
    "type": "listen",
    "tag": "articles",
    "options": [
     "Группа незнакомых людей",
     "Неизвестность как абстрактное понятие",
     "Конкретный незнакомец",
     "Забытый факт из прошлого"
    ],
    "answer": 1,
    "audio": "The fear of the unknown stopped him from switching careers for years.",
    "prompt": "Что означает `the unknown` в этой фразе?",
    "explain": "`the + прилагательное` может обозначать абстрактную категорию в единственном числе (`the unknown`, `the impossible`)."
   },
   {
    "id": "b2-22-q10",
    "type": "dialog",
    "tag": "articles",
    "options": [
     "the",
     "a",
     "Ø (ничего)",
     "an"
    ],
    "answer": 0,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "Is Sarah still at home?"
     },
     {
      "who": "Lena",
      "en": "No, she had to go to ___ hospital to pick up her mum's test results."
     },
     {
      "who": "Max",
      "en": "Oh, hope everything's okay!"
     }
    ],
    "explain": "Сара поехала в больницу как посетитель (в здание за анализами, а не лечиться как пациент), поэтому нужен артикль `the` в обоих вариантах английского."
   }
  ],
  "summary": {
   "text": "Для обобщений используй множественное число без артикля (*Dolphins…*), а для видов, изобретений и музыкальных инструментов — **`the + ед. ч.`** (*the guitar, the smartphone*). **`The + прилагательное`** для групп людей (*the rich, the elderly*) всегда требует глагол во множественном числе. С абстракциями ставь Ø «вообще» (*Life is short*) и **`the`** при уточнении (*the life of an artist*); в географии `the` нужен рекам, морям, пустыням, горным цепям и «составным/множественным» странам.",
   "example": {
    "en": "The advice you gave me about hiking in the Alps proved invaluable, though nature always reserves room for the unexpected.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Blessed are the meek: for they shall inherit the earth.",
     "src": "Евангелие от Матфея 5:5, Библия короля Якова (*King James Version*, 1611)",
     "ru": "«Блаженны кроткие, ибо они наследуют землю.»",
     "why": "`the meek` — `the + прилагательное` для целой группы людей (как *the rich, the poor, the young*). Глагол стоит во множественном числе: `they shall inherit`."
    }
   ],
   "dialogue": {
    "intro": "Аня и Пол планируют большой осенний отпуск и обсуждают документальный фильм.",
    "lines": [
     {
      "who": "Paul",
      "en": "Did you end up watching that nature documentary about **the Himalayas** last night?",
      "ru": "Ты в итоге посмотрела вчера вечером ту документалку о природе про Гималаи?"
     },
     {
      "who": "Anna",
      "en": "Yes! **The snow leopard** episode blew my mind. Honestly, **the patience** those camera operators have is unreal — they waited six weeks in freezing tents for one shot.",
      "ru": "Да! Серия про снежного барса просто снесла мне крышу. Честно, терпение этих операторов нереальное — они шесть недель ждали одного кадра в ледяных палатках."
     },
     {
      "who": "Paul",
      "en": "Wild. Speaking of travel, have we narrowed down our October route yet?",
      "ru": "Жесть. Кстати о путешествиях, мы уже сузили маршрут на октябрь?"
     },
     {
      "who": "Anna",
      "en": "Well, I was looking at **the Netherlands** first, maybe spending two days in **The Hague** and then taking a train south.",
      "ru": "Ну, я сначала смотрела Нидерланды — может, провести два дня в Гааге, а потом уехать на поезде на юг."
     },
     {
      "who": "Paul",
      "en": "Nice! Or we could head to **Italy** — I've always wanted to see **Lake Como** and drive through **the Alps**.",
      "ru": "Круто! Или можно рвануть в Италию — я всегда хотел увидеть озеро Комо и проехать через Альпы."
     },
     {
      "who": "Anna",
      "en": "Ooh, tempting. **The weather** in northern Italy in October can be unpredictable, though, whereas **the Canary Islands** stay warm all autumn.",
      "ru": "О, заманчиво. Правда, погода на севере Италии в октябре бывает непредсказуемой, тогда как на Канарских островах тепло всю осень."
     },
     {
      "who": "Paul",
      "en": "True, and **flight prices** drop sharply once summer ends. Wait — did you read that article in **the Guardian** about overtourism?",
      "ru": "Верно, и цены на перелёты резко падают, как только заканчивается лето. Погоди — ты читала ту статью в The Guardian про овертуризм?"
     },
     {
      "who": "Anna",
      "en": "Yeah, it said **the locals** in popular coastal towns are pushing back because **housing** has become unaffordable for **the young**.",
      "ru": "Да, там писали, что местные в популярных прибрежных городах сопротивляются, потому что жильё стало недоступным для молодёжи."
     },
     {
      "who": "Paul",
      "en": "Fair point — that's **a good reason** to pick smaller off-season spots instead of crowded resorts.",
      "ru": "Справедливое замечание — это отличная причина выбрать небольшие локации в несезон вместо переполненных курортов."
     },
     {
      "who": "Anna",
      "en": "Agreed! Let's check trains to **Lake Como** tonight — **the freedom** of travelling off-season is unbeatable.",
      "ru": "Согласна! Давай сегодня вечером глянем поезда до озера Комо — свобода путешествий вне сезона ни с чем не сравнима."
     }
    ]
   },
   "monologue": {
    "intro": "Вступление к эссе-размышлению или подкасту о влиянии технологий на образование.",
    "en": "\"**The internet** has completely reshaped **modern education**, yet **the gap** between **the privileged** and **the disadvantaged** hasn't magically vanished. In theory, **knowledge** is free and available to anyone with a connection — whether you live in **Tokyo**, **the Philippines**, or a small town in **Eastern Europe**. In practice, however, **the quality** of what you learn still depends heavily on guidance. **The young** today have access to endless videos and tools, but without **a clear understanding** of how to filter sources, **information** quickly turns into noise. What schools really need to teach isn't how to memorize dates from **the history of Europe**, but how to think critically in **the digital age**.\"",
    "ru": "*Перевод:* «Интернет полностью перекроил современное образование, но разрыв между обеспеченными и малоимущими не исчез волшебным образом. В теории знания бесплатны и доступны каждому, у кого есть связь — живёшь ли ты в Токио, на Филиппинах или в маленьком городке в Восточной Европе. На практике же качество того, чему ты учишься, всё ещё сильно зависит от наставничества. У сегодняшней молодёжи есть доступ к бесконечным видео и инструментам, но без чёткого понимания, как фильтровать источники, информация быстро превращается в шум. Чему школам действительно нужно учить — так это не заучиванию дат из истории Европы, а критическому мышлению в цифровую эпоху»."
   }
  }
 },
 {
  "id": "b2-23",
  "level": "B2",
  "title": "Gerund / infinitive полностью: perfect и passive формы, прил. + предлог + -ing, me/my doing",
  "goal": "Использую все формы герундия и инфинитива",
  "match": [
   "gerund infinitive B2",
   "perfect infinitive",
   "perfect gerund",
   "прилагательное + предлог + ing",
   "to have done",
   "having done",
   "me vs my doing",
   "Gerund / infinitive полностью: perfect и passive формы, прил. + предлог + -ing, me/my doing"
  ],
  "tags": [
   "gerund/infinitive",
   "prepositions",
   "passive",
   "formal/informal"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На A2–B1 ты выучил списки глаголов с `-ing` и `to V1` (включая `remember / stop / try`). Но на B2 этого уже мало: как сказать «Он, кажется, **забыл** про встречу» (действие раньше!), «Она гордится тем, что **выиграла** грант», «Я **с нетерпением жду** поездки» (почему после `to` вдруг стоит `-ing`?!), или в деловом письме вежливо написать «Мы ценим, что **вы уделили** время»? Этот урок закрывает **всю** матрицу герундия и инфинитива — на 100%."
   },
   {
    "type": "h",
    "text": "1. Полная матрица форм инфинитива и герундия"
   },
   {
    "type": "p",
    "text": "В английском и у инфинитива, и у герундия есть **время** (одновременно vs раньше) и **залог** (актив vs пассив):"
   },
   {
    "type": "table",
    "head": [
     "Форма",
     "Инфинитив (`to`)",
     "Герундий (`-ing`)",
     "Когда нужна",
     "Пример"
    ],
    "rows": [
     [
      "**Simple Active**",
      "to + V1",
      "V-ing",
      "Действие одновременно или в будущем",
      "She seems **to enjoy** her job. / I enjoy **cooking**."
     ],
     [
      "**Continuous Active**",
      "to be + V-ing",
      "—",
      "Процесс прямо сейчас (часто после *seem, appear, pretend, claim*)",
      "He pretended **to be working** when the boss walked in. — *Он притворился, что работает, когда вошёл босс.*"
     ],
     [
      "**Simple Passive**",
      "to be + V3",
      "being + V3",
      "Действие направлено на объект",
      "The roof needs **to be fixed**. / I hate **being rushed**."
     ],
     [
      "**Perfect Active**",
      "to have + V3",
      "having + V3",
      "Действие произошло **РАНЬШЕ** главного глагола",
      "I'm glad **to have met** you. / He denied **having lied**. — *Он отрицал, что солгал.*"
     ],
     [
      "**Perfect Passive**",
      "to have been + V3",
      "having been + V3",
      "Пассивное действие **РАНЬШЕ** главного глагола",
      "She seems **to have been promoted**. / He complained about **having been misled**. — *Он пожаловался, что его ввели в заблуждение.*"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Живые примеры на Perfect-формы (звезда уровня B2!):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You seem **to have left** your charger in the conference room.",
      "ru": "Похоже, ты оставил зарядку в переговорной.",
      "audio": "b2-23-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She claimed **to have been working** on the script since January.",
      "ru": "*Она утверждала, что работает над сценарием с января.* (Perfect Continuous Infinitive: `to have been + V-ing`!).",
      "audio": "b2-23-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm sorry **to have kept** you waiting in the rain.",
      "ru": "Прости, что заставил тебя ждать под дождём.",
      "audio": "b2-23-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He regretted **having turned down** the internship in Berlin.",
      "ru": "*Он пожалел, что отказался от стажировки в Берлине.* (⚡ После `regret, admit, deny, remember` простой герундий `turning down` тоже возможен и чаще звучит в живой речи; `having turned down` сильнее подчёркивает завершённость в прошлом).",
      "audio": "b2-23-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She was thrilled **to have been chosen** for the final round.",
      "ru": "Она была в восторге от того, что её выбрали в финальный раунд.",
      "audio": "b2-23-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. `Прилагательное + предлог + V-ing` (и коварный предлог `to`!)"
   },
   {
    "type": "p",
    "text": "Железное правило английского: **после ЛЮБОГО предлога глагол ВСЕГДА стоит в форме `V-ing`**. На уровне B2 нужно автоматически знать связки «прилагательное + правильный предлог»:"
   },
   {
    "type": "table",
    "head": [
     "Предлог",
     "Частые прилагательные уровня B2",
     "Пример"
    ],
    "rows": [
     [
      "**of**",
      "capable, guilty, proud, tired, sick, fond, afraid, ashamed, aware",
      "She's completely **capable of running** the studio herself. — *Она полностью способна сама управлять студией.*"
     ],
     [
      "**at**",
      "good, bad, brilliant, hopeless, surprised, amazed",
      "I'm **hopeless at remembering** people's names. — *Я безнадёжен в запоминании имён.*"
     ],
     [
      "**in**",
      "interested, involved, absorbed, experienced, successful",
      "Are you **interested in testing** our beta build? — *Тебе интересно протестировать нашу бета-сборку?*"
     ],
     [
      "**on**",
      "keen, focused, hooked, intent",
      "He's really **keen on learning** Japanese before his trip. — *Он очень загорелся выучить японский перед поездкой.*"
     ],
     [
      "**with**",
      "fed up, bored, obsessed, satisfied, disappointed",
      "We're **fed up with waiting** for the supplier to reply. — *Мы сыты по горло ожиданием ответа от поставщика.*"
     ],
     [
      "**for**",
      "responsible, famous, grateful, known, ready",
      "Who's **responsible for updating** the client spreadsheet? — *Кто отвечает за обновление таблицы клиентов?*"
     ],
     [
      "**about**",
      "worried, excited, anxious, nervous, enthusiastic, crazy",
      "I'm **excited about launching** the new channel next week. — *Я в предвкушении запуска нового канала на следующей неделе.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Главная ловушка B2 — когда `to` это ПРЕДЛОГ, а не частица инфинитива!**"
   },
   {
    "type": "p",
    "text": "После этих выражений **ВСЕГДА идёт `V-ing`** (или существительное), никогда `V1`!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**look forward to + V-ing**: *I look forward to **hearing** from you.*",
      "ru": "С нетерпением жду ответа.",
      "audio": "b2-23-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**be / get used to + V-ing**: *I'm still getting used to **waking** up at 7 a.m.* — *Я всё ещё привыкаю вставать в семь утра.* (Не путай с `used to + V1`",
      "ru": "привычка в прошлом!).",
      "audio": "b2-23-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**object to + V-ing**: *Several residents objected to **building** a car park here.*",
      "ru": "Несколько жильцов возражали против строительства парковки здесь.",
      "audio": "b2-23-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**be committed / dedicated to + V-ing**: *We're committed to **reducing** our carbon footprint.*",
      "ru": "Мы твёрдо намерены сократить наш углеродный след.",
      "audio": "b2-23-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**be opposed to / in addition to / confess to + V-ing**: *In addition to **editing** videos, he designs thumbnails.*",
      "ru": "Помимо монтажа видео, он делает превью.",
      "audio": "b2-23-10.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Выбор регистра: `me doing` vs `my doing` (притяжательное местоимение перед герундием)"
   },
   {
    "type": "p",
    "text": "Как сказать «Ты не против, **если я открою** окно?» или «Я ценю, **что ты помог**»? Перед герундием можно поставить исполнителя действия в двух формах:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Разговорный и нейтральный стиль (объектный падеж `me / him / her / them / Tom`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Do you mind **me opening** the window?",
      "ru": "Ты не против, если я открою окно?",
      "audio": "b2-23-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I can't stand **him interrupting** every call.",
      "ru": "Терпеть не могу, когда он перебивает на каждом созвоне.",
      "audio": "b2-23-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Формальный и деловой стиль (притяжательный падеж `my / his / her / their / Tom's`):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We truly appreciate **your taking** the time to review our proposal.",
      "ru": "Мы искренне ценим, что вы уделили время изучению нашего предложения.",
      "audio": "b2-23-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "They objected to **his leaving** the project mid-quarter.",
      "ru": "Они возражали против его ухода из проекта посреди квартала.",
      "audio": "b2-23-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Tom's arriving** late delayed the entire shoot. — *Опоздание Тома задержало всю съёмку.* (⚡ В самом **начале** предложения как подлежащее притяжательная форма `Tom's / His arriving`",
      "ru": "единственный грамотный вариант!).",
      "audio": "b2-23-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`look forward to see` ❌:** увидев `to`, мозг автоматически ставит первую форму. Проверяй себя: если после `to` можно поставить существительное (*look forward to the weekend*), значит `to`",
      "ru": "предлог, и после него нужно **`V-ing`** (*look forward to seeing you*) ✅!",
      "audio": "b2-23-16.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Ложные предлоги из русского:**"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "хороший **в** → НЕ *good in* ❌, а **`good at`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "бояться (кого/чего) → **`afraid of`** ✅ (не *afraid from* ❌)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "устать **от** → **`tired of`** ✅ (не *tired from* ❌ в значении «надоело»; `tired from` — только физическая усталость от нагрузки, *tired from running*)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "зависеть от / гордиться → **`proud of`** ✅ (не *proud with* ❌)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Пропущенный перфект в инфинитиве:** «Похоже, он уже ушёл» — ❌ *He seems to left* / *He seems to leave already* → ✅ **`He seems to have left already`**."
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
     "В экзаменах B2/C1 и деловых письмах конструкции вроде *We appreciate **your** helping us* и *She seems **to have forgotten*** сразу сигнализируют о высоком уровне владения языком."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В живом разговоре после `mind` (`Do you mind me sitting here?`) и `remember` (`I remember him saying that`) объектная форма `me / him` звучит в 10 раз естественнее, чем книжное `my / his`."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I look forward to see you at the conference next week!",
      "good": "**I look forward to seeing you at the conference next week!**",
      "why": "В выражении `look forward to` слово `to` является предлогом, поэтому после него ставится `V-ing`."
     },
     {
      "bad": "He seems to forget our agreement from last month",
      "good": "**He seems to have forgotten our agreement from last month.**",
      "why": "Действие произошло раньше момента речи → нужен перфектный инфинитив `to have + V3`."
     },
     {
      "bad": "She's really good in organizing large events",
      "good": "**She's really good at organizing large events.**",
      "why": "После `good / bad / brilliant / hopeless` используется предлог **`at`**, а не `in`."
     },
     {
      "bad": "I'm not used to drive on the left side of the road yet",
      "good": "**I'm not used to driving on the left side of the road yet.**",
      "why": "`Be / get used to` («привыкнуть к») требует `V-ing`, в отличие от `used to + V1` («раньше делал»)."
     },
     {
      "bad": "Him arriving late annoyed the entire crew",
      "good": "**His arriving late annoyed the entire crew.**",
      "why": "В позиции подлежащего в начале предложения перед герундием ставится притяжательная форма (`His / Tom's`), а не объектная (`Him`)."
     },
     {
      "bad": "They are proud with winning the regional design prize",
      "good": "**They are proud of winning the regional design prize.**",
      "why": "Правильное управление прилагательного `proud` — предлог **`of`**."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-23-q01",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "Потому что `seem` всегда требует `have`",
     "Потому что путаница произошла раньше (в прошлом), а вывод делается сейчас",
     "Потому что это пассивный залог",
     "Потому что действие происходит прямо сейчас"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"she seems to have mixed me up with another candidate\"*) почему использовано `to have mixed`, а не `to mix`?",
    "explain": "Перфектный инфинитив `to have + V3` показывает предшествующее действие."
   },
   {
    "id": "b2-23-q02",
    "type": "choice",
    "tag": "gerund/infinitive",
    "options": [
     "She decided to change her career path",
     "He used to live near the harbour",
     "Several engineers objected to rushing the security audit",
     "We expect to finish by Friday"
    ],
    "answer": 2,
    "prompt": "В каком предложении слово `to` является **предлогом**, поэтому после него обязателен герундий (`V-ing`)?",
    "explain": "Глагол `object to` («возражать против чего-то») содержит предлог `to`, после которого всегда идёт `V-ing`."
   },
   {
    "id": "b2-23-q03",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "to sleep",
     "to be sleeping",
     "sleeping",
     "having slept"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "He pretended ___ when the teacher glanced at the back row.",
    "explain": "Процесс, который человек изображал прямо в тот момент, передаётся длительным инфинитивом `to be + V-ing`."
   },
   {
    "id": "b2-23-q04",
    "type": "fill",
    "tag": "gerund/infinitive",
    "options": [
     "of fixing",
     "about fixing",
     "with fixing",
     "at fixing"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'm completely fed up ___ the exact same Wi-Fi issue every single Monday!",
    "explain": "Устойчивая связка — `fed up with + V-ing` («сыт по горло»)."
   },
   {
    "id": "b2-23-q05",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери фразу («Она, похоже, получила повышение в прошлом месяце» — перфектный пассивный инфинитив)",
    "tiles": [
     "She",
     "seems",
     "to",
     "have",
     "been",
     "promoted",
     "last month.",
     "being",
     "promoting"
    ],
    "extra": 2,
    "answer": "She seems to have been promoted last month.",
    "explain": "Прошлое + пассив в инфинитиве = `to have been + V3`."
   },
   {
    "id": "b2-23-q06",
    "type": "build",
    "tag": "gerund/infinitive",
    "prompt": "Собери деловую фразу («Мы искренне ценим, что вы уделили время ответу»)",
    "tiles": [
     "We",
     "really",
     "appreciate",
     "your",
     "taking",
     "the time",
     "to reply.",
     "you to take",
     "take"
    ],
    "extra": 2,
    "answer": "We really appreciate your taking the time to reply.",
    "explain": "Формальный деловой стиль использует `appreciate + притяжательное (your) + V-ing`."
   },
   {
    "id": "b2-23-q07",
    "type": "fix",
    "tag": "gerund/infinitive",
    "prompt": "Найди ошибку",
    "text": "In addition to edit podcasts, Max writes scripts for YouTube.",
    "answer": 3,
    "fixed": "In addition to editing podcasts, Max writes scripts for YouTube.",
    "explain": "В `in addition to` слово `to` — предлог, после которого нужен герундий `V-ing`."
   },
   {
    "id": "b2-23-q08",
    "type": "type",
    "tag": "gerund/infinitive",
    "prompt": "Переведи на английский: «Я с нетерпением жду встречи с тобой в пятницу» (используй *look forward to*).",
    "answer": "I'm looking forward to seeing you on Friday.",
    "accept": [
     "I look forward to seeing you on Friday.",
     "I look forward to meeting you on Friday."
    ],
    "explain": "После `look forward to` всегда ставится герундий (`seeing / meeting`)."
   },
   {
    "id": "b2-23-q09",
    "type": "listen",
    "tag": "gerund/infinitive",
    "options": [
     "Что его попросили написать титры",
     "Что его имя забыли включить в титры (пассивное событие в прошлом)",
     "Что он сам забыл добавить титры",
     "Что титры ещё не готовы"
    ],
    "answer": 1,
    "audio": "He complained about having been left off the credits.",
    "prompt": "Что именно возмутило этого человека?",
    "explain": "`having been left off` — перфектный пассивный герундий (действие совершили над ним раньше)."
   },
   {
    "id": "b2-23-q10",
    "type": "dialog",
    "tag": "gerund/infinitive",
    "options": [
     "to manage",
     "of managing",
     "at managing",
     "for managing"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Katya",
      "en": "Are you sure you can handle the live stream solo?"
     },
     {
      "who": "Nikita",
      "en": "Totally — I'm more than capable ___ both the camera switch and audio levels."
     },
     {
      "who": "Katya",
      "en": "Awesome, you've got this!"
     }
    ],
    "explain": "Прилагательное `capable` всегда управляет предлогом `of + V-ing`."
   }
  ],
  "summary": {
   "text": "Держи в голове всю 4-клеточную матрицу: прошлое передаётся через **`to have + V3` / `having + V3`**, пассив — через **`to be + V3` / `being + V3`**, а пассив в прошлом — через **`to have been + V3` / `having been + V3`**. После любых предлогов (включая коварное `to` в `look forward to`, `object to`, `be used to`) ставь **`V-ing`**, а перед герундием выбирай `me doing` для живого диалога и `my doing` для деловых писем и начала предложения.",
   "example": {
    "en": "I really appreciate your having taken the time to review the draft, and I look forward to hearing your thoughts.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "'Tis better to have loved and lost / Than never to have loved at all.",
     "src": "Альфред Теннисон, поэма «In Memoriam A.H.H.» (1850)",
     "ru": "«Лучше любить и потерять, чем не любить вовсе.»",
     "why": "перфектный инфинитив `to have loved` — действие, которое уже произошло по отношению к моменту оценки. Отрицание `never` стоит перед `to`."
    }
   ],
   "dialogue": {
    "intro": "Вика и Дэн обсуждают подготовку к собеседованию и странное письмо от рекрутера.",
    "lines": [
     {
      "who": "Vika",
      "en": "Hey Dan, do you mind **me borrowing** your ring light for my interview tomorrow?",
      "ru": "Привет, Дэн, ты не против, если я одолжу твою кольцевую лампу на завтрашнее собеседование?"
     },
     {
      "who": "Dan",
      "en": "Not at all! Wait — is this for the product design role you were so **excited about applying** for?",
      "ru": "Вообще не против! Погоди — это на ту вакансию продуктового дизайнера, на которую ты так горела желанием податься?"
     },
     {
      "who": "Vika",
      "en": "Yep! Honestly, I'm **terrified of freezing** up on the technical questions, though I'm pretty **confident in explaining** my portfolio.",
      "ru": "Ага! Честно, я до ужаса боюсь зависнуть на технических вопросах, хотя довольно уверенно рассказываю о своём портфолио."
     },
     {
      "who": "Dan",
      "en": "You'll smash it. By the way, did the recruiter ever reply about the interview format?",
      "ru": "Ты их порвёшь. Кстати, рекрутер в итоге ответила про формат собеседования?"
     },
     {
      "who": "Vika",
      "en": "Yeah, she apologized for **having sent** the wrong calendar link earlier — she seems **to have mixed** me up with another candidate!",
      "ru": "Да, она извинилась за то, что раньше прислала не ту ссылку на календарь — похоже, она перепутала меня с другим кандидатом!"
     },
     {
      "who": "Dan",
      "en": "Haha, classic. At least she caught it. And how are you feeling about **relocating** if you get the offer?",
      "ru": "Ха-ха, классика. Хорошо хоть заметила. А как ты вообще относишься к переезду, если получишь оффер?"
     },
     {
      "who": "Vika",
      "en": "Actually, I'm completely **fed up with commuting** two hours a day, so I'm really **looking forward to living** closer to the office.",
      "ru": "Вообще-то я по горло сыта двухчасовой дорогой на работу каждый день, так что с нетерпением жду возможности жить ближе к офису."
     },
     {
      "who": "Dan",
      "en": "Makes total sense. Hey, I'm **hopeless at** mock interviews, but I'm **happy to have** a quick look at your case study slides tonight if you want.",
      "ru": "Абсолютно логично. Слушай, я безнадёжен в тренировочных собеседованиях, но с радостью быстро гляну твои слайды с кейсом сегодня вечером, если хочешь."
     },
     {
      "who": "Vika",
      "en": "Oh, I'd really appreciate **your taking** a look! Wait — you're still **used to working** late, right?",
      "ru": "О, я была бы очень признательна, если бы ты взглянул! Погоди — ты же всё ещё привык работать допоздна, да?"
     },
     {
      "who": "Dan",
      "en": "Always. Send them over around nine!",
      "ru": "Всегда. Скидывай около девяти!"
     }
    ]
   },
   "monologue": {
    "intro": "Отзыв о своём первом годе самостоятельного изучения программирования в блоге.",
    "en": "\"Looking back, I'm genuinely **proud of having built** two working desktop tools completely from scratch this year. Twelve months ago, I was **hopeless at reading** even basic error messages and **tired of feeling** stuck every twenty minutes. At first, I really **objected to spending** hours on fundamentals instead of jumping straight into flashy apps, and I **regret having skipped** proper version control on my first project — I lost a whole weekend of work! Now, though, I'm finally **used to debugging** calmly, and I seem **to have developed** real intuition for how scripts fit together. I'm **looking forward to shipping** my first public release next month.\"",
    "ru": "*Перевод:* «Оглядываясь назад, я искренне горжусь тем, что за этот год полностью с нуля собрал два рабочих десктопных инструмента. Двенадцать месяцев назад я был безнадёжен в чтении даже базовых сообщений об ошибках и устал чувствовать, что застреваю каждые двадцать минут. Сначала я реально противился тому, чтобы тратить часы на базу вместо того, чтобы сразу прыгнуть в красивые приложения, и жалею, что пропустил нормальный контроль версий в первом проекте — я потерял целые выходные работы! Но сейчас я наконец привык спокойно отлаживать код и, кажется, развил настоящую интуицию, как скрипты стыкуются друг с другом. С нетерпением жду публикации своего первого публичного релиза в следующем месяце»."
   }
  }
 },
 {
  "id": "b2-24",
  "level": "B2",
  "title": "Регистр: формальный и неформальный английский",
  "goal": "Переключаюсь между формальным и разговорным английским",
  "match": [
   "регистр",
   "формальный и неформальный английский",
   "formal vs informal",
   "деловой стиль",
   "латинские глаголы и фразовые глаголы",
   "стиль речи",
   "Регистр: формальный и неформальный английский"
  ],
  "tags": [
   "register",
   "formal/informal",
   "writing",
   "vocabulary"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На A1–B1 главная задача — просто донести мысль без грубых ошибок. На уровне B2 появляется новое измерение — **уместность (register)**. Одно и то же грамматически верное предложение может сделать тебя звездой переговоров или испортить впечатление за три секунды. Написать заказчику *«Hey, sorry I messed up, gonna send the stuff ASAP»* — непрофессионально. Но сказать другу в баре *«I regret to inform you that I must decline your invitation due to fatigue»* — не менее странно! Умение свободно переключать **регистр** (формальный, нейтральный/полуформальный и неформальный) — ключевой навык уровня B2 и обязательный критерий оценки в B2 First и IELTS Writing."
   },
   {
    "type": "h",
    "text": "Пять главных рычагов переключения регистра"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Рычаг 1. Лексика: фразовые глаголы (германские) ↔ однословные глаголы (латинские/французские)"
   },
   {
    "type": "p",
    "text": "Исторически после норманнского завоевания в английском сложилось «двухэтажное» строение словаря: короткие живые слова и фразовые глаголы живут на первом этаже (разговор), а длинные слова латинского корня — на втором (эссе, отчёты, договоры)."
   },
   {
    "type": "table",
    "head": [
     "Неформальный / разговорный",
     "Формальный / деловой",
     "Значение"
    ],
    "rows": [
     [
      "**put off**",
      "**postpone / defer**",
      "отложить"
     ],
     [
      "**find out**",
      "**discover / ascertain**",
      "выяснить"
     ],
     [
      "**look into**",
      "**investigate / examine**",
      "разобраться, изучить"
     ],
     [
      "**turn down**",
      "**decline / reject**",
      "отклонить"
     ],
     [
      "**carry out**",
      "**conduct / execute**",
      "провести (исследование, работу)"
     ],
     [
      "**get in touch (with)**",
      "**contact**",
      "связаться"
     ],
     [
      "**sort out**",
      "**resolve / address**",
      "уладить, решить проблему"
     ],
     [
      "**come up with**",
      "**propose / devise**",
      "предложить, придумать"
     ],
     [
      "**get rid of**",
      "**eliminate / remove**",
      "избавиться"
     ],
     [
      "**ask for**",
      "**request**",
      "попросить, запросить"
     ],
     [
      "**tell / let sb know**",
      "**inform / notify**",
      "сообщить, уведомить"
     ],
     [
      "**help**",
      "**assist**",
      "помочь"
     ],
     [
      "**a lot of / loads of**",
      "**numerous / a considerable amount of**",
      "много"
     ],
     [
      "**enough**",
      "**sufficient**",
      "достаточно"
     ],
     [
      "**cheap / pricey**",
      "**inexpensive / costly**",
      "дешёвый / дорогой"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Рычаг 2. Сокращения и обрывки фраз"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Неформально:** *I'm, won't, didn't, gonna, wanna, info, doc, ASAP, TV, fridge* — и пропуск подлежащего (*Sounds good! Looking forward to it!*)."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Формально:** **никаких сокращений** (`I am, will not, did not`), полные слова (`information, document, as soon as possible, television, refrigerator`), полная структура предложения."
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Рычаг 3. Грамматика: личный актив ↔ пассив, номинализация и сложные связки"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Неформально:** актив, личные `I / you / we`, `get-passive`, предлог в конце (`The manager I talked to`)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*We checked the numbers and found out why sales dropped.*",
      "ru": "Мы проверили цифры и выяснили, почему упали продажи.",
      "audio": "b2-24-01.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Формально:** пассив и безличность, **номинализация** (замена глагола существительным: *decide → reach a decision*, *fail → the failure of…*), предлог перед `whom/which`."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*An analysis of the figures was conducted to determine the cause of the decline in sales.*",
      "ru": "Был проведён анализ показателей для установления причины снижения продаж.",
      "audio": "b2-24-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Рычаг 4. Слова-связки (Linkers)"
   },
   {
    "type": "table",
    "head": [
     "Функция",
     "Неформальный стиль",
     "Формальный стиль"
    ],
    "rows": [
     [
      "Контраст",
      "*but, though, still*",
      "*however, nevertheless, whereas, on the contrary*"
     ],
     [
      "Результат",
      "*so, that's why*",
      "*therefore, consequently, thus, as a result*"
     ],
     [
      "Добавление",
      "*also, plus, besides, on top of that*",
      "*furthermore, moreover, in addition*"
     ],
     [
      "Пример",
      "*like, say*",
      "*for instance, such as, namely*"
     ],
     [
      "Итог",
      "*anyway, all in all, long story short*",
      "*in conclusion, to summarize, ultimately*"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Рычаг 5. Письма: три уровня переписки (а не два!)"
   },
   {
    "type": "p",
    "text": "Вот суперважная тонкость современного английского, про которую молчат старые учебники: **90% деловых писем сегодня пишутся в ПОЛУФОРМАЛЬНОМ (semi-formal) регистре**, а не в сухом канцелярите XIX века!"
   },
   {
    "type": "p",
    "text": "Посмотри на одну и ту же просьбу — перенести созвон — в **трёх** регистрах:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Неформальный (другу / близкому коллеге в Slack):**"
    ]
   },
   {
    "type": "p",
    "text": "*Hey Sam! Really sorry, something crazy just came up — any chance we could push our call to Thursday? Let me know! Cheers, N.*"
   },
   {
    "type": "p",
    "text": "*(Привет, Сэм! Очень извини, тут внезапно вылезла жесть — есть шанс перенести наш созвон на четверг? Дай знать! Пока, Н.)*"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Полуформальный (современный клиент / HR / партнёр — золотой стандарт бизнеса!):**"
    ]
   },
   {
    "type": "p",
    "text": "*Hi Sam, I'm afraid an urgent deadline has come up on our end. Would it be possible to reschedule our call to Thursday afternoon? Apologies for the inconvenience — please let me know what time works best for you. Best regards, Nikita*"
   },
   {
    "type": "p",
    "text": "*(Здравствуйте, Сэм! Боюсь, с нашей стороны возник срочный дедлайн. Возможно ли перенести наш созвон на вторую половину дня в четверг? Извините за неудобства — дайте, пожалуйста, знать, какое время вам лучше подойдёт. С наилучшими пожеланиями, Никита)*"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Строго формальный (жалоба, госорган, юридическое письмо, университет, экзаменационное формальное письмо):**"
    ]
   },
   {
    "type": "p",
    "text": "*Dear Mr Harris, I am writing to request that our meeting scheduled for Tuesday be postponed until Thursday, owing to an unforeseen scheduling conflict. I sincerely apologize for any inconvenience this may cause. I look forward to hearing from you at your earliest convenience. Yours sincerely, Nikita Petrov*"
   },
   {
    "type": "p",
    "text": "*(Уважаемый г-н Харрис, пишу с просьбой перенести нашу встречу, запланированную на вторник, на четверг ввиду непредвиденного наложения графиков. Искренне приношу извинения за возможные неудобства. С нетерпением жду вашего ответа в удобное для вас время. Искренне ваш, Никита Петров)*"
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "**Правило подписей в британском формальном письме (любимый вопрос B2 First!):**"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Знаешь фамилию получателя (`Dear Mr Harris / Dear Ms Clark`) → **`Yours sincerely`**."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Не знаешь имени (`Dear Sir or Madam`) → **`Yours faithfully`**."
    ]
   },
   {
    "type": "p",
    "text": "*(Подсказка для памяти: `S` и `S` вместе не дружат! **S**ir → **f**aithfully; без Sir → **s**incerely).*"
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Смешение стилей» (Register clash):** самая частая ошибка в письмах и эссе B2 — начать формально (`Dear Hiring Manager, I am writing to apply...`), а в третьем абзаце внезапно выдать *Anyway, I'm super stoked to work with your awesome guys!* ❌. Выбрал регистр — держи его от первой до последней строки."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Русская прямолинейность в деловой переписке:** в русском «Пришлите договор до пятницы» звучит нормально. В английском *Send me the contract by Friday* звучит грубо и приказно. Смягчай просьбы: *Could you please send over the contract by Friday?* (полуформально) или *I would be grateful if you could forward the contract by Friday* (формально)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Устаревший канцелярит:** не используй мёртвые фразы вроде *Herewith please find attached* или *I remain your humble servant* — современные носители воспринимают их как музейный экспонат. Вполне достаточно ясного *Please find the contract attached* (или *I have attached the contract for your review*)."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK в деловом регистре"
   },
   {
    "type": "p",
    "text": "Американская деловая культура заметно **неформальнее** британской: американский топ-менеджер может легко ответить *Hi Nikita, sounds great — thanks!* с первого письма, а подпись `Yours faithfully` в США почти не используется (там стандарт — `Sincerely,` или `Best regards,`). Британцы дольше сохраняют вежливую дистанцию и обожают смягчители вроде *I'm afraid…*, *Would you mind…*, *Slightly delayed*."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Dear Sir or Madam, … Yours sincerely, Anna Ivanova",
      "good": "**Dear Sir or Madam, … Yours faithfully, Anna Ivanova.**",
      "why": "Когда имя получателя неизвестно (`Dear Sir or Madam`), в британском стандарте используется `Yours faithfully` (`Yours sincerely` — только с фамилией: `Dear Mr Brown`)."
     },
     {
      "bad": "In conclusion, I think this policy is totally crazy and we gotta get rid of it. *(в академическом эссе)*",
      "good": "**In conclusion, this policy appears counterproductive and ought to be eliminated.**",
      "why": "Сленг (`totally crazy`), сокращения (`gotta`) и разговорные фразовые глаголы (`get rid of`) недопустимы в формальном эссе."
     },
     {
      "bad": "Send me the revised invoice by tomorrow! *(клиенту или партнёру)*",
      "good": "**Could you please send over the revised invoice by tomorrow?** *(или формальнее: **I would be grateful if you could forward the revised invoice by tomorrow.**)*",
      "why": "Голый императив в деловом английском воспринимается как грубый приказ."
     },
     {
      "bad": "I am writing to let you know that I can't come to the seminar. *(в официальном письме)*",
      "good": "**I am writing to inform you that I will be unable to attend the seminar.**",
      "why": "Убираем сокращение `can't` и меняем разговорные `let you know / come` на `inform / attend`."
     },
     {
      "bad": "Dear Mr Smith, Hi! How are you doing?",
      "good": "**Dear Mr Smith,** *(и сразу суть дела, без `Hi!`)*",
      "why": "Не смешивай строго формальное обращение и неформальное приветствие."
     },
     {
      "bad": "Tell me if you need more info ASAP. *(в полуформальном/формальном письме)*",
      "good": "**Please let me know if you require any further information.**",
      "why": "Аббревиатуры вроде `info` и `ASAP` подходят только для неформальных внутренних чатов."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-24-q01",
    "type": "choice",
    "tag": "register",
    "options": [
     "`work → weekend`",
     "`push back → postpone`",
     "`users → payment`",
     "`bug → patience`"
    ],
    "answer": 1,
    "prompt": "В **Монологе** (Версия 1 → Версия 2) какая пара точно показывает замену неформального фразового глагола на формальный латинский аналог?",
    "explain": "Фразовый глагол `push back` (сдвинуть) в формальном регистре заменяется однословным латинским `postpone`."
   },
   {
    "id": "b2-24-q02",
    "type": "choice",
    "tag": "register",
    "options": [
     "Dear Ms Patel → Yours sincerely",
     "Dear Sir or Madam → Yours faithfully",
     "Dear Sir or Madam → Yours sincerely",
     "Hi Mark → Best regards"
    ],
    "answer": 2,
    "prompt": "Выбери **НЕПРАВИЛЬНУЮ** пару «обращение — подпись» для британского формального письма:",
    "explain": "С `Dear Sir or Madam` в британском формальном письме используется `Yours faithfully`, а не `Yours sincerely`."
   },
   {
    "id": "b2-24-q03",
    "type": "fill",
    "tag": "register",
    "options": [
     "carry out a lot of",
     "conduct",
     "do loads of",
     "sort out"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "(Формальный отчёт) The research team will ___ a comprehensive survey next quarter.",
    "explain": "`conduct a survey` — точная формальная коллокация (вместо разговорного `do / carry out`)."
   },
   {
    "id": "b2-24-q04",
    "type": "fill",
    "tag": "register",
    "options": [
     "plus",
     "anyway",
     "nevertheless",
     "like"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "(Академическое эссе) Remote work reduces commuting costs; ___, it can sometimes weaken team cohesion.",
    "explain": "Для формального контраста после точки с запятой подходит `nevertheless` (или `however`)."
   },
   {
    "id": "b2-24-q05",
    "type": "build",
    "tag": "register",
    "prompt": "Собери вежливую формальную просьбу («Я был бы признателен, если бы вы подтвердили получение»)",
    "tiles": [
     "I",
     "would",
     "be",
     "grateful",
     "if",
     "you",
     "could",
     "confirm",
     "receipt.",
     "tell",
     "can"
    ],
    "extra": 2,
    "answer": "I would be grateful if you could confirm receipt.",
    "explain": "Формальная просьба строится через `would be grateful if you could + V1`."
   },
   {
    "id": "b2-24-q06",
    "type": "build",
    "tag": "register",
    "prompt": "Собери формальный вариант фразы *\"We found out why it failed\"* («Было проведено расследование для установления причины сбоя»)",
    "tiles": [
     "An",
     "investigation",
     "was",
     "conducted",
     "to",
     "determine",
     "the",
     "cause",
     "of the failure.",
     "got",
     "found"
    ],
    "extra": 2,
    "answer": "An investigation was conducted to determine the cause of the failure.",
    "explain": "Формальный стиль сочетает пассив (`was conducted`), номинализацию (`investigation`, `failure`) и латинский глагол `determine`."
   },
   {
    "id": "b2-24-q07",
    "type": "fix",
    "tag": "register",
    "prompt": "Найди ошибку",
    "text": "I regret to inform you that I won't be able to attend the board meeting.",
    "answer": 7,
    "fixed": "I regret to inform you that I will not be able to attend the board meeting.",
    "explain": "В строго формальном стиле сокращения вроде `won't` не используются."
   },
   {
    "id": "b2-24-q08",
    "type": "type",
    "tag": "register",
    "prompt": "Замени подчёркнутые разговорные выражения на более формальные (1–2 слова на каждый): *\"We need to **put off** the launch and **get in touch with** our clients.\"*",
    "answer": "postpone ... contact",
    "accept": [],
    "explain": "`put off → postpone`, `get in touch with → contact`."
   },
   {
    "id": "b2-24-q09",
    "type": "listen",
    "tag": "register",
    "options": [
     "Грубый уличный сленг",
     "Полуформальный (вежливый современный деловой стиль)",
     "Сверхформальный юридический стиль XIX века",
     "Академическое эссе"
    ],
    "answer": 1,
    "audio": "I'm afraid we won't be able to make the Tuesday slot — would Thursday afternoon work for you instead?",
    "prompt": "Какой это регистр?",
    "explain": "Есть мягкое `I'm afraid`, вежливый вопрос `would … work for you`, но при этом живое сокращение `I'm / won't` — классический современный полуформальный бизнес-стиль."
   },
   {
    "id": "b2-24-q10",
    "type": "choice",
    "tag": "register",
    "options": [
     "turn down",
     "decline",
     "say no to",
     "pass on"
    ],
    "answer": 1,
    "prompt": "Выбери наиболее уместную реплику для **формального** письма-отказа от предложения о работе:\n    *Dear Ms Carter,*\n    *Thank you very much for offering me the position of Junior Editor. After careful consideration, however, I must unfortunately ___ the offer, as I have accepted another role closer to my home.*\n    *Yours sincerely, Nikita*",
    "explain": "`decline an offer` — вежливый формальный стандарт (в отличие от разговорных `turn down` и `pass on`)."
   }
  ],
  "summary": {
   "text": "Держи единый регистр от приветствия до подписи: в **формальном** английском убирай сокращения, заменяй фразовые глаголы латинскими аналогами (`put off → postpone`, `look into → investigate`), используй пассив, номинализацию и связки (`however, therefore, furthermore`). В повседневной деловой переписке ориентируйся на **полуформальный** стиль — вежливый, но живой и без канцелярита.",
   "example": {
    "en": "We regret to inform you that the conference has been postponed; consequently, we would appreciate it if you could confirm your availability for the revised dates.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "What is a weekend?",
     "src": "вдовствующая графиня Вайолет Кроули, «Аббатство Даунтон» (*Downton Abbey*, 2010, сезон 1, серия 2)",
     "ru": "«Что такое «выходные»?»",
     "why": "аристократка не знает слова *weekend*: сословие, которое не работает, «выходных» не имеет. Шутка построена на разнице регистров и социальных миров."
    }
   ],
   "dialogue": {
    "intro": "Макс помогает Лене переписать слишком резкое и разговорное письмо-жалобу в авиакомпанию.",
    "lines": [
     {
      "who": "Lena",
      "en": "Max, can you glance at this email to the airline before I hit send?",
      "ru": "Макс, можешь глянуть это письмо в авиакомпанию, прежде чем я нажму «отправить»?"
     },
     {
      "who": "Max",
      "en": "Sure, read it out.",
      "ru": "Конечно, зачитай."
     },
     {
      "who": "Lena",
      "en": "\"Hey guys, your flight delay totally messed up my weekend and I had to shell out €180 for a hotel. Can you sort this out and pay me back ASAP? Thanks!\"",
      "ru": "«Привет, ребята, ваша задержка рейса полностью испортила мне выходные, и мне пришлось выложить 180 евро за отель. Можете с этим разобраться и вернуть мне деньги как можно быстрее? Спасибо!»"
     },
     {
      "who": "Max",
      "en": "Oh, Lena, please don't send that! **If** you write like you're texting a mate, customer service will just send you a generic bot reply.",
      "ru": "Ой, Лена, пожалуйста, не отправляй это! Если писать так, будто переписываешься с приятелем, поддержка просто пришлёт тебе шаблонный ответ бота."
     },
     {
      "who": "Lena",
      "en": "Fair point. How do I make it sound serious without sounding like a robot?",
      "ru": "Справедливо. Как сделать его серьёзным, но при этом не звучать как робот?"
     },
     {
      "who": "Max",
      "en": "First, drop \"Hey guys\" and \"ASAP\" — open with \"**Dear Customer Relations Team**,\" and lose all the contractions.",
      "ru": "Во-первых, убери «Hey guys» и «ASAP» — начни с «Dear Customer Relations Team,» и убери все сокращения."
     },
     {
      "who": "Lena",
      "en": "Got it. So instead of \"totally messed up my weekend,\" maybe \"**caused significant disruption to my travel plans**\"?",
      "ru": "Поняла. Значит, вместо «полностью испортила мне выходные», может, «вызвала значительное нарушение моих планов поездки»?"
     },
     {
      "who": "Max",
      "en": "Boom! Much better. And swap \"shell out\" for \"**incur additional expenses**\" — oh, and replace \"sort this out\" with \"**investigate this matter**.\"",
      "ru": "В точку! Гораздо лучше. И замени «выложить» на «понести дополнительные расходы» — а, и поменяй «разобраться» на «рассмотреть данный вопрос»."
     },
     {
      "who": "Lena",
      "en": "Nice! What about asking for the refund?",
      "ru": "Круто! А как попросить о возврате?"
     },
     {
      "who": "Max",
      "en": "Try: \"**I would be grateful if you could reimburse** the enclosed hotel receipt within fourteen days.\"",
      "ru": "Попробуй: «Буду признательна, если вы возместите расходы по приложенному чеку из отеля в течение четырнадцати дней»."
     },
     {
      "who": "Lena",
      "en": "Whoa, that sounds like a lawyer wrote it! Should I sign off with \"Cheers\"?",
      "ru": "Ого, звучит так, будто юрист писал! Подписаться «Cheers»?"
     },
     {
      "who": "Max",
      "en": "Definitely not — since we don't have a name, go with \"**Yours faithfully**.\" Trust me, they'll take you way more seriously.",
      "ru": "Точно нет — раз у нас нет имени получателя, ставь «Yours faithfully». Поверь, тебя воспримут куда серьёзнее."
     }
    ]
   },
   "monologue": {
    "intro": "Две версии одного и того же сообщения — сперва голосовое другу, потом короткое деловое заявление клиенту (наглядный контраст регистров).",
    "en": "\"Hey! Just a quick heads-up — we're **pushing back** the app launch by a week. The devs **found out** about a nasty payment bug last night, so we've got to **sort it out** before letting users in. Honestly, I'm gutted, **plus** it means working Saturday, **but** better safe than sorry!\"\n\"We are writing to **inform** you that the release of the application has been **postponed** by one week. During final testing, our engineering team **identified** a technical issue affecting the payment module, which must be **resolved** prior to public deployment. **Furthermore**, additional security checks will be **conducted** over the weekend. We sincerely apologize for any inconvenience and appreciate your patience.\"",
    "ru": "*Версия 1:* «Привет! Быстрое предупреждение — мы сдвигаем запуск приложения на неделю. Разрабы вчера вечером нашли противный баг с оплатой, так что надо с ним разобраться, прежде чем пускать пользователей. Честно, ужасно обидно, плюс это значит работать в субботу, но лучше перестраховаться!»\n*Версия 2:* «Сообщаем вам, что релиз приложения перенесён на одну неделю. В ходе финального тестирования наша инженерная команда выявила техническую неполадку в платёжном модуле, которую необходимо устранить до публичного запуска. Кроме того, в выходные будут проведены дополнительные проверки безопасности. Искренне приносим извинения за возможные неудобства и благодарим за терпение»."
   }
  }
 },
 {
  "id": "b2-25",
  "level": "B2",
  "title": "Словообразование: приставки и суффиксы",
  "goal": "Строю слова приставками и суффиксами",
  "match": [
   "словообразование",
   "word formation",
   "приставки и суффиксы",
   "prefixes and suffixes",
   "un- dis- mis- over- under- re-",
   "суффиксы существительных и прилагательных",
   "Словообразование: приставки и суффиксы"
  ],
  "tags": [
   "word formation",
   "vocabulary",
   "prefixes",
   "suffixes"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Представь: ты читаешь статью или слушаешь подкаст и встречаешь слово *unpredictability* или *mismanagement*. На уровне A2–B1 рука тянется к словарю. На уровне B2 ты за долю секунды разбираешь слово как конструктор LEGO: `un-` (отрицание) + `predict` (предсказывать) + `-abil-` (способность) + `-ity` (существительное) = «непредсказуемость». **Словообразование (Word Formation)** — это мультипликатор словаря: зная 1 корень и 10 аффиксов, ты автоматически понимаешь и свободно строишь 6–8 новых слов. Кроме того, на экзамене B2 First этому посвящено целое отдельное задание (Use of English Part 3)."
   },
   {
    "type": "h",
    "text": "1. Главные приставки уровня B2 (меняют СМЫСЛ, но не часть речи)"
   },
   {
    "type": "table",
    "head": [
     "Приставка",
     "Значение",
     "Живые примеры с переводом"
    ],
    "rows": [
     [
      "**un-**",
      "«не-» (самая частая с прилагательными и причастиями)",
      "*unreliable* (ненадёжный), *unexpected* (неожиданный), *unfair* (несправедливый), *undo* (отменить действие)"
     ],
     [
      "**dis-**",
      "«не- / противоположное действие» (часто с глаголами и существительными)",
      "*disagree* (не соглашаться), *disappear* (исчезнуть), *dishonest* (нечестный), *discomfort* (дискомфорт)"
     ],
     [
      "**in- / im- / il- / ir-**",
      "«не-» (с латинскими корнями; зависит от первой буквы!)",
      "*inaccurate* (неточный), *impatient* (нетерпеливый — перед `p/m/b`), *illegal* (незаконный — перед `l`), *irrelevant* (неуместный — перед `r`)"
     ],
     [
      "**mis-**",
      "«неправильно, ошибочно» (НЕ просто отрицание!)",
      "*misunderstand* (неправильно понять), *mislead* (ввести в заблуждение), *misspell* (написать с ошибкой), *mismanage* (плохо управлять)"
     ],
     [
      "**over-**",
      "«слишком, сверх меры»",
      "*overpriced* (переоценённый, слишком дорогой), *overthink* (накручивать себя), *overwhelmed* (перегруженный), *overestimate* (переоценить)"
     ],
     [
      "**under-**",
      "«недостаточно, ниже нормы»",
      "*underpaid* (малооплачиваемый), *underestimate* (недооценить), *understaffed* (с нехваткой персонала), *undercooked* (недожаренный)"
     ],
     [
      "**re-**",
      "«снова, заново, пере-»",
      "*reconsider* (пересмотреть решение), *rewrite* (переписать), *rebook* (перебронировать), *rearrange* (переставить/перенести)"
     ],
     [
      "**non-**",
      "«не- / без-» (нейтральный факт, без оценки)",
      "*non-refundable* (невозвратный), *non-stop* (безостановочный), *non-profit* (некоммерческий)"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "**Логика ассимиляции (`im- / il- / ir-`):** языку лень спотыкаться на стыке согласных, поэтому `in-` подстраивается под первую букву корня:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "перед **`m, p, b`** → **`im-`** (*impossible, immature, imbalance*);"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "перед **`l`** → **`il-`** (*illogical, illiterate*);"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "перед **`r`** → **`ir-`** (*irregular, irresponsible*)."
    ]
   },
   {
    "type": "p",
    "text": "*(Но есть редкие исключения вроде `unpopular`, `unreliable`, `unrealistic`, `disloyal` — поэтому проверяй корень!)*"
   },
   {
    "type": "h",
    "text": "2. Главные суффиксы уровня B2 (меняют ЧАСТЬ РЕЧИ)"
   },
   {
    "type": "table",
    "head": [
     "В какую часть речи",
     "Суффиксы",
     "Живые примеры"
    ],
    "rows": [
     [
      "**Существительные (абстрактные)**",
      "`-ness`, `-ment`, `-ity`, `-tion / -sion`, `-ance / -ence`, `-ship`",
      "*awareness* (осознанность), *improvement* (улучшение), *flexibility* (гибкость), *decision* (решение), *performance* (выступление/работа), *partnership* (партнёрство)"
     ],
     [
      "**Существительные (люди)**",
      "`-er / -or`, `-ist`, `-ian`, `-ee` *(на кого направлено действие!)*",
      "*developer* (разработчик), *investor* (инвестор), *journalist* (журналист), *musician* (музыкант), *employee* (сотрудник), *trainee* (стажёр)"
     ],
     [
      "**Прилагательные**",
      "`-able / -ible`, `-ive`, `-al`, `-ous`, `-ful / -less`, `-ic`",
      "*affordable* (доступный по цене), *creative* (креативный), *practical* (практичный), *ambitious* (амбициозный), *thoughtful / careless* (внимательный / небрежный), *realistic* (реалистичный)"
     ],
     [
      "**Глаголы**",
      "`-ize / -ise`, `-ify`, `-en`",
      "*prioritize* (расставлять приоритеты), *simplify* (упростить), *strengthen* (укрепить), *widen* (расширить)"
     ],
     [
      "**Наречия**",
      "`-ly`",
      "*significantly* (значительно), *arguably* (пожалуй), *surprisingly* (удивительно)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Мини-лаборатория: «семья слов» (Word Families)"
   },
   {
    "type": "p",
    "text": "Смотри, как один корень закрывает сразу все роли в предложении:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**rely** (полагаться) → *reliable* (надёжный) → *unreliable* (ненадёжный) → *reliability* (надёжность) → *reliably* (надёжно).",
      "audio": "b2-25-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**create** (создавать) → *creation* (творение) → *creativity* (креативность) → *creative* (креативный) → *creatively* (креативно).",
      "audio": "b2-25-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**succeed** (преуспеть) → *success* (успех) → *successful* (успешный) → *unsuccessful* (неуспешный) → *successfully* (успешно).",
      "audio": "b2-25-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "12+ живых примеров в контексте"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The café near the square is wildly **overpriced**, yet it's always packed.",
      "ru": "Кафе у площади дико переоценено, но там всегда битком.",
      "audio": "b2-25-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Never **underestimate** how long a software migration actually takes.",
      "ru": "Никогда не недооценивай, сколько времени на самом деле занимает перенос софта.",
      "audio": "b2-25-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I completely **misunderstood** the brief and designed the wrong format.",
      "ru": "Я совершенно неправильно понял бриф и сделал дизайн не в том формате.",
      "audio": "b2-25-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Our clinic is **understaffed** this month, so wait times have doubled.",
      "ru": "В нашей клинике в этом месяце нехватка персонала, поэтому время ожидания удвоилось.",
      "audio": "b2-25-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She asked the committee to **reconsider** their decision after new data came out.",
      "ru": "Она попросила комиссию пересмотреть решение после выхода новых данных.",
      "audio": "b2-25-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The ticket was **non-refundable**, which was a painful lesson in reading the fine print. — *Билет был невозвратным",
      "ru": "болезненный урок о том, что надо читать мелкий шрифт.*",
      "audio": "b2-25-09.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We need to **simplify** the checkout screen to boost **accessibility**.",
      "ru": "Нам нужно упростить экран оплаты, чтобы повысить доступность.",
      "audio": "b2-25-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "His **impatience** during negotiations nearly cost us the deal.",
      "ru": "Его нетерпеливость на переговорах чуть не стоила нам сделки.",
      "audio": "b2-25-11.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Switching to a four-day week led to a noticeable **improvement** in team morale.",
      "ru": "Переход на четырёхдневную неделю привёл к заметному улучшению настроя в команде.",
      "audio": "b2-25-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "That tiny apartment is surprisingly **affordable** considering the location.",
      "ru": "Эта крошечная квартира на удивление доступна по цене с учётом расположения.",
      "audio": "b2-25-13.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Regular feedback helps **strengthen** trust between remote teammates.",
      "ru": "Регулярная обратная связь помогает укрепить доверие между удалёнными коллегами.",
      "audio": "b2-25-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What a **thoughtless** comment — he clearly didn't think before speaking. — *Какой бездумный комментарий",
      "ru": "он явно не подумал, прежде чем сказать.*",
      "audio": "b2-25-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Коварные пары значений (настоящий B2!)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`priceless` vs `worthless`:** оба с `-less`, но значат противоположное!",
      "audio": "b2-25-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`priceless`** = бесценный (настолько ценный, что не оценить деньгами).",
      "audio": "b2-25-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`worthless`** = бесполезный, ничего не стоящий.",
      "audio": "b2-25-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`uncomfortable` vs `discomfort`:** у прилагательного приставка `un-`, а у существительного",
      "ru": "`dis-`! То же с **`unbelievable` / `disbelief`**, **`unable` / `inability`**, **`unstable` / `instability`**.",
      "audio": "b2-25-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`historic` vs `historical`:**",
      "audio": "b2-25-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`historic`** = исторически важный, поворотный (*a historic agreement*).",
      "audio": "b2-25-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`historical`** = относящийся к истории как науке/прошлому (*a historical novel*).",
      "audio": "b2-25-22.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`economic` vs `economical`:**",
      "audio": "b2-25-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`economic`** = экономический (*economic growth*).",
      "audio": "b2-25-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`economical`** = экономный, бережливый (*an economical car*).",
      "audio": "b2-25-25.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Приставка `dis-` там, где нужен `mis-`:** «неправильно понять» — это **`misunderstand`**, а не *disunderstand* ❌; «ошибочно прочитать» — **`misread`**, а не *disread* ❌. `Mis-` всегда значит «с ошибкой / криво»."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Кальки» прилагательных на `-able`:** не каждое слово строится механически. Например, от *comfort* → *comfortable* (произносится `/ˈkʌmftəbl/`), но от *access* → *accessible* (`-ible`, не `-able`), от *sense* → *sensible* («разумный», а НЕ «чувствительный» — чувствительный это *sensitive*!)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Забытая смена орфографии при суффиксах:** *happy → happ**i**ness*, *argue → arg**u**ment* (без `e`!), *explain → expl**a**nation* (исчезает `i`!), *pronounce → pron**u**nciation* (исчезает `o`!)."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK в словообразовании"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Глаголы с суффиксом `-ize` / `-ise` (*organize/organise, prioritize/prioritise, realize/realise*): в **США** всегда пишут **`-ize`**. В **Британии** допустимы оба варианта, хотя `-ise` популярнее в СМИ (BBC, Guardian), а `-ize` — стандарт Оксфордского словаря. Главное — не смешивай их в одном тексте!"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В некоторых словах сохраняется британское двойное `l`: *travel → traveller* (UK) vs *traveler* (US), *cancel → cancellation* (двойное `ll` в **обоих** вариантах!)."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I think you disunderstood what I meant in my email",
      "good": "**I think you misunderstood what I meant in my email.**",
      "why": "«Неправильно понять» образуется с приставкой **`mis-`**, а не `dis-`."
     },
     {
      "bad": "That painting is completely worthless — it's insured for ten million euros!",
      "good": "**That painting is completely priceless — it's insured for ten million euros!**",
      "why": "`Priceless` = «бесценный», а `worthless` = «ничего не стоящий, мусор»."
     },
     {
      "bad": "He made a very sensitive decision by saving half his bonus",
      "good": "**He made a very sensible decision by saving half his bonus.**",
      "why": "`Sensible` = «разумный, здравый»; `sensitive` = «чувствительный, ранимый»."
     },
     {
      "bad": "Her unability to meet deadlines frustrated the whole team",
      "good": "**Her inability to meet deadlines frustrated the whole team.**",
      "why": "Прилагательное — `unable`, но существительное — **`inability`** (как и `uncomfortable` → `discomfort`)."
     },
     {
      "bad": "Could you check my pronounciation of this word?",
      "good": "**Could you check my pronunciation of this word?**",
      "why": "В существительном `pronunciation` буква `o` исчезает (так же `explain → explanation`)."
     },
     {
      "bad": "It's unpossible to finish a five-hour edit in thirty minutes",
      "good": "**It's impossible to finish a five-hour edit in thirty minutes.**",
      "why": "Перед корнями на `p/m/b` латинского происхождения ставится приставка **`im-`**."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-25-q01",
    "type": "choice",
    "tag": "word formation",
    "options": [
     "Бесплатный и бесполезный",
     "Бесценный, исключительно ценный",
     "Слишком дорогой",
     "Без указанной цены на ценнике"
    ],
    "answer": 1,
    "prompt": "В реплике из **Монолога** (*\"a mentor gave me some priceless advice\"*) что означает слово `priceless`?",
    "explain": "Несмотря на суффикс `-less`, `priceless` означает «столь ценный, что не измерить деньгами»."
   },
   {
    "id": "b2-25-q02",
    "type": "choice",
    "tag": "word formation",
    "options": [
     "unlegal, irresponsible, impatient",
     "illogical, irregular, immature",
     "inpossible, disrelevant, unpatient",
     "imlegal, iraccurate, disreliable"
    ],
    "answer": 1,
    "prompt": "В какой группе **ВСЕ** слова образованы с правильными отрицательными приставками?",
    "explain": "Срабатывает ассимиляция: `il-` перед `l`, `ir-` перед `r`, `im-` перед `m`."
   },
   {
    "id": "b2-25-q03",
    "type": "fill",
    "tag": "word formation",
    "options": [
     "overstaffed",
     "misstaffed",
     "understaffed",
     "unstaffed"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The cafe was badly ___ on Sunday morning, so one barista was making coffee and taking orders alone.",
    "explain": "Нехватка персонала («ниже нормы») передаётся приставкой `under-`."
   },
   {
    "id": "b2-25-q04",
    "type": "fill",
    "tag": "word formation",
    "options": [
     "able",
     "ability",
     "ableness",
     "enabling"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "His ___ to adapt to sudden changes made him a great fit for a fast-moving startup.",
    "explain": "После притяжательного `His` нужно существительное — `ability`."
   },
   {
    "id": "b2-25-q05",
    "type": "build",
    "tag": "word formation",
    "prompt": "Собери фразу («Никогда не недооценивай важность хорошего сна»)",
    "tiles": [
     "Never",
     "underestimate",
     "the",
     "importance",
     "of",
     "good",
     "sleep.",
     "important",
     "overestimate"
    ],
    "extra": 2,
    "answer": "Never underestimate the importance of good sleep.",
    "explain": "`underestimate` («недооценивать») + существительное `importance`."
   },
   {
    "id": "b2-25-q06",
    "type": "build",
    "tag": "word formation",
    "prompt": "Собери фразу («Это приложение упрощает бронирование билетов и экономит время»)",
    "tiles": [
     "This app",
     "simplifies",
     "booking",
     "tickets",
     "and",
     "saves",
     "time.",
     "simple",
     "simplicity"
    ],
    "extra": 2,
    "answer": "This app simplifies booking tickets and saves time.",
    "explain": "Глагол «упрощать» образуется суффиксом `-ify` → `simplifies`."
   },
   {
    "id": "b2-25-q07",
    "type": "fix",
    "tag": "word formation",
    "prompt": "Найди ошибку",
    "text": "We had a big arguement about the final colour palette.",
    "answer": 4,
    "fixed": "We had a big argument about the final colour palette.",
    "explain": "При добавлении суффикса `-ment` к `argue` немая буква `e` выпадает."
   },
   {
    "id": "b2-25-q08",
    "type": "type",
    "tag": "word formation",
    "prompt": "Образуй правильную форму слова в скобках: *\"The restaurant's recent menu change was a huge ___ (DISAPPOINT) for regular guests.\"*",
    "answer": "disappointment",
    "accept": [],
    "explain": "После `a huge` требуется существительное от глагола `disappoint` → `disappointment`."
   },
   {
    "id": "b2-25-q09",
    "type": "listen",
    "tag": "word formation",
    "options": [
     "Не стал читать вообще",
     "Перечитал два раза",
     "Прочитал неправильно / ошибся при чтении",
     "Читал слишком медленно"
    ],
    "answer": 2,
    "audio": "Sorry, I must have misread the departure time — I thought the train left at seven, not six!",
    "prompt": "Что означает глагол `misread`?",
    "explain": "Приставка `mis-` всегда несёт значение «сделать ошибочно, неправильно»."
   },
   {
    "id": "b2-25-q10",
    "type": "dialog",
    "tag": "word formation",
    "options": [
     "disrefundable",
     "misrefundable",
     "non-refundable",
     "irrefundable"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Katya",
      "en": "Are we buying the cheaper hotel option?"
     },
     {
      "who": "Max",
      "en": "Check the cancellation terms first — last time we booked a ___ room and lost €300 when our flight got moved."
     },
     {
      "who": "Katya",
      "en": "Good catch, let's pay extra for free cancellation."
     }
    ],
    "explain": "Устойчивый нейтральный термин для билетов и бронирований — `non-refundable`."
   }
  ],
  "summary": {
   "text": "Приставки меняют смысл (`mis-` = ошибочно, `over-/under-` = слишком/недостаточно, `re-` = снова, `im-/il-/ir-` подстраиваются под первую букву корня), а суффиксы переключают часть речи (`-ness/-ment/-ity` → существительные, `-able/-ive/-ous` → прилагательные, `-ify/-ize/-en` → глаголы). Всегда проверяй ложные пары (`priceless` vs `worthless`, `sensible` vs `sensitive`) и смену букв в корне (`pronunciation`, `argument`, `explanation`).",
   "example": {
    "en": "Don't underestimate how much a few thoughtful simplifications can improve the reliability of your workflow.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "The undiscover'd country from whose bourn / No traveller returns…",
     "src": "Гамлет, Уильям Шекспир, «Гамлет» (*Hamlet*, ок. 1600), монолог «Быть или не быть»",
     "ru": "«Безвестный край, откуда нет возврата ни одному путнику…»",
     "why": "`un-discover-ed`: приставка `un-` + корень + суффикс причастия `-ed` (а `traveller` — корень `travel` + суффикс деятеля `-er`). Словообразование в чистом виде."
    }
   ],
   "dialogue": {
    "intro": "Маша и Денис обсуждают новый коворкинг, который они тестировали всю неделю.",
    "lines": [
     {
      "who": "Denis",
      "en": "So, verdict time — are we switching to that new coworking space next month?",
      "ru": "Ну что, время выносить вердикт — переходим в тот новый коворкинг в следующем месяце?"
     },
     {
      "who": "Masha",
      "en": "Honestly? I think it's wildly **overpriced** for what you actually get.",
      "ru": "Честно? По-моему, он дико переоценён за то, что реально предлагает."
     },
     {
      "who": "Denis",
      "en": "Really? I thought you loved the **flexibility** of the 24/7 access!",
      "ru": "Серьёзно? Я думал, тебе понравилась гибкость круглосуточного доступа!"
     },
     {
      "who": "Masha",
      "en": "I did at first, until I realized how **unreliable** the Wi-Fi is on the third floor. Twice during client calls, the connection dropped — total **discomfort**!",
      "ru": "Сначала да, пока я не поняла, какой ненадёжный вайфай на третьем этаже. Дважды во время созвонов с клиентами связь обрывалась — сплошной дискомфорт!"
     },
     {
      "who": "Denis",
      "en": "Ouch. Maybe they're just **understaffed** on the tech side since they only opened last month?",
      "ru": "Больно. Может, у них просто нехватка техспециалистов, раз они открылись только в прошлом месяце?"
     },
     {
      "who": "Masha",
      "en": "Could be, or it's just poor **management**. Don't **misunderstand** me — the interior design is gorgeous, and the staff are super **helpful**.",
      "ru": "Может быть, или просто плохое управление. Не пойми меня неправильно — дизайн интерьера шикарный, а ребята на ресепшене очень отзывчивые."
     },
     {
      "who": "Denis",
      "en": "Fair enough. You know, I think we **underestimated** how noisy an open-plan loft gets once it's full.",
      "ru": "Справедливо. Знаешь, мне кажется, мы недооценили, насколько шумным становится опен-спейс, когда он заполняется."
     },
     {
      "who": "Masha",
      "en": "Exactly! And those phone booths are **impossible** to book after 10 a.m.",
      "ru": "Вот именно! А эти телефонные будки невозможно забронировать после десяти утра."
     },
     {
      "who": "Denis",
      "en": "Well, good thing we bought a weekly pass instead of a **non-refundable** yearly membership.",
      "ru": "Ну, хорошо, что мы взяли недельный пропуск вместо невозвратного годового абонемента."
     },
     {
      "who": "Masha",
      "en": "Definitely. Let's **reconsider** that quieter studio near the park — it's way more **affordable**, and we can actually hear ourselves think.",
      "ru": "Точно. Давай пересмотрим вариант с той более тихой студией у парка — она куда доступнее по цене, и там хотя бы слышно собственные мысли."
     }
    ]
   },
   "monologue": {
    "intro": "Отзыв о смене подхода к работе в коротком видео для блога.",
    "en": "\"For years I suffered from chronic **overthinking** whenever I started a big project. I would spend days chasing **perfection** on tiny details that were completely **irrelevant** to the client, while leaving the core structure until the last minute. That habit caused huge **unnecessary** stress and made my schedule totally **unpredictable**. Eventually, a mentor gave me some **priceless** advice: **simplify** the first draft and focus on **clarity** before polish. Once I stopped **overcomplicating** things, I noticed a massive **improvement** in both speed and **creativity**. Turns out good **organization** doesn't kill inspiration — it actually frees it up.\"",
    "ru": "*Перевод:* «Годами я страдал от хронического накручивания себя всякий раз, когда брался за крупный проект. Я мог днями гнаться за идеалом в мелких деталях, которые были совершенно неважны для клиента, оставляя базовую структуру на последний момент. Эта привычка создавала огромный ненужный стресс и делала мой график абсолютно непредсказуемым. В конце концов ментор дал мне бесценный совет: упрощай первый черновик и фокусируйся на ясности до того, как наводить лоск. Как только я перестал всё переусложнять, я заметил колоссальное улучшение и в скорости, и в креативности. Оказалось, хорошая организация не убивает вдохновение — она его освобождает»."
   }
  }
 },
 {
  "id": "b2-26",
  "level": "B2",
  "title": "Коллокации: make / do / take / have / get и strong collocations",
  "goal": "Подбираю естественные сочетания: make, do, take, have",
  "match": [
   "коллокации",
   "collocations",
   "make vs do",
   "take have get collocations",
   "strong collocations",
   "устойчивые словосочетания",
   "Коллокации: make / do / take / have / get и strong collocations"
  ],
  "tags": [
   "collocations",
   "vocabulary",
   "make/do",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Почему по-английски дождь «тяжёлый» (**heavy rain**), а не «сильный» (*strong rain* ❌)? Почему кофе — «крепкий» (**strong coffee**), а не «мощный» (*powerful coffee* ❌)? И почему мы «делаем» решение через **make** (*make a decision*), а «делаем» исследование через **do** (*do research*)? Это и есть **коллокации (collocations)** — природные союзы слов, которые носители хранят в голове едиными блоками. Грамматически безупречная фраза с неверной коллокацией сразу выдаёт иностранца, а одна точная сильная коллокация (*bitterly disappointed, highly likely, meet a deadline*) мгновенно переводит твою речь и письмо на уровень B2+."
   },
   {
    "type": "h",
    "text": "1. Пятёрка главных «рабочих» глаголов: `make / do / take / have / get`"
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "Общая логика",
     "Важные коллокации уровня B2"
    ],
    "rows": [
     [
      "**make**",
      "Создавать результат, решение, контакт, перемены",
      "*make a decision / an effort / progress / a profit / a loss / a complaint / an exception / sense / a difference / the most of sth / arrangements*"
     ],
     [
      "**do**",
      "Работа, задачи, процессы, ущерб/польза",
      "*do research / business / damage / harm / good / your best / a favour / wonders (творить чудеса) / without sth (обходиться без)*"
     ],
     [
      "**take**",
      "Брать инициативу, риск, время, ответственность",
      "*take responsibility / a risk / advantage of / pride in / notice of / sth for granted / measures / place / into account*"
     ],
     [
      "**have**",
      "Опыт, влияние, разговор, трудности",
      "*have an impact / an effect on / a look / a word with sb / second thoughts / difficulty (in) doing / nothing to do with*"
     ],
     [
      "**get**",
      "Получать состояние, перемену, контакт",
      "*get the impression / the chance / rid of / used to / into trouble / on sb's nerves / to know / permission / in touch*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Живые примеры с этой пятёркой:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Good sleep **does wonders** for your memory and focus.",
      "ru": "Хороший сон творит чудеса с памятью и концентрацией.",
      "audio": "b2-26-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Let's **make the most of** the sunny weather while it lasts.",
      "ru": "Давай выжмем максимум из солнечной погоды, пока она держится.",
      "audio": "b2-26-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "You have to **take** local taxes **into account** when setting freelance rates.",
      "ru": "Нужно учитывать местные налоги, когда выставляешь фриланс-ставки.",
      "audio": "b2-26-03.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Never **take** a supportive team **for granted** — it's rarer than you think. — *Никогда не принимай поддерживающую команду как должное",
      "ru": "это встречается реже, чем кажется.*",
      "audio": "b2-26-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'm **having second thoughts** about signing a two-year gym contract.",
      "ru": "Я начинаю сомневаться (передумывать), стоит ли подписывать двухлетний контракт со спортзалом.",
      "audio": "b2-26-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Did you **get the impression** that the client wasn't fully convinced?",
      "ru": "У тебя не сложилось впечатление, что клиента не до конца убедили?",
      "audio": "b2-26-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Can I **have a quick word with** you before the afternoon call?",
      "ru": "Можно с тобой перекинуться парой слов до дневного созвона?",
      "audio": "b2-26-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We need to **make an exception** this once — she's been a loyal customer for five years. — *В этот раз нам нужно сделать исключение",
      "ru": "она наш постоянный клиент уже пять лет.*",
      "audio": "b2-26-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Strong Collocations: усилители и точные пары B2"
   },
   {
    "type": "p",
    "text": "В английском нельзя лепить слово *very* ко всему подряд — на B2 каждое прилагательное и существительное дружит со **своим** сильным партнёром:"
   },
   {
    "type": "h",
    "sub": true,
    "text": "А. Наречие + прилагательное (замена скучного `very`):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**highly** + *likely / unlikely / effective / recommended / competitive / skilled*:",
      "audio": "b2-26-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "It's **highly unlikely** that flight prices will drop before August. — *Крайне маловероятно, что цены на билеты упадут до августа.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**bitterly** + *disappointed / cold / regret / complain*:",
      "audio": "b2-26-10.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "They were **bitterly disappointed** when the festival was called off. — *Они были горько разочарованы, когда фестиваль отменили.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**deeply** + *sorry / concerned / moved / divided / ashamed*:",
      "audio": "b2-26-11.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "The board is **deeply concerned** about rising retention issues. — *Совет директоров глубоко обеспокоен растущими проблемами с удержанием.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**utterly / completely** + *ridiculous / exhausted / useless / convinced*:",
      "audio": "b2-26-12.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Paying €15 for bottled water at an airport is **utterly ridiculous**. — *Платить 15 евро за бутылку воды в аэропорту — абсолютный абсурд.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**widely** + *available / accepted / known / used*:",
      "audio": "b2-26-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "AI transcription tools are now **widely available** to solo creators. — *ИИ-инструменты для расшифровки теперь широко доступны независимым авторам.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**heavily** + *dependent / criticized / influenced / booked / rain*:",
      "audio": "b2-26-14.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "The local economy is **heavily dependent** on summer tourism. — *Местная экономика сильно зависит от летнего туризма.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**fast** + *asleep* / **wide** + *awake* (не *deeply awake* и не *hard asleep*!):",
      "audio": "b2-26-15.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "It was 3 a.m., my flatmate was **fast asleep**, and I was still **wide awake**. — *Было три часа ночи, сосед крепко спал, а я всё ещё не сомкнул глаз.*"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Б. Прилагательное + существительное / Глагол + существительное:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**heavy** + *rain / traffic / snow / workload / drinker / smoker* (*heavy traffic*",
      "ru": "плотные пробки!)",
      "audio": "b2-26-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**strong** + *coffee / accent / wind / argument / opinion / resemblance*",
      "audio": "b2-26-17.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**meet** + *a deadline / expectations / requirements / a need*",
      "note": "«уложиться в дедлайн / оправдать ожидания»",
      "audio": "b2-26-18.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**reach** + *an agreement / a compromise / a conclusion / a decision*",
      "audio": "b2-26-19.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**raise** + *money / awareness / concerns / a question / standards*",
      "audio": "b2-26-20.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**commit** + *a crime / a mistake*",
      "note": "чаще **make a mistake**, но *commit an error* в формальном стиле!",
      "audio": "b2-26-21.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**break** + *a record / a habit / the law / a promise / the news*",
      "audio": "b2-26-22.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Сильный дождь / сильные пробки»:** в русском «сильный» подходит ко всему. В английском *strong rain* ❌ и *strong traffic* ❌ звучат чужеродно — только **`heavy rain`** и **`heavy traffic`** ✅ (а вот ветер — **`strong wind`**!)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Сделать фото / сделать ошибку / сделать домашку»:** русское «сделать» рассыпается на три разных английских глагола:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`take`** a photo (не *make a photo* ❌);",
      "audio": "b2-26-23.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`make`** a mistake (не *do a mistake* ❌);",
      "audio": "b2-26-24.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`do`** homework / research (не *make homework / make research* ❌).",
      "audio": "b2-26-25.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Закрыть дедлайн» / «отвечать требованиям»:** русская калька *close a deadline* ❌ → в английском дедлайн «встречают» (**`meet a deadline`**) или «срывают» (**`miss a deadline`**) ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«Большое разочарование» vs «сильно разочарован»:** *a huge / bitter disappointment* ✅, но для прилагательного не говорят *very / strongly disappointed* ❌ — носители говорят **`bitterly / deeply / hugely disappointed`** ✅."
    ]
   },
   {
    "type": "h",
    "text": "💡 Учебник vs живая речь (US vs UK)"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`have a shower / have a look / have a break`** (UK) ↔ **`take a shower / take a look / take a break`** (US). Оба варианта абсолютно правильны и понятны везде",
      "ru": "просто замечай это отличие.",
      "audio": "b2-26-26.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`make a decision`** используется везде, но в деловом стиле его часто заменяют на **`reach a decision`** (подчёркивая процесс обсуждения, приведший к решению).",
      "audio": "b2-26-27.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "We got stuck in strong traffic because of the strong rain",
      "good": "**We got stuck in heavy traffic because of the heavy rain.**",
      "why": "С дождём и пробками в английском используется **`heavy`**, а не `strong`."
     },
     {
      "bad": "Before launching a product, you should make careful market research",
      "good": "**Before launching a product, you should do (или conduct) careful market research.**",
      "why": "`Research` всегда сочетается с глаголом **`do`** (или формальным `conduct`), не `make`."
     },
     {
      "bad": "I'm very sorry — I did a terrible mistake on the invoice",
      "good": "**I'm deeply sorry — I made a terrible mistake on the invoice.**",
      "why": "Ошибки совершают через **`make a mistake`**, а сильное извинение усиливают словом **`deeply sorry`**."
     },
     {
      "bad": "If we work together, we'll definitely close the deadline on time",
      "good": "**If we work together, we'll definitely meet the deadline on time.**",
      "why": "«Уложиться в срок» = **`meet a deadline`** (не `close`)."
     },
     {
      "bad": "Let's make a photo near the bridge before the light fades!",
      "good": "**Let's take a photo near the bridge before the light fades!**",
      "why": "Фотографировать = **`take a photo`**, а не `make`."
     },
     {
      "bad": "He was strongly disappointed when his application was rejected",
      "good": "**He was bitterly (или deeply) disappointed when his application was rejected.**",
      "why": "Со словом `disappointed` сочетаются усилители **`bitterly / deeply / hugely`**, но не `strongly`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-26-q01",
    "type": "choice",
    "tag": "collocations",
    "options": [
     "Взять что-то в долг",
     "Принимать что-то как должное, перестать ценить",
     "Попросить о гарантии",
     "Быть в чём-то уверенным на 100%"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I shouldn't take your calm brain for granted\"*) что означает коллокация `take something for granted`?",
    "explain": "`take sth for granted` — устойчивая коллокация со значением «недооценивать привычную ценность»."
   },
   {
    "id": "b2-26-q02",
    "type": "choice",
    "tag": "collocations",
    "options": [
     "heavy snow",
     "strong accent",
     "fast awake",
     "highly likely"
    ],
    "answer": 2,
    "prompt": "В какой паре нарушена естественная английская коллокация?",
    "explain": "Правильно `fast asleep` (крепко спит), но **`wide awake`** (совсем не спит)."
   },
   {
    "id": "b2-26-q03",
    "type": "fill",
    "tag": "collocations",
    "options": [
     "did",
     "reached",
     "took",
     "got"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "After two hours of debate, both sides finally ___ a compromise.",
    "explain": "Устойчивая глагольная коллокация — `reach a compromise` (или `reach an agreement`)."
   },
   {
    "id": "b2-26-q04",
    "type": "fill",
    "tag": "collocations",
    "options": [
     "make",
     "do",
     "take",
     "have"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You need to ___ the shipping costs into account before quoting a final price.",
    "explain": "Фиксированная связка — `take something into account` («принимать во внимание»)."
   },
   {
    "id": "b2-26-q05",
    "type": "build",
    "tag": "collocations",
    "prompt": "Собери фразу («Крайне маловероятно, что они одобрят этот бюджет»)",
    "tiles": [
     "It",
     "is",
     "highly",
     "unlikely",
     "that",
     "they'll",
     "approve",
     "this budget.",
     "strongly",
     "heavy"
    ],
    "extra": 2,
    "answer": "It is highly unlikely that they'll approve this budget.",
    "explain": "Со словами `likely / unlikely` используется усилитель **`highly`**."
   },
   {
    "id": "b2-26-q06",
    "type": "build",
    "tag": "collocations",
    "prompt": "Собери фразу («Короткий перерыв сотворит чудеса с твоей концентрацией»)",
    "tiles": [
     "A",
     "short",
     "break",
     "will",
     "do",
     "wonders",
     "for",
     "your",
     "focus.",
     "make",
     "take"
    ],
    "extra": 2,
    "answer": "A short break will do wonders for your focus.",
    "explain": "Устойчивая коллокация — `do wonders for…` («творить чудеса для…»)."
   },
   {
    "id": "b2-26-q07",
    "type": "fix",
    "tag": "collocations",
    "prompt": "Найди ошибку",
    "text": "My sister is doing great progress in her Spanish classes.",
    "answer": 3,
    "fixed": "My sister is making great progress in her Spanish classes.",
    "explain": "Со словом `progress` всегда используется глагол **`make`**."
   },
   {
    "id": "b2-26-q08",
    "type": "type",
    "tag": "collocations",
    "prompt": "Вставь подходящее слово (1 слово): *\"They were ___ disappointed when the concert was cancelled ten minutes before doors opened.\"*",
    "answer": "bitterly",
    "accept": [],
    "explain": "Классическая сильная коллокация уровня B2 — `bitterly / deeply disappointed`."
   },
   {
    "id": "b2-26-q09",
    "type": "listen",
    "tag": "collocations",
    "options": [
     "Помочь подобрать слово для эссе",
     "Поговорить с ним с глазу на глаз пару минут после встречи",
     "Написать короткое сообщение в чат",
     "Проверить произношение слова"
    ],
    "answer": 1,
    "audio": "Can I have a quick word with you after the stand-up?",
    "prompt": "Что просит говорящий?",
    "explain": "`have a word with someone` означает короткий личный разговор."
   },
   {
    "id": "b2-26-q10",
    "type": "dialog",
    "tag": "collocations",
    "options": [
     "doing",
     "making",
     "having",
     "taking"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Ben",
      "en": "Are you still moving to Munich in September?"
     },
     {
      "who": "Sara",
      "en": "Honestly, I'm ___ second thoughts — the rent prices there are wild right now."
     },
     {
      "who": "Ben",
      "en": "Yeah, I heard finding a flat takes months."
     }
    ],
    "explain": "«сомневаться, передумывать» передаётся строго через коллокацию `have second thoughts`."
   }
  ],
  "summary": {
   "text": "Учи слова не поодиночке, а парами-блоками: **`make`** — результат и решения (*make progress, make sense, make an exception*), **`do`** — задачи и эффект (*do research, do wonders, do damage*), **`take`** — риск и внимание (*take into account, take for granted*). Меняй плоское *very* на точные сильные коллокации: **`heavy rain/traffic`**, **`highly likely`**, **`bitterly disappointed`**, **`wide awake`**, **`meet a deadline`**.",
   "example": {
    "en": "It's highly unlikely we'll meet the deadline unless we take the heavy workload into account and make a realistic plan.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I'm gonna make him an offer he can't refuse.",
     "src": "Вито Корлеоне, «Крёстный отец» (*The Godfather*, 1972)",
     "ru": "«Я сделаю ему предложение, от которого он не сможет отказаться.»",
     "why": "коллокация `make an offer` (не *~~do an offer~~*). Реплика — №2 в топ-100 киноцитат AFI."
    },
    {
     "en": "Do. Or do not. There is no try.",
     "src": "Йода, «Звёздные войны. Эпизод V: Империя наносит ответный удар» (*The Empire Strikes Back*, 1980)",
     "ru": "«Делай. Или не делай. Не надо пытаться.»",
     "why": "`do` здесь самостоятельный глагол действия, а `try` превращён в существительное. Коротко и запоминается."
    }
   ],
   "dialogue": {
    "intro": "Тимур и Аня обсуждают подготовку к запуску онлайн-курса за утренним кофе.",
    "lines": [
     {
      "who": "Anna",
      "en": "Ugh, I was **wide awake** at 4 a.m. worrying about the beta launch. I think I'm **having second thoughts** about opening registration on Monday.",
      "ru": "Фух, в четыре утра у меня ни в одном глазу не было сна — переживала из-за бета-запуска. Кажется, я начинаю сомневаться, стоит ли открывать регистрацию в понедельник."
     },
     {
      "who": "Timur",
      "en": "Take a breath! You've been carrying a **heavy workload** all month — of course you're stressed. Let's look at the facts.",
      "ru": "Выдохни! У тебя весь месяц была огромная рабочая нагрузка — конечно, ты на стрессе. Давай посмотрим на факты."
     },
     {
      "who": "Anna",
      "en": "Well, we're **heavily dependent** on that payment plugin, and what if we can't **meet the deadline** if another bug pops up?",
      "ru": "Ну, мы сильно зависим от этого платёжного плагина, а что, если мы не уложимся в дедлайн, если вылезет ещё один баг?"
     },
     {
      "who": "Timur",
      "en": "Honestly, it's **highly unlikely** anything major breaks now. Our dev **did thorough research** and ran three stress tests yesterday.",
      "ru": "Честно, крайне маловероятно, что сейчас сломается что-то крупное. Наш разработчик провёл тщательное исследование и вчера прогнал три стресс-теста."
     },
     {
      "who": "Anna",
      "en": "True, he really **did his best**. Still, I'd be **bitterly disappointed** if early users had a clunky checkout experience.",
      "ru": "Правда, он реально выложился на максимум. И всё равно я была бы горько разочарована, если бы у первых пользователей оплата работала криво."
     },
     {
      "who": "Timur",
      "en": "Look, let's **reach a compromise**: we launch quietly to fifty beta testers on Monday, **take** their feedback **into account**, and go public a week later.",
      "ru": "Слушай, давай придём к компромиссу: в понедельник тихо запускаемся на пятьдесят бета-тестеров, учитываем их фидбек, а через неделю выходим в паблик."
     },
     {
      "who": "Anna",
      "en": "Wait — that actually **makes total sense**! It takes the pressure off and still **makes progress**.",
      "ru": "Погоди — это реально абсолютно логично! Снимает давление и при этом мы двигаемся вперёд."
     },
     {
      "who": "Timur",
      "en": "Exactly. Plus, a soft launch will **do wonders** for your peace of mind.",
      "ru": "Именно. Плюс мягкий запуск сотворит чудеса с твоим спокойствием."
     },
     {
      "who": "Anna",
      "en": "You're right. Thanks for **taking the time** to talk me down — I shouldn't **take** your calm brain **for granted**!",
      "ru": "Ты прав. Спасибо, что нашёл время меня успокоить — мне не стоит принимать твою холодную голову как должное!"
     }
    ]
   },
   "monologue": {
    "intro": "Рассказ в сторис о неожиданно удачном переезде в новый район.",
    "en": "\"When I first moved out to the edge of the city, a few friends thought the idea was **utterly ridiculous** — they were convinced the **heavy traffic** would ruin my mornings. Three months in, though, I couldn't be happier with the choice. Working remotely means I rarely have to commute, and having a forest ten minutes away has **had a huge impact** on my energy levels. Walking every evening **does wonders** for clearing my head after screen-heavy days. Sure, I had to **make a few adjustments** — good specialty coffee isn't as **widely available** here — but I'm **making the most of** the quiet streets and cheaper rent.\"",
    "ru": "*Перевод:* «Когда я только переехал на окраину города, пара друзей посчитали эту идею полным абсурдом — они были уверены, что плотные пробки испортят мне каждое утро. Но спустя три месяца я невероятно доволен этим выбором. Удалёнка означает, что мне редко нужно куда-то ехать, а лес в десяти минутах ходьбы оказал огромное влияние на уровень моей энергии. Вечерние прогулки творят чудеса и отлично проветривают голову после дней перед экраном. Конечно, пришлось немного подстроиться — хороший спешелти-кофе тут не так широко доступен — но я выжимаю максимум из тихих улиц и более дешёвой аренды»."
   }
  }
 },
 {
  "id": "b2-27",
  "level": "B2",
  "title": "Фразовые глаголы B2: трёхчастные и многозначные",
  "goal": "Понимаю трёхчастные и многозначные фразовые глаголы",
  "match": [
   "фразовые глаголы B2",
   "phrasal verbs B2",
   "трёхчастные фразовые глаголы",
   "three-part phrasal verbs",
   "многозначные фразовые глаголы",
   "put up with",
   "come up with",
   "Фразовые глаголы B2: трёхчастные и многозначные"
  ],
  "tags": [
   "phrasal verbs",
   "vocabulary",
   "word order",
   "real-life phrases"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "На A2–B1 ты освоил базовые фразовые глаголы вроде *turn on, give up, look for*. Но стоит включить живой YouTube-подкаст, сериал или рабочую планёрку с носителями — и они сыплют конструкциями из трёх слов (*put up with, come up with, get round to, live up to*) и привычными глаголами в совершенно неожиданных значениях (*take off* — это не только «взлететь», но и «взять отгул», «стремительно стать популярным» и даже «пародировать»!). Без этого слоя ты будешь понимать 90% слов по отдельности и всё равно терять суть реплики."
   },
   {
    "type": "h",
    "text": "1. Трёхчастные фразовые глаголы (Three-part phrasal verbs)"
   },
   {
    "type": "p",
    "text": "Механика у них простая и приятная: **глагол + наречие + предлог** (`verb + adverb + preposition`)."
   },
   {
    "type": "tip",
    "emoji": "⚡",
    "text": "**Золотое правило порядка слов:** трёхчастные фразовые глаголы **ВСЕГДА НЕРАЗДЕЛИМЫ**! Дополнение (и существительное, и местоимение `it / him / them`) всегда стоит **в самом конце** — после всех трёх слов:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I can't **put up with** this noise / **put up with** it.*",
      "good": true,
      "audio": "b2-27-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I can't put up it with.* / ❌ *I can't put this noise up with.*",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "И помни: так как последнее слово — предлог, следующий за ним глагол всегда стоит в **`V-ing`** (*get round to **doing***, *look forward to **seeing***)!"
   },
   {
    "type": "h",
    "sub": true,
    "text": "12 главных трёхчастных глаголов уровня B2:"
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
      "**come up with**",
      "Придумать (идею, решение, отговорку)",
      "We need to **come up with** a simpler onboarding flow. — *Нам нужно придумать более простой онбординг.*"
     ],
     [
      "**put up with**",
      "Терпеть, мириться с (неприятным)",
      "I refuse to **put up with** rude clients any longer. — *Я больше не намерен терпеть грубых клиентов.*"
     ],
     [
      "**get round to** *(US: get around to)*",
      "Наконец добраться, найти время (+ `V-ing`!)",
      "I still haven't **got round to** backing up my photos. — *У меня всё ещё не дошли руки сделать бэкап фото.*"
     ],
     [
      "**live up to**",
      "Оправдать (ожидания, репутацию)",
      "The sequel didn't quite **live up to** the hype. — *Сиквел не совсем оправдал шумиху.*"
     ],
     [
      "**cut down on**",
      "Сократить потребление чего-то",
      "I'm trying to **cut down on** late-night caffeine. — *Я пытаюсь сократить кофеин по вечерам.*"
     ],
     [
      "**get away with**",
      "Выйти сухим из воды, избежать наказания",
      "He thought he could **get away with** skipping the rehearsal. — *Он думал, ему сойдёт с рук пропуск репетиции.*"
     ],
     [
      "**catch up with**",
      "Наверстать / пообщаться после долгой паузы",
      "Let's grab dinner next week and **catch up with** Maya. — *Давай поужинаем на следующей неделе и поболтаем с Майей.*"
     ],
     [
      "**run out of**",
      "Закончиться (о запасах, времени, терпении)",
      "We **ran out of** storage space mid-shoot! — *У нас закончилось место на диске прямо посреди съёмки!*"
     ],
     [
      "**look up to**",
      "Уважать, равняться на кого-то",
      "She really **looks up to** her older sister. — *Она очень уважает старшую сестру и равняется на неё.*"
     ],
     [
      "**look down on**",
      "Смотреть свысока, презирать",
      "Don't **look down on** people just because they changed careers late. — *Не смотри свысока на людей только за то, что они поздно сменили профессию.*"
     ],
     [
      "**face up to**",
      "Смело признать неприятный факт",
      "We have to **face up to** the fact that the old model isn't working. — *Нам нужно честно признать, что старая модель больше не работает.*"
     ],
     [
      "**make up for**",
      "Компенсировать, загладить вину",
      "Let me buy you lunch to **make up for** being late. — *Давай я угощу тебя обедом, чтобы загладить опоздание.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "2. Многозначные фразовые глаголы B2 (одна оболочка — 3–4 жизни!)"
   },
   {
    "type": "table",
    "head": [
     "Глагол",
     "Значения и живые примеры"
    ],
    "rows": [
     [
      "**take off**",
      "1) снять одежду/обувь; 2) взлететь (*The plane took off*); 3) **резко взлететь по популярности** (*Her podcast really **took off** in 2025*); 4) **взять отгул/выходной** (*I'm **taking** Friday **off*** — разделимый!)."
     ],
     [
      "**bring up**",
      "1) **поднять тему в разговоре** (*Don't **bring** politics **up** at dinner*); 2) **воспитывать/растить** (*She was **brought up** by her grandparents*); 3) стошнить (разг. UK)."
     ],
     [
      "**get over**",
      "1) **оправиться после болезни / расставания / шока** (*It took me months to **get over** that burnout*); 2) **преодолеть страх/препятствие** (*She finally **got over** her fear of flying*); 3) *Get over it!* («Смирись уже и двигайся дальше!»)."
     ],
     [
      "**work out**",
      "1) тренироваться в зале; 2) **вычислить / понять / разгадать** (*I still can't **work out** how this spreadsheet formula works*); 3) **сложиться удачно** (*Don't worry, everything will **work out** in the end*)."
     ],
     [
      "**make up**",
      "1) **выдумать / сочинить** (*Stop **making up** excuses!*); 2) **помириться** (*They argued all night, then **made up** over breakfast*); 3) **составлять долю** (*Remote workers **make up** 60% of the company*)."
     ],
     [
      "**turn out**",
      "1) **оказаться (часто неожиданно)** (*The cheap mic **turned out** to be brilliant*); 2) прийти на мероприятие (*Over 200 people **turned out** for the screening*); 3) выключить свет (разг.)."
     ],
     [
      "**pick up**",
      "1) подобрать с пола / заехать за кем-то; 2) **подхватить (навык или простуду)** (*I **picked up** basic Portuguese in Lisbon*); 3) **оживиться, пойти в гору** (*Sales usually **pick up** in November*)."
     ],
     [
      "**break down**",
      "1) сломаться (о машине/технике); 2) **сорваться в слёзы / не выдержать эмоционально**; 3) **разбить на понятные части** (*Let's **break** the budget **down** by quarter*)."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Короткое напоминание о разделимости (двухчастных глаголов)"
   },
   {
    "type": "p",
    "text": "Если двухчастный глагол **разделимый** (*bring up, make up, break down, pick up, take off*):"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Существительное можно ставить **и внутрь, и в конец**: *bring up the issue* = *bring the issue up* ✅."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Местоимение (`it / them / him / her`) ставится ТОЛЬКО внутрь!**"
    ]
   },
   {
    "type": "p",
    "text": "✅ *Don't bring **it** up!* / ❌ *Don't bring up it!*"
   },
   {
    "type": "p",
    "text": "✅ *Let's break **it** down.* / ❌ *Let's break down it.*"
   },
   {
    "type": "p",
    "text": "А вот **`get over`** (в значении «оправиться») — **неразделимый**: ✅ *You'll **get over it**.* (Потому что *get it over with* — это уже совсем другой глагол: «покончить с неприятным делом побыстрее»!)."
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Пропуск третьего слова:** русское «придумать идею» тянет сказать *come up an idea* ❌ или «мириться с этим» — *put up it* ❌. Без третьего предлога (`with / to / on / of`) смысл ломается: **`come up with an idea`**, **`put up with it`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Местоимение в конце разделимого глагола:** *I'll pick up you at eight* ❌ → **`I'll pick you up at eight`** ✅; *I made up it* ❌ → **`I made it up`** ✅."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Забытый герундий после `to` в трёхчастных глаголах:** *I haven't got round to fix the bike* ❌ → **`I haven't got round to fixing the bike`** ✅ (`to` здесь предлог!)."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`get round to`** (UK) ↔ **`get around to`** (US)",
      "ru": "оба варианта абсолютно равноправны.",
      "audio": "b2-27-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`work out`** («разобраться / вычислить») чуть чаще звучит в Британии, тогда как американцы в том же смысле обожают **`figure out`** (*I can't figure out why the export failed*). Понимай и используй оба!",
      "audio": "b2-27-03.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I don't know how she puts up his constant complaining with",
      "good": "**I don't know how she puts up with his constant complaining.**",
      "why": "Трёхчастные фразовые глаголы всегда неразделимы: дополнение идёт строго в конец."
     },
     {
      "bad": "Why did you bring up it during the client presentation?",
      "good": "**Why did you bring it up during the client presentation?**",
      "why": "В разделимом двухчастном глаголе местоимение (`it / him / them`) ставится только **между** глаголом и частицей."
     },
     {
      "bad": "I still haven't got round to answer her email",
      "good": "**I still haven't got round to answering her email.**",
      "why": "В `get round to` слово `to` является предлогом, поэтому дальше нужен герундий `V-ing`."
     },
     {
      "bad": "They couldn't come up a realistic solution before noon",
      "good": "**They couldn't come up with a realistic solution before noon.**",
      "why": "Не теряй третий элемент `with` у трёхчастного глагола `come up with`."
     },
     {
      "bad": "He tried to get it over quickly after the breakup. *(если речь про «оправиться от расставания»)*",
      "good": "**He tried to get over it quickly after the breakup.**",
      "why": "`Get over` («оправиться») неразделим; `get it over with` означает «поскорее отмучиться с неприятной задачей»."
     },
     {
      "bad": "The hotel didn't live up our expectations at all",
      "good": "**The hotel didn't live up to our expectations at all.**",
      "why": "У глагола `live up to` обязательно сохранять предлог `to`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-27-q01",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "Снять одежду",
     "Взять выходной",
     "Стремительно набрать популярность / «выстрелить»",
     "Взлететь (о самолёте)"
    ],
    "answer": 2,
    "prompt": "В реплике из **Диалога** (*\"Our color-grading tutorial completely took off overnight!\"*) какое из значений `take off` здесь используется?",
    "explain": "В контексте видео, бизнеса или карьеры `take off` означает резкий рост популярности."
   },
   {
    "id": "b2-27-q02",
    "type": "choice",
    "tag": "phrasal verbs",
    "options": [
     "That's a great idea — who came up it with?",
     "Don't worry, we'll break down it step by step",
     "I can't put up with it any longer!",
     "She made up it just to avoid going"
    ],
    "answer": 2,
    "prompt": "Какое предложение построено **ПРАВИЛЬНО** с точки зрения порядка слов?",
    "explain": "Трёхчастный `put up with` неразделим (местоимение в конце), а двухчастные `break down` и `make up` требуют местоимение в середине."
   },
   {
    "id": "b2-27-q03",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "to do",
     "to doing",
     "doing",
     "with doing"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I've been meaning to clean out my studio all month, but I just haven't got round ___ it yet.",
    "explain": "После предлога `to` в `get round to` всегда идёт герундий `V-ing`."
   },
   {
    "id": "b2-27-q04",
    "type": "fill",
    "tag": "phrasal verbs",
    "options": [
     "made up for",
     "lived up to",
     "got away with",
     "cut down on"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "He parked in a no-parking zone twice and somehow ___ it without a single fine!",
    "explain": "`get away with` означает «избежать наказания, выйти сухим из воды»."
   },
   {
    "id": "b2-27-q05",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери фразу («Нам нужно сократить ненужные подписки»)",
    "tiles": [
     "We",
     "need",
     "to",
     "cut",
     "down",
     "on",
     "unnecessary",
     "subscriptions.",
     "off",
     "with"
    ],
    "extra": 2,
    "answer": "We need to cut down on unnecessary subscriptions.",
    "explain": "«сократить потребление / расходы на» = `cut down on`."
   },
   {
    "id": "b2-27-q06",
    "type": "build",
    "tag": "phrasal verbs",
    "prompt": "Собери фразу («Не поднимай эту тему перед боссом» — с местоимением `it`)",
    "tiles": [
     "Don't",
     "bring",
     "it",
     "up",
     "in front of",
     "the boss.",
     "about",
     "over"
    ],
    "extra": 2,
    "answer": "Don't bring it up in front of the boss.",
    "explain": "`bring up` разделимый, поэтому местоимение `it` встаёт строго в середину."
   },
   {
    "id": "b2-27-q07",
    "type": "fix",
    "tag": "phrasal verbs",
    "prompt": "Найди ошибку",
    "text": "Unfortunately, the much-hyped restaurant didn't live up with its reviews.",
    "answer": 7,
    "fixed": "Unfortunately, the much-hyped restaurant didn't live up to its reviews.",
    "explain": "Правильная форма трёхчастного глагола — `live up to`."
   },
   {
    "id": "b2-27-q08",
    "type": "type",
    "tag": "phrasal verbs",
    "prompt": "Переведи на английский, используя глагол **`turn out`**: «Сначала фильм казался скучным, но концовка оказалась блестящей».",
    "answer": "At first the film seemed boring, but the ending turned out to be brilliant.",
    "accept": [
     "At first the film seemed boring, but the ending turned out brilliant instead of film.",
     "At first the film seemed boring, but the ending turned out movie instead of film."
    ],
    "explain": "Неожиданное «оказаться» передаётся через `turn out (to be)`."
   },
   {
    "id": "b2-27-q09",
    "type": "listen",
    "tag": "phrasal verbs",
    "options": [
     "Подобрала учебник с пола",
     "Забрала итальянца из аэропорта",
     "Естественно освоила / «подхватила» язык на практике",
     "Уронила уровень итальянского"
    ],
    "answer": 2,
    "audio": "She picked up conversational Italian in just six months while working in Bologna.",
    "prompt": "Что означает `picked up` в этой фразе?",
    "explain": "`pick up a language / skill` означает неформально и быстро освоить навык в среде."
   },
   {
    "id": "b2-27-q10",
    "type": "dialog",
    "tag": "phrasal verbs",
    "options": [
     "look up to",
     "face up to",
     "make up for",
     "run out of"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Oleg",
      "en": "Sorry I totally forgot to bring your tripod today!"
     },
     {
      "who": "Ira",
      "en": "Don't stress — you can ___ it by buying me a matcha after work."
     },
     {
      "who": "Oleg",
      "en": "Deal, easiest negotiation ever."
     }
    ],
    "explain": "«компенсировать / загладить вину» = `make up for`."
   }
  ],
  "summary": {
   "text": "Трёхчастные фразовые глаголы (`put up with, come up with, live up to, get round to, cut down on, get away with`) **всегда неразделимы**, а глагол после них стоит в `V-ing`. В разделимых двухчастных глаголах (`bring up, break down, make up, take off`) местоимение `it/them` всегда ставь **внутрь** (`bring it up`), а смысл многозначных глаголов определяй строго по контексту.",
   "example": {
    "en": "I finally got round to breaking the budget down, and it turned out we can't put up with these subscriptions unless we cut down on extras.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "You take the blue pill, the story ends, you wake up in your bed…",
     "src": "Морфеус, «Матрица» (*The Matrix*, 1999)",
     "ru": "«Примешь синюю таблетку — сказке конец, ты проснёшься в своей постели…»",
     "why": "фразовый глагол `wake up` (непереходный, без объекта) и обычный глагол `take`, который в паре с частицей тоже меняет смысл (`take off`, `take up`)."
    }
   ],
   "dialogue": {
    "intro": "Рома и Лиза обсуждают, как у них продвигается YouTube-канал, который неожиданно начал расти.",
    "lines": [
     {
      "who": "Liza",
      "en": "Did you check the analytics this morning? Our color-grading tutorial completely **took off** overnight!",
      "ru": "Ты видел аналитику сегодня утром? Наш туториал по цветокоррекции просто взорвал за ночь!"
     },
     {
      "who": "Roma",
      "en": "No way! How many views?",
      "ru": "Да ладно! Сколько просмотров?"
     },
     {
      "who": "Liza",
      "en": "Nearly eighty thousand! Honestly, I still can't **work out** why the algorithm picked it up now — we uploaded it three weeks ago.",
      "ru": "Почти восемьдесят тысяч! Честно, я до сих пор не могу понять, почему алгоритм подхватил его именно сейчас — мы же загрузили его три недели назад."
     },
     {
      "who": "Roma",
      "en": "Well, you really **broke** the whole workflow **down** cleanly, so it **turned out** way clearer than most tutorials out there.",
      "ru": "Ну, ты реально чётко разложила весь процесс по полочкам, так что получилось гораздо понятнее большинства туториалов."
     },
     {
      "who": "Liza",
      "en": "Thanks! Now we just have to **come up with** a follow-up topic that actually **lives up to** this one.",
      "ru": "Спасибо! Теперь надо просто придумать продолжение, которое реально оправдает ожидания после этого ролика."
     },
     {
      "who": "Roma",
      "en": "Fair point. Wait — did you ever **get round to** replying to that mic brand that emailed us?",
      "ru": "Справедливо. Погоди — у тебя в итоге дошли руки ответить тому бренду микрофонов, который нам писал?"
     },
     {
      "who": "Liza",
      "en": "Oops, totally slipped my mind! I've been trying to **cut down on** checking email after 7 p.m., and then I completely **ran out of** time this morning.",
      "ru": "Ой, вообще вылетело из головы! Я пытаюсь реже проверять почту после семи вечера, а сегодня утром у меня просто закончилось время."
     },
     {
      "who": "Roma",
      "en": "Classic. Hey, don't **bring** sponsorship rates **up** too early — let's see what they offer first.",
      "ru": "Классика. Слушай, не поднимай тему цен за интеграцию слишком рано — давай сначала посмотрим, что они предложат."
     },
     {
      "who": "Liza",
      "en": "Deal. By the way, are we still meeting Sam on Friday? I haven't **caught up with** him since winter, and I owe him dinner to **make up for** missing his birthday.",
      "ru": "Договорились. Кстати, мы всё ещё встречаемся с Сэмом в пятницу? Я не общалась с ним с зимы, и я должна ему ужин, чтобы загладить пропуск его дня рождения."
     },
     {
      "who": "Roma",
      "en": "Yep, Friday at eight — I'm **taking** the afternoon **off** anyway, so I won't be rushing.",
      "ru": "Ага, в пятницу в восемь — я всё равно беру отгул на вторую половину дня, так что спешить не буду."
     }
    ]
   },
   "monologue": {
    "intro": "Голосовое сообщение подруге о том, как сложился первый год жизни в новом городе.",
    "en": "\"Honestly, moving to Vienna **turned out** so differently from what I expected. At first, I couldn't **get over** how early all the shops close on Saturdays, and I hated having to **put up with** endless paperwork just to register my address. For a couple of months I felt stuck and wondered if I should **face up to** the fact that big moves aren't for me. Then things suddenly started to **pick up**. I **picked up** enough German to chat at the bakery, joined a cycling club, and **made up for** my lonely autumn by making three awesome friends. Looking back, I'm so glad I stuck around — things really do **work out** once you give them time.\"",
    "ru": "*Перевод:* «Честно, переезд в Вену обернулся совсем не так, как я ожидала. Сначала я никак не могла привыкнуть к тому, как рано все магазины закрываются по субботам, и ненавидела мириться с бесконечной бумажной волокитой ради обычной регистрации адреса. Пару месяцев я чувствовала себя застрявшей и думала, не пора ли честно признать, что большие переезды не для меня. А потом дела внезапно пошли в гору. Я подхватила достаточно немецкого, чтобы болтать в пекарне, вступила в велоклуб и компенсировала одинокую осень, найдя трёх потрясающих друзей. Оглядываясь назад, я так рада, что осталась — всё действительно налаживается, если дать этому время»."
   }
  }
 },
 {
  "id": "b2-28",
  "level": "B2",
  "title": "Идиомы и устойчивые выражения B2, которые реально звучат в речи",
  "goal": "Использую идиомы, которые реально звучат в речи",
  "match": [
   "идиомы B2",
   "idioms B2",
   "устойчивые выражения",
   "живые идиомы",
   "real-life idioms",
   "фразеологизмы английский",
   "Идиомы и устойчивые выражения B2, которые реально звучат в речи"
  ],
  "tags": [
   "idioms",
   "vocabulary",
   "real-life phrases",
   "spoken english"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Многие учебники до сих пор учат идиомам, которые носители почти не произносят в XXI веке (*It's raining cats and dogs!* — разве что в шутку). Но настоящие живые идиомы уровня B2 звучат в каждом подкасте, сериале, рабочем созвоне и дружеском чате: *on the same page, cut corners, play it by ear, the last straw, a blessing in disguise, get the hang of it*. Если ты их не знаешь, в живом разговоре внезапно возникает «белый шум»: все слова вроде знакомые, а общий смысл ускользает. А если аккуратно вставлять 1–2 уместные идиомы в речь (без перебора!), ты сразу звучишь свободно и естественно."
   },
   {
    "type": "h",
    "text": "1. Идиомы для работы, проектов и решений"
   },
   {
    "type": "table",
    "head": [
     "Идиома",
     "Реальный смысл",
     "Живой пример с переводом"
    ],
    "rows": [
     [
      "**be on the same page**",
      "Быть на одной волне, одинаково понимать задачу",
      "Let's have a five-minute sync just to make sure we're **on the same page**. — *Давай созвонимся на пять минут, чтобы убедиться, что мы одинаково всё понимаем.*"
     ],
     [
      "**cut corners**",
      "Халтурить, экономить на качестве ради скорости/денег",
      "If you **cut corners** on sound mixing, viewers notice immediately. — *Если схалтурить на сведении звука, зрители заметят сразу.*"
     ],
     [
      "**call it a day**",
      "Заканчивать работу на сегодня, сворачиваться",
      "We've been editing since nine — let's **call it a day**. — *Мы монтируем с девяти — давай на сегодня закругляться.*"
     ],
     [
      "**back to square one**",
      "Вернуться к самому началу (всё насмарку)",
      "The client rejected the concept, so we're **back to square one**. — *Клиент отклонил концепцию, так что мы снова у разбитого корыта (в самом начале).*"
     ],
     [
      "**get the hang of (sth)**",
      "Набить руку, поймать принцип",
      "The new software feels weird at first, but you'll **get the hang of it** in a day. — *Новый софт сначала кажется странным, но за день ты набьёшь руку.*"
     ],
     [
      "**in the long run**",
      "В долгосрочной перспективе, в конечном счёте",
      "Buying a better chair costs more now, but it saves your back **in the long run**. — *Купить хорошее кресло сейчас дороже, но в долгосрочной перспективе это сбережёт спину.*"
     ],
     [
      "**sit on the fence**",
      "Отсиживаться на заборе, не выбирать сторону",
      "Stop **sitting on the fence** — tell us which design you actually prefer! — *Хватит уклоняться от ответа — скажи, какой дизайн тебе реально нравится!*"
     ],
     [
      "**bite the bullet**",
      "Сцепить зубы и наконец сделать неприятное дело",
      "I've been avoiding my tax return all week — time to **bite the bullet**. — *Я всю неделю откладывал налоговую декларацию — пора стиснуть зубы и сделать это.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "2. Идиомы для жизни, эмоций и неожиданностей"
   },
   {
    "type": "table",
    "head": [
     "Идиома",
     "Реальный смысл",
     "Живой пример с переводом"
    ],
    "rows": [
     [
      "**out of the blue**",
      "Как гром среди ясного неба, совершенно внезапно",
      "My former boss texted me **out of the blue** with a freelance offer. — *Мой бывший начальник совершенно неожиданно написал мне с предложением по фрилансу.*"
     ],
     [
      "**a blessing in disguise**",
      "Нет худа без добра (неудача, оказавшаяся удачей)",
      "Losing that dull corporate job turned out to be **a blessing in disguise**. — *Потеря той скучной корпоративной работы оказалась счастьем в маскировке (не было бы счастья, да несчастье помогло).*"
     ],
     [
      "**the last straw**",
      "Последняя капля (после чего терпение лопнуло)",
      "Raising the rent right after the heating broke was **the last straw**. — *Повышение аренды сразу после поломки отопления стало последней каплей.*"
     ],
     [
      "**get out of hand**",
      "Выйти из-под контроля",
      "The scope of the redesign **got** completely **out of hand**. — *Объём редизайна полностью вышел из-под контроля.*"
     ],
     [
      "**play it by ear**",
      "Действовать по обстоятельствам, без жёсткого плана",
      "Let's not book anything for Sunday — we'll just **play it by ear**. — *Давай ничего не бронировать на воскресенье — просто решим по ситуации.*"
     ],
     [
      "**hit the nail on the head**",
      "Попасть в самую точку",
      "You **hit the nail on the head** — lack of sleep is the real issue here. — *Ты попал в самую точку — главная проблема здесь именно в недосыпе.*"
     ],
     [
      "**under the weather**",
      "Недомогание, слегка приболел",
      "I'm feeling a bit **under the weather** today, so I'll join remotely. — *Я сегодня слегка приболел, поэтому подключусь удалённо.*"
     ],
     [
      "**pull someone's leg**",
      "Подшучивать, разыгрывать кого-то",
      "Relax, I'm just **pulling your leg** — I didn't actually delete the project! — *Расслабься, я просто тебя разыгрываю — я не удалял проект!*"
     ],
     [
      "**break the ice**",
      "Разрядить обстановку, растопить лёд",
      "Telling a quick self-deprecating joke really helped **break the ice**. — *Короткая самоироничная шутка отлично помогла разрядить обстановку.*"
     ],
     [
      "**cost an arm and a leg**",
      "Стоить целое состояние",
      "Flights to Tokyo in April **cost an arm and a leg**. — *Перелёты в Токио в апреле стоят космических денег.*"
     ],
     [
      "**on second thoughts** *(US: on second thought)*",
      "Подумав ещё раз, передумав",
      "Actually, **on second thoughts**, let's take the metro — traffic looks awful. — *Вообще-то, если подумать, давай поедем на метро — пробки выглядят жутко.*"
     ],
     [
      "**touch wood** *(US: knock on wood)*",
      "Тьфу-тьфу-тьфу, постучу по дереву",
      "My laptop hasn't crashed once this year, **touch wood**! — *Мой ноутбук в этом году ни разу не завис, тьфу-тьфу-тьфу!*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Три золотых правила использования идиом (чтобы не звучать нелепо)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Идиома — замороженный блок.** В ней нельзя менять слова, числа и артикли на синонимы:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*cut the corners / cut edges* → ✅ **`cut corners`**",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*pull someone's foot* → ✅ **`pull someone's leg`**",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*back to square zero* → ✅ **`back to square one`**",
      "bad": true
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Чувствуй регистр.** Большинство идиом живут в **разговорной и полуформальной** речи (рабочий созвон, подкаст, статья в блоге, устная часть IELTS/B2 First). В **строго академическом эссе** или официальном юридическом письме фразы вроде *cost an arm and a leg* или *bite the bullet* неуместны (а вот нейтральные *in the long run* или *get out of hand* вполне допустимы!)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Принцип специй:** одна точная идиома за разговор делает речь сочной; пять идиом в одном абзаце звучат так, будто ты только что открыл словарь и решил высыпать всю страницу сразу."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK в идиомах"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`touch wood`** (UK) ↔ **`knock on wood`** (US)",
      "ru": "«постучи по дереву».",
      "audio": "b2-28-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`on second thoughts`** (UK, мн. ч.) ↔ **`on second thought`**",
      "ru": "«поразмыслив / передумав».",
      "note": "US, ед. ч.",
      "audio": "b2-28-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`in the same boat`** / **`on the same page`** / **`play it by ear`**",
      "ru": "универсальны по обе стороны Атлантики!",
      "audio": "b2-28-03.mp3"
     }
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Don't worry, you'll get the hand of this editing software soon!",
      "good": "**Don't worry, you'll get the hang of this editing software soon!**",
      "why": "В идиоме стоит слово **`hang`**, а не `hand`."
     },
     {
      "bad": "Our manager told us never to cut the corners on safety checks",
      "good": "**Our manager told us never to cut corners on safety checks.**",
      "why": "Идиома **`cut corners`** всегда употребляется без артикля `the`."
     },
     {
      "bad": "The client rejected the proposal, so we're back to square zero",
      "good": "**The client rejected the proposal, so we're back to square one.**",
      "why": "По-английски исходная точка настольной игры — **`square one`**, а не `square zero`."
     },
     {
      "bad": "Wait, are you pulling my foot right now?",
      "good": "**Wait, are you pulling my leg right now?**",
      "why": "Нельзя заменять слово внутри устойчивой идиомы: только **`pull someone's leg`**."
     },
     {
      "bad": "He didn't come to the office because he's under a weather",
      "good": "**He didn't come to the office because he's under the weather.**",
      "why": "Всегда с определённым артиклем **`the`** (`under the weather`)."
     },
     {
      "bad": "In conclusion, renewable energy costs an arm and a leg right now. *(в строгом академическом эссе)*",
      "good": "**In conclusion, renewable energy requires substantial initial investment right now.**",
      "why": "Ярко разговорные идиомы нарушают стиль формального эссе."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-28-q01",
    "type": "choice",
    "tag": "idioms",
    "options": [
     "Ремонт оказался проклятием",
     "Неприятное событие (уход маляра) в итоге привело к хорошему результату",
     "Маляр вернулся под чужим именем",
     "Ремонт прошёл идеально с первого дня"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"it turned out to be a blessing in disguise\"*) что имеет в виду Дима?",
    "explain": "`a blessing in disguise` означает «неприятность, которая на деле оказалась удачей»."
   },
   {
    "id": "b2-28-q02",
    "type": "choice",
    "tag": "idioms",
    "options": [
     "bite the bullet",
     "sit on the fence",
     "play it by ear",
     "hit the nail on the head"
    ],
    "answer": 2,
    "prompt": "Какая идиома означает «действовать по обстоятельствам, без жёсткого заранее составленного плана»?",
    "explain": "`play it by ear` — музыкальная метафора «импровизировать на слух / решать по ситуации»."
   },
   {
    "id": "b2-28-q03",
    "type": "fill",
    "tag": "idioms",
    "options": [
     "break the ice",
     "call it a day",
     "bite the bullet",
     "cut corners"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "You've been staring at that spreadsheet for six hours — let's ___ and pick it up fresh tomorrow.",
    "explain": "`call it a day` означает «закончить работу на сегодня»."
   },
   {
    "id": "b2-28-q04",
    "type": "fill",
    "tag": "idioms",
    "options": [
     "hammer",
     "pin",
     "nail",
     "button"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "You really hit the ___ on the head — the pricing isn't the problem, the onboarding is!",
    "explain": "Фиксированная форма идиомы — `hit the nail on the head` («попасть в точку»)."
   },
   {
    "id": "b2-28-q05",
    "type": "build",
    "tag": "idioms",
    "prompt": "Собери фразу («Давай убедимся, что мы все на одной волне перед звонком»)",
    "tiles": [
     "Let's",
     "make",
     "sure",
     "we're",
     "all",
     "on",
     "the",
     "same",
     "page",
     "before",
     "the call.",
     "list",
     "in"
    ],
    "extra": 2,
    "answer": "Let's make sure we're all on the same page before the call.",
    "explain": "Идиома — `be on the same page`."
   },
   {
    "id": "b2-28-q06",
    "type": "build",
    "tag": "idioms",
    "prompt": "Собери фразу («Он позвонил мне совершенно внезапно спустя три года»)",
    "tiles": [
     "He",
     "called",
     "me",
     "out",
     "of",
     "the",
     "blue",
     "after",
     "three years.",
     "from",
     "sky"
    ],
    "extra": 2,
    "answer": "He called me out of the blue after three years.",
    "explain": "«как гром среди ясного неба» = `out of the blue`."
   },
   {
    "id": "b2-28-q07",
    "type": "fix",
    "tag": "idioms",
    "prompt": "Найди ошибку",
    "text": "Stop sitting at the fence and tell us which city you're voting for!",
    "answer": 2,
    "fixed": "Stop sitting on the fence and tell us which city you're voting for!",
    "explain": "Точный предлог в идиоме — `sit on the fence` («воздерживаться от выбора стороны»)."
   },
   {
    "id": "b2-28-q08",
    "type": "type",
    "tag": "idioms",
    "prompt": "Замени подчёркнутые слова одной подходящей идиомой урока: *\"I've been putting off going to the dentist for months — it's time to **force myself to do something unpleasant**.\"*",
    "answer": "bite the bullet",
    "accept": [],
    "explain": "`bite the bullet` точно передаёт «стиснуть зубы и наконец сделать неприятное дело»."
   },
   {
    "id": "b2-28-q09",
    "type": "listen",
    "tag": "idioms",
    "options": [
     "Говорящий повторяет мысль во второй раз",
     "Говорящий передумал прямо на ходу и скорректировал решение",
     "Говорящий просит подумать две секунды",
     "Говорящий отменяет заказ"
    ],
    "answer": 1,
    "audio": "Actually, on second thoughts, let's order two pizzas instead of one — everyone's starving.",
    "prompt": "Что произошло в момент речи?",
    "explain": "`on second thoughts` (UK) / `on second thought` (US) вводит пересмотренное решение."
   },
   {
    "id": "b2-28-q10",
    "type": "dialog",
    "tag": "idioms",
    "options": [
     "the long run",
     "the last straw",
     "square one",
     "the same page"
    ],
    "answer": 1,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "Why did you finally leave that apartment? You lived there for four years!"
     },
     {
      "who": "Olya",
      "en": "The noisy neighbours were bad enough, but when the boiler broke in January and the landlord refused to fix it, that was ___!"
     },
     {
      "who": "Max",
      "en": "Fair enough, I'd have packed my bags too."
     }
    ],
    "explain": "`the last straw` обозначает последнюю каплю, переполнившую чашу терпения."
   }
  ],
  "summary": {
   "text": "Используй живые высокочастотные идиомы B2 (*on the same page, cut corners, play it by ear, bite the bullet, a blessing in disguise, out of the blue, get the hang of, in the long run*) в разговорной и полуформальной речи, но береги их от строгих академических эссе. Никогда не меняй слова и артикли внутри замороженного выражения.",
   "example": {
    "en": "Losing that client out of the blue felt awful at first, but in the long run it was a blessing in disguise — we stopped cutting corners and finally got on the same page as a team.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "After all, tomorrow is another day!",
     "src": "Скарлетт О'Хара, «Унесённые ветром» (*Gone with the Wind*, 1939), последняя фраза фильма",
     "ru": "«В конце концов, завтра будет другой день!»",
     "why": "устойчивое выражение `tomorrow is another day` («завтра всё можно начать заново») и связка `after all` («в конце концов»). Обе живут в речи до сих пор."
    }
   ],
   "dialogue": {
    "intro": "Дима и Клэр обсуждают, как спасти сложный ремонт и при этом успеть в отпуск.",
    "lines": [
     {
      "who": "Claire",
      "en": "Wait — you're still painting the living room at 9 p.m.? Shouldn't you **call it a day**?",
      "ru": "Погоди — ты всё ещё красишь гостиную в девять вечера? Не пора ли на сегодня закругляться?"
     },
     {
      "who": "Dima",
      "en": "Almost done! Honestly, this whole flat renovation **got out of hand** way faster than I expected.",
      "ru": "Почти закончил! Честно, весь этот ремонт квартиры вышел из-под контроля намного быстрее, чем я ожидал."
     },
     {
      "who": "Claire",
      "en": "Tell me about it. Didn't your first painter quit **out of the blue** last week?",
      "ru": "И не говори. Твой первый маляр разве не слился совершенно внезапно на прошлой неделе?"
     },
     {
      "who": "Dima",
      "en": "Yep, literally texted me at midnight! Leaving half the hallway unfinished was **the last straw** — I was furious.",
      "ru": "Ага, буквально прислал СМС в полночь! То, что он бросил половину коридора недоделанной, стало последней каплей — я был в бешенстве."
     },
     {
      "who": "Claire",
      "en": "Ouch. So did you hire someone else?",
      "ru": "Больно. Так ты нанял кого-то другого?"
     },
     {
      "who": "Dima",
      "en": "Actually, it turned out to be **a blessing in disguise**. Once I looked closely, I saw he'd been **cutting corners** everywhere! So I decided to **bite the bullet** and do the final two walls myself.",
      "ru": "Вообще-то это оказалось к лучшему (нет худа без добра). Когда я присмотрелся, увидел, что он везде халтурил! Так что я решил стиснуть зубы и докрасить последние две стены сам."
     },
     {
      "who": "Claire",
      "en": "Respect! Is it hard?",
      "ru": "Уважение! Сложно?"
     },
     {
      "who": "Dima",
      "en": "Tricky for the first hour, but once you **get the hang of** the roller technique, it's weirdly relaxing — plus it'll save me a fortune **in the long run**.",
      "ru": "Первый час непросто, но как только набьёшь руку с валиком, это странным образом расслабляет — плюс сэкономит мне кучу денег в перспективе."
     },
     {
      "who": "Claire",
      "en": "True, good contractors **cost an arm and a leg** these days. Hey, are we still on for that hike on Saturday?",
      "ru": "Правда, хорошие мастера сейчас стоят целое состояние. Слушай, наш поход в субботу всё ещё в силе?"
     },
     {
      "who": "Dima",
      "en": "I'm feeling a tiny bit **under the weather**, so let's **play it by ear** and check how I feel on Friday night, okay?",
      "ru": "Я сегодня слегка не в форме (приболел), так что давай посмотрим по обстоятельствам и сверимся в пятницу вечером, ладно?"
     },
     {
      "who": "Claire",
      "en": "Totally fine! Oh, and I forgot to say — I cancelled your gym membership for you.",
      "ru": "Вообще без проблем! О, и я забыла сказать — я отменила за тебя твой абонемент в зал."
     },
     {
      "who": "Dima",
      "en": "Wait, WHAT?!",
      "ru": "Погоди, ЧТО?!"
     },
     {
      "who": "Claire",
      "en": "Relax, I'm only **pulling your leg**! Go wash the paint off your hands and get some sleep.",
      "ru": "Расслабься, я просто тебя разыгрываю! Иди смывай краску с рук и ложись спать."
     }
    ]
   },
   "monologue": {
    "intro": "Короткая история на командном созвоне о неудачном первом запуске, который научил важному уроку.",
    "en": "\"Before we kick off the Q4 sprint, let's make sure everyone's **on the same page** about quality versus speed. Last year, we tried to rush our mobile update and **cut corners** on automated testing. When launch day hit, bug reports came in **out of the blue**, and the support queue quickly **got out of hand**. We ended up rolling everything back — right **back to square one**. Honestly, though, that messy week was **a blessing in disguise**. It forced us to **bite the bullet** and rebuild our release checklist from scratch. **Touch wood**, we haven't had a single major outage since, and investing that extra week clearly paid off **in the long run**.\"",
    "ru": "*Перевод:* «Прежде чем мы начнём спринт четвёртого квартала, давайте убедимся, что мы все одинаково понимаем баланс между качеством и скоростью. В прошлом году мы попытались ускорить мобильное обновление и сэкономили на автотестах. В день релиза отчёты об ошибках посыпались как гром среди ясного неба, и очередь в поддержку мгновенно вышла из-под контроля. В итоге нам пришлось всё откатить — прямо к самому началу. Но честно говоря, та тяжёлая неделя оказалась к лучшему. Она заставила нас стиснуть зубы и с нуля пересобрать чек-лист релизов. Тьфу-тьфу-тьфу, с тех пор у нас не было ни одного крупного сбоя, и та дополнительная неделя вложений явно окупилась в долгосрочной перспективе»."
   }
  }
 },
 {
  "id": "b2-29",
  "level": "B2",
  "title": "Связность и дискурс: discourse markers и hedging",
  "goal": "Связываю речь и смягчаю высказывания",
  "match": [
   "discourse markers",
   "hedging",
   "дискурсивные маркеры",
   "связность речи",
   "смягчение утверждений",
   "Actually Anyway On the other hand",
   "It seems that tend to",
   "Связность и дискурс: discourse markers и hedging"
  ],
  "tags": [
   "linking words",
   "discourse",
   "hedging",
   "speaking",
   "writing"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Замечал, почему даже грамотная речь иностранца иногда звучит для носителя **резко, грубовато или обрывисто**? Дело в двух «невидимых клеях» уровня B2:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Discourse markers (дискурсивные маркеры)**",
      "ru": "слова-навигаторы (*Actually, Anyway, As I was saying, Mind you, Having said that*), которые показывают собеседнику поворот маршрута: «сейчас я мягко поправлю», «возвращаюсь к теме», «добавлю оговорку».",
      "audio": "b2-29-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Hedging (хеджирование / смягчение)**",
      "ru": "искусство **не рубить категорично сплеча**. Русскоязычная культура общения любит прямые формулировки («Удалёнка снижает продуктивность», «Этот план не сработает»). В англоязычной среде (особенно в бизнесе, науке и британском общении) такие лобовые заявления часто звучат агрессивно и наивно. С хеджированием (*Remote work tends to reduce…, It could be argued that…, Arguably…*) ты звучишь взвешенно, дипломатично и убедительно!",
      "audio": "b2-29-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "1. Discourse Markers: навигатор живого диалога и текста"
   },
   {
    "type": "table",
    "head": [
     "Функция",
     "Маркеры",
     "Живой пример"
    ],
    "rows": [
     [
      "**Мягкая поправка / неожиданный факт**",
      "**Actually / As a matter of fact / In fact**",
      "— *You live in Munich, right?* — ***Actually**, I moved to Vienna last spring.* — *Вообще-то я переехал в Вену прошлой весной.*"
     ],
     [
      "**Возврат к теме / смена темы**",
      "**Anyway / As I was saying / By the way / Speaking of which**",
      "***Anyway**, enough about work — how's your sister? / **As I was saying**, the flight got delayed twice.* — *В общем, хватит о работе… / Как я и говорил, рейс задержали дважды.*"
     ],
     [
      "**Оговорка, контраст («с другой стороны / впрочем»)**",
      "**On the other hand / Having said that / Mind you / Still**",
      "*The studio is pricey. **Having said that**, the natural light is unbeatable.* — *Студия дорогая. При этом естественный свет там вне конкуренции.*"
     ],
     [
      "**Честность и прямота**",
      "**To be honest / Frankly / Honestly speaking**",
      "***To be honest**, I haven't had time to read the whole report yet.* — *Честно говоря, у меня ещё не было времени прочитать весь отчёт.*"
     ],
     [
      "**Логичный довод («в конце концов»)**",
      "**After all / Besides**",
      "*Give him a break — **after all**, it's his first week on the job.* — *Не дави на него — в конце концов, это его первая неделя на работе.*"
     ],
     [
      "**Подведение итога / сжатие**",
      "**Basically / All in all / All things considered**",
      "***All things considered**, the launch went remarkably smoothly.* — *Учитывая все обстоятельства, запуск прошёл удивительно гладко.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "2. Hedging: 5 инструментов дипломатичной и академической точности"
   },
   {
    "type": "p",
    "text": "Сравни «лобовое» заявление и «взрослое» B2-заявление:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Social media destroys teenagers' attention spans.* (Слишком категорично",
      "ru": "легко разбить одним контрпримером!)",
      "bad": true
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Heavy social media use **tends to** shorten teenagers' attention spans, **at least to some extent**.*",
      "note": "Неуязвимо, умно, профессионально!",
      "good": true,
      "audio": "b2-29-03.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Пять главных рычагов хеджирования:"
   },
   {
    "type": "table",
    "head": [
     "Инструмент",
     "Слова и конструкции",
     "Примеры"
    ],
    "rows": [
     [
      "**1. Глаголы «осторожного вывода»**",
      "**seem to, appear to, tend to, suggest, indicate**",
      "*Users **tend to** abandon forms that take more than two minutes.* — *Пользователи, как правило, бросают формы, которые занимают больше двух минут.*"
     ],
     [
      "**2. Модальные смягчители**",
      "**may, might, could, may well, might arguably**",
      "*Lowering the price **might well** attract more annual subscribers.* — *Снижение цены вполне может привлечь больше годовых подписчиков.*"
     ],
     [
      "**3. Наречия степени и вероятности**",
      "**arguably, relatively, somewhat, largely, partly, seemingly, potentially**",
      "*This is **arguably** the most practical camera in its price bracket.* — *Это, пожалуй, самая практичная камера в своём ценовом сегменте.*"
     ],
     [
      "**4. Фразы ограничения рамок**",
      "**to some extent, in some respects, generally speaking, on the whole, in many cases**",
      "*I agree with your proposal **to some extent**, though the timeline feels tight.* — *Я до некоторой степени согласен с твоим предложением, хотя сроки кажутся сжатыми.*"
     ],
     [
      "**5. Безличные и дистанцирующие рамки**",
      "**It seems / appears that…, It could be argued that…, There is a tendency to…**",
      "***It could be argued that** hybrid schedules benefit senior staff more than juniors.* — *Можно утверждать, что гибридный график приносит больше пользы сеньорам, чем джуниорам.*"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Ещё живые примеры из работы и жизни:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Mind you**, the second version is slightly slower, even though it looks cleaner.",
      "ru": "Надо заметить (учти), вторая версия чуть медленнее, хотя выглядит чище.",
      "audio": "b2-29-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Speaking of which**, did you remember to book the train tickets?",
      "ru": "Кстати об этом, ты не забыл забронировать билеты на поезд?",
      "audio": "b2-29-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The rollout was **somewhat** chaotic at first, **all in all**, though, clients loved it.",
      "ru": "Запуск сначала был несколько хаотичным, но в целом клиентам очень понравилось.",
      "audio": "b2-29-06.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Frankly**, I'm not convinced the extra ad spend will pay off this quarter.",
      "ru": "Откровенно говоря, я не уверен, что дополнительные расходы на рекламу окупятся в этом квартале.",
      "audio": "b2-29-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Generally speaking**, shorter landing pages **appear to** convert better on mobile.",
      "ru": "Вообще говоря, более короткие лендинги, по-видимому, лучше конвертируются на мобильных.",
      "audio": "b2-29-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Ложный друг №1 — `Actually` ≠ «актуально»!**"
    ]
   },
   {
    "type": "p",
    "text": "«Актуальный» по-английски — **`current / relevant / up-to-date`**. А **`Actually`** означает «на самом деле / вообще-то» (мягко поправить собеседника или уточнить факт)!"
   },
   {
    "type": "p",
    "text": "❌ *This topic is very actually today.* → ✅ *This topic is very **relevant** today.*"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Ложный друг №2 — `Eventually` ≠ «возможно / эвентуально»!**"
    ]
   },
   {
    "type": "p",
    "text": "`Eventually` означает **«в конце концов / в итоге (после долгого ожидания)»**, а не «может быть»!"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**`On the other hand` без контраста:** русскоязычные иногда используют *On the other hand* просто как «а ещё» (добавление второго плюса). Нельзя! **`On the other hand`** вводит **противоположный** аргумент (плюс ↔ минус). Если добавляешь ещё один довод в ту же сторону",
      "ru": "используй **`Furthermore / Besides / Moreover`**.",
      "audio": "b2-29-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Избыточный хеджинг (перестраховка в кубе):** не лепи пять смягчителей в одну фразу! ❌ *It might perhaps seemingly arguably tend to suggest that...* → выбери 1–2 точных: ✅ *The data seems to suggest that…*"
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK в дискурсе"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Маркер **`Mind you`** («впрочем, надо признать») и **`All things considered`** обожают в **британском** английском. В американском в том же смысле чаще звучит **`Then again`** (*It's expensive. Then again, it lasts forever*) или **`That being said`**."
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В британском деловом стиле хеджирование — норма вежливости: фраза *This layout is **somewhat** unclear* на языке британского менеджера часто переводится как «Макет абсолютно непонятный, переделай!»."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Is this article still actually for 2026?",
      "good": "**Is this article still relevant / up-to-date for 2026?**",
      "why": "`Actually` — ложный друг переводчика; оно означает «на самом деле / вообще-то», а не «актуальный»."
     },
     {
      "bad": "Remote work saves commute time. On the other hand, it also saves money on lunch",
      "good": "**Remote work saves commute time. Furthermore / Besides, it also saves money on lunch.**",
      "why": "`On the other hand` вводит строго **противоположный** аргумент (контраст), а не второй плюс."
     },
     {
      "bad": "Eventually it will rain tomorrow, so take an umbrella",
      "good": "**Perhaps / Possibly it will rain tomorrow (или It might rain tomorrow), so take an umbrella.**",
      "why": "`Eventually` значит «в конце концов / в итоге», а не «возможно»."
     },
     {
      "bad": "All video games make people lazy. *(в академическом эссе B2/IELTS)*",
      "good": "**Excessive gaming may, to some extent, reduce motivation for physical activity.**",
      "why": "Избегай категоричных обобщений с `all / always / never`; используй хеджинг (`may, tend to, to some extent`)."
     },
     {
      "bad": "Having said that, so I still think we should buy it",
      "good": "**Having said that, I still think we should buy it.**",
      "why": "После дискурсивного маркера `Having said that,` лишний союз `so` или `but` не ставится."
     },
     {
      "bad": "It tends that freelancers work irregular hours",
      "good": "**Freelancers tend to work irregular hours.**",
      "why": "Глагол `tend` употребляется лично (`Subject + tend to + V1`), а не безлично через `It tends that`."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-29-q01",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "Строгое предупреждение об опасности",
     "Вводит смягчающую оговорку / важный нюанс в противовес сказанному",
     "Переводит тему на погоду",
     "Обозначает «попомни мои слова»"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"Mind you, fixing contrast is a quick CSS tweak\"*) какую роль играет маркер `Mind you`?",
    "explain": "`Mind you` — британский разговорный маркер для добавления оговорки («впрочем, надо заметить»)."
   },
   {
    "id": "b2-29-q02",
    "type": "choice",
    "tag": "linking words",
    "options": [
     "Working from home ruins teamwork completely",
     "Working from home might perhaps arguably seemingly hurt teamwork",
     "Working from home can, to some extent, weaken spontaneous team communication",
     "All remote employees are definitely unhappy"
    ],
    "answer": 2,
    "prompt": "Какое предложение звучит наиболее взвешенно и естественно для академического эссе B2 (с грамотным хеджированием)?",
    "explain": "Умеренное хеджирование (`can`, `to some extent`) делает тезис точным и защитимым, без категоричности и без перегрузки."
   },
   {
    "id": "b2-29-q03",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "Speaking of which",
     "As I was saying",
     "On the other hand",
     "After all"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Sorry, the waiter interrupted me — ___, the hotel lost our reservation for two hours!",
    "explain": "Маркер `As I was saying` возвращает рассказ к прерванной мысли."
   },
   {
    "id": "b2-29-q04",
    "type": "fill",
    "tag": "linking words",
    "options": [
     "tend to",
     "arguably",
     "actually",
     "eventually"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "This is ___ the strongest documentary the festival has screened in ten years.",
    "explain": "`arguably` («пожалуй / можно утверждать, что») — классическое наречие хеджирования перед превосходной степенью."
   },
   {
    "id": "b2-29-q05",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери фразу («Старшие зрители, как правило, предпочитают более длинные подкасты»)",
    "tiles": [
     "Older",
     "listeners",
     "tend",
     "to",
     "prefer",
     "longer",
     "podcasts.",
     "it",
     "preferring"
    ],
    "extra": 2,
    "answer": "Older listeners tend to prefer longer podcasts.",
    "explain": "Конструкция хеджирования — `Subject + tend to + V1`."
   },
   {
    "id": "b2-29-q06",
    "type": "build",
    "tag": "linking words",
    "prompt": "Собери фразу («Учитывая все обстоятельства, поездка прошла удивительно гладко»)",
    "tiles": [
     "All",
     "things",
     "considered,",
     "the trip",
     "went",
     "surprisingly",
     "smoothly.",
     "considering",
     "but"
    ],
    "extra": 2,
    "answer": "All things considered, the trip went surprisingly smoothly.",
    "explain": "Устойчивый итоговый маркер — `All things considered,` (пассивное причастие)."
   },
   {
    "id": "b2-29-q07",
    "type": "fix",
    "tag": "linking words",
    "prompt": "Найди ошибку",
    "text": "This privacy law is extremely actually in Europe right now.",
    "answer": 5,
    "fixed": "This privacy law is extremely relevant in Europe right now.",
    "explain": "`actually` значит «на самом деле», а не «актуальный»."
   },
   {
    "id": "b2-29-q08",
    "type": "type",
    "tag": "linking words",
    "prompt": "Смягчи слишком категоричное предложение, используя **`may well`** или **`seem to`**: *\"Higher ticket prices will reduce attendance.\"*",
    "answer": "Higher ticket prices may well reduce attendance.",
    "accept": [
     "Higher ticket prices seem likely to reduce attendance."
    ],
    "explain": "`may well` («вполне может») переводит категоричный прогноз в взвешенное B2-предположение."
   },
   {
    "id": "b2-29-q09",
    "type": "listen",
    "tag": "linking words",
    "options": [
     "Чтобы согласиться на 100%",
     "Чтобы вежливо и мягко поправить ошибочное предположение собеседника",
     "Чтобы сменить тему разговора",
     "Чтобы выразить злость"
    ],
    "answer": 1,
    "audio": "Wait — you think I'm from Spain? Actually, I grew up in Argentina, though I live in Madrid now.",
    "prompt": "Зачем говорящий использовал `Actually`?",
    "explain": "Одно из главных значений `Actually` в диалоге — мягкая коррекция без грубости."
   },
   {
    "id": "b2-29-q10",
    "type": "dialog",
    "tag": "linking words",
    "options": [
     "on the other hand",
     "speaking of which",
     "after all",
     "as I was saying"
    ],
    "answer": 2,
    "prompt": "Выбери реплику:",
    "lines": [
     {
      "who": "Max",
      "en": "I feel terrible about taking a sick day right before the release."
     },
     {
      "who": "Lena",
      "en": "Don't be silly — ___, you've worked two weekends in a row and nobody expects you to code with a fever."
     },
     {
      "who": "Max",
      "en": "Yeah, you're right, thanks."
     }
    ],
    "explain": "`after all` («в конце концов / ведь») вводит очевидный логичный аргумент в поддержку мысли."
   }
  ],
  "summary": {
   "text": "Управляй вниманием собеседника с помощью **discourse markers** (`Actually` — мягкая поправка, `As I was saying` — возврат к теме, `Having said that / Mind you` — оговорка, `All things considered` — итог). Чтобы не звучать грубо и категорично, включай **hedging**: `tend to`, `appear / seem to`, `may well`, `arguably`, `somewhat`, `to some extent`.",
   "example": {
    "en": "To be honest, the new schedule seems somewhat demanding at first; having said that, teams tend to adapt surprisingly quickly, and all things considered, it may well improve focus.",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "I think I can safely say that nobody understands quantum mechanics.",
     "src": "Ричард Фейнман, лекции «Характер физических законов» (*The Character of Physical Law*, 1965)",
     "ru": "«Думаю, я могу смело сказать, что квантовую механику не понимает никто.»",
     "why": "хеджирование наоборот: `I think I can safely say` — смягчающая рамка перед очень сильным утверждением. Учёные постоянно так «упаковывают» смелые мысли."
    }
   ],
   "dialogue": {
    "intro": "Соня и Марк обсуждают результаты опроса пользователей для своего приложения.",
    "lines": [
     {
      "who": "Mark",
      "en": "So, looking at the survey, everyone hates the new dark mode?",
      "ru": "Ну что, судя по опросу, все ненавидят новую тёмную тему?"
     },
     {
      "who": "Sonya",
      "en": "**Actually**, no! Only about twelve percent gave it a low score. **Generally speaking**, younger users **tend to** love it.",
      "ru": "Вообще-то нет! Только около двенадцати процентов поставили ей низкую оценку. Вообще говоря, более молодые пользователи, как правило, от неё в восторге."
     },
     {
      "who": "Mark",
      "en": "Oh, interesting. **Having said that**, twelve percent is still a noticeable chunk. Why were they unhappy?",
      "ru": "О, любопытно. При этом двенадцать процентов — всё ещё заметная доля. Чем они были недовольны?"
     },
     {
      "who": "Sonya",
      "en": "**Basically**, the contrast on grey buttons **appears to** be **somewhat** low on older screens.",
      "ru": "По сути, контрастность серых кнопок, похоже, несколько низковата на старых экранах."
     },
     {
      "who": "Mark",
      "en": "Ah, **to be honest**, I worried about that during testing. **Mind you**, fixing contrast is a quick CSS tweak — not a redesign.",
      "ru": "А, честно говоря, я переживал об этом ещё на тестировании. Впрочем, поправить контраст — быстрая правка в CSS, а не редизайн."
     },
     {
      "who": "Sonya",
      "en": "Exactly. **Speaking of which**, did you see the comments about onboarding length?",
      "ru": "Точно. Кстати об этом, ты видел комментарии про длину онбординга?"
     },
     {
      "who": "Mark",
      "en": "Wait — let me pull them up. Oh yeah! **It seems that** users are dropping off on step four.",
      "ru": "Погоди — дай открою. О да! Похоже, пользователи отваливаются на четвёртом шаге."
     },
     {
      "who": "Sonya",
      "en": "Right. **On the other hand**, the people who *do* finish step four stay active twice as long, so **it could be argued that** the quiz filters for motivated learners.",
      "ru": "Верно. С другой стороны, те, кто всё-таки проходит четвёртый шаг, остаются активными вдвое дольше, так что можно утверждать, что этот тест отбирает мотивированных учеников."
     },
     {
      "who": "Mark",
      "en": "Fair point — **to some extent**, anyway. **After all**, we still don't want to scare away curious beginners.",
      "ru": "Справедливое замечание — во всяком случае, до некоторой степени. В конце концов, мы же не хотим отпугнуть любопытных новичков."
     },
     {
      "who": "Sonya",
      "en": "True. **All things considered**, making step four optional **might well** give us the best of both worlds.",
      "ru": "Правда. Учитывая все обстоятельства, если сделать четвёртый шаг необязательным, это вполне может дать нам лучшее из двух миров."
     },
     {
      "who": "Mark",
      "en": "**Arguably** our smartest compromise all week. **Anyway**, let's grab lunch — my brain is fried!",
      "ru": "Пожалуй, наш самый умный компромисс за всю неделю. В общем, пошли обедать — у меня мозг кипит!"
     }
    ]
   },
   "monologue": {
    "intro": "Фрагмент выступления или эссе на тему «Заменит ли ИИ живых преподавателей языков?».",
    "en": "\"**To be honest**, headlines claiming that AI will completely replace human teachers **appear to** be **somewhat** exaggerated. **On the one hand**, language apps and chatbots **tend to** be far more **affordable** and **widely** available, allowing learners to practise at midnight without feeling judged. **On the other hand**, real communication isn't just grammar accuracy. **It could be argued that** humans still offer accountability, cultural nuance, and emotional feedback that algorithms struggle to replicate — **at least** for now. **Having said that**, teachers who ignore these tools **may well** fall behind. **All things considered**, AI is **arguably** best viewed not as a replacement, but as a powerful assistant that frees teachers up for deeper conversation.\"",
    "ru": "*Перевод:* «Честно говоря, заголовки о том, что ИИ полностью заменит живых преподавателей, кажутся несколько преувеличенными. С одной стороны, языковые приложения и чат-боты, как правило, куда доступнее по цене и распространению, позволяя ученикам практиковаться в полночь без страха осуждения. С другой стороны, живое общение — это не только точность грамматики. Можно утверждать, что люди по-прежнему дают чувство ответственности, культурные нюансы и эмоциональный отклик, которые алгоритмам пока сложно воспроизвести — по крайней мере сейчас. При этом преподаватели, игнорирующие эти инструменты, вполне могут отстать. Учитывая все обстоятельства, ИИ, пожалуй, лучше рассматривать не как замену, а как мощного ассистента, который освобождает преподавателям время для более глубокого общения»."
   }
  }
 },
 {
  "id": "b2-30",
  "level": "B2",
  "title": "Живой английский B2: спор, переговоры, презентация, эссе-мнение, small talk",
  "goal": "Спорю, договариваюсь, выступаю и пишу эссе-мнение",
  "match": [
   "живой английский B2",
   "аргументация и спор",
   "переговоры на английском",
   "презентация на английском",
   "эссе-мнение",
   "opinion essay",
   "small talk B2",
   "Живой английский B2: спор, переговоры, презентация, эссе-мнение, small talk"
  ],
  "tags": [
   "real-life phrases",
   "speaking",
   "writing",
   "negotiation",
   "presentations"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это нужно в жизни"
   },
   {
    "type": "p",
    "text": "Весь уровень B2 — это не экзаменационная полка с правилами, а твоя свобода в пяти главных взрослых сценариях, ради которых люди вообще учат английский:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Спорить и отстаивать мнение**, не переходя в ссору;"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Вести переговоры** о сроках, цене и компромиссах;"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Проводить презентацию** так, чтобы зал не уснул;"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Писать ясное эссе-мнение** (для IELTS, B2 First, учёбы или рабочего документа);"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Лёгко вести small talk**, чтобы разговор не умирал через 30 секунд."
    ]
   },
   {
    "type": "p",
    "text": "В финальном уроке уровня B2 мы собираем твой готовый «полевой набор» фраз и структур для всех пяти ситуаций!"
   },
   {
    "type": "h",
    "text": "1. Аргументация и спор (Diplomatic Disagreement)"
   },
   {
    "type": "p",
    "text": "Русскоязычная ловушка: в споре мы часто бьём прямо — *I don't agree! You're wrong!* Для носителя это звучит как сигнал к конфликту. Формула взрослого спора на B2 — **«Признай часть правоты → мягко разверни → дай аргумент»**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Выразить позицию:** *From my perspective… / As far as I'm concerned… / I'm firmly convinced that…*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Частичное согласие (супероружие B2!):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I see where you're coming from, **but**…*",
      "ru": "Я понимаю, откуда идёт твоя мысль (твою позицию), но…",
      "audio": "b2-30-01.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*That's a fair point; **however**, we also need to consider…*",
      "ru": "Справедливое замечание; однако нам также нужно учесть…",
      "audio": "b2-30-02.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I agree with you **up to a point**, though…*",
      "ru": "Я согласен с тобой до определённой степени, но…",
      "audio": "b2-30-03.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Вежливое несогласие:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'm not entirely convinced that…*",
      "ru": "Я не до конца уверен, что…",
      "audio": "b2-30-04.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'm afraid I see things a bit differently.*",
      "ru": "Боюсь, я смотрю на это немного иначе.",
      "audio": "b2-30-05.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*With respect, I don't think that addresses the core issue.*",
      "ru": "При всём уважении, не думаю, что это решает главную проблему.",
      "audio": "b2-30-06.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Переговоры (Negotiating & Reaching Compromise)"
   },
   {
    "type": "p",
    "text": "В переговорах (зарплата, фриланс-смета, сроки проекта) работает связка **гибких условных (`If we…, would you…?`) + конструктивных встречных предложений**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Предложение и торг:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*What if we **met halfway** on the budget?*",
      "ru": "А что, если мы пойдём навстречу друг другу (сойдёмся посередине) по бюджету?",
      "audio": "b2-30-07.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*We could include two extra edits, **provided that** we shift the delivery date to Friday.*",
      "ru": "Мы могли бы включить две лишние правки при условии, что сдвинем сдачу на пятницу.",
      "audio": "b2-30-08.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Would there be any **flexibility** on the payment schedule?*",
      "ru": "Есть ли какая-то гибкость по графику оплаты?",
      "audio": "b2-30-09.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Мягкий отказ (pushback):**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*That's slightly outside our current scope, I'm afraid.*",
      "ru": "Боюсь, это слегка выходит за рамки нашего текущего объёма работ.",
      "audio": "b2-30-10.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'd love to help with that, **the only catch is** our capacity this week.* — *Я бы с радостью помог с этим, единственный нюанс",
      "ru": "наша загрузка на этой неделе.*",
      "audio": "b2-30-11.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Фиксация итога:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Just to recap what we've agreed…*",
      "ru": "Чтобы подытожить то, о чём мы договорились…",
      "audio": "b2-30-12.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sounds like a deal — I'll follow up with a quick summary email.* — *По рукам",
      "ru": "я отправлю следом короткое письмо с итогами.*",
      "audio": "b2-30-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Презентация: Signposting (дорожные знаки для слушателя)"
   },
   {
    "type": "p",
    "text": "Хорошую презентацию отличает не сложный словарь, а **прозрачная навигация** — слушатель всегда понимает, где он находится:"
   },
   {
    "type": "table",
    "head": [
     "Этап презентации",
     "Готовые рабочие фразы"
    ],
    "rows": [
     [
      "**Старт и план**",
      "*Thanks for joining today. Over the next ten minutes, I'll walk you through three key points: first…, second…, and finally…*"
     ],
     [
      "**Переход к блоку**",
      "*That brings me to my next point… / Moving on to the numbers… / Let's turn our attention to…*"
     ],
     [
      "**Ссылка на слайд**",
      "*As you can see from the chart on the left… / What stands out in this graph is…*"
     ],
     [
      "**Возврат / акцент**",
      "*To put that into perspective… / The key takeaway here is…*"
     ],
     [
      "**Вопросы (Q&A)**",
      "*I'd be happy to take any questions now. / That's a great question — off the top of my head, I'd say… / Let me double-check that figure and get back to you.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "4. Эссе-мнение (Opinion Essay — идеальный каркас для B2 First и IELTS)"
   },
   {
    "type": "p",
    "text": "Чёткая **4-абзацная структура** (220–280 слов):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Introduction (Введение):** перефразируй тему + дай **ясный тезис** (*While some argue that…, I firmly believe that…*",
      "ru": "не прячь своё мнение до конца!).",
      "audio": "b2-30-14.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Body Paragraph 1 (Главный аргумент ЗА):** *Topic sentence* (главная мысль абзаца) → объяснение → конкретный пример (*For instance, …*).",
      "audio": "b2-30-15.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Body Paragraph 2 (Второй аргумент ИЛИ контраргумент + опровержение):** *Admittedly, critics point out that… Nevertheless, …* (Контраргумент + аккуратный разбор",
      "ru": "мощнейший маркер уровня B2+!).",
      "audio": "b2-30-16.mp3"
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Conclusion (Вывод):** *In conclusion / To sum up*, перефразируй тезис другими словами (**никаких новых аргументов в выводе!**).",
      "audio": "b2-30-17.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "5. Small talk: как НЕ убить разговор за 15 секунд"
   },
   {
    "type": "p",
    "text": "Главная ошибка в small talk — **односложные тупиковые ответы** (*— How was your weekend? — Good.* → неловкая тишина). Используй **правило 3 шагов (Answer + Detail + Pass the ball)**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Ответ + крючок-деталь + пас обратно:**"
    ]
   },
   {
    "type": "examples",
    "dialog": true,
    "items": [
     {
      "en": "*How was your weekend?*",
      "audio": "b2-30-18.mp3"
     },
     {
      "en": "*Really nice, actually! I finally tried that new Georgian bakery near the park. **Have you been there yet, or are you more of a savoury breakfast person?**",
      "audio": "b2-30-19.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Активное слушание (echoing & reactions):** *No way! / Really? How did that go? / Oh, I bet that was intense! / Tell me about it!*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Вежливый выход из разговора (на нетворкинге/вечеринке):**"
    ]
   },
   {
    "type": "p",
    "text": "*It's been lovely chatting with you — I'm going to grab another coffee / go say hi to a colleague, but let's stay in touch!* — *Было очень приятно поболтать — пойду возьму ещё кофе / поздороваюсь с коллегой, но давай оставаться на связи!*"
   },
   {
    "type": "h",
    "text": "Где русская логика подводит"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Прямолинейное «Ты не прав»:** *You are wrong* ❌ и *I totally disagree* ❌ в рабочем споре звучат враждебно. Всегда начинай с признания позиции собеседника (*I see your point, though…*)."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**«У меня нет вопросов» vs «Позвольте мне перепроверить»:** на Q&A после презентации русскоязычные паникуют, если не знают точную цифру. Носители спокойно говорят: *That's a really interesting question — I don't have the exact figure to hand, so let me follow up by email.* И это звучит суперпрофессионально!"
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Слишком механические связки в эссе:** цепочка *Firstly… Secondly… Thirdly… Lastly…* звучит по-школьному (уровень B1). На B2 чередуй: *First and foremost… / Another compelling reason is… / Admittedly… Nevertheless… / Ultimately…*."
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Слишком личные вопросы в small talk:** в англоязычной культуре с малознакомыми людьми избегай вопросов про зарплату, возраст, семейный статус и политику; безопасные «золотые» темы — дорога, город, еда, фильмы/сериалы, хобби, общие впечатления от мероприятия."
    ]
   },
   {
    "type": "h",
    "text": "💡 US vs UK в общении и переговорах"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **США** фраза *How are you doing?* при встрече — это просто формальное «Привет!» (а не просьба рассказать о самочувствии за неделю!). Ожидаемый ответ: *Great, thanks — how about you?*"
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "В **Британии** в переговорах особенно ценится understatement (намеренное преуменьшение): если британский партнёр говорит *That might be a bit tricky*, это часто означает «Это невозможно на текущих условиях — нужен другой вариант»."
    ]
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "You are completely wrong about the marketing budget!",
      "good": "**I see where you're coming from, though I'm afraid I see the marketing budget a bit differently.**",
      "why": "Прямая атака в споре разрушает диалог; на B2 несогласие всегда оборачивается в дипломатичную формулу."
     },
     {
      "bad": "— How was your flight? — Fine. *(и тишина)*",
      "good": "**— Pretty smooth, thanks — we even landed ten minutes early! Did you have to travel far to get here too?**",
      "why": "Односложный ответ убивает small talk; добавляй короткую деталь и возвращай вопрос собеседнику."
     },
     {
      "bad": "In conclusion, furthermore, remote work also lowers office electricity bills. *(новый аргумент в выводе эссе)*",
      "good": "**In conclusion, while remote work requires clear boundaries, its long-term benefits clearly outweigh the drawbacks.**",
      "why": "В заключении эссе **никогда** не вводят новые аргументы — только перефразируют тезис и подводят итог."
     },
     {
      "bad": "I don't know this number, sorry, next question! *(на Q&A презентации)*",
      "good": "**That's a great question — I don't have the exact figure to hand, so let me double-check and follow up by email.**",
      "why": "Спокойная профессиональная формула сохраняет авторитет спикера."
     },
     {
      "bad": "Okay, I am bored now, bye! *(на нетворкинге)*",
      "good": "**It's been lovely chatting with you — I'm going to grab a quick coffee, let's definitely stay in touch!**",
      "why": "Используй мягкий «мостик выхода» вместо резкого прощания."
     },
     {
      "bad": "Firstly, ... Secondly, ... Thirdly, ... Fourthly, ... *(в эссе B2)*",
      "good": "**First and foremost, ... / Another compelling reason is that... / Admittedly, ... Nevertheless, ...**",
      "why": "Избегай монотонной нумерации; используй разнообразные логические связки."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "b2-30-q01",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "Потому что он готов сделать работу бесплатно",
     "Он использует дипломатичный отказ в переговорах: сначала признаёт позицию клиента, затем мягко обозначает ограничение",
     "Он не понял просьбу Клэр",
     "Он заканчивает разговор"
    ],
    "answer": 1,
    "prompt": "В реплике из **Диалога** (*\"I see where you're coming from..., the only catch is...\"*) почему Макс не сказал прямо «Нет, это невозможно»?",
    "explain": "Формула «признать намерение + обозначить ограничение (`the only catch is`)» — стандарт конструктивных переговоров."
   },
   {
    "id": "b2-30-q02",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "It's been lovely chatting with you",
     "Moving on to our Q3 results, let's look at the chart on the right",
     "Sounds like a deal!",
     "I agree with you up to a point"
    ],
    "answer": 1,
    "prompt": "Какая фраза идеально подходит для **перехода к новому разделу** во время презентации?",
    "explain": "`Moving on to…` — классический дорожный знак (signposting) для смены раздела презентации."
   },
   {
    "id": "b2-30-q03",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "broke the ice",
     "called it a day",
     "met halfway",
     "took it for granted"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "(Переговоры) We can't lower the fee by 30%, but what if we ___ and agree on a 15% discount?",
    "explain": "`meet halfway` означает «пойти навстречу друг другу и сойтись посередине»."
   },
   {
    "id": "b2-30-q04",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "In conclusion",
     "Admittedly",
     "To put it into perspective",
     "Off the top of my head"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "(Эссе-мнение: ввод контраргумента) ___, strict phone bans in schools can be hard to enforce; nevertheless, they noticeably improve classroom focus.",
    "explain": "`Admittedly` («надо признать») идеально вводит справедливый контраргумент перед `nevertheless`."
   },
   {
    "id": "b2-30-q05",
    "type": "build",
    "tag": "real-life phrases",
    "prompt": "Собери дипломатичную фразу несогласия («Я согласен с тобой до определённой степени, но бюджет слишком мал»)",
    "tiles": [
     "I",
     "agree",
     "with",
     "you",
     "up",
     "to",
     "a",
     "point,",
     "though",
     "the budget",
     "is too tight.",
     "wrong",
     "in"
    ],
    "extra": 2,
    "answer": "I agree with you up to a point, though the budget is too tight.",
    "explain": "Устойчивая формула частичного согласия — `agree with someone up to a point`."
   },
   {
    "id": "b2-30-q06",
    "type": "build",
    "tag": "real-life phrases",
    "prompt": "Собери итоговую фразу переговоров («Чтобы подытожить то, о чём мы договорились»)",
    "tiles": [
     "Just",
     "to",
     "recap",
     "what",
     "we've",
     "agreed,",
     "we'll",
     "launch",
     "on Monday.",
     "which",
     "tell"
    ],
    "extra": 2,
    "answer": "Just to recap what we've agreed, we'll launch on Monday.",
    "explain": "`Just to recap what we've agreed` чётко фиксирует итоги встречи."
   },
   {
    "id": "b2-30-q07",
    "type": "type",
    "tag": "real-life phrases",
    "prompt": "Исправь предложение: «In conclusion, public transport is better for the environment, and another brand-new point I forgot to mention is that buses create jobs.»",
    "answer": "In conclusion, investing in reliable public transport benefits both commuters and the environment.",
    "accept": [],
    "explain": "В заключении эссе подводят итог уже раскрытым тезисам и никогда не вводят новые аргументы.",
    "wasFix": true
   },
   {
    "id": "b2-30-q08",
    "type": "type",
    "tag": "real-life phrases",
    "prompt": "Напиши вежливую фразу, чтобы **подхватить вопрос на Q&A**, если ты не знаешь точную цифру прямо сейчас (используй *double-check* и *get back to you*).",
    "answer": "That's a great question — let me double-check that figure and get back to you.",
    "accept": [
     "Let me double-check and get back to you by email."
    ],
    "explain": "Спокойное обещание перепроверить и вернуться с ответом — стандарт деловой презентации."
   },
   {
    "id": "b2-30-q09",
    "type": "listen",
    "tag": "real-life phrases",
    "options": [
     "Главная еда навынос на кофе-брейке",
     "Главный вывод / ключевая мысль, которую аудитория должна запомнить",
     "Самая сложная таблица в презентации",
     "Вопрос из зала"
    ],
    "answer": 1,
    "audio": "The key takeaway here is that shorter videos retained twice as many viewers.",
    "prompt": "Что означает `the key takeaway`?",
    "explain": "`takeaway` в деловом и учебном контексте — главный вывод выступления."
   },
   {
    "id": "b2-30-q10",
    "type": "dialog",
    "tag": "real-life phrases",
    "options": [
     "Yes",
     "Yeah, first time! I'm mainly here for the UX writing workshop — what sessions are you most excited about?",
     "No, I am busy right now",
     "Moving on to my next point, let's look at the chart"
    ],
    "answer": 1,
    "prompt": "Выбери лучшую реплику для **поддержания small talk** на конференции:",
    "lines": [
     {
      "who": "Alex",
      "en": "First time at this design summit?"
     },
     {
      "who": "Nadia",
      "en": "___"
     },
     {
      "who": "Alex",
      "en": "Oh nice, I've been meaning to check out that talk too!"
     }
    ],
    "explain": "Работает правило 3 шагов: ответ + живая деталь + открытый вопрос обратно собеседнику."
   }
  ],
  "summary": {
   "text": "На уровне B2 важно не только *что* ты говоришь, но и *как*: в споре начинай с частичного согласия (*I see where you're coming from, though…*), в переговорах предлагай компромиссы (*What if we met halfway…?*), в презентации веди слушателя «дорожными знаками» (*Moving on to…, The key takeaway is…*), в эссе держи 4-абзацный каркас без новых идей в выводе, а в small talk отвечай с деталью и возвращай вопрос собеседнику.",
   "example": {
    "en": "I see where you're coming from, and that's a fair point — what if we met halfway on the timeline and recapped the key takeaways in a quick follow-up email?",
    "ru": ""
   }
  },
  "live": {
   "quotes": [
    {
     "en": "Every once in a while, a revolutionary product comes along that changes everything.",
     "src": "Стив Джобс, презентация первого iPhone (Macworld, 9 января 2007)",
     "ru": "«Время от времени появляется революционный продукт, который меняет всё.»",
     "why": "сильное начало презентации: обобщение, интрига и только потом продукт. Обрати внимание на `comes along` — фразовый глагол «появляется»."
    },
    {
     "en": "Show me the money!",
     "src": "Род Тидуэлл, «Джерри Магуайер» (*Jerry Maguire*, 1996)",
     "ru": "«Покажи мне деньги!»",
     "why": "предельно прямое требование на переговорах — пример «как не надо» в формальной обстановке. В деловой речи то же звучит как *Could we talk about the numbers?*"
    }
   ],
   "dialogue": {
    "intro": "Макс (фриланс-дизайнер) и Клэр (менеджер проекта) на созвоне: от лёгкого small talk к переговорам по срокам и бюджету.",
    "lines": [
     {
      "who": "Claire",
      "en": "Hey Max! Thanks for hopping on. How's your week shaping up so far?",
      "ru": "Привет, Макс! Спасибо, что подключился. Как пока складывается твоя неделя?"
     },
     {
      "who": "Max",
      "en": "Pretty good, thanks — busy in a good way! I just wrapped up a branding sprint yesterday, so I finally have a bit of breathing room. How about you?",
      "ru": "Отлично, спасибо — загруженная, но в хорошем смысле! Вчера как раз закрыл спринт по брендингу, так что наконец появилось немного воздуха. А у тебя?"
     },
     {
      "who": "Claire",
      "en": "Non-stop meetings, honestly, **tell me about it**! Anyway, **let's dive in**. We loved your homepage mockups, and the team wants to add four extra inner pages before the launch on the twentieth.",
      "ru": "Бесконечные созвоны, честно, и не говори! В общем, давай к делу. Нам очень понравились твои макеты главной страницы, и команда хочет добавить ещё четыре внутренние страницы до запуска двадцатого числа."
     },
     {
      "who": "Max",
      "en": "Awesome to hear you liked the mockups! **I see where you're coming from** wanting everything live together, **the only catch is** that four custom pages in six days is slightly **outside our current scope**.",
      "ru": "Круто слышать, что макеты зашли! Я понимаю вашу логику — хочется выкатить всё разом, единственный нюанс в том, что четыре кастомные страницы за шесть дней слегка выходят за рамки текущего объёма работ."
     },
     {
      "who": "Claire",
      "en": "Right, I figured it might be tight. **Would there be any flexibility** if we simplified two of those pages using existing blocks?",
      "ru": "Да, я так и думала, что будет впритык. Есть ли какая-то гибкость, если мы упростим две из этих страниц, собрав их из готовых блоков?"
     },
     {
      "who": "Max",
      "en": "**That's a fair point.** **What if we met halfway?** I can build two template-based pages by the twentieth **provided that** we schedule the remaining two complex pages for the following week — and add a flat fee of €600?",
      "ru": "Справедливая мысль. А что, если мы сойдёмся посередине? Я могу сделать две шаблонные страницы к двадцатому при условии, что оставшиеся две сложные страницы мы перенесём на следующую неделю — и добавим фиксированную доплату €600?"
     },
     {
      "who": "Claire",
      "en": "Hmm, **I'm not entirely convinced** finance will approve a second invoice this month, though splitting the delivery actually makes total sense.",
      "ru": "Хм, я не до конца уверена, что финотдел одобрит второй счёт в этом месяце, хотя разбить сдачу на этапы действительно абсолютно логично."
     },
     {
      "who": "Max",
      "en": "Got it. In that case, we could keep the budget as-is for the first two pages, and treat the final two as a mini Phase 2 in November.",
      "ru": "Понял. В таком случае можем оставить бюджет без изменений для первых двух страниц, а оставшиеся две оформить как мини-фазу 2 в ноябре."
     },
     {
      "who": "Claire",
      "en": "**Sounds like a deal!** **Just to recap what we've agreed**: homepage plus two template pages by the twentieth, and the rest queued for November.",
      "ru": "По рукам! Чтобы подытожить, о чём мы договорились: главная плюс две шаблонные страницы к двадцатому, а остальное ставим на ноябрь."
     },
     {
      "who": "Max",
      "en": "Spot on. **I'll follow up with a quick summary email** right after this call.",
      "ru": "В точку. Сразу после звонка пришлю короткое письмо с итогами."
     }
    ]
   },
   "monologue": {
    "intro": "Мини-выступление на встрече команды (структура идеальной B2-презентации с signposting).",
    "en": "\"Thanks everyone for making time today. Over the next five minutes, I'll **walk you through** the results of our spring onboarding experiment, focusing on three areas: signup completion, user feedback, and next steps. **First**, **as you can see from the chart**, cutting the welcome flow from seven screens to four boosted completion by eighteen percent. **To put that into perspective**, that's nearly twelve hundred extra active learners every single month. **Moving on to** feedback, a few users did mention missing the level test — **admittedly**, that's a valid concern, so we've moved it into the settings menu rather than deleting it. **The key takeaway here is** that simplicity wins without sacrificing depth. **I'd be happy to take any questions** now!\"",
    "ru": "*Перевод:* «Спасибо всем, что нашли время сегодня. В ближайшие пять минут я проведу вас по результатам нашего весеннего эксперимента с онбордингом, сфокусировавшись на трёх вещах: завершении регистрации, отзывах пользователей и следующих шагах. Во-первых, как вы можете видеть на графике, сокращение приветственного сценария с семи экранов до четырёх подняло доходимость на восемнадцать процентов. Чтобы осознать масштаб: это почти тысяча двести дополнительных активных учеников каждый месяц. Переходя к отзывам, пара пользователей действительно упомянула, что им не хватает теста на уровень — надо признать, это справедливое замечание, поэтому мы перенесли его в меню настроек, а не удалили. Главный вывод здесь: простота побеждает без потери глубины. Теперь с радостью отвечу на любые вопросы!»"
   }
  }
 }
]);
