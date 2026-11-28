/*
   Библиотека уроков школы: английский A1, уроков: 18.
   Собирается командой node tools/build-lessons.mjs из materials/Обучение-*.md
   и tools/lessons-extra.mjs — правь их, а не этот файл, иначе правки
   пропадут при следующей сборке. Проверка: node tools/validate-lessons.mjs
*/
window.LESSONS_EN = (window.LESSONS_EN || []).concat([
 {
  "id": "a1-01",
  "level": "A1",
  "title": "Порядок слов и типы предложений",
  "goal": "Строю предложение по схеме «кто → что делает → где → когда»",
  "match": [
   "порядок слов",
   "word order",
   "структура предложения",
   "sentence structure",
   "типы предложений",
   "Порядок слов и типы предложений"
  ],
  "tags": [
   "word order"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем это всё"
   },
   {
    "type": "p",
    "text": "Помнишь ситуацию: нужно сказать простую фразу, а в голове ступор? Ты вспоминаешь русские слова, переводишь их по одному и пытаешься вспомнить школьные правила. В итоге пусто, момент упущен. Чаще всего причина одна: мы строим английское предложение **по русской логике**. Этот урок — фундамент: после него любая фраза собирается по одной схеме, а не наугад."
   },
   {
    "type": "h",
    "text": "Местоимения — кто действует"
   },
   {
    "type": "table",
    "head": [
     "Английский",
     "Русский",
     "Заметка"
    ],
    "rows": [
     [
      "**I**",
      "я",
      "всегда с большой буквы, даже в середине предложения"
     ],
     [
      "**you**",
      "ты / вы",
      "одно слово и для «ты», и для вежливого «вы», и для «вы» (много людей)"
     ],
     [
      "**he**",
      "он",
      "только о человеке (иногда о любимом питомце)"
     ],
     [
      "**she**",
      "она",
      "только о человеке"
     ],
     [
      "**it**",
      "оно / он / она",
      "предметы, животные, явления: *the phone → it, the weather → it*"
     ],
     [
      "**we**",
      "мы",
      ""
     ],
     [
      "**they**",
      "они",
      "и люди, и предметы"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "«Стол» в русском мужского рода, а в английском это просто **it**. Рода у предметов нет: ==a table — it, a cup — it, a city — it==."
   },
   {
    "type": "h",
    "text": "Главное правило английского"
   },
   {
    "type": "p",
    "text": "В русском слова можно крутить как угодно: «Я люблю кофе», «Кофе я люблю», «Люблю я кофе» — смысл тот же. **В английском порядок слов жёсткий**, шаг влево, шаг вправо — и получается бред."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "КТО?",
       "ЧТО ДЕЛАЕТ?",
       "ОСТАЛЬНОЕ"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "__I__ __like__ coffee.",
      "ru": "Я люблю кофе.",
      "audio": "a1-01-01.mp3"
     },
     {
      "en": "__She__ __lives__ in London.",
      "ru": "Она живёт в Лондоне.",
      "audio": "a1-01-02.mp3"
     },
     {
      "en": "__The sun__ __is__ bright.",
      "ru": "Солнце яркое.",
      "audio": "a1-01-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "❌ Like I coffee. ✅ **I like coffee.**"
   },
   {
    "type": "p",
    "text": "Второе правило, которое удивляет всех: **английское предложение не существует без глагола**. В русском можно сказать «Я из Америки» или «Он умный» — глагола тут нет. В английском так нельзя: на это место встаёт глагол **to be** (am / is / are). Подробно — в уроке 2."
   },
   {
    "type": "h",
    "text": "Полная схема: SVOMPT"
   },
   {
    "type": "p",
    "text": "Чем длиннее предложение, тем важнее помнить, в каком порядке идут «вагоны»."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "S (кто)",
       "V (что делает)",
       "O (что/кого)",
       "M (как)",
       "P (где)",
       "T (когда)"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "S",
     "V",
     "O",
     "M",
     "P",
     "T"
    ],
    "rows": [
     [
      "I",
      "read",
      "books",
      "carefully",
      "at home",
      "every evening."
     ],
     [
      "She",
      "speaks",
      "English",
      "fluently",
      "at work.",
      ""
     ],
     [
      "We",
      "play",
      "tennis",
      "",
      "at the club",
      "on Sundays."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Запомни главное из схемы: **место → потом время**. По-русски «по воскресеньям в клубе» и «в клубе по воскресеньям» звучат одинаково, а в английском только ==at the club on Sundays==."
   },
   {
    "type": "p",
    "text": "Фразы времени (*every day, on Mondays, at the weekend, yesterday*) по умолчанию уходят **в самый конец**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I go to the gym every day.",
      "good": true,
      "audio": "a1-01-04.mp3"
     },
     {
      "en": "I go every day to the gym.",
      "bad": true
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Какой порядок верный?",
    "options": [
     "I go to the gym every day",
     "I go every day to the gym",
     "Every day I to the gym go"
    ],
    "answer": 0,
    "why": "Фраза времени уходит в самый конец, после места."
   },
   {
    "type": "h",
    "text": "Наречия частоты — «шаг в сторону»"
   },
   {
    "type": "p",
    "text": "Слова *always, usually, often, sometimes, rarely, never* встают **перед смысловым глаголом**:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "→",
      "parts": [
       "Подлежащее",
       "наречие частоты",
       "глагол",
       "…"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "We **rarely** buy fast food.",
      "ru": "Мы редко покупаем фастфуд.",
      "audio": "a1-01-05.mp3"
     },
     {
      "en": "I **usually** go to the gym three times a week.",
      "audio": "a1-01-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Но если глагол — **to be** (am / is / are / was / were), наречие **перепрыгивает** его и встаёт после:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I am **usually** busy in the evening.",
      "audio": "a1-01-07.mp3"
     },
     {
      "en": "He is **always** late.",
      "audio": "a1-01-08.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Запоминалка: обычный глагол наречие «пропускает вперёд себя», а to be — «самостоятельный товарищ», он всегда стоит первым."
   },
   {
    "type": "h",
    "text": "Три типа предложений"
   },
   {
    "type": "table",
    "head": [
     "Тип",
     "Пример",
     "Порядок"
    ],
    "rows": [
     [
      "➕ утверждение",
      "I like coffee. / He is a student.",
      "**прямой**: кто → что делает"
     ],
     [
      "➖ отрицание",
      "I don't like chocolate. / He isn't smart.",
      "**прямой**: кто → что делает"
     ],
     [
      "❓ вопрос",
      "Do you like apples? / Is he handsome?",
      "**обратный**: глагол-помощник → кто"
     ]
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Прямой порядок:** __She__ (кто) → __doesn't like__ (что делает) coffee.",
     "**Обратный порядок:** __Is__ (глагол) → __he__ (кто) → smart?",
     "С обычными глаголами вперёд выходит **помощник do/does**: __Do__ → __you__ → __love__ your husband?"
    ]
   },
   {
    "type": "tip",
    "emoji": "👉",
    "text": "В вопросе по-русски мы меняем только интонацию: «Ты любишь кофе?». В английском **обязательно меняется порядок слов**."
   },
   {
    "type": "h",
    "text": "Калька — главный враг"
   },
   {
    "type": "p",
    "text": "Калька — это когда берёшь русское предложение и заменяешь каждое слово английским в том же порядке."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Мне очень нравится этот клуб» → ❌ *To me very likes this club* — носитель не поймёт ничего.",
     "Как надо: **Кто? Что делает? Что?** → ✅ **I really like this club.**"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Перед тем как говорить, задай себе три вопроса: **кто? что делает? что/где/когда?** — и выкладывай слова в этом порядке."
   },
   {
    "type": "check",
    "prompt": "Как сказать «Он всегда опаздывает»?",
    "options": [
     "He always is late",
     "He is always late",
     "Always he late"
    ],
    "answer": 1,
    "why": "С to be наречие частоты встаёт после глагола."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Like I coffee",
      "good": "**I like coffee**",
      "why": "сначала кто, потом действие."
     },
     {
      "bad": "She plays at the club tennis on Sundays",
      "good": "**She plays tennis at the club on Sundays**",
      "why": "дополнение сразу после глагола, потом место, потом время."
     },
     {
      "bad": "I go every day to the gym",
      "good": "**I go to the gym every day**",
      "why": "время в конец."
     },
     {
      "bad": "He always is late",
      "good": "**He is always late**",
      "why": "после to be."
     },
     {
      "bad": "I very like it",
      "good": "**I really like it**",
      "why": "*very* не ставится перед глаголом, нужно *really*."
     },
     {
      "bad": "To me very likes this club",
      "good": "**I really like this club**",
      "why": "калька."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-01-q01",
    "type": "choice",
    "tag": "word order",
    "options": [
     "She plays tennis on Sundays at the club",
     "She plays tennis at the club on Sundays",
     "She plays at the club tennis on Sundays",
     "She on Sundays plays tennis at the club"
    ],
    "answer": 1,
    "prompt": "Выбери предложение с правильным порядком слов.",
    "explain": "Место (at the club) всегда перед временем (on Sundays)."
   },
   {
    "id": "a1-01-q02",
    "type": "choice",
    "tag": "word order",
    "options": [
     "Перед смысловым глаголом",
     "В конце",
     "Сразу после глагола",
     "Перед подлежащим"
    ],
    "answer": 0,
    "prompt": "Куда ставится наречие частоты в предложении с обычным глаголом?",
    "explain": "I always read books — always перед read."
   },
   {
    "id": "a1-01-q03",
    "type": "choice",
    "tag": "word order",
    "options": [
     "He always is late for work",
     "He is always late for work",
     "Always he is late for work",
     "He is late for work always"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вариант.",
    "explain": "С to be наречие встаёт после глагола."
   },
   {
    "id": "a1-01-q04",
    "type": "fill",
    "tag": "word order",
    "options": [
     "usually",
     "usually am",
     "am usually",
     "usual"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "I ___ go to the gym on Mondays.",
    "explain": "Наречие перед обычным глаголом go, to be здесь не нужен."
   },
   {
    "id": "a1-01-q05",
    "type": "build",
    "tag": "word order",
    "prompt": "Собери: «Мы редко покупаем фастфуд».",
    "tiles": [
     "we",
     "rarely",
     "buy",
     "fast food",
     "are",
     "very"
    ],
    "extra": 2,
    "answer": "We rarely buy fast food.",
    "explain": "Кто → наречие → глагол → что."
   },
   {
    "id": "a1-01-q06",
    "type": "build",
    "tag": "word order",
    "prompt": "Собери: «Я читаю книги дома каждый вечер».",
    "tiles": [
     "I",
     "read",
     "books",
     "at home",
     "every evening",
     "am"
    ],
    "extra": 1,
    "answer": "I read books at home every evening.",
    "explain": "Место, потом время."
   },
   {
    "id": "a1-01-q07",
    "type": "fix",
    "tag": "word order",
    "prompt": "Найди ошибку",
    "text": "I go every day to the gym.",
    "note": "",
    "answer": 2,
    "fixed": "I go to the gym every day.",
    "explain": "Фраза времени стоит не там."
   },
   {
    "id": "a1-01-q08",
    "type": "fix",
    "tag": "word order",
    "prompt": "Найди ошибку",
    "text": "Like I coffee very much.",
    "note": "",
    "answer": 0,
    "fixed": "I like coffee very much.",
    "explain": "Сначала кто, потом действие."
   },
   {
    "id": "a1-01-q09",
    "type": "choice",
    "tag": "word order",
    "options": [
     "He is smart",
     "Is he smart?",
     "He isn't smart",
     "He smart is?"
    ],
    "answer": 1,
    "prompt": "Какое предложение — вопрос?",
    "explain": "В вопросе обратный порядок: глагол перед подлежащим."
   },
   {
    "id": "a1-01-q10",
    "type": "type",
    "tag": "word order",
    "prompt": "Переведи: «Мне очень нравится этот клуб».",
    "answer": "I really like this club.",
    "accept": [
     "I like this club very much."
    ],
    "explain": "Калька «to me very likes» не работает: кто? — I, что делает? — really like."
   },
   {
    "id": "a1-01-q11",
    "tag": "word order",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "We usually have lunch at work.",
    "options": [
     "We usually have lunch at work",
     "We have usually lunch at work",
     "We usually had lunch at work",
     "We usually have lunch at home"
    ],
    "answer": 0,
    "explain": "Usually стоит перед глаголом have, место — в конце."
   },
   {
    "id": "a1-01-q12",
    "tag": "word order",
    "type": "type",
    "prompt": "Переведи: «Я обычно читаю дома».",
    "answer": "I usually read at home.",
    "accept": [],
    "explain": "Кто → наречие → глагол → где."
   },
   {
    "id": "a1-01-q13",
    "tag": "word order",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "They play at the park football.",
    "answer": 2,
    "fixed": "They play football at the park.",
    "explain": "Сначала что (football), потом где (at the park)."
   },
   {
    "id": "a1-01-q14",
    "tag": "word order",
    "type": "choice",
    "prompt": "Какое предложение построено правильно?",
    "options": [
     "I very like this song",
     "I really like this song",
     "To me very likes this song",
     "Like I this song"
    ],
    "answer": 1,
    "explain": "Very не ставится перед глаголом — нужно really."
   }
  ],
  "summary": {
   "text": "Английское предложение строится по жёсткой схеме **кто → что делает → что → где → когда**, и без глагола оно не существует. Наречие частоты стоит перед обычным глаголом, но после to be. В вопросе порядок обратный: помощник или to be выходят вперёд.",
   "example": {
    "en": "She plays tennis at the club on Sundays.",
    "ru": "Она играет в теннис в клубе по воскресеньям."
   }
  }
 },
 {
  "id": "a1-02",
  "level": "A1",
  "title": "Глагол to be",
  "goal": "Говорю, кто я, какой я и где я, через am / is / are",
  "match": [
   "to be",
   "глагол to be",
   "am is are",
   "быть",
   "Глагол to be"
  ],
  "tags": [
   "to be"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Два типа глаголов"
   },
   {
    "type": "p",
    "text": "В английском есть **обычные глаголы** (like, live, study, go) и **глагол to be** (am / is / are). Здесь начинается вся путаница, поэтому сразу разберёмся, когда какой."
   },
   {
    "type": "p",
    "text": "Вспомни правило из урока 1: **предложение не может жить без глагола**. Сравни:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Я люблю пить кофе» — глагол есть (*люблю*).",
     "«Я из Америки» — глагола **нет**.",
     "«Она работает учителем» — глагол есть (*работает*).",
     "«Он умный» — глагола **нет**."
    ]
   },
   {
    "type": "p",
    "text": "Там, где в русском глагола нет, в английском появляется **to be**. Это «связка», которая просто соединяет «кто» с «каким / где / кем»."
   },
   {
    "type": "table",
    "head": [
     "🏃 Есть действие → обычный глагол",
     "🧍 Нет действия → to be"
    ],
    "rows": [
     [
      "She **lives** here. *Она живёт здесь.*",
      "She **is** a teacher. *Она учитель.*"
     ],
     [
      "I **like** coffee. *Мне нравится кофе.*",
      "I **am** smart. *Я умная.*"
     ],
     [
      "They **work** a lot. *Они много работают.*",
      "They **are** at home. *Они дома.*"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Тест на действие:** можно ли задать вопрос «что делает?»? Если да — нужен обычный глагол. Если описываем **кто он, какой он, где он, откуда, сколько лет, как себя чувствует** — нужен to be."
   },
   {
    "type": "h",
    "text": "Три формы — и всё"
   },
   {
    "type": "table",
    "head": [
     "Кто",
     "Форма",
     "Сокращение"
    ],
    "rows": [
     [
      "I",
      "**am**",
      "I'm"
     ],
     [
      "he / she / it",
      "**is**",
      "he's / she's / it's"
     ],
     [
      "you / we / they",
      "**are**",
      "you're / we're / they're"
     ]
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **am** from Russia.",
      "ru": "Я из России.",
      "audio": "a1-02-01.mp3"
     },
     {
      "en": "My brother **is** a doctor.",
      "ru": "*Мой брат врач* (brother = he → is).",
      "audio": "a1-02-02.mp3"
     },
     {
      "en": "The coffee **is** hot.",
      "ru": "*Кофе горячий* (coffee = it).",
      "audio": "a1-02-03.mp3"
     },
     {
      "en": "Anna and Tom **are** at work.",
      "ru": "*Анна и Том на работе* (= they).",
      "audio": "a1-02-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "to be — «самый самостоятельный товарищ»"
   },
   {
    "type": "p",
    "text": "Обычным глаголам для вопросов и отрицаний нужны помощники (урок 3). **To be никто не нужен**: он сам строит и отрицание, и вопрос."
   },
   {
    "type": "p",
    "text": "**Отрицание:** `кто + am/is/are + not`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "She **is not** angry. = She **isn't** angry.",
      "audio": "a1-02-05.mp3"
     },
     {
      "en": "They **are not** at home. = They **aren't** at home.",
      "audio": "a1-02-06.mp3"
     },
     {
      "en": "I **am not** tired. = I**'m not** tired.",
      "audio": "a1-02-07.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Сокращения ~~amn't~~ **не существует**. Только *I'm not*."
   },
   {
    "type": "p",
    "text": "Есть два одинаково правильных способа сократить:"
   },
   {
    "type": "table",
    "head": [
     "Вариант 1",
     "Вариант 2"
    ],
    "rows": [
     [
      "I'm not",
      "— (только так)"
     ],
     [
      "she's / he's / it's not",
      "she / he / it isn't"
     ],
     [
      "you're / we're / they're not",
      "you / we / they aren't"
     ]
    ]
   },
   {
    "type": "p",
    "text": "**Вопрос:** `am/is/are на первое место + кто`"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Are** you happy?",
      "ru": "Ты счастлив?",
      "audio": "a1-02-08.mp3"
     },
     {
      "en": "**Is** she smart?",
      "ru": "Она умная?",
      "audio": "a1-02-09.mp3"
     },
     {
      "en": "**Am** I late?",
      "ru": "Я опоздал?",
      "audio": "a1-02-10.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Нужен ли to be в «Мне холодно»?",
    "options": [
     "Да: I am cold",
     "Нет: I cold",
     "Нет: Me cold"
    ],
    "answer": 0,
    "why": "Действия нет, описываем состояние — значит to be."
   },
   {
    "type": "h",
    "text": "Короткие ответы"
   },
   {
    "type": "table",
    "head": [
     "Вопрос",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "Is she smart?",
      "Yes, she **is**.",
      "No, she **isn't**."
     ],
     [
      "Are they OK?",
      "Yes, they **are**.",
      "No, they **aren't**."
     ],
     [
      "Are you ready?",
      "Yes, I **am**.",
      "No, I**'m not**."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "В коротком **утвердительном** ответе сокращать нельзя: ✅ *Yes, I am.* ❌ *Yes, I'm.* Сокращённая форма не может стоять в конце фразы."
   },
   {
    "type": "h",
    "text": "Там, где русский «обманывает»"
   },
   {
    "type": "p",
    "text": "Многое, что по-русски звучит как «мне + что-то», в английском — **to be**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Мне холодно. → **I am cold.**",
     "Мне 20 лет. → **I am 20.** (или *I'm 20 years old*). ❌ *I have 20 years* — это калька с испанского и французского, в английском так нельзя.",
     "Мне скучно. → **I am bored.**",
     "Я голоден. → **I am hungry.**",
     "Я опаздываю. → **I am late.**"
    ]
   },
   {
    "type": "p",
    "text": "И профессии всегда с артиклем: **He is a doctor.** (почему — в уроке 8)."
   },
   {
    "type": "h",
    "text": "Главная ловушка: to be + обычный глагол"
   },
   {
    "type": "p",
    "text": "Самая частая ошибка новичков — ставить to be «на всякий случай»: *I am like coffee*, *She is work in an office*. В простом настоящем либо to be, либо обычный глагол — **никогда оба сразу**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I am like ice cream. → ✅ **I like ice cream.**",
      "bad": true
     },
     {
      "en": "I am agree. → ✅ **I agree.** (*agree*",
      "ru": "это глагол «соглашаться», а не прилагательное «согласен»).",
      "bad": true
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Верный краткий ответ на «Are you ready?»:",
    "options": [
     "Yes, I'm",
     "Yes, I am",
     "Yes, I do"
    ],
    "answer": 1,
    "why": "В утвердительном кратком ответе сокращение не ставится."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He doctor",
      "good": "**He is a doctor**",
      "why": "без глагола предложения нет."
     },
     {
      "bad": "I have 20 years",
      "good": "**I am 20**",
      "why": "возраст через to be."
     },
     {
      "bad": "I am agree",
      "good": "**I agree**",
      "why": "agree уже глагол."
     },
     {
      "bad": "I am like ice cream",
      "good": "**I like ice cream**",
      "why": "to be и обычный глагол не смешиваем."
     },
     {
      "bad": "Is he is happy?",
      "good": "**Is he happy?**",
      "why": "to be один раз."
     },
     {
      "bad": "Yes, I'm",
      "good": "**Yes, I am.**",
      "why": ""
     },
     {
      "bad": "She are my sister",
      "good": "**She is my sister.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-02-q01",
    "type": "fill",
    "tag": "to be",
    "options": [
     "is",
     "are",
     "am",
     "be"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "My parents ___ at home now.",
    "explain": "Parents = they → are."
   },
   {
    "id": "a1-02-q02",
    "type": "choice",
    "tag": "to be",
    "options": [
     "I am like ice cream",
     "I like ice cream",
     "She is work in an office",
     "He doctor"
    ],
    "answer": 1,
    "prompt": "Какое предложение построено правильно?",
    "explain": "Like — обычный глагол, to be рядом с ним не нужен."
   },
   {
    "id": "a1-02-q03",
    "type": "choice",
    "tag": "to be",
    "options": [
     "They are tired after the trip",
     "They are work very hard",
     "She is speaks English well",
     "He be at home now"
    ],
    "answer": 0,
    "prompt": "В каком предложении to be используется правильно?",
    "explain": "To be описывает состояние — «они уставшие»."
   },
   {
    "id": "a1-02-q04",
    "type": "fill",
    "tag": "to be",
    "options": [
     "Do",
     "Is",
     "Are",
     "Am"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "___ you ready? — Yes, I am.",
    "explain": "С you — are, и to be сам выходит вперёд в вопросе."
   },
   {
    "id": "a1-02-q05",
    "type": "choice",
    "tag": "to be",
    "options": [
     "Yes, she's",
     "Yes, she is",
     "Yes, she does",
     "Yes, is she"
    ],
    "answer": 1,
    "prompt": "Выбери верный короткий ответ на «Is she your sister?»",
    "explain": "В утвердительном кратком ответе без сокращения."
   },
   {
    "id": "a1-02-q06",
    "type": "fix",
    "tag": "to be",
    "prompt": "Найди ошибку",
    "text": "I have 25 years.",
    "note": "",
    "answer": 1,
    "fixed": "I am 25.",
    "explain": "Возраст — через to be."
   },
   {
    "id": "a1-02-q07",
    "type": "fix",
    "tag": "to be",
    "prompt": "Найди ошибку",
    "text": "I am agree with you.",
    "note": "",
    "answer": 1,
    "fixed": "I agree with you.",
    "explain": "Agree — сам глагол."
   },
   {
    "id": "a1-02-q08",
    "type": "build",
    "tag": "to be",
    "prompt": "Собери: «Она не злится».",
    "tiles": [
     "she",
     "isn't",
     "angry",
     "doesn't",
     "not"
    ],
    "extra": 2,
    "answer": "She isn't angry.",
    "explain": "To be сам строит отрицание: isn't, без doesn't."
   },
   {
    "id": "a1-02-q09",
    "type": "type",
    "tag": "to be",
    "prompt": "Переведи: «Мне холодно».",
    "answer": "I am cold.",
    "accept": [
     "I'm cold"
    ],
    "explain": "Состояние → to be, никакого «to me»."
   },
   {
    "id": "a1-02-q10",
    "type": "listen",
    "tag": "to be",
    "options": [
     "They are at work today",
     "They aren't at work today",
     "They weren't at work today",
     "There isn't work today"
    ],
    "answer": 1,
    "audio": "They aren't at work today.",
    "prompt": "Что ты услышал?",
    "explain": "Aren't — отрицание с they: сегодня их нет на работе."
   },
   {
    "id": "a1-02-q11",
    "tag": "to be",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "She is from Spain, and she's a teacher.",
    "options": [
     "She is from Spain, and she's a teacher",
     "She was from Spain, and she was a teacher",
     "She is in Spain, and she's a teacher",
     "She is from Spain, and she teaches"
    ],
    "answer": 0,
    "explain": "Is — откуда она, и профессия с артиклем: a teacher."
   },
   {
    "id": "a1-02-q12",
    "tag": "to be",
    "type": "type",
    "prompt": "Переведи: «Они не дома».",
    "answer": "They aren't at home.",
    "accept": [
     "They're not at home."
    ],
    "explain": "They → are, отрицание — aren't; «дома» — at home."
   },
   {
    "id": "a1-02-q13",
    "tag": "to be",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "___ your brother a doctor?",
    "options": [
     "Is",
     "Does",
     "Are",
     "Do"
    ],
    "answer": 0,
    "explain": "Brother = he, действия нет — is выходит вперёд."
   },
   {
    "id": "a1-02-q14",
    "tag": "to be",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "She are my best friend.",
    "answer": 1,
    "fixed": "She is my best friend.",
    "explain": "С she — is."
   }
  ],
  "summary": {
   "text": "To be ставим, когда **нет действия**: кто ты, какой, где, сколько лет: **I am / he, she, it is / you, we, they are**. Он сам делает отрицание (*isn't, aren't, I'm not*) и вопрос (*Is she…?*), а с обычными глаголами в одном предложении не смешивается.",
   "example": {
    "en": "I'm 20, and I'm not tired.",
    "ru": "Мне 20, и я не устал."
   }
  }
 },
 {
  "id": "a1-03",
  "level": "A1",
  "title": "Обычные глаголы, do/does и окончание -s",
  "goal": "Ставлю -s с he/she/it и строю отрицания и вопросы с do/does",
  "match": [
   "do/does",
   "окончание -s",
   "третье лицо",
   "отрицание и вопрос в Present Simple",
   "Обычные глаголы, do/does и окончание -s"
  ],
  "tags": [
   "do/does",
   "present simple"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Окончание -s: сильно важное правило!"
   },
   {
    "type": "p",
    "text": "С **he / she / it** обычный глагол получает окончание **-s / -es**. С остальными местоимениями глагол **никак не меняется**."
   },
   {
    "type": "table",
    "head": null,
    "rows": [
     [
      "She like**s** to read books.",
      "I like_ to read books."
     ],
     [
      "He want**s** to buy a new car.",
      "We want_ to buy a new car."
     ],
     [
      "It work**s**.",
      "They work_."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Не забывай: he/she/it — это не только местоимения, но и всё, что их заменяет:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**My mom** work**s** in a bank.",
      "note": "my mom = she",
      "audio": "a1-03-01.mp3"
     },
     {
      "en": "**The cat** sleep**s** all day.",
      "note": "the cat = it",
      "audio": "a1-03-02.mp3"
     },
     {
      "en": "**Tom and Anna** live in Paris.",
      "note": "*= they*, без -s!",
      "audio": "a1-03-03.mp3"
     },
     {
      "en": "**People / children**",
      "ru": "это **they**: *Children like games.*",
      "audio": "a1-03-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Запоминалка: «Если **He, She или It** — буква **S** в конце сидит!»"
   },
   {
    "type": "h",
    "text": "-s или -es — что выбрать?"
   },
   {
    "type": "table",
    "head": [
     "Правило",
     "Примеры"
    ],
    "rows": [
     [
      "Чаще всего просто **-s**",
      "work → works, like → likes, read → reads"
     ],
     [
      "После **-s, -ss, -sh, -ch, -x, -o** → **-es**",
      "wash → wash**es**, watch → watch**es**, fix → fix**es**, go → go**es**, do → do**es**"
     ],
     [
      "Согласная + **y** → **-ies**",
      "try → tr**ies**, fly → fl**ies**, study → stud**ies**"
     ],
     [
      "Гласная + **y** → просто **-s**",
      "play → play**s**, buy → buy**s**, say → say**s**"
     ],
     [
      "Исключение",
      "**have → has**"
     ]
    ]
   },
   {
    "type": "h",
    "text": "DO / DOES — что такое и с чем их едят"
   },
   {
    "type": "p",
    "text": "Обычные глаголы (like, drink, swim) **не умеют** сами строить отрицания и вопросы. Им на помощь подбегают **вспомогательные глаголы do / does**. Переводить их не нужно — это просто «служебные» слова."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "➕ You like animals.",
      "audio": "a1-03-05.mp3"
     },
     {
      "en": "➖ You **don't** like animals.",
      "note": "do + not",
      "audio": "a1-03-06.mp3"
     },
     {
      "en": "❓ **Do** you like animals?",
      "audio": "a1-03-07.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Выбор между do и does** зависит от подлежащего:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "==DO== — I / you / we / they",
      "audio": "a1-03-08.mp3"
     },
     {
      "en": "==DOES== — he / she / it",
      "audio": "a1-03-09.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Как будет he + watch?",
    "options": [
     "he watchs",
     "he watches",
     "he watch"
    ],
    "answer": 1,
    "why": "После -ch добавляем -es."
   },
   {
    "type": "h",
    "text": "Does забирает -s себе"
   },
   {
    "type": "p",
    "text": "Это то самое место, где ошибаются все. Когда приходит **does** (или **doesn't**), он «засасывает» окончание -s, и глагол остаётся «голым»:"
   },
   {
    "type": "table",
    "head": [
     "➕",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "She like**s** tea.",
      "She does**n't** like_ tea.",
      "**Does** she like_ tea?"
     ],
     [
      "He watch**es** TV.",
      "He does**n't** watch_ TV.",
      "**Does** he watch_ TV?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "С do такого не происходит, потому что окончания и не было: *You like tea → You don't like tea → Do you like tea?*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Запоминалка: **Does — это пылесос**. Он засосал -s от глагола и оставил его голым."
   },
   {
    "type": "h",
    "text": "Формулы"
   },
   {
    "type": "formula",
    "rows": [
     {
      "sign": "–",
      "joiner": "+",
      "parts": [
       "кто",
       "do/does",
       "not",
       "глагол"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I **do not** (don't) like coffee.",
      "audio": "a1-03-10.mp3"
     },
     {
      "en": "She **does not** (doesn't) like coffee.",
      "audio": "a1-03-11.mp3"
     }
    ]
   },
   {
    "type": "formula",
    "rows": [
     {
      "sign": "?",
      "joiner": "+",
      "parts": [
       "Do/Does на 1-м месте",
       "кто",
       "глагол"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** you like coffee?",
      "audio": "a1-03-12.mp3"
     },
     {
      "en": "**Does** she like coffee?",
      "audio": "a1-03-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Короткие ответы** — тем же помощником:"
   },
   {
    "type": "table",
    "head": [
     "Вопрос",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "Do you like it?",
      "Yes, I **do**.",
      "No, I **don't**."
     ],
     [
      "Does he know?",
      "Yes, he **does**.",
      "No, he **doesn't**."
     ]
    ]
   },
   {
    "type": "h",
    "text": "Один король в предложении"
   },
   {
    "type": "p",
    "text": "Помощник do/does нужен **только обычным глаголам**. To be справляется сам (урок 2). Поэтому в одном предложении может править только один король:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** you **live** here?",
      "ru": "есть действие → do.",
      "good": true,
      "audio": "a1-03-14.mp3"
     },
     {
      "en": "**Are** you happy?",
      "ru": "нет действия → to be.",
      "good": true,
      "audio": "a1-03-15.mp3"
     },
     {
      "en": "*Are you live here?* ❌ *Do you are happy?*",
      "ru": "смесь.",
      "bad": true
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Выбери верный вопрос.",
    "options": [
     "Does she likes tea?",
     "Does she like tea?",
     "Do she like tea?"
    ],
    "answer": 1,
    "why": "С she — does, и он забирает -s себе."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She don't like",
      "good": "**She doesn't like**",
      "why": "с she нужен does."
     },
     {
      "bad": "Does he lives here?",
      "good": "**Does he live here?**",
      "why": "does уже забрал -s."
     },
     {
      "bad": "He doesn't likes milk",
      "good": "**He doesn't like milk.**",
      "why": ""
     },
     {
      "bad": "He watchs TV",
      "good": "**He watches TV**",
      "why": "после -ch идёт -es."
     },
     {
      "bad": "She studys",
      "good": "**She studies.**",
      "why": ""
     },
     {
      "bad": "He haves a dog",
      "good": "**He has a dog.**",
      "why": ""
     },
     {
      "bad": "The children plays",
      "good": "**The children play**",
      "why": "children = they."
     },
     {
      "bad": "Do you are happy?",
      "good": "**Are you happy?**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-03-q01",
    "type": "choice",
    "tag": "do/does",
    "options": [
     "She not plays tennis",
     "She doesn't play tennis",
     "She doesn't plays tennis",
     "She don't play tennis"
    ],
    "answer": 1,
    "prompt": "Выбери правильное отрицание к «She plays tennis».",
    "explain": "Does забирает -s, глагол остаётся голым."
   },
   {
    "id": "a1-03-q02",
    "type": "choice",
    "tag": "do/does",
    "options": [
     "Are they live in London?",
     "Live they in London?",
     "Do they live in London?",
     "Does they live in London?"
    ],
    "answer": 2,
    "prompt": "Выбери правильный вопрос к «They live in London».",
    "explain": "They → do."
   },
   {
    "id": "a1-03-q03",
    "type": "choice",
    "tag": "do/does",
    "options": [
     "He watch TV every evening",
     "He watches TV every evening",
     "He watchs TV every evening",
     "He is watch TV every evening"
    ],
    "answer": 1,
    "prompt": "Выбери верную форму.",
    "explain": "После -ch добавляем -es."
   },
   {
    "id": "a1-03-q04",
    "type": "fill",
    "tag": "do/does",
    "options": [
     "flys",
     "flyes",
     "flies",
     "flying"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "She ___ (fly) to Paris every summer.",
    "explain": "Согласная + y → -ies."
   },
   {
    "id": "a1-03-q05",
    "type": "fill",
    "tag": "do/does",
    "options": [
     "Do",
     "Does",
     "Is",
     "Are"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ your brother work in a bank?",
    "explain": "Brother = he → does."
   },
   {
    "id": "a1-03-q06",
    "type": "fix",
    "tag": "do/does",
    "prompt": "Найди ошибку",
    "text": "Does she likes chocolate?",
    "note": "",
    "answer": 2,
    "fixed": "Does she like chocolate?",
    "explain": "Does уже забрал -s, глагол остаётся голым."
   },
   {
    "id": "a1-03-q07",
    "type": "fix",
    "tag": "do/does",
    "prompt": "Найди ошибку",
    "text": "My parents doesn't eat meat.",
    "note": "",
    "answer": 2,
    "fixed": "My parents don't eat meat.",
    "explain": "Parents = they."
   },
   {
    "id": "a1-03-q08",
    "type": "build",
    "tag": "do/does",
    "prompt": "Собери: «Он не знает её номер».",
    "tiles": [
     "he",
     "doesn't",
     "know",
     "her number",
     "knows",
     "don't"
    ],
    "extra": 2,
    "answer": "He doesn't know her number.",
    "explain": "He → doesn't, а know после него без -s."
   },
   {
    "id": "a1-03-q09",
    "type": "choice",
    "tag": "do/does",
    "options": [
     "Yes, he is",
     "Yes, he speaks",
     "Yes, he does",
     "Yes, he do"
    ],
    "answer": 2,
    "prompt": "Короткий ответ на «Does he speak English?»",
    "explain": "Отвечаем тем же помощником."
   },
   {
    "id": "a1-03-q10",
    "type": "type",
    "tag": "do/does",
    "prompt": "Переведи: «Мой кот спит весь день».",
    "answer": "My cat sleeps all day.",
    "accept": [],
    "explain": "Cat = it → sleeps."
   },
   {
    "id": "a1-03-q11",
    "tag": "do/does",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "My sister doesn't eat meat.",
    "options": [
     "My sister doesn't eat meat",
     "My sister don't eat meat",
     "My sisters don't eat meat",
     "My sister didn't eat meat"
    ],
    "answer": 0,
    "explain": "Sister = she → doesn't, а eat без -s."
   },
   {
    "id": "a1-03-q12",
    "tag": "do/does",
    "type": "type",
    "prompt": "Переведи: «Он не любит кофе».",
    "answer": "He doesn't like coffee.",
    "accept": [],
    "explain": "He → doesn't, глагол like без -s."
   },
   {
    "id": "a1-03-q13",
    "tag": "do/does",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "They ___ live in Paris.",
    "options": [
     "don't",
     "doesn't",
     "aren't",
     "not"
    ],
    "answer": 0,
    "explain": "They → do, отрицание — don't."
   },
   {
    "id": "a1-03-q14",
    "tag": "do/does",
    "type": "choice",
    "prompt": "Выбери правильную форму.",
    "options": [
     "She studys every evening",
     "She studies every evening",
     "She study every evening",
     "She is study every evening"
    ],
    "answer": 1,
    "explain": "Согласная + y → -ies: study → studies."
   }
  ],
  "summary": {
   "text": "С he/she/it глагол получает **-s** (*works, watches, studies, has*). Отрицания и вопросы обычным глаголам строят помощники: **do** — с I/you/we/they, **does** — с he/she/it, причём does забирает -s себе.",
   "example": {
    "en": "She works here. → She doesn't work here. → Does she work here?",
    "ru": "Она работает здесь. → Она не работает здесь. → Она работает здесь?"
   }
  }
 },
 {
  "id": "a1-04",
  "level": "A1",
  "title": "Present Simple: когда и зачем",
  "goal": "Рассказываю о привычках, фактах и расписаниях в Present Simple",
  "match": [
   "Present Simple",
   "простое настоящее",
   "наречия частоты",
   "привычки и распорядок",
   "Present Simple: когда и зачем"
  ],
  "tags": [
   "present simple"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Почему времён «12», а на самом деле 3"
   },
   {
    "type": "p",
    "text": "В английском, как и в русском, **3 времени**: прошлое (**Past**), настоящее (**Present**) и будущее (**Future**). Но у каждого времени есть **4 «ракурса»** (аспекта): **Simple, Continuous, Perfect, Perfect Continuous**. Они показывают, *как именно* происходило действие. 3 × 4 = те самые 12 форм, которыми всех пугают."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Время** отвечает на вопрос *«когда?»* — вчера, сегодня, завтра.",
     "**Аспект** отвечает на вопрос *«как?»* — регулярно, прямо сейчас, с результатом…"
    ]
   },
   {
    "type": "table",
    "head": [
     "Аспект",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "Present **Simple**",
      "I read books.",
      "Я вообще читаю книги."
     ],
     [
      "Present **Continuous**",
      "I'm reading a book now.",
      "Читаю прямо сейчас."
     ],
     [
      "Present **Perfect**",
      "I've read this book.",
      "Прочитал — есть результат."
     ],
     [
      "Present **Perfect Continuous**",
      "I've been reading this book for 3 days.",
      "Читаю уже 3 дня."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Сейчас разбираем первую форму. Остальные — потом, без паники."
   },
   {
    "type": "h",
    "text": "Любое время = 3 элемента"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Использование** — какую жизненную ситуацию описываем (привычка? процесс? результат?).",
     "**Маркеры** — слова-маячки, которые подсказывают форму (*always, every day, now, yesterday*).",
     "**Форма** — как меняется глагол."
    ]
   },
   {
    "type": "p",
    "text": "Меняется именно **глагол**: он — «коробка передач» предложения, только он управляет временем."
   },
   {
    "type": "h",
    "text": "1. Форма Present Simple"
   },
   {
    "type": "p",
    "text": "**V1** — первая (начальная) форма глагола, без окончаний и приставок: *go, run, live, sleep*."
   },
   {
    "type": "table",
    "head": [
     "",
     "I / you / we / they",
     "he / she / it"
    ],
    "rows": [
     [
      "➕",
      "I **work**.",
      "He **works**."
     ],
     [
      "➖",
      "I **don't work**.",
      "He **doesn't work**."
     ],
     [
      "❓",
      "**Do** you **work**?",
      "**Does** he **work**?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "(Все тонкости с -s и do/does — в уроке 3.)"
   },
   {
    "type": "check",
    "prompt": "Какое использование в «Water boils at 100°C»?",
    "options": [
     "Привычка",
     "Научный факт",
     "Расписание"
    ],
    "answer": 1,
    "why": "Законы природы — Present Simple."
   },
   {
    "type": "h",
    "text": "2. Маркеры"
   },
   {
    "type": "p",
    "text": "**Наречия частоты** — шкала от «всегда» до «никогда»:"
   },
   {
    "type": "table",
    "head": [
     "Наречие",
     "Частота",
     "Пример"
    ],
    "rows": [
     [
      "**always**",
      "100%",
      "She always calls me at 7 pm."
     ],
     [
      "**usually**",
      "~90%",
      "I usually get up at 8."
     ],
     [
      "**often**",
      "~70%",
      "We often eat out."
     ],
     [
      "**sometimes**",
      "~50%",
      "He sometimes works from home."
     ],
     [
      "**regularly**",
      "регулярно",
      "I regularly go to the dentist."
     ],
     [
      "**rarely / seldom**",
      "~10%",
      "They rarely watch TV."
     ],
     [
      "**never**",
      "0%",
      "I never drink coffee."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Место: **перед обычным глаголом**, но **после to be** (урок 1)."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**never — уже отрицание.** Второе не нужно: ❌ *I don't never eat meat* → ✅ **I never eat meat**. В английском двойного отрицания нет."
   },
   {
    "type": "p",
    "text": "**Фразы времени** — в конец предложения:"
   },
   {
    "type": "p",
    "text": "*every day / week / month / year, on Mondays, on the weekend / at weekends, in the morning, twice a week, three times a year*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I go to the gym **three times a week**.",
      "audio": "a1-04-01.mp3"
     },
     {
      "en": "We visit our grandparents **on Sundays**.",
      "audio": "a1-04-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Как спросить о частоте: **How often do you…?** — *How often do you go to the gym? — Twice a week.*"
   },
   {
    "type": "h",
    "text": "3. Использование"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Привычки и рутина** — *I drink coffee every morning. She always calls me at 7 pm.*",
     "**Постоянные факты о жизни** — *I live in Moscow. He works in a bank.*",
     "**Научные факты, законы природы** — *Water boils at 100°C. The Earth goes round the Sun.*",
     "**Последовательность действий** — *Every morning I brush my teeth, have breakfast, get ready and go to work.*",
     "**Пересказ книги, фильма, игры** — *In this chapter, Harry tries a new spell and flies on a broom.*",
     "⭐ **Расписания (даже про будущее)** — поезда, самолёты, фильмы, уроки: *The train **leaves** at 7 pm tomorrow. The movie **starts** in 10 minutes.*",
     "⭐ **Вежливый совет с эмоцией** — *Why don't you take a break? Why don't you go to bed? You look very tired.* (*Почему бы тебе не…?*)"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Пункт 6 удивляет всех: «завтра» и при этом настоящее время. Логика простая: расписание — это **факт**, оно существует уже сейчас."
   },
   {
    "type": "h",
    "text": "Как разбирать предложение (алгоритм)"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Прочитай вслух.",
     "Переведи.",
     "Подумай, какое из использований подходит.",
     "Поставь форму."
    ]
   },
   {
    "type": "p",
    "text": "*She (go) to the gym every Monday* → регулярно, маркер *every Monday* → she = he/she/it → **She goes to the gym every Monday.**"
   },
   {
    "type": "check",
    "prompt": "Выбери верный вариант.",
    "options": [
     "I don't never eat meat",
     "I never eat meat",
     "I never don't eat meat"
    ],
    "answer": 1,
    "why": "Never — уже отрицание, второе не нужно."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I don't never eat meat",
      "good": "**I never eat meat.**",
      "why": ""
     },
     {
      "bad": "Water boil at 100°C",
      "good": "**Water boils at 100°C**",
      "why": "water = it."
     },
     {
      "bad": "I every day go to work",
      "good": "**I go to work every day.**",
      "why": ""
     },
     {
      "bad": "She usually is busy",
      "good": "**She is usually busy.**",
      "why": ""
     },
     {
      "bad": "The train is leaving at 6 every day",
      "good": "**The train leaves at 6 every day**",
      "why": "расписание."
     },
     {
      "bad": "How often you go…?",
      "good": "**How often do you go…?**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-04-q01",
    "type": "fill",
    "tag": "present simple",
    "options": [
     "walk",
     "walks",
     "is walk",
     "walked"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Every day she ___ to work.",
    "explain": "Every day — регулярность, she — нужно -s."
   },
   {
    "id": "a1-04-q02",
    "type": "choice",
    "tag": "present simple",
    "options": [
     "Привычка",
     "Научный факт",
     "Расписание",
     "Пересказ фильма"
    ],
    "answer": 2,
    "prompt": "Какое использование в «The train leaves at 7 pm tomorrow»?",
    "explain": "Расписание — Present Simple даже про завтра."
   },
   {
    "id": "a1-04-q03",
    "type": "choice",
    "tag": "present simple",
    "options": [
     "I don't never drink coffee",
     "I never drink coffee",
     "I never don't drink coffee",
     "I not never drink coffee"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вариант.",
    "explain": "Never уже отрицание."
   },
   {
    "id": "a1-04-q04",
    "type": "fill",
    "tag": "present simple",
    "options": [
     "boil",
     "boils",
     "is boil",
     "boiling"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Water ___ at 100 degrees.",
    "explain": "Научный факт, water = it."
   },
   {
    "id": "a1-04-q05",
    "type": "build",
    "tag": "present simple",
    "prompt": "Собери: «Мы обычно ужинаем в 7».",
    "tiles": [
     "we",
     "usually",
     "have dinner",
     "at 7",
     "are",
     "has"
    ],
    "extra": 2,
    "answer": "We usually have dinner at 7.",
    "explain": "Usually — перед глаголом, to be здесь не нужен."
   },
   {
    "id": "a1-04-q06",
    "type": "choice",
    "tag": "present simple",
    "options": [
     "How often you go to the gym?",
     "How often do you go to the gym?",
     "How often are you go to the gym?",
     "How often does you go to the gym?"
    ],
    "answer": 1,
    "prompt": "Как спросить о частоте?",
    "explain": "Вопрос о частоте строится с do: How often do you…?"
   },
   {
    "id": "a1-04-q07",
    "type": "fix",
    "tag": "present simple",
    "prompt": "Найди ошибку",
    "text": "She usually is busy on Mondays.",
    "note": "",
    "answer": 1,
    "fixed": "She is usually busy on Mondays.",
    "explain": "Стоит не там."
   },
   {
    "id": "a1-04-q08",
    "type": "fill",
    "tag": "present simple",
    "options": [
     "don't",
     "doesn't",
     "aren't",
     "not"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "You look tired. Why ___ you go to bed?",
    "explain": "Совет: Why don't you…?"
   },
   {
    "id": "a1-04-q09",
    "type": "type",
    "tag": "present simple",
    "prompt": "Переведи: «Он редко смотрит телевизор».",
    "answer": "He rarely watches TV.",
    "accept": [
     "He seldom watches TV"
    ],
    "explain": "He → watches; rarely стоит перед глаголом."
   },
   {
    "id": "a1-04-q10",
    "type": "listen",
    "tag": "present simple",
    "options": [
     "The movie started ten minutes ago",
     "The movie starts in ten minutes",
     "The movie is starting now",
     "The movies start at ten"
    ],
    "answer": 1,
    "audio": "The movie starts in ten minutes.",
    "prompt": "Что ты услышал?",
    "explain": "Starts in ten minutes — расписание, Present Simple."
   },
   {
    "id": "a1-04-q11",
    "tag": "present simple",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "The shop opens at nine every day.",
    "options": [
     "The shop opens at nine every day",
     "The shop is opening at nine every day",
     "The shop opened at nine every day",
     "The shops open at nine every day"
    ],
    "answer": 0,
    "explain": "Расписание магазина — Present Simple, shop = it → opens."
   },
   {
    "id": "a1-04-q12",
    "tag": "present simple",
    "type": "type",
    "prompt": "Переведи: «Мы ходим в спортзал дважды в неделю».",
    "answer": "We go to the gym twice a week.",
    "accept": [],
    "explain": "Привычка — Present Simple, частота — в конец."
   },
   {
    "id": "a1-04-q13",
    "tag": "present simple",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "My brother play football on Saturdays.",
    "answer": 2,
    "fixed": "My brother plays football on Saturdays.",
    "explain": "Brother = he → plays."
   },
   {
    "id": "a1-04-q14",
    "tag": "present simple",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "How often ___ she call you?",
    "options": [
     "does",
     "do",
     "is",
     "are"
    ],
    "answer": 0,
    "explain": "She → does; call остаётся без -s."
   }
  ],
  "summary": {
   "text": "Present Simple — про то, что бывает **регулярно, всегда или по расписанию**: привычки, факты, законы природы, расписания. Форма — V1 (с he/she/it: V+s), маркеры — *always, usually, never, every day, on Mondays*.",
   "example": {
    "en": "I usually get up at 7, but the train leaves at 6:40 tomorrow.",
    "ru": "Я обычно встаю в 7, но поезд завтра уходит в 6:40."
   }
  }
 },
 {
  "id": "a1-05",
  "level": "A1",
  "title": "Вопросы: специальные и косвенные. Глаголы действия и состояния",
  "goal": "Задаю вопросы с where, why, what time и знаю глаголы состояния",
  "match": [
   "вопросы",
   "Wh-questions",
   "специальные вопросы",
   "question words",
   "глаголы состояния",
   "state verbs",
   "Вопросы: специальные и косвенные. Глаголы действия и состояния"
  ],
  "tags": [
   "questions",
   "state verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Общий вопрос (вспоминаем)"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Do/Does",
       "кто",
       "что делает?` / `Am/Is/Are",
       "кто",
       "…?"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Do** you like animals? — *Yes, I do.*",
      "audio": "a1-05-01.mp3"
     },
     {
      "en": "**Is** he at home? — *No, he isn't.*",
      "audio": "a1-05-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Ответ на такой вопрос — «да» или «нет». Но что, если нам нужно **уточнить**: где, когда, почему, как?"
   },
   {
    "type": "h",
    "text": "Специальный вопрос (Wh-questions)"
   },
   {
    "type": "p",
    "text": "Вопросительное слово встаёт на **«нулевое место»** — в самый авангард, **перед** do/does или to be. Остальная часть вопроса не меняется."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "[Wh-]",
       "do/does",
       "кто",
       "глагол…?"
      ]
     },
     {
      "joiner": "+",
      "parts": [
       "[Wh-]",
       "am/is/are",
       "кто",
       "…?"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "Слово",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "**What**",
      "что, какой",
      "What **do** you **do**? *Кем ты работаешь?*"
     ],
     [
      "**Where**",
      "где, куда",
      "Where **does** she **live**?"
     ],
     [
      "**When**",
      "когда",
      "When **do** you **get up**?"
     ],
     [
      "**Why**",
      "почему",
      "Why **are** you angry?"
     ],
     [
      "**How**",
      "как",
      "How **is** your mom?"
     ],
     [
      "**Who**",
      "кто, кого",
      "Who **do** you **love**?"
     ],
     [
      "**Which**",
      "который (из)",
      "Which bus **do** I **take**?"
     ],
     [
      "**How often**",
      "как часто",
      "How often **do** you **cook**?"
     ],
     [
      "**What time**",
      "во сколько",
      "What time **does** the shop **open**?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Схема на практике:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Do you like animals? → **Why** do you like animals so much?",
      "audio": "a1-05-03.mp3"
     },
     {
      "en": "Does she work? → **Where** does she work?",
      "audio": "a1-05-04.mp3"
     },
     {
      "en": "Are you angry? → **Why** are you angry?",
      "audio": "a1-05-05.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**С наречием частоты** — после подлежащего, перед глаголом:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "What do you **usually** cook for dinner?",
      "audio": "a1-05-06.mp3"
     },
     {
      "en": "Do you **always** listen to music?",
      "audio": "a1-05-07.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Как спросить «Где ты работаешь?»",
    "options": [
     "Where you work?",
     "Where do you work?",
     "Where does you work?"
    ],
    "answer": 1,
    "why": "Вопросительное слово, потом do, потом кто и глагол."
   },
   {
    "type": "h",
    "text": "🪤 Ловушка: вопросительное слово посреди утверждения"
   },
   {
    "type": "p",
    "text": "Когда студенты видят фразу «Я знаю, где он», на автомате переводят: ❌ *I know where is he.*"
   },
   {
    "type": "p",
    "text": "Сравни:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Where is he?** — *Где он?*",
      "ru": "это прямой вопрос.",
      "audio": "a1-05-08.mp3"
     },
     {
      "en": "**I know where he is.** — *Я знаю, где он.*",
      "ru": "это **утверждение**!",
      "audio": "a1-05-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "==Если вопросительное слово оказалось в середине предложения, оно превращается в союз== (как и в русском). А раз предложение по смыслу утвердительное, внутри включается **прямой порядок**: кто → что делает."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Where does he live? → I know where **he lives**.",
      "audio": "a1-05-10.mp3"
     },
     {
      "en": "What do you want? → Tell me what **you want**.",
      "audio": "a1-05-11.mp3"
     },
     {
      "en": "Where is the station? → Do you know where **the station is**?",
      "audio": "a1-05-12.mp3"
     },
     {
      "en": "What time is it? → Can you tell me what time **it is**?",
      "audio": "a1-05-13.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Это особенно важно в вежливых вопросах незнакомцам: *Excuse me, do you know where **the bank is**?*"
   },
   {
    "type": "h",
    "text": "Глаголы действия и глаголы состояния"
   },
   {
    "type": "p",
    "text": "Глаголы делятся на два лагеря. Скоро это станет очень важно (урок 7)."
   },
   {
    "type": "table",
    "head": [
     "🏃 Action verbs — действия",
     "🧘 State verbs — состояния"
    ],
    "rows": [
     [
      "то, что можно **увидеть** или **поставить на паузу** физически",
      "то, что происходит **внутри головы и сердца** или выражает **владение**"
     ],
     [
      "run, cook, write, build, watch, sleep, eat, play",
      "love, like, hate, want, need, know, understand, remember, believe, have (= владеть), own, belong, prefer"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Тест: можно ли нажать «паузу»? Бегать — можно остановиться на секунду. А **хотеть** — нельзя: «перестать хотеть пить на 10 секунд силой мысли» не получится."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**want и need — всегда жёсткие глаголы состояния.** Желание и потребность — это внутреннее состояние."
   },
   {
    "type": "p",
    "text": "Практика: *sleep, remember, watch, hate, need, build, want, like*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Action: **build, watch, sleep**",
      "audio": "a1-05-14.mp3"
     },
     {
      "en": "State: **remember, hate, need, want, like**",
      "audio": "a1-05-15.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Какой глагол — состояние?",
    "options": [
     "cook",
     "want",
     "run"
    ],
    "answer": 1,
    "why": "Желание нельзя поставить на паузу — это состояние."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Where you work?",
      "good": "**Where do you work?**",
      "why": "нужен помощник."
     },
     {
      "bad": "Where does you work?",
      "good": "**Where do you work?**",
      "why": ""
     },
     {
      "bad": "What does she wants?",
      "good": "**What does she want?**",
      "why": ""
     },
     {
      "bad": "Why you are angry?",
      "good": "**Why are you angry?**",
      "why": ""
     },
     {
      "bad": "I know where is he",
      "good": "**I know where he is.**",
      "why": ""
     },
     {
      "bad": "Can you tell me where is the bank?",
      "good": "**Can you tell me where the bank is?**",
      "why": ""
     },
     {
      "bad": "What usually do you cook?",
      "good": "**What do you usually cook?**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-05-q01",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Where you work?",
     "Where do work you?",
     "Where do you work?",
     "Where does you work?"
    ],
    "answer": 2,
    "prompt": "Как спросить, где он работает?",
    "explain": "Wh + do + кто + глагол."
   },
   {
    "id": "a1-05-q02",
    "type": "choice",
    "tag": "questions",
    "options": [
     "What she wants to buy?",
     "What does she want to buy?",
     "What she want to buy?",
     "What is she want to buy?"
    ],
    "answer": 1,
    "prompt": "«Что она хочет купить?»",
    "explain": "Does забирает -s."
   },
   {
    "id": "a1-05-q03",
    "type": "choice",
    "tag": "questions",
    "options": [
     "Why you are angry?",
     "Why are you angry?",
     "Why do you are angry?",
     "Why do you angry?"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вопрос.",
    "explain": "С to be — без do."
   },
   {
    "id": "a1-05-q04",
    "type": "choice",
    "tag": "questions",
    "options": [
     "What do you usually cook for dinner?",
     "What usually do you cook for dinner?",
     "What do you cook usually for dinner?",
     "What you usually cook for dinner?"
    ],
    "answer": 0,
    "prompt": "Выбери правильный вариант.",
    "explain": "Наречие частоты в вопросе — после подлежащего, перед глаголом."
   },
   {
    "id": "a1-05-q05",
    "type": "choice",
    "tag": "state verbs",
    "options": [
     "Read",
     "Understand",
     "Walk",
     "Cook"
    ],
    "answer": 1,
    "prompt": "Какой глагол — глагол состояния?",
    "explain": "Понимание происходит в голове, его не поставишь на паузу."
   },
   {
    "id": "a1-05-q06",
    "type": "fix",
    "tag": "questions",
    "prompt": "Найди ошибку",
    "text": "I know where is he.",
    "note": "",
    "answer": 3,
    "fixed": "I know where he is.",
    "explain": "Не на месте."
   },
   {
    "id": "a1-05-q07",
    "type": "fill",
    "tag": "questions",
    "options": [
     "is it",
     "is",
     "does",
     "it is"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Do you know where the station ___?",
    "explain": "Внутри утверждения порядок прямой: the station is."
   },
   {
    "id": "a1-05-q08",
    "type": "build",
    "tag": "questions",
    "prompt": "Собери: «Во сколько открывается магазин?»",
    "tiles": [
     "what time",
     "does",
     "the shop",
     "open",
     "opens",
     "is"
    ],
    "extra": 2,
    "answer": "What time does the shop open?",
    "explain": "Wh + does + подлежащее + голый глагол: open без -s."
   },
   {
    "id": "a1-05-q09",
    "type": "choice",
    "tag": "state verbs",
    "options": [
     "Need",
     "Want",
     "Build",
     "Know"
    ],
    "answer": 2,
    "prompt": "Какой глагол — действие?",
    "explain": "Строительство можно увидеть и поставить на паузу — это действие."
   },
   {
    "id": "a1-05-q10",
    "type": "type",
    "tag": "questions",
    "prompt": "Переведи: «Почему ты так любишь кофе?»",
    "answer": "Why do you like coffee so much?",
    "accept": [
     "Why do you love coffee so much?"
    ],
    "explain": "Wh + do + you + глагол, «так» — so much в конце."
   },
   {
    "id": "a1-05-q11",
    "tag": "questions",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "What time does the train leave?",
    "options": [
     "What time does the train leave?",
     "What time the train leaves?",
     "What time did the train leave?",
     "What time is the train leaving?"
    ],
    "answer": 0,
    "explain": "Wh + does + the train + leave без -s."
   },
   {
    "id": "a1-05-q12",
    "tag": "questions",
    "type": "type",
    "prompt": "Переведи: «Ты знаешь, где банк?»",
    "answer": "Do you know where the bank is?",
    "accept": [],
    "explain": "Внутри предложения порядок прямой: where the bank is."
   },
   {
    "id": "a1-05-q13",
    "tag": "questions",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "Can you tell me where is the station?",
    "answer": 5,
    "fixed": "Can you tell me where the station is?",
    "explain": "Внутри вежливого вопроса порядок прямой: the station is."
   },
   {
    "id": "a1-05-q14",
    "tag": "questions",
    "type": "choice",
    "prompt": "Выбери правильный вопрос.",
    "options": [
     "What does he wants?",
     "What does he want?",
     "What he wants?",
     "What do he want?"
    ],
    "answer": 1,
    "explain": "He → does, а want после него голый."
   }
  ],
  "summary": {
   "text": "В специальном вопросе вопросительное слово встаёт первым, а дальше всё как в обычном вопросе: **Wh + do/does + кто + глагол** или **Wh + is/are + кто**. Внутри утверждения порядок снова прямой: *I know where he **is***. Want, need, know, love — глаголы состояния.",
   "example": {
    "en": "Where does she live? — I don't know where she lives.",
    "ru": "Где она живёт? — Я не знаю, где она живёт."
   }
  }
 },
 {
  "id": "a1-06",
  "level": "A1",
  "title": "Present Continuous",
  "goal": "Говорю, что происходит прямо сейчас: am / is / are + -ing",
  "match": [
   "Present Continuous",
   "настоящее длительное",
   "прямо сейчас",
   "-ing"
  ],
  "tags": [
   "present continuous"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Что это"
   },
   {
    "type": "p",
    "text": "**Present Continuous** — настоящее длительное время. Действие **в процессе**: прямо сейчас, в текущий период или как точно спланированное будущее."
   },
   {
    "type": "h",
    "text": "1. Форма: to be + V-ing"
   },
   {
    "type": "p",
    "text": "Это **связка из двух частей**, они всегда работают вместе:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**am / is / are**",
      "ru": "помощник, который показывает лицо;",
      "audio": "a1-06-01.mp3"
     },
     {
      "en": "**V-ing**",
      "ru": "смысловой глагол с окончанием -ing.",
      "audio": "a1-06-02.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "➕ I **am** + V-ing",
      "I **am working**. / I**'m working**."
     ],
     [
      "➕ He / she / it **is** + V-ing",
      "She **is reading**."
     ],
     [
      "➕ You / we / they **are** + V-ing",
      "They **are playing**."
     ],
     [
      "➖ кто + am/is/are + **not** + V-ing",
      "He **isn't sleeping**."
     ],
     [
      "❓ Am/Is/Are + кто + V-ing?",
      "**Are** you **listening**? — Yes, I am. / No, I'm not."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Отрицание и вопрос строит **to be** — никакого do/does!"
   },
   {
    "type": "h",
    "text": "Как добавить -ing"
   },
   {
    "type": "table",
    "head": [
     "Правило",
     "Примеры"
    ],
    "rows": [
     [
      "Обычно просто **+ing**",
      "read → reading, go → going, play → playing"
     ],
     [
      "Немое **-e** выпадает",
      "make → mak**ing**, write → writ**ing**, come → com**ing**"
     ],
     [
      "Короткий глагол «согласная-гласная-согласная» — **удваиваем**",
      "sit → si**tt**ing, run → ru**nn**ing, swim → swi**mm**ing, stop → sto**pp**ing"
     ],
     [
      "**-ie → -ying**",
      "lie → l**ying**, die → d**ying**"
     ],
     [
      "Но **-ee** остаётся",
      "see → seeing"
     ]
    ]
   },
   {
    "type": "check",
    "prompt": "Как образовать -ing от «write»?",
    "options": [
     "writeing",
     "writing",
     "writting"
    ],
    "answer": 1,
    "why": "Немое -e выпадает: write → writing."
   },
   {
    "type": "h",
    "text": "2. Маркеры"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Прямо сейчас:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**now** — сейчас, **right now**",
      "ru": "прямо сейчас",
      "audio": "a1-06-03.mp3"
     },
     {
      "en": "**at the moment / at this moment**",
      "ru": "в данный момент",
      "audio": "a1-06-04.mp3"
     },
     {
      "en": "**still**",
      "ru": "всё ещё (началось раньше и продолжается): *She is still sleeping.*",
      "audio": "a1-06-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Вокруг текущего момента:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**today**",
      "ru": "сегодня (в течение дня)",
      "audio": "a1-06-06.mp3"
     },
     {
      "en": "**tonight**",
      "ru": "сегодня вечером (часто как стопроцентный план)",
      "audio": "a1-06-07.mp3"
     },
     {
      "en": "**currently**",
      "ru": "в настоящее время (идеально для временных ситуаций)",
      "audio": "a1-06-08.mp3"
     },
     {
      "en": "**this week / this month / this year**",
      "audio": "a1-06-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Призывы к вниманию** — действие разворачивается вживую:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Listen!** The birds are singing!",
      "audio": "a1-06-10.mp3"
     },
     {
      "en": "**Look!** Your dog is trying to steal my pizza again!",
      "audio": "a1-06-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Использование"
   },
   {
    "type": "p",
    "text": "**1. Действие происходит сейчас.** Под «сейчас» прячутся две ситуации:"
   },
   {
    "type": "table",
    "head": [
     "а) Прямо сейчас, в момент речи",
     "б) Вокруг текущего момента (around now)"
    ],
    "rows": [
     [
      "I'm teaching you English now.",
      "We are working on a very important project this year."
     ],
     [
      "What are you doing? — I'm cooking.",
      "She is studying hard for her exams this month."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Во втором случае человек не обязательно делает это в секунду речи: процесс **начался раньше и ещё не закончился**."
   },
   {
    "type": "p",
    "text": "**2. Меняющиеся явления:** *It's getting dark outside. Let's go home. Prices are going up.*"
   },
   {
    "type": "p",
    "text": "**3. Что-то временное, не как обычно:** *She usually works from the office, but **today she is working from home**.*"
   },
   {
    "type": "p",
    "text": "**4. Описание картинок и фото:** *In this photo, a young girl **is smiling** and **holding** a big cup of coffee.*"
   },
   {
    "type": "p",
    "text": "**5. ⭐ Точные планы на будущее** (договорились, купили билет): *I'm flying to Paris tomorrow. She is going to the dentist on Tuesday morning.*"
   },
   {
    "type": "h",
    "sub": true,
    "text": "6. ⭐ Раздражение: always + Present Continuous"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*You always lose your keys.* (Simple)",
      "ru": "сухой факт, спикер спокоен.",
      "audio": "a1-06-12.mp3"
     },
     {
      "en": "*You are **always losing** your keys! Be more careful!* (Continuous)",
      "ru": "эмоциональный взрыв: *Ты вечно теряешь эти ключи, меня это бесит!*",
      "audio": "a1-06-13.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Не путай с Present Simple"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I work** in a bank.",
      "ru": "Я работаю в банке (вообще, это моя работа).",
      "audio": "a1-06-14.mp3"
     },
     {
      "en": "**I'm working** now.",
      "ru": "Я сейчас работаю (в процессе).",
      "audio": "a1-06-15.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Подробное сравнение и главные ошибки — в уроке 7."
   },
   {
    "type": "check",
    "prompt": "Выбери верное предложение.",
    "options": [
     "I working now",
     "I am working now",
     "I am work now"
    ],
    "answer": 1,
    "why": "-ing не живёт без to be."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I working now",
      "good": "**I am working now**",
      "why": "-ing не живёт без to be."
     },
     {
      "bad": "She is work",
      "good": "**She is working.**",
      "why": ""
     },
     {
      "bad": "Are you work?",
      "good": "**Are you working?**",
      "why": ""
     },
     {
      "bad": "Do you working?",
      "good": "**Are you working?**",
      "why": "помощник здесь to be."
     },
     {
      "bad": "writeing",
      "good": "**writing**",
      "why": ""
     },
     {
      "bad": "siting",
      "good": "**sitting**",
      "why": ""
     },
     {
      "bad": "lieing",
      "good": "**lying**",
      "why": ""
     },
     {
      "bad": "I am wanting a cake",
      "good": "**I want a cake**",
      "why": "want в Continuous не ставится."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-06-q01",
    "type": "fill",
    "tag": "present continuous",
    "options": [
     "rain",
     "rains",
     "is raining",
     "raining"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Look! It ___.",
    "explain": "Look! — действие прямо сейчас."
   },
   {
    "id": "a1-06-q02",
    "type": "choice",
    "tag": "present continuous",
    "options": [
     "swiming",
     "swimming",
     "swimeing",
     "swimmming"
    ],
    "answer": 1,
    "prompt": "Выбери правильную форму -ing от «swim».",
    "explain": "Короткий глагол — удваиваем согласную."
   },
   {
    "id": "a1-06-q03",
    "type": "choice",
    "tag": "present continuous",
    "options": [
     "He doesn't sleeping",
     "He not sleeping",
     "He isn't sleeping",
     "He isn't sleep"
    ],
    "answer": 2,
    "prompt": "Выбери верное отрицание.",
    "explain": "Отрицание строит to be: isn't + sleeping."
   },
   {
    "id": "a1-06-q04",
    "type": "fill",
    "tag": "present continuous",
    "options": [
     "works",
     "is working",
     "work",
     "working"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "She usually works in the office, but today she ___ from home.",
    "explain": "Сегодня — временная ситуация."
   },
   {
    "id": "a1-06-q05",
    "type": "choice",
    "tag": "present continuous",
    "options": [
     "Привычка",
     "Точный план на будущее",
     "Расписание",
     "Раздражение"
    ],
    "answer": 1,
    "prompt": "Какое использование в «I'm flying to Rome tomorrow»?",
    "explain": "Билеты есть — договорённость."
   },
   {
    "id": "a1-06-q06",
    "type": "fix",
    "tag": "present continuous",
    "prompt": "Найди ошибку",
    "text": "I working on a new project this month.",
    "note": "",
    "answer": 1,
    "fixed": "I am working on a new project this month.",
    "explain": "Не хватает am."
   },
   {
    "id": "a1-06-q07",
    "type": "build",
    "tag": "present continuous",
    "prompt": "Собери: «Что ты сейчас делаешь?»",
    "tiles": [
     "what",
     "are",
     "you",
     "doing",
     "now",
     "do",
     "does"
    ],
    "extra": 2,
    "answer": "What are you doing now?",
    "explain": "Wh + are + you + doing — помощник здесь to be."
   },
   {
    "id": "a1-06-q08",
    "type": "choice",
    "tag": "present continuous",
    "options": [
     "You always lose your keys",
     "You're always losing your keys!",
     "You lost your keys",
     "You lose keys"
    ],
    "answer": 1,
    "prompt": "Какая фраза звучит с раздражением?",
    "explain": "Always + Continuous — эмоция."
   },
   {
    "id": "a1-06-q09",
    "type": "type",
    "tag": "present continuous",
    "prompt": "Переведи: «Становится темно».",
    "answer": "It's getting dark.",
    "accept": [
     "It is getting dark"
    ],
    "explain": "Изменение прямо сейчас — Continuous: is getting."
   },
   {
    "id": "a1-06-q10",
    "type": "listen",
    "tag": "present continuous",
    "options": [
     "Listen! The birds sing",
     "Listen! The birds are singing",
     "Listen to the birds singing",
     "The birds were singing"
    ],
    "answer": 1,
    "audio": "Listen! The birds are singing.",
    "prompt": "Что ты услышал?",
    "explain": "Птицы поют прямо сейчас — Listen! это подсказывает."
   },
   {
    "id": "a1-06-q11",
    "tag": "present continuous",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "We're having dinner at the moment.",
    "options": [
     "We're having dinner at the moment",
     "We have dinner at the moment",
     "We had dinner at the moment",
     "We're having dinner at home"
    ],
    "answer": 0,
    "explain": "At the moment — процесс сейчас: are having."
   },
   {
    "id": "a1-06-q12",
    "tag": "present continuous",
    "type": "type",
    "prompt": "Переведи: «Она сейчас читает».",
    "answer": "She is reading now.",
    "accept": [
     "She is reading right now.",
     "Now she is reading."
    ],
    "explain": "Процесс сейчас: is + reading."
   },
   {
    "id": "a1-06-q13",
    "tag": "present continuous",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "Look! The children ___ in the garden.",
    "options": [
     "are playing",
     "play",
     "is playing",
     "playing"
    ],
    "answer": 0,
    "explain": "Children = they → are playing; Look! — прямо сейчас."
   },
   {
    "id": "a1-06-q14",
    "tag": "present continuous",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "Are you work today?",
    "answer": 2,
    "fixed": "Are you working today?",
    "explain": "После are нужен глагол с -ing."
   }
  ],
  "summary": {
   "text": "Present Continuous — действие **в процессе**: прямо сейчас, временно «в эти дни» или как точный план. Форма **am/is/are + V-ing**: отрицание и вопрос строит сам to be. Маркеры — *now, at the moment, today, Look!, Listen!*",
   "example": {
    "en": "Look! She is dancing.",
    "ru": "Смотри! Она танцует."
   }
  }
 },
 {
  "id": "a1-07",
  "level": "A1",
  "title": "Simple или Continuous: 7 главных ошибок",
  "goal": "Выбираю между Present Simple и Present Continuous",
  "match": [
   "Present Simple vs Continuous",
   "сравнение времён",
   "Simple или Continuous",
   "Simple или Continuous: 7 главных ошибок"
  ],
  "tags": [
   "tenses",
   "state verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Коротко о главном"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Present Simple**",
      "ru": "«вообще, регулярно, всегда так»: привычки, факты, расписания.",
      "audio": "a1-07-01.mp3"
     },
     {
      "en": "**Present Continuous**",
      "ru": "«прямо сейчас или временно»: процесс, изменения, договорённости.",
      "audio": "a1-07-02.mp3"
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "",
     "Simple",
     "Continuous"
    ],
    "rows": [
     [
      "Смысл",
      "регулярно, постоянно",
      "сейчас, временно"
     ],
     [
      "Форма",
      "V1 / V+s, do/does",
      "am/is/are + V-ing"
     ],
     [
      "Маркеры",
      "always, usually, every day, on Mondays",
      "now, right now, at the moment, today, this week"
     ],
     [
      "Пример",
      "I **drink** coffee every morning.",
      "I**'m drinking** tea now."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Формула-подсказка: ==I usually…, but today I'm …ing.== *I usually drive to work, but today I'm taking the bus.*"
   },
   {
    "type": "h",
    "text": "7 ошибок, которые делают 99% студентов"
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 1. Потерять помощник to be"
   },
   {
    "type": "p",
    "text": "В русском «Я сейчас работаю» — один глагол. В английском нельзя просто прилепить -ing."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I working right now. → ✅ **I am working right now.**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "Запоминалка: окончание -ing в Continuous **не может существовать без лучшего друга — to be**."
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 2. Пихать to be туда, где ему не место"
   },
   {
    "type": "p",
    "text": "Обратная сторона: привыкнув к *I am / he is*, вставляют их в Simple."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I am live in Moscow. (*«Я есть жить в Москве»*) → ✅ **I live in Moscow.**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "Запоминалка: если есть обычный глагол действия, to be в Present Simple не нужен. **Либо одно, либо другое, никакого микса.**"
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 3. Забыть букву -s"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "He play tennis every Saturday. → ✅ **He plays tennis every Saturday.**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "«Если He, She или It — буква S в конце сидит!»"
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 4. Путать «в общем» и «только сегодня»"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I usually drink coffee, but today I drink tea. → ✅ **…but today I'm drinking tea.**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "Вторая часть ломает логику: «сегодня» — временное исключение, значит Continuous."
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 5. Скрестить do/does и to be"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Are you live here? ❌ Do you are happy?",
      "bad": true
     },
     {
      "en": "**Do you live here?** (есть действие) ✅ **Are you happy?**",
      "note": "нет действия, только состояние",
      "good": true,
      "audio": "a1-07-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "В предложении правит **один король**: либо помощник do/does, либо независимый am/is/are. Вместе они не живут."
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 6. Двойное -s в вопросах и отрицаниях"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Does he lives here? ❌ He doesn't likes milk.",
      "bad": true
     },
     {
      "en": "**Does he live here? He doesn't like milk.**",
      "good": true,
      "audio": "a1-07-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Does — это пылесос, он уже забрал -s."
   },
   {
    "type": "h",
    "sub": true,
    "text": "❌ Ошибка 7. Чувства и мысли в Continuous"
   },
   {
    "type": "p",
    "text": "«Я сейчас это хочу» дословно → ❌ *I am wanting a cake right now.*"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**I want a cake right now.**",
      "good": true,
      "audio": "a1-07-05.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Мысли, чувства и владение (*want, know, love, like, need, understand, have*) нельзя увидеть глазами в процессе. Поэтому для них Present Simple, **даже если это происходит прямо сейчас**."
   },
   {
    "type": "check",
    "prompt": "Какой вариант верный?",
    "options": [
     "I am live in Moscow",
     "I live in Moscow",
     "I living in Moscow"
    ],
    "answer": 1,
    "why": "Live — действие, to be в Present Simple не нужен."
   },
   {
    "type": "h",
    "text": "⭐ Глаголы, которые меняют смысл"
   },
   {
    "type": "p",
    "text": "Некоторые глаголы бывают и состоянием, и действием, и смысл при этом меняется:"
   },
   {
    "type": "table",
    "head": [
     "Состояние → Simple",
     "Действие → Continuous"
    ],
    "rows": [
     [
      "I **have** a car. *У меня есть машина (владение).*",
      "I**'m having** breakfast. *Я завтракаю.* / We**'re having** a good time."
     ],
     [
      "I **think** you're right. *Я считаю (мнение).*",
      "I**'m thinking** about the trip. *Я обдумываю (процесс).*"
     ],
     [
      "I **see** a bird. *Я вижу.*",
      "I**'m seeing** Tom tonight. *Я встречаюсь с Томом.*"
     ],
     [
      "This soup **tastes** great. *На вкус.*",
      "He**'s tasting** the soup. *Пробует.*"
     ]
    ]
   },
   {
    "type": "h",
    "text": "Будущее: расписание против договорённости"
   },
   {
    "type": "p",
    "text": "Оба времени умеют говорить о будущем, но по-разному:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**Расписание → Simple:** *The train **leaves** at 6. The film **starts** at 9.*",
     "**Личная договорённость → Continuous:** *I**'m meeting** Anna tonight. We**'re flying** to Rome on Friday.*"
    ]
   },
   {
    "type": "check",
    "prompt": "«У меня есть машина»:",
    "options": [
     "I'm having a car",
     "I have a car",
     "I am have a car"
    ],
    "answer": 1,
    "why": "Have в значении «владеть» — состояние, только Simple."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I am live in Moscow",
      "good": "**I live in Moscow.**",
      "why": ""
     },
     {
      "bad": "Are you live here?",
      "good": "**Do you live here?**",
      "why": ""
     },
     {
      "bad": "Do you are happy?",
      "good": "**Are you happy?**",
      "why": ""
     },
     {
      "bad": "I usually drink coffee, but today I drink tea",
      "good": "**…but today I'm drinking tea.**",
      "why": ""
     },
     {
      "bad": "I'm knowing the answer",
      "good": "**I know the answer.**",
      "why": ""
     },
     {
      "bad": "He is having a car",
      "good": "**He has a car.**",
      "why": ""
     },
     {
      "bad": "The train is leaving at 6 every morning",
      "good": "**The train leaves at 6 every morning.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-07-q01",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "drink",
     "am drinking",
     "drinks",
     "drinking"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I usually drink coffee, but today I ___ tea.",
    "explain": "«Сегодня» — временное исключение."
   },
   {
    "id": "a1-07-q02",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Are you live here?",
     "Do you live here?",
     "Do you are live here?",
     "Are you living here always?"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вопрос.",
    "explain": "Есть действие — do."
   },
   {
    "id": "a1-07-q03",
    "type": "fill",
    "tag": "state verbs",
    "options": [
     "am wanting",
     "want",
     "wanting",
     "wants"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I ___ a cake right now.",
    "explain": "Want — глагол состояния, даже «прямо сейчас»."
   },
   {
    "id": "a1-07-q04",
    "type": "choice",
    "tag": "state verbs",
    "options": [
     "He is having a big house",
     "We're having lunch now",
     "I'm having two brothers",
     "She is having blue eyes"
    ],
    "answer": 1,
    "prompt": "Где «have» стоит правильно?",
    "explain": "Having — только в значении «есть, проводить время»."
   },
   {
    "id": "a1-07-q05",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "runs for",
     "is running for",
     "run for",
     "running for"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Look! Tom ___ the bus.",
    "explain": "Look! — прямо сейчас."
   },
   {
    "id": "a1-07-q06",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "She don't know the answer.",
    "note": "",
    "answer": 1,
    "fixed": "She doesn't know the answer.",
    "explain": "She → doesn't."
   },
   {
    "id": "a1-07-q07",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "I am live with my parents.",
    "note": "",
    "answer": 1,
    "fixed": "I live with my parents.",
    "explain": "Live — обычный глагол, to be рядом не нужен."
   },
   {
    "id": "a1-07-q08",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "The train is leaving at 6 am",
     "The train leaves at 6 am",
     "The train leave at 6 am",
     "The train is leave at 6 am"
    ],
    "answer": 1,
    "prompt": "«Поезд отправляется в 6 утра» (по расписанию).",
    "explain": "Расписание — Present Simple."
   },
   {
    "id": "a1-07-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери: «Я встречаюсь с Анной сегодня вечером».",
    "tiles": [
     "I'm",
     "meeting",
     "Anna",
     "tonight",
     "meet",
     "do"
    ],
    "extra": 2,
    "answer": "I'm meeting Anna tonight.",
    "explain": "Договорённость на вечер — Continuous: I'm meeting."
   },
   {
    "id": "a1-07-q10",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи: «Он обычно работает из офиса, но сегодня работает из дома».",
    "answer": "He usually works from the office, but today he is working from home.",
    "accept": [],
    "explain": "«Обычно» — Simple, «сегодня» — Continuous."
   },
   {
    "id": "a1-07-q11",
    "tag": "tenses",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "I usually take the bus, but today I'm walking.",
    "options": [
     "I usually take the bus, but today I'm walking",
     "I usually take the bus, but today I walk",
     "I'm usually taking the bus, but today I walk",
     "I usually took the bus, but today I'm walking"
    ],
    "answer": 0,
    "explain": "«Обычно» — Simple, «сегодня» — временно, Continuous."
   },
   {
    "id": "a1-07-q12",
    "tag": "tenses",
    "type": "type",
    "prompt": "Переведи: «Я знаю ответ».",
    "answer": "I know the answer.",
    "accept": [],
    "explain": "Know — глагол состояния: только Simple."
   },
   {
    "id": "a1-07-q13",
    "tag": "tenses",
    "type": "choice",
    "prompt": "Выбери правильный вариант.",
    "options": [
     "I'm thinking you're right",
     "I think you're right",
     "I am think you're right",
     "I thinking you're right"
    ],
    "answer": 1,
    "explain": "Think в значении «считать» — мнение, это Simple."
   },
   {
    "id": "a1-07-q14",
    "tag": "tenses",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "The train ___ at 6 every morning.",
    "options": [
     "leaves",
     "is leaving",
     "leave",
     "leaving"
    ],
    "answer": 0,
    "explain": "Every morning — регулярное расписание: Present Simple."
   }
  ],
  "summary": {
   "text": "Simple — **регулярно и всегда**, Continuous — **сейчас и временно**. В предложении один «король»: либо do/does, либо am/is/are. Глаголы состояния (*want, know, like, need*) в Continuous не ставим, даже когда речь о «прямо сейчас».",
   "example": {
    "en": "I usually work in the office, but today I'm working from home.",
    "ru": "Обычно я работаю в офисе, но сегодня работаю из дома."
   }
  }
 },
 {
  "id": "a1-08",
  "level": "A1",
  "title": "Артикли a / an / the",
  "goal": "Ставлю a, an и the и знаю, когда артикль не нужен",
  "match": [
   "артикли",
   "articles",
   "a/an/the",
   "Артикли a / an / the"
  ],
  "tags": [
   "articles"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Почему без артиклей нельзя"
   },
   {
    "type": "p",
    "text": "В русском артиклей нет, поэтому кажется, что это «лишние слова». На самом деле артикль показывает, **о каком предмете речь: о любом или о конкретном**. Носитель слышит пропущенный артикль так же, как мы слышим «я пошёл в магазин купил хлеб молоко»."
   },
   {
    "type": "p",
    "text": "==Главное правило: исчисляемое существительное в единственном числе не может стоять «голым».== Перед ним обязательно что-то есть: **a/an, the, my/your, this/that** или **число**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I have car. ✅ I have **a** car. / I have **my** car. / I have **one** car.",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "A / AN — «один из», «какой-то»"
   },
   {
    "type": "p",
    "text": "Неопределённый артикль — это бывшее слово *one* (один). Поэтому он ставится **только с единственным числом**."
   },
   {
    "type": "p",
    "text": "Когда:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Предмет упоминается впервые**, он один из многих: *I have **a** dog. There is **a** café near here.*",
     "**Профессия и «кто такой»:** *She is **a** teacher. He is **an** engineer.*",
     "**«Один» в значении количества:** *Can I have **a** coffee?*",
     "**Какой-то, любой:** *I need **a** pen.* (любая ручка)"
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "A или AN — по звуку, а не по букве:"
   },
   {
    "type": "table",
    "head": [
     "a + согласный звук",
     "an + гласный звук"
    ],
    "rows": [
     [
      "**a** book, **a** car",
      "**an** apple, **an** egg"
     ],
     [
      "**a** university (*ю*-ниверсити)",
      "**an** umbrella (*а*-мбрелла)"
     ],
     [
      "**a** European (*ю*-ропиан)",
      "**an** hour (h не читается: *ауэ*)"
     ],
     [
      "**a** one-way ticket (*уан*)",
      "**an** honest man (*онест*)"
     ]
    ]
   },
   {
    "type": "h",
    "text": "THE — «тот самый», конкретный"
   },
   {
    "type": "p",
    "text": "**The** — бывшее слово *that* (тот). Работает и с единственным, и с множественным, и с неисчисляемым."
   },
   {
    "type": "p",
    "text": "Когда:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Уже упоминали:** *I have **a** dog. **The** dog is black.* (тот самый пёс)",
     "**Понятно из ситуации, о чём речь:** *Close **the** door, please.* (дверь в этой комнате) *Where is **the** bathroom?*",
     "**Единственный в своём роде:** ***the** sun, **the** moon, **the** sky, **the** world, **the** Internet*",
     "**Уточнили, какой именно:** ***the** girl in the red dress, **the** book on the table*",
     "**Превосходная степень:** ***the** best, **the** biggest*"
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Тест: можно ли по-русски подставить «тот самый», «этот»? Если да — скорее всего **the**. Если «какой-то», «один» — **a/an**."
   },
   {
    "type": "check",
    "prompt": "Что выбрать: ___ hour?",
    "options": [
     "a",
     "an",
     "the"
    ],
    "answer": 1,
    "why": "H не читается, слово начинается с гласного звука."
   },
   {
    "type": "h",
    "text": "Когда артикля НЕТ"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Говорим о явлении вообще** во множественном числе или с неисчисляемым: *I like **cats**. I love **music**. **Coffee** is expensive.*",
     "Сравни: *I like music* (вообще) ↔ *I like **the** music in this café* (конкретная).",
     "**Имена, города, страны, улицы:** *Anna, Moscow, France, Peach Road.*",
     "⚠️ Но: ***the** USA, **the** UK, **the** Netherlands* (в названии есть «штаты», «королевство»).",
     "**Языки:** *I speak **English**.* (но *the English language*)",
     "**Приёмы пищи:** *have **breakfast / lunch / dinner***.",
     "**Устойчивые выражения:** *go to **work / school / bed**, at **home**, at **work**, by **bus / car***.",
     "**Если уже есть другое определяющее слово:** *my car, this book, two apples* — артикль не нужен (❌ *the my car*)."
    ]
   },
   {
    "type": "h",
    "text": "Устойчивые выражения с артиклем"
   },
   {
    "type": "p",
    "text": "*in **the** morning / afternoon / evening* (но **at night**), *play **the** guitar / **the** piano* (инструменты), но *play football* (спорт без артикля), *go to **the** cinema / **the** gym / **the** shop*."
   },
   {
    "type": "check",
    "prompt": "«Я люблю музыку» (вообще):",
    "options": [
     "I love the music",
     "I love music",
     "I love a music"
    ],
    "answer": 1,
    "why": "Явление вообще — без артикля."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "He is doctor",
      "good": "**He is a doctor.**",
      "why": ""
     },
     {
      "bad": "I have car",
      "good": "**I have a car.**",
      "why": ""
     },
     {
      "bad": "an university",
      "good": "**a university** (звук *ю*)",
      "why": ""
     },
     {
      "bad": "a hour",
      "good": "**an hour** (h не читается)",
      "why": ""
     },
     {
      "bad": "I like the music (вообще)",
      "good": "**I like music.**",
      "why": ""
     },
     {
      "bad": "I go to the work",
      "good": "**I go to work.**",
      "why": ""
     },
     {
      "bad": "She lives in the Moscow",
      "good": "**She lives in Moscow.**",
      "why": ""
     },
     {
      "bad": "the my phone",
      "good": "**my phone.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-08-q01",
    "type": "fill",
    "tag": "articles",
    "options": [
     "a",
     "an",
     "the",
     "—"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "She is ___ engineer.",
    "explain": "Профессия + гласный звук."
   },
   {
    "id": "a1-08-q02",
    "type": "fill",
    "tag": "articles",
    "options": [
     "A",
     "The",
     "An",
     "—"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I have a dog. ___ dog is very funny.",
    "explain": "Второе упоминание — тот самый."
   },
   {
    "id": "a1-08-q03",
    "type": "choice",
    "tag": "articles",
    "options": [
     "an university",
     "a hour",
     "a university",
     "an European"
    ],
    "answer": 2,
    "prompt": "Где артикль выбран правильно?",
    "explain": "Выбираем по звуку: university начинается с «ю»."
   },
   {
    "id": "a1-08-q04",
    "type": "fill",
    "tag": "articles",
    "options": [
     "a",
     "the",
     "—",
     "an"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I love ___ music. (вообще)",
    "explain": "Явление вообще — без артикля."
   },
   {
    "id": "a1-08-q05",
    "type": "fill",
    "tag": "articles",
    "options": [
     "a",
     "the",
     "an",
     "—"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Look at ___ moon!",
    "explain": "Луна одна в своём роде."
   },
   {
    "id": "a1-08-q06",
    "type": "fix",
    "tag": "articles",
    "prompt": "Найди ошибку",
    "text": "My brother is doctor.",
    "note": "",
    "answer": 3,
    "fixed": "My brother is a doctor.",
    "explain": "Нет артикля."
   },
   {
    "id": "a1-08-q07",
    "type": "fix",
    "tag": "articles",
    "prompt": "Найди ошибку",
    "text": "I go to the work by bus.",
    "note": "",
    "answer": 3,
    "fixed": "I go to work by bus.",
    "explain": "Go to work — устойчивое выражение без артикля."
   },
   {
    "id": "a1-08-q08",
    "type": "build",
    "tag": "articles",
    "prompt": "Собери: «Закрой дверь, пожалуйста».",
    "tiles": [
     "close",
     "the",
     "door",
     "please",
     "a",
     "an"
    ],
    "extra": 2,
    "answer": "Close the door, please.",
    "explain": "Какая дверь, понятно из ситуации — the door."
   },
   {
    "id": "a1-08-q09",
    "type": "choice",
    "tag": "articles",
    "options": [
     "She lives in the London",
     "She lives in London",
     "She lives in a London",
     "She lives at London"
    ],
    "answer": 1,
    "prompt": "Выбери правильное предложение.",
    "explain": "Города — без артикля, «в городе» — in."
   },
   {
    "id": "a1-08-q10",
    "type": "type",
    "tag": "articles",
    "prompt": "Переведи: «У меня есть машина. Машина красная».",
    "answer": "I have a car. The car is red.",
    "accept": [],
    "explain": "Впервые — a car, второй раз — the car."
   },
   {
    "id": "a1-08-q11",
    "tag": "articles",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "She has an old car and a new bike.",
    "options": [
     "She has an old car and a new bike",
     "She has a old car and an new bike",
     "She has old car and new bike",
     "She had an old car and a new bike"
    ],
    "answer": 0,
    "explain": "An — перед гласным звуком (old), a — перед согласным (new)."
   },
   {
    "id": "a1-08-q12",
    "tag": "articles",
    "type": "type",
    "prompt": "Переведи: «Он инженер».",
    "answer": "He is an engineer.",
    "accept": [],
    "explain": "Профессия с артиклем, engineer начинается с гласного звука → an."
   },
   {
    "id": "a1-08-q13",
    "tag": "articles",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "I go to ___ bed at 11.",
    "options": [
     "—",
     "the",
     "a",
     "an"
    ],
    "answer": 0,
    "explain": "Go to bed — устойчивое выражение без артикля."
   },
   {
    "id": "a1-08-q14",
    "tag": "articles",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "We live in the Moscow.",
    "answer": 3,
    "fixed": "We live in Moscow.",
    "explain": "Города — без артикля."
   }
  ],
  "summary": {
   "text": "**A/an** — «один из, какой-то» (только единственное число; выбираем по звуку: *an hour, a university*). **The** — «тот самый»: уже упоминали, понятно из ситуации или единственный в мире. Без артикля — явления вообще, имена, города, *go to work, at home*.",
   "example": {
    "en": "I have a cat. The cat loves milk.",
    "ru": "У меня есть кошка. Кошка любит молоко."
   }
  }
 },
 {
  "id": "a1-09",
  "level": "A1",
  "title": "Местоимения и принадлежность",
  "goal": "Говорю «мой», «его», «мне» и «Аннин» без ошибок",
  "match": [
   "местоимения",
   "pronouns",
   "притяжательные",
   "possessive",
   "'s",
   "Местоимения и принадлежность"
  ],
  "tags": [
   "pronouns"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Четыре формы одного местоимения"
   },
   {
    "type": "table",
    "head": [
     "Кто делает",
     "Кого / кому",
     "Чей + сущ.",
     "Чей (без сущ.)"
    ],
    "rows": [
     [
      "**I**",
      "**me**",
      "**my**",
      "**mine**"
     ],
     [
      "**you**",
      "**you**",
      "**your**",
      "**yours**"
     ],
     [
      "**he**",
      "**him**",
      "**his**",
      "**his**"
     ],
     [
      "**she**",
      "**her**",
      "**her**",
      "**hers**"
     ],
     [
      "**it**",
      "**it**",
      "**its**",
      "—"
     ],
     [
      "**we**",
      "**us**",
      "**our**",
      "**ours**"
     ],
     [
      "**they**",
      "**them**",
      "**their**",
      "**theirs**"
     ]
    ]
   },
   {
    "type": "h",
    "text": "1. Кто делает (подлежащее) — до глагола"
   },
   {
    "type": "p",
    "text": "***I** love you. **She** works here. **They** are late.*"
   },
   {
    "type": "h",
    "text": "2. Кого / кому (объектные) — после глагола или предлога"
   },
   {
    "type": "p",
    "text": "В русском «меня, мне, мной» — разные формы. В английском одна: **me**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Call **me**.",
      "ru": "Позвони мне.",
      "audio": "a1-09-01.mp3"
     },
     {
      "en": "I love **him**.",
      "ru": "Я люблю его.",
      "audio": "a1-09-02.mp3"
     },
     {
      "en": "Come with **us**.",
      "ru": "Пойдём с нами.",
      "audio": "a1-09-03.mp3"
     },
     {
      "en": "Look at **them**.",
      "ru": "Посмотри на них.",
      "audio": "a1-09-04.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Ориентир простой: если местоимение стоит **до глагола** — форма «кто», **после** — форма «кого»."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**She** loves **him**. **He** loves **her**.",
      "audio": "a1-09-05.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "3. Чей + существительное"
   },
   {
    "type": "p",
    "text": "***My** phone, **your** car, **his** sister, **her** bag, **our** house, **their** kids, **its** tail.*"
   },
   {
    "type": "p",
    "text": "После такого слова артикль не ставится: ❌ *the my phone*."
   },
   {
    "type": "h",
    "text": "4. Чей — без существительного"
   },
   {
    "type": "p",
    "text": "Когда существительное уже понятно, вместо *my + сущ.* ставим самостоятельную форму:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "This phone is **mine**.",
      "ru": "Этот телефон мой.",
      "audio": "a1-09-06.mp3"
     },
     {
      "en": "Is this bag **yours**?",
      "ru": "Эта сумка твоя?",
      "audio": "a1-09-07.mp3"
     },
     {
      "en": "The red car is **hers**.",
      "audio": "a1-09-08.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "❌ This is my. — нельзя оставить *my* без существительного."
   },
   {
    "type": "check",
    "prompt": "Как сказать «Позвони мне»?",
    "options": [
     "Call I",
     "Call me",
     "Call my"
    ],
    "answer": 1,
    "why": "После глагола — объектная форма me."
   },
   {
    "type": "h",
    "text": "Нет слова «свой»"
   },
   {
    "type": "p",
    "text": "В русском «свой» подходит к любому лицу: *я мою свои руки, он любит свою маму*. В английском «свой» меняется по лицу:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I wash **my** hands. (❌ *the hands*)",
      "audio": "a1-09-09.mp3"
     },
     {
      "en": "He loves **his** mom.",
      "audio": "a1-09-10.mp3"
     },
     {
      "en": "They sold **their** house.",
      "audio": "a1-09-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Its или it's — классическая ловушка"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**its**",
      "ru": "его/её (о предмете или животном): *The dog wags **its** tail.*",
      "audio": "a1-09-12.mp3"
     },
     {
      "en": "**it's** = it is / it has: ***It's** cold today.*",
      "audio": "a1-09-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Запоминалка: **апостроф = пропущенная буква**. *it's* = *it **i**s*."
   },
   {
    "type": "h",
    "text": "'s — притяжательный падеж"
   },
   {
    "type": "p",
    "text": "Принадлежность людям и животным показывает **'s**, а не *of*:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Anna's** phone",
      "ru": "*телефон Анны* (❌ *the phone of Anna*)",
      "audio": "a1-09-14.mp3"
     },
     {
      "en": "**my mom's** car",
      "ru": "машина моей мамы",
      "audio": "a1-09-15.mp3"
     },
     {
      "en": "**the dog's** bowl",
      "audio": "a1-09-16.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Во множественном числе на -s — **только апостроф**: *my **parents'** house, the **students'** books*."
   },
   {
    "type": "p",
    "text": "Неправильное множественное число: *the **children's** room, **women's** shoes*."
   },
   {
    "type": "p",
    "text": "*Of* остаётся для предметов: *the end **of** the film, the door **of** the car*."
   },
   {
    "type": "h",
    "text": "This / that / these / those"
   },
   {
    "type": "table",
    "head": [
     "",
     "Близко",
     "Далеко"
    ],
    "rows": [
     [
      "Одно",
      "**this** book",
      "**that** book"
     ],
     [
      "Много",
      "**these** books",
      "**those** books"
     ]
    ]
   },
   {
    "type": "check",
    "prompt": "Где ошибки нет?",
    "options": [
     "The dog wags it's tail",
     "The dog wags its tail",
     "The dog wags it tail"
    ],
    "answer": 1,
    "why": "Its — «его» у животного, а it's = it is."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Me like coffee",
      "good": "**I like coffee.**",
      "why": ""
     },
     {
      "bad": "Give it to I",
      "good": "**Give it to me.**",
      "why": ""
     },
     {
      "bad": "This is my",
      "good": "**This is mine.**",
      "why": ""
     },
     {
      "bad": "her's / your's",
      "good": "**hers / yours** (апострофа нет!)",
      "why": ""
     },
     {
      "bad": "The dog wags it's tail",
      "good": "**its tail.**",
      "why": ""
     },
     {
      "bad": "the phone of Anna",
      "good": "**Anna's phone.**",
      "why": ""
     },
     {
      "bad": "these book",
      "good": "**these books.**",
      "why": ""
     },
     {
      "bad": "He washes the hands",
      "good": "**He washes his hands.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-09-q01",
    "type": "fill",
    "tag": "pronouns",
    "options": [
     "I",
     "me",
     "my",
     "mine"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Can you help ___?",
    "explain": "После глагола — объектная форма."
   },
   {
    "id": "a1-09-q02",
    "type": "fill",
    "tag": "pronouns",
    "options": [
     "her",
     "hers",
     "her's",
     "she"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "This phone isn't mine. It's ___.",
    "explain": "Без существительного, без апострофа."
   },
   {
    "id": "a1-09-q03",
    "type": "choice",
    "tag": "pronouns",
    "options": [
     "The cat is playing with it's toy",
     "The cat is playing with its toy",
     "The cat is playing with it toy",
     "The cat is playing with its' toy"
    ],
    "answer": 1,
    "prompt": "Где ошибки нет?",
    "explain": "Its — «его» у животного."
   },
   {
    "id": "a1-09-q04",
    "type": "choice",
    "tag": "pronouns",
    "options": [
     "the car of my brother",
     "my brother's car",
     "my brothers car",
     "car my brother"
    ],
    "answer": 1,
    "prompt": "«Машина моего брата».",
    "explain": "Принадлежность человеку — 's: my brother's car."
   },
   {
    "id": "a1-09-q05",
    "type": "fill",
    "tag": "pronouns",
    "options": [
     "this",
     "that",
     "these",
     "those"
    ],
    "answer": 3,
    "prompt": "Вставь слово",
    "text": "Look at ___ birds over there!",
    "explain": "Много и далеко."
   },
   {
    "id": "a1-09-q06",
    "type": "fix",
    "tag": "pronouns",
    "prompt": "Найди ошибку",
    "text": "Me and my friend like football.",
    "note": "",
    "answer": 0,
    "fixed": "My friend and I like football.",
    "explain": "Перед глаголом — I."
   },
   {
    "id": "a1-09-q07",
    "type": "fix",
    "tag": "pronouns",
    "prompt": "Найди ошибку",
    "text": "She washes the hands before dinner.",
    "note": "",
    "answer": 2,
    "fixed": "She washes her hands…",
    "explain": "«Свой» меняется по лицу: she → her hands."
   },
   {
    "id": "a1-09-q08",
    "type": "build",
    "tag": "pronouns",
    "prompt": "Собери: «Это не моя сумка, это её».",
    "tiles": [
     "this",
     "isn't",
     "my bag",
     "it's",
     "hers",
     "her",
     "mine"
    ],
    "extra": 2,
    "answer": "This isn't my bag, it's hers.",
    "explain": "Без существительного — hers, и без апострофа."
   },
   {
    "id": "a1-09-q09",
    "type": "choice",
    "tag": "pronouns",
    "options": [
     "my parent's house",
     "my parents' house",
     "my parents's house",
     "the house my parents"
    ],
    "answer": 1,
    "prompt": "«Дом моих родителей».",
    "explain": "Множественное на -s — только апостроф."
   },
   {
    "id": "a1-09-q10",
    "type": "type",
    "tag": "pronouns",
    "prompt": "Переведи: «Позвони мне вечером».",
    "answer": "Call me in the evening.",
    "accept": [
     "Call me tonight"
    ],
    "explain": "После глагола — объектная форма me."
   },
   {
    "id": "a1-09-q11",
    "tag": "pronouns",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Is this bag yours or hers?",
    "options": [
     "Is this bag yours or hers?",
     "Is this bag your or her?",
     "Is that bag yours or hers?",
     "Is this bag ours or theirs?"
    ],
    "answer": 0,
    "explain": "Без существительного — yours и hers."
   },
   {
    "id": "a1-09-q12",
    "tag": "pronouns",
    "type": "type",
    "prompt": "Переведи: «Это мой телефон, а не твой».",
    "answer": "This is my phone, not yours.",
    "accept": [
     "It's my phone, not yours."
    ],
    "explain": "My + существительное, а yours — без него."
   },
   {
    "id": "a1-09-q13",
    "tag": "pronouns",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "Look at ___ shoes over there!",
    "options": [
     "those",
     "this",
     "these",
     "that"
    ],
    "answer": 0,
    "explain": "Много и далеко — those."
   },
   {
    "id": "a1-09-q14",
    "tag": "pronouns",
    "type": "choice",
    "prompt": "«Комната детей»:",
    "options": [
     "the children's room",
     "the childrens' room",
     "the room of children",
     "children room"
    ],
    "answer": 0,
    "explain": "Неправильное множественное число — 's: children's."
   }
  ],
  "summary": {
   "text": "До глагола — **I, he, she, we, they**; после глагола и предлога — **me, him, her, us, them**. «Чей» — **my, his, her, their** + существительное или **mine, hers, theirs** без него; принадлежность людям — **'s** (*Anna's phone*). Its — «его», it's — «it is».",
   "example": {
    "en": "This is Anna's bag. It's hers, not mine.",
    "ru": "Это сумка Анны. Она её, а не моя."
   }
  }
 },
 {
  "id": "a1-10",
  "level": "A1",
  "title": "There is / there are и предлоги места",
  "goal": "Говорю, что где находится: there is / there are и предлоги места",
  "match": [
   "there is/there are",
   "оборот there is",
   "предлоги места",
   "prepositions of place",
   "There is / there are и предлоги места"
  ],
  "tags": [
   "there is/are",
   "prepositions"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Что это за конструкция"
   },
   {
    "type": "p",
    "text": "**There is / there are** сообщает, что что-то **где-то есть, находится, существует**. Это способ ввести **новую информацию**."
   },
   {
    "type": "p",
    "text": "По-русски мы начинаем с места: «**На диване** кошка», «**В городе** много парков». По-английски сначала «что», потом «где»:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "There is/are",
       "ЧТО",
       "ГДЕ"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**There is** a cat **on the sofa**.",
      "ru": "На диване (есть) кошка.",
      "audio": "a1-10-01.mp3"
     },
     {
      "en": "**There are** many parks **in the city**.",
      "ru": "В городе много парков.",
      "audio": "a1-10-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Переводим с конца: сначала место, потом предмет."
   },
   {
    "type": "h",
    "text": "Is или are"
   },
   {
    "type": "table",
    "head": [
     "There **is**",
     "There **are**"
    ],
    "rows": [
     [
      "один предмет: There is **a** book on the table.",
      "много: There are **two** books on the table."
     ],
     [
      "неисчисляемое: There is **some milk** in the fridge.",
      "There are **some eggs** in the fridge."
     ]
    ]
   },
   {
    "type": "p",
    "text": "Сокращение: **there's** (= there is). У *there are* в письме сокращения нет."
   },
   {
    "type": "p",
    "text": "При перечислении согласуем **по первому предмету**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There **is** a pen and two books on the desk.",
      "audio": "a1-10-03.mp3"
     },
     {
      "en": "There **are** two books and a pen on the desk.",
      "audio": "a1-10-04.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Отрицание"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There **isn't** a bank near here. / There **is no** bank near here.",
      "audio": "a1-10-05.mp3"
     },
     {
      "en": "There **aren't any** chairs in the room. / There **are no** chairs in the room.",
      "audio": "a1-10-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "*No* уже отрицание — второе не нужно: ❌ *There isn't no…*"
   },
   {
    "type": "h",
    "text": "Вопрос и ответ"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Is there** a pharmacy near here? — *Yes, there **is**. / No, there **isn't**.*",
      "audio": "a1-10-07.mp3"
     },
     {
      "en": "**Are there any** apples? — *Yes, there **are**. / No, there **aren't**.*",
      "audio": "a1-10-08.mp3"
     },
     {
      "en": "**How many** people **are there**?",
      "ru": "Сколько там людей?",
      "audio": "a1-10-09.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "«На столе книга»:",
    "options": [
     "On the table is a book",
     "There is a book on the table",
     "There are a book on the table"
    ],
    "answer": 1,
    "why": "Сначала что, потом где; книга одна — is."
   },
   {
    "type": "h",
    "text": "There is ≠ It is"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**There is**",
      "ru": "вводим новое: «есть такое». *There's a café near my house.*",
      "audio": "a1-10-10.mp3"
     },
     {
      "en": "**It is**",
      "ru": "описываем уже известное. *It's very cosy.*",
      "audio": "a1-10-11.mp3"
     },
     {
      "en": "*There's a new café on Main Street. **It's** really good.*",
      "audio": "a1-10-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "There is ≠ I have"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«В комнате есть стол» — у места: **There is** a table in the room.",
     "«У меня есть стол» — у человека: **I have** a table."
    ]
   },
   {
    "type": "h",
    "text": "Предлоги места"
   },
   {
    "type": "table",
    "head": [
     "Предлог",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "**in**",
      "в, внутри",
      "in the box, in the room, in London"
     ],
     [
      "**on**",
      "на поверхности",
      "on the table, on the wall, on the floor"
     ],
     [
      "**at**",
      "у, в точке, на месте",
      "at the bus stop, at the door, at home, at work"
     ],
     [
      "**under**",
      "под",
      "under the bed"
     ],
     [
      "**next to**",
      "рядом с, около",
      "next to the window"
     ],
     [
      "**near**",
      "недалеко",
      "near the station"
     ],
     [
      "**between**",
      "между",
      "between the bank and the café"
     ],
     [
      "**behind**",
      "за, позади",
      "behind the door"
     ],
     [
      "**in front of**",
      "перед",
      "in front of the house"
     ],
     [
      "**opposite**",
      "напротив",
      "opposite the park"
     ],
     [
      "**above / over**",
      "над",
      "above the sofa"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "*in* — объём (внутри), *on* — плоскость (на поверхности), *at* — точка на карте."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "The keys are **in** my bag. / **on** the table. / I'm **at** the station.",
      "audio": "a1-10-13.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Ключи лежат ___ столе:",
    "options": [
     "in",
     "on",
     "at"
    ],
    "answer": 1,
    "why": "На поверхности — on."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "In the room is a table",
      "good": "**There is a table in the room.**",
      "why": ""
     },
     {
      "bad": "There are a book",
      "good": "**There is a book.**",
      "why": ""
     },
     {
      "bad": "There is many people",
      "good": "**There are many people.**",
      "why": ""
     },
     {
      "bad": "Is there any apples?",
      "good": "**Are there any apples?**",
      "why": ""
     },
     {
      "bad": "There isn't no milk",
      "good": "**There isn't any milk / There is no milk.**",
      "why": ""
     },
     {
      "bad": "The cat is in the table",
      "good": "**The cat is on the table.**",
      "why": ""
     },
     {
      "bad": "I'm in the bus stop",
      "good": "**I'm at the bus stop.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-10-q01",
    "type": "fill",
    "tag": "there is/are",
    "options": [
     "is",
     "are",
     "be",
     "am"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "There ___ two cafés on this street.",
    "explain": "Two cafés — много, поэтому are."
   },
   {
    "id": "a1-10-q02",
    "type": "fill",
    "tag": "there is/are",
    "options": [
     "is",
     "are",
     "have",
     "has"
    ],
    "answer": 0,
    "prompt": "Вставь слово",
    "text": "There ___ some milk in the fridge.",
    "explain": "Milk — неисчисляемое."
   },
   {
    "id": "a1-10-q03",
    "type": "choice",
    "tag": "there is/are",
    "options": [
     "In my room is a big window",
     "There is a big window in my room",
     "My room has there a big window",
     "There are a big window in my room"
    ],
    "answer": 1,
    "prompt": "«В моей комнате есть большое окно».",
    "explain": "Сначала что (a big window), потом где (in my room)."
   },
   {
    "id": "a1-10-q04",
    "type": "choice",
    "tag": "there is/are",
    "options": [
     "Is there any apples?",
     "Are there any apples?",
     "There are any apples?",
     "Have there apples?"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вопрос.",
    "explain": "Apples — много: Are there any…?"
   },
   {
    "id": "a1-10-q05",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "in",
     "on",
     "at",
     "under of"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The keys are ___ the table.",
    "explain": "На поверхности."
   },
   {
    "id": "a1-10-q06",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "in",
     "on",
     "at",
     "between"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I'm waiting ___ the bus stop.",
    "explain": "Точка на карте."
   },
   {
    "id": "a1-10-q07",
    "type": "fix",
    "tag": "there is/are",
    "prompt": "Найди ошибку",
    "text": "There is many people in the park.",
    "note": "",
    "answer": 1,
    "fixed": "There are many people…",
    "explain": "People — много, поэтому are."
   },
   {
    "id": "a1-10-q08",
    "type": "build",
    "tag": "there is/are",
    "prompt": "Собери: «Рядом с моим домом есть аптека».",
    "tiles": [
     "there's",
     "a pharmacy",
     "next to",
     "my house",
     "it's",
     "have"
    ],
    "extra": 2,
    "answer": "There's a pharmacy next to my house.",
    "explain": "There's = there is; «рядом с» — next to."
   },
   {
    "id": "a1-10-q09",
    "type": "choice",
    "tag": "there is/are",
    "options": [
     "There's a new café. There's very cosy",
     "There's a new café. It's very cosy",
     "It's a new café. There's very cosy",
     "Is a new café. It's cosy"
    ],
    "answer": 1,
    "prompt": "«Там новое кафе. Оно очень уютное».",
    "explain": "Новое вводим через there's, известное описываем через it's."
   },
   {
    "id": "a1-10-q10",
    "type": "listen",
    "tag": "there is/are",
    "options": [
     "There are many chairs in the kitchen",
     "There aren't any chairs in the kitchen",
     "There isn't a chair in the kitchen",
     "Their chairs are in the kitchen"
    ],
    "answer": 1,
    "audio": "There aren't any chairs in the kitchen.",
    "prompt": "Что ты услышал?",
    "explain": "Aren't any — стульев нет совсем."
   },
   {
    "id": "a1-10-q11",
    "tag": "there is/are",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "There's a bank between the café and the park.",
    "options": [
     "There's a bank between the café and the park",
     "There's a bank behind the café and the park",
     "There are banks between the café and the park",
     "There was a bank between the café and the park"
    ],
    "answer": 0,
    "explain": "Between — между двумя местами."
   },
   {
    "id": "a1-10-q12",
    "tag": "there is/are",
    "type": "type",
    "prompt": "Переведи: «В холодильнике нет молока».",
    "answer": "There isn't any milk in the fridge.",
    "accept": [
     "There is no milk in the fridge."
    ],
    "explain": "Молоко неисчисляемое: isn't any или is no."
   },
   {
    "id": "a1-10-q13",
    "tag": "prepositions",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "The cat is ___ the bed. (под кроватью)",
    "options": [
     "under",
     "at",
     "between",
     "on"
    ],
    "answer": 0,
    "explain": "«Под» — under."
   },
   {
    "id": "a1-10-q14",
    "tag": "there is/are",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "There is many cars in the street.",
    "answer": 1,
    "fixed": "There are many cars in the street.",
    "explain": "Cars — много, поэтому are."
   }
  ],
  "summary": {
   "text": "**There is / there are** говорит, что что-то **где-то есть**: сначала «что», потом «где» (*There is a cat on the sofa*). **Is** — с одним и неисчисляемым, **are** — с множественным. Места: **in** — внутри, **on** — на поверхности, **at** — в точке.",
   "example": {
    "en": "There are two cafés on my street.",
    "ru": "На моей улице два кафе."
   }
  }
 },
 {
  "id": "a1-11",
  "level": "A1",
  "title": "Can / can't и повелительное наклонение",
  "goal": "Говорю, что умею, вежливо прошу и даю инструкции",
  "match": [
   "can",
   "модальный глагол can",
   "умею / могу",
   "повелительное наклонение",
   "imperative",
   "инструкции",
   "Can / can't и повелительное наклонение"
  ],
  "tags": [
   "can",
   "imperative"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Can — «могу, умею»"
   },
   {
    "type": "p",
    "text": "**Can** — особый глагол (модальный). Он не обозначает действие сам по себе, а показывает **отношение**: умею, могу, можно."
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "can",
       "глагол без to и без -s — для всех лиц"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "➕",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "I **can** swim.",
      "I **can't** (cannot) swim.",
      "**Can** you swim?"
     ],
     [
      "She **can** drive.",
      "She **can't** drive.",
      "**Can** she drive?"
     ],
     [
      "They **can** come.",
      "They **can't** come.",
      "**Can** they come?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Ответы: *Yes, I **can**. / No, I **can't**.*"
   },
   {
    "type": "p",
    "text": "Три вещи, которые с can **никогда** не происходят:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "Никакого **-s** у can: ❌ *she cans*.",
     "Никакого **-s** у глагола после него: ❌ *she can swims*.",
     "Никакого **to**: ❌ *I can to swim*."
    ]
   },
   {
    "type": "p",
    "text": "И помощник do/does ему не нужен — can сам строит вопрос и отрицание."
   },
   {
    "type": "h",
    "text": "Значения can"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Умение:** *I **can** play the guitar.* — *Я умею играть на гитаре.*",
     "**Возможность:** *You **can** buy tickets online.*",
     "**Разрешение:** ***Can** I sit here? — Sure!* / *You **can't** park here.*",
     "**Просьба:** ***Can** you help me, please?*"
    ]
   },
   {
    "type": "check",
    "prompt": "Выбери верное:",
    "options": [
     "She can swims",
     "She can swim",
     "She cans swim"
    ],
    "answer": 1,
    "why": "Can одинаков для всех лиц, глагол после него голый."
   },
   {
    "type": "h",
    "text": "Could — вежливее"
   },
   {
    "type": "p",
    "text": "В просьбах **could** звучит мягче и вежливее, чем can. Это лучший выбор с незнакомыми людьми:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "***Could** you help me, please?*",
      "ru": "Не могли бы вы мне помочь?",
      "audio": "a1-11-01.mp3"
     },
     {
      "en": "***Could** I have the bill, please?*",
      "audio": "a1-11-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Повелительное наклонение (imperative)"
   },
   {
    "type": "p",
    "text": "Инструкции, просьбы, указания, советы. Самая простая форма в английском: **глагол без подлежащего**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Turn** left.",
      "ru": "Поверни налево.",
      "audio": "a1-11-03.mp3"
     },
     {
      "en": "**Open** the window, please.",
      "audio": "a1-11-04.mp3"
     },
     {
      "en": "**Sit** down.",
      "audio": "a1-11-05.mp3"
     },
     {
      "en": "**Listen!**",
      "audio": "a1-11-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Никакого *you* в начале: ❌ *You turn right* звучит не как инструкция, а как утверждение «Ты поворачиваешь направо»."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Отрицание — только через Don't:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Don't** cross the street here.",
      "audio": "a1-11-07.mp3"
     },
     {
      "en": "**Don't** worry, everything is going to be OK.",
      "audio": "a1-11-08.mp3"
     },
     {
      "en": "**Don't** touch it!",
      "audio": "a1-11-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "❌ *Not cross* ❌ *Don't to go* ❌ *No touch*"
   },
   {
    "type": "p",
    "text": "**Let's** — «давай(те)»: ***Let's** go to the movies!* / ***Let's** start.* Отрицание: ***Let's not** argue.*"
   },
   {
    "type": "p",
    "text": "**Вежливость:** добавь **please** в начало или в конец. Тон очень важен: голое *Give me* звучит как приказ."
   },
   {
    "type": "check",
    "prompt": "Как сказать «Не трогай это!»?",
    "options": [
     "Not touch it!",
     "Don't touch it!",
     "No touch it!"
    ],
    "answer": 1,
    "why": "Отрицание повелительного — только Don't."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "She cans swim",
      "good": "**She can swim.**",
      "why": ""
     },
     {
      "bad": "I can to swim",
      "good": "**I can swim.**",
      "why": ""
     },
     {
      "bad": "Can she swims?",
      "good": "**Can she swim?**",
      "why": ""
     },
     {
      "bad": "Do you can help me?",
      "good": "**Can you help me?**",
      "why": ""
     },
     {
      "bad": "You turn right (инструкция)",
      "good": "**Turn right.**",
      "why": ""
     },
     {
      "bad": "Not cross the street",
      "good": "**Don't cross the street.**",
      "why": ""
     },
     {
      "bad": "Don't to go there",
      "good": "**Don't go there.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-11-q01",
    "type": "choice",
    "tag": "can",
    "options": [
     "She cans speak French",
     "She can speaks French",
     "She can speak French",
     "She can to speak French"
    ],
    "answer": 2,
    "prompt": "Выбери правильное предложение.",
    "explain": "После can — голый глагол: без -s и без to."
   },
   {
    "id": "a1-11-q02",
    "type": "choice",
    "tag": "can",
    "options": [
     "Help me",
     "You help me",
     "Could you help me, please?",
     "Do you can help me?"
    ],
    "answer": 2,
    "prompt": "Самая вежливая просьба к незнакомцу:",
    "explain": "Could + please — самая мягкая просьба."
   },
   {
    "id": "a1-11-q03",
    "type": "fill",
    "tag": "can",
    "options": [
     "Do",
     "Can",
     "Am",
     "Does"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ I sit here? — Sure!",
    "explain": "Разрешение."
   },
   {
    "id": "a1-11-q04",
    "type": "choice",
    "tag": "imperative",
    "options": [
     "Not cross the street here",
     "No cross the street here",
     "Don't cross the street here",
     "Don't to cross the street here"
    ],
    "answer": 2,
    "prompt": "Как сказать «Не переходи улицу здесь»?",
    "explain": "Отрицание повелительного — только Don't + глагол."
   },
   {
    "id": "a1-11-q05",
    "type": "fill",
    "tag": "can",
    "options": [
     "don't can",
     "can't",
     "not can",
     "can not to"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'm sorry, I ___ come tomorrow.",
    "explain": "Отрицание — can't, без do."
   },
   {
    "id": "a1-11-q06",
    "type": "fix",
    "tag": "can",
    "prompt": "Найди ошибку",
    "text": "Can you to help me?",
    "note": "",
    "answer": 2,
    "fixed": "Can you help me?",
    "explain": "После can глагол идёт без to."
   },
   {
    "id": "a1-11-q07",
    "type": "fix",
    "tag": "imperative",
    "prompt": "Найди ошибку",
    "text": "You turn left at the bank.",
    "note": "(как инструкция)",
    "answer": 0,
    "fixed": "Turn left at the bank.",
    "explain": "Инструкция — глагол без подлежащего."
   },
   {
    "id": "a1-11-q08",
    "type": "build",
    "tag": "imperative",
    "prompt": "Собери: «Давай пойдём в кино!»",
    "tiles": [
     "let's",
     "go",
     "to the cinema",
     "we",
     "to go"
    ],
    "extra": 2,
    "answer": "Let's go to the cinema!",
    "explain": "Let's + голый глагол."
   },
   {
    "id": "a1-11-q09",
    "type": "choice",
    "tag": "can",
    "options": [
     "Yes, he does",
     "Yes, he is",
     "Yes, he can",
     "Yes, he cans"
    ],
    "answer": 2,
    "prompt": "Короткий ответ на «Can he drive?»",
    "explain": "Отвечаем тем же глаголом: Yes, he can."
   },
   {
    "id": "a1-11-q10",
    "type": "type",
    "tag": "imperative",
    "prompt": "Переведи: «Не волнуйся!»",
    "answer": "Don't worry!",
    "accept": [],
    "explain": "Запрет или совет — Don't + глагол."
   },
   {
    "id": "a1-11-q11",
    "tag": "can",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Could you open the window, please?",
    "options": [
     "Could you open the window, please?",
     "Can you open the window, please?",
     "Could you close the window, please?",
     "Would you open the window, please?"
    ],
    "answer": 0,
    "explain": "Could you… please — вежливая просьба."
   },
   {
    "id": "a1-11-q12",
    "tag": "can",
    "type": "type",
    "prompt": "Переведи: «Я не умею плавать».",
    "answer": "I can't swim.",
    "accept": [
     "I cannot swim."
    ],
    "explain": "Отрицание — can't + голый глагол."
   },
   {
    "id": "a1-11-q13",
    "tag": "imperative",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "___ cross the street here, it's dangerous!",
    "options": [
     "Don't",
     "Not",
     "No",
     "Doesn't"
    ],
    "answer": 0,
    "explain": "Запрет — Don't + глагол."
   },
   {
    "id": "a1-11-q14",
    "tag": "can",
    "type": "choice",
    "prompt": "Выбери правильный вопрос.",
    "options": [
     "Do you can drive?",
     "Can you drive?",
     "Can you to drive?",
     "Are you can drive?"
    ],
    "answer": 1,
    "explain": "Can сам строит вопрос, do не нужен."
   }
  ],
  "summary": {
   "text": "**Can + голый глагол** для всех лиц: *she can swim, can you help?, I can't come* — без -s, без to и без do. Повелительное наклонение — просто глагол (*Turn left*), отрицание — **Don't + глагол**, вежливость — **Could you…, please?**",
   "example": {
    "en": "Could you help me, please? Don't worry, I can wait.",
    "ru": "Не могли бы вы мне помочь? Не волнуйтесь, я могу подождать."
   }
  }
 },
 {
  "id": "a1-12",
  "level": "A1",
  "title": "Исчисляемые и неисчисляемые, some / any / no, much / many / a lot of",
  "goal": "Считаю порции и выбираю some / any и much / many / a lot of",
  "match": [
   "исчисляемые и неисчисляемые",
   "countable uncountable",
   "some/any",
   "much/many",
   "a lot of",
   "количество",
   "quantity",
   "Исчисляемые и неисчисляемые, some / any / no, much / many / a lot of"
  ],
  "tags": [
   "countable nouns",
   "some/any",
   "much/many"
  ],
  "theory": [
   {
    "type": "p",
    "text": "Тема плотная: такой грамматики в русском нет, поэтому она кажется сложной. Но она **очень логичная**, если разжевать её по шагам."
   },
   {
    "type": "h",
    "text": "Countable и uncountable"
   },
   {
    "type": "p",
    "text": "**Countable** (to count — считать) — исчисляемые. То, что можно взять и посчитать по отдельности: одна кружка, две кружки, три яблока."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "можно поставить число: *one apple, two apples, three apples*;",
     "есть **две формы**: единственное (*an apple*) и множественное (*apples*);",
     "в единственном числе **не может быть «голым»**: *I've got **an** apple* (❌ *I've got apple*)."
    ]
   },
   {
    "type": "p",
    "text": "**Uncountable** (un- — отрицание) — неисчисляемые. **Субстанции**, которые нельзя посчитать «по штуке»:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "жидкости: *water, milk, juice, coffee, tea*;",
     "массы и крупы: *rice, sugar, salt, flour, bread*;",
     "абстракции: *money, information, advice, news, time, love, music, homework, furniture*."
    ]
   },
   {
    "type": "p",
    "text": "Представь молоко: эту «белую жижу» нельзя зачерпнуть и сказать «одно молоко, два молока». Или рис: никто не считает «одна рисинка, две рисинки»."
   },
   {
    "type": "p",
    "text": "Правила для uncountable:"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Нет множественного числа:** ❌ *waters, rices, informations, advices*.",
     "**Нет a/an:** ❌ *a water, an information*.",
     "**Глагол — в единственном числе:** *Water **is** good. Money **is** important. The news **is** bad.*"
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Money** в русском — «деньги» (множественное), а в английском — **единственное**: *Money **is** energy.* Посчитать можно купюры (*bills, notes*) и монеты, а сами деньги — нет."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Homework** — «домашка»: в ней может быть 9 заданий (*tasks*), но сама домашка одна, неисчисляемая."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**Bread** — хлеб как субстанция неисчисляемый. Считаем буханками и кусками: *a loaf of bread, two slices of bread*."
   },
   {
    "type": "h",
    "text": "Порции и контейнеры"
   },
   {
    "type": "p",
    "text": "Неисчисляемое нельзя посчитать само по себе, зато можно посчитать **ёмкости и порции**:"
   },
   {
    "type": "table",
    "head": [
     "Порция",
     "Пример",
     "Перевод"
    ],
    "rows": [
     [
      "a **bottle** of",
      "a bottle of water",
      "бутылка воды"
     ],
     [
      "a **glass** of",
      "a glass of milk",
      "стакан (стеклянный) молока"
     ],
     [
      "a **cup** of",
      "a cup of coffee / tea",
      "чашка (с ручкой) кофе"
     ],
     [
      "a **carton** of",
      "a carton of juice",
      "пакет сока"
     ],
     [
      "a **loaf** of",
      "a loaf of bread",
      "буханка хлеба"
     ],
     [
      "a **slice** of",
      "a slice of cake / cheese / bread",
      "ломтик, тонкий кусочек"
     ],
     [
      "a **piece** of",
      "a piece of cheese / cake / advice",
      "кусок (любой формы), штука"
     ],
     [
      "a **bowl** of",
      "a bowl of rice / soup",
      "глубокая тарелка, миска"
     ],
     [
      "a **tub** of",
      "a tub of yogurt",
      "баночка йогурта"
     ],
     [
      "a **kilo** of",
      "a kilo of apples",
      "килограмм"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Запоминай их **связками**: *a bottle of water, a cup of coffee*. Не говорят *a glass of coffee* или *a can of water*."
   },
   {
    "type": "p",
    "text": "**How much / how many с порциями.** Сама вода — неисчисляемая: *How **much** water do we need?* А бутылки — исчисляемые: *How **many** bottles of water do we need?*"
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "В кафе в живой речи можно услышать *Two waters, please* (две воды на двоих). Это разговорное упрощение. На нашем этапе надёжнее говорить *two bottles / glasses of water* или *Can we have some water, please?*"
   },
   {
    "type": "h",
    "text": "Some и any — полная система"
   },
   {
    "type": "p",
    "text": "В русском мы просто говорим «У меня есть яблоки», «У нас нет молока». В английском перед существительным часто нужно маленькое слово, которое передаёт смысл количества."
   },
   {
    "type": "table",
    "head": [
     "Ситуация",
     "Слово",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "➕ Утверждение",
      "**some**",
      "I've got **some** apples. There is **some** milk.",
      "Есть **какое-то** количество (точное не важно)"
     ],
     [
      "➖ Отрицание",
      "**any**",
      "We haven't got **any** apples. There isn't **any** milk.",
      "Количество = **ноль**, совсем нет"
     ],
     [
      "❓ Нейтральный вопрос",
      "**any**",
      "Are there **any** apples? Is there **any** milk?",
      "Проверяем **наличие**: есть или нет?"
     ],
     [
      "⭐ Предложение / просьба",
      "**some**",
      "Would you like **some** strawberries? Can I have **some** water?",
      "Предлагаем или просим"
     ],
     [
      "⭐ «Какой-то, некий»",
      "**some**",
      "**Some** guy called you.",
      "Неизвестно кто, неважно кто"
     ],
     [
      "⭐ «Любой»",
      "**any**",
      "Choose **any** seat.",
      "Выбор не ограничен"
     ]
    ]
   },
   {
    "type": "p",
    "text": "**Почему в вопросе-просьбе some?** Обычный вопрос с any **проверяет наличие**: «У нас вообще есть яблоки? Мне печь шарлотку». А в *Would you like some cake?* никто не проверяет, есть ли торт: его **предлагают**. В *Can I have some water?* — **просят** и ожидают получить. Поэтому some: количество **есть или ожидается**."
   },
   {
    "type": "p",
    "text": "Итог:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**some**",
      "ru": "количество **существует** или **ожидается**;",
      "audio": "a1-12-01.mp3"
     },
     {
      "en": "**any**",
      "ru": "количество **неизвестно** (вопрос), **равно нулю** (отрицание) или **не ограничено** («любой»).",
      "audio": "a1-12-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Как отвечать на вопросы с any"
   },
   {
    "type": "p",
    "text": "Положительный ответ меняет **any → some** (ведь количество есть):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "Do you have **any** apples? — *Yes, I do. / Yes, I have **some**.* — *No, I don't. / No, I don't have **any**.*",
      "audio": "a1-12-03.mp3"
     },
     {
      "en": "Have you got **any** coffee? — *Yes, I have. / No, I haven't.* (❌ *Yes, I have got*)",
      "audio": "a1-12-04.mp3"
     },
     {
      "en": "Is there **any** milk? — *Yes, there is (some). / No, there isn't (any).*",
      "audio": "a1-12-05.mp3"
     },
     {
      "en": "Are there **any** eggs? — *Yes, there are (some). / No, there aren't (any).*",
      "audio": "a1-12-06.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Live English: *Well, give me **some**!* — «Ну давай, накладывай!». Голое *Give me* звучит грубо, как приказ."
   },
   {
    "type": "check",
    "prompt": "Как сказать «бутылка воды»?",
    "options": [
     "a water",
     "a bottle of water",
     "a bottle water"
    ],
    "answer": 1,
    "why": "Неисчисляемое считаем порциями: a bottle of."
   },
   {
    "type": "h",
    "text": "Когда some и any НЕ нужны"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Категория вообще:** *I like apples.* (люблю яблоки как продукт) *I don't eat meat.* (я вегетарианец)",
     "**Привычка, факт о себе:** *I drink coffee every day.*"
    ]
   },
   {
    "type": "p",
    "text": "Сравни:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I like apples* (вообще) ↔ *I've got **some** apples* (есть какое-то количество).",
      "audio": "a1-12-07.mp3"
     },
     {
      "en": "*I don't eat meat* (не ем мясо как категорию) ↔ *I haven't got **any** meat* (дома нет мяса",
      "ru": "котлет не будет).",
      "audio": "a1-12-08.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тонкость в оттенках:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I bought apples.* — акцент на **что** купил (перечисляю покупки). *I bought **some** apples.*",
      "ru": "акцент на **количестве**.",
      "audio": "a1-12-09.mp3"
     },
     {
      "en": "*I don't have friends.* — состояние души, «и ладно, одинокий волк». *I don't have **any** friends.*",
      "ru": "подчёркнуто **ни одного**, часто грустно и временно (только переехал).",
      "audio": "a1-12-10.mp3"
     },
     {
      "en": "*I don't have time for this!* — «отстань». *I don't have **any** time.*",
      "ru": "вообще ни на что нет времени.",
      "audio": "a1-12-11.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "No = not any"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "There isn't **any** milk. = There is **no** milk.",
      "audio": "a1-12-12.mp3"
     },
     {
      "en": "I don't have **any** friends. = I have **no** friends.",
      "audio": "a1-12-13.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "С **no** звучит категоричнее и эмоциональнее. И главное: **двойного отрицания нет** — после *no* глагол утвердительный: ❌ *I don't have no friends.*"
   },
   {
    "type": "h",
    "text": "Much, many, a lot of"
   },
   {
    "type": "p",
    "text": "Все три переводятся «много», но дружат с разными существительными:"
   },
   {
    "type": "table",
    "head": [
     "",
     "Countable",
     "Uncountable"
    ],
    "rows": [
     [
      "**many**",
      "✅ many friends, many apples",
      "❌"
     ],
     [
      "**much**",
      "❌",
      "✅ much coffee, much time"
     ],
     [
      "**a lot of**",
      "✅ a lot of friends",
      "✅ a lot of coffee"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Помнишь *How much?* из поездок? Это *how much **money*** — деньги неисчисляемые, поэтому **much**."
   },
   {
    "type": "p",
    "text": "Как это работает в живой речи:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "**В утверждениях** почти всегда **a lot of**: *I drink **a lot of** coffee. She has **a lot of** friends.* (*I drink much coffee* звучит неестественно; *I have many friends* грамматически верно, но формальнее.)",
     "**В отрицаниях и вопросах** many / much — норма: *I don't have **many** friends. He doesn't have **much** time. How **many** eggs do we need?*"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Not much** — «да ничего особенного»: *What's new? — **Not much**.*",
      "audio": "a1-12-14.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Чит-код: **a lot of** подходит везде, и ошибиться с ним невозможно."
   },
   {
    "type": "h",
    "text": "Шкала количества"
   },
   {
    "type": "table",
    "head": [
     "Количество",
     "Countable",
     "Uncountable"
    ],
    "rows": [
     [
      "Ноль",
      "There aren't **any** apples. / There are **no** apples.",
      "There isn't **any** milk. / There is **no** milk."
     ],
     [
      "Мало",
      "There aren't **many** apples.",
      "There isn't **much** milk."
     ],
     [
      "Какое-то",
      "There are **some** apples.",
      "There is **some** milk."
     ],
     [
      "Много",
      "There are **a lot of** apples.",
      "There is **a lot of** milk."
     ]
    ]
   },
   {
    "type": "p",
    "text": "*Honey, there isn't **much** milk — I can't make porridge.* — *Милый, молока совсем немного, кашу не сварю.*"
   },
   {
    "type": "h",
    "text": "Бонус-идиомы"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**It's a piece of cake!** — «Проще простого!» *Can you bake a birthday cake? — Oh, it's a piece of cake.*",
      "audio": "a1-12-15.mp3"
     },
     {
      "en": "⚠️ **To cut the cheese**",
      "ru": "сленг: «испортить воздух». Поэтому, предлагая порезать сыр в гостях, лучше скажи *I can slice the cheese* 😄",
      "audio": "a1-12-16.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "How ___ money do you have?",
    "options": [
     "many",
     "much",
     "a lot"
    ],
    "answer": 1,
    "why": "Money неисчисляемое — much."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "two waters (в обычной речи)",
      "good": "**two bottles of water.**",
      "why": ""
     },
     {
      "bad": "an information",
      "good": "**some information / a piece of information.**",
      "why": ""
     },
     {
      "bad": "informations, advices",
      "good": "**information, advice.**",
      "why": ""
     },
     {
      "bad": "The money are on the table",
      "good": "**The money is on the table.**",
      "why": ""
     },
     {
      "bad": "I drink much coffee",
      "good": "**I drink a lot of coffee.**",
      "why": ""
     },
     {
      "bad": "How many water?",
      "good": "**How much water?**",
      "why": ""
     },
     {
      "bad": "I don't have no time",
      "good": "**I don't have any time / I have no time.**",
      "why": ""
     },
     {
      "bad": "Would you like any tea? (предложение)",
      "good": "**Would you like some tea?**",
      "why": ""
     },
     {
      "bad": "Hey, I got you lucky charms",
      "good": "**I got you some Lucky Charms**",
      "why": "какое-то количество."
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-12-q01",
    "type": "choice",
    "tag": "countable nouns",
    "options": [
     "apple",
     "bottle",
     "information",
     "egg"
    ],
    "answer": 2,
    "prompt": "Какое слово неисчисляемое?",
    "explain": "Информацию не посчитать по штуке — она неисчисляемая."
   },
   {
    "id": "a1-12-q02",
    "type": "fill",
    "tag": "some/any",
    "options": [
     "some",
     "any",
     "many",
     "a"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We haven't got ___ milk.",
    "explain": "Отрицание — совсем нет."
   },
   {
    "id": "a1-12-q03",
    "type": "fill",
    "tag": "some/any",
    "options": [
     "any",
     "some",
     "many",
     "a"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Would you like ___ coffee?",
    "explain": "Предложение — some."
   },
   {
    "id": "a1-12-q04",
    "type": "choice",
    "tag": "some/any",
    "options": [
     "Несколько парней",
     "Какой-то парень",
     "Любой парень",
     "Никто"
    ],
    "answer": 1,
    "prompt": "Что значит «some» в «Some guy called you»?",
    "explain": "Some с единственным числом — «какой-то, некий»."
   },
   {
    "id": "a1-12-q05",
    "type": "fill",
    "tag": "much/many",
    "options": [
     "much",
     "many",
     "a lot of",
     "any"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I drink ___ coffee every day.",
    "explain": "В утверждении естественнее a lot of."
   },
   {
    "id": "a1-12-q06",
    "type": "fill",
    "tag": "much/many",
    "options": [
     "much",
     "many",
     "lot",
     "some"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "How ___ bottles of water do we need?",
    "explain": "Бутылки исчисляемые."
   },
   {
    "id": "a1-12-q07",
    "type": "fix",
    "tag": "countable nouns",
    "prompt": "Найди ошибку",
    "text": "The money are on the table.",
    "note": "",
    "answer": 2,
    "fixed": "The money is on the table.",
    "explain": "Money в английском — единственное число: is."
   },
   {
    "id": "a1-12-q08",
    "type": "choice",
    "tag": "some/any",
    "options": [
     "Would you like any strawberries?",
     "Would you like some strawberries?",
     "Do you like strawberries?",
     "Would you like many strawberries?"
    ],
    "answer": 1,
    "prompt": "«Не хотите клубники?»",
    "explain": "Предлагаем — значит some."
   },
   {
    "id": "a1-12-q09",
    "type": "build",
    "tag": "some/any",
    "prompt": "Собери: «Здесь нет молока» (с no).",
    "tiles": [
     "there",
     "is",
     "no",
     "milk",
     "isn't",
     "any"
    ],
    "extra": 2,
    "answer": "There is no milk.",
    "explain": "No уже отрицание: is no milk, без isn't."
   },
   {
    "id": "a1-12-q10",
    "type": "type",
    "tag": "some/any",
    "prompt": "Ответь полностью и положительно: «Do you have any apples?»",
    "answer": "Yes, I have some apples.",
    "accept": [
     "Yes, I have some"
    ],
    "explain": "Any в ответе меняется на some."
   },
   {
    "id": "a1-12-q11",
    "tag": "some/any",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Can I have some water, please?",
    "options": [
     "Can I have some water, please?",
     "Can I have any water, please?",
     "Can I have a water, please?",
     "Could I have some waters, please?"
    ],
    "answer": 0,
    "explain": "Просим — some, и water без a."
   },
   {
    "id": "a1-12-q12",
    "tag": "some/any",
    "type": "type",
    "prompt": "Переведи: «У меня нет времени» (с any).",
    "answer": "I don't have any time.",
    "accept": [
     "I haven't got any time."
    ],
    "explain": "Отрицание — any, второе отрицание не нужно."
   },
   {
    "id": "a1-12-q13",
    "tag": "much/many",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "There are ___ eggs in the fridge.",
    "options": [
     "a lot of",
     "much",
     "a",
     "any"
    ],
    "answer": 0,
    "explain": "«Много» в утверждении — a lot of; eggs исчисляемые."
   },
   {
    "id": "a1-12-q14",
    "tag": "countable nouns",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "She gave me an advice.",
    "answer": 3,
    "fixed": "She gave me some advice.",
    "explain": "Advice неисчисляемое: без an, лучше some."
   }
  ],
  "summary": {
   "text": "Неисчисляемое (*water, money, information*) не бывает во множественном числе и без a/an, считаем его порциями (*a bottle of water*). **Some** — когда что-то есть, предлагаем или просим; **any** — в отрицаниях, вопросах о наличии и в значении «любой». **Many** — с исчисляемым, **much** — с неисчисляемым, **a lot of** — со всеми.",
   "example": {
    "en": "There isn't any milk, but there are a lot of eggs. Would you like some?",
    "ru": "Молока нет, зато яиц много. Хочешь?"
   }
  }
 },
 {
  "id": "a1-13",
  "level": "A1",
  "title": "Английский в жизни: кафе, магазин, дорога",
  "goal": "Заказываю в кафе, покупаю одежду и спрашиваю дорогу",
  "match": [
   "в кафе",
   "заказ еды",
   "шопинг",
   "в магазине",
   "спросить дорогу",
   "directions",
   "real-life English",
   "путешествия",
   "Английский в жизни: кафе, магазин, дорога"
  ],
  "tags": [
   "real-life phrases",
   "imperative"
  ],
  "theory": [
   {
    "type": "p",
    "text": "Представь: ты в незнакомом городе, на телефоне 2% (*my phone is dying* — по-английски телефон «умирает», то есть садится). Нужно заказать кофе, купить футболку взамен заляпанной и найти вокзал. Этот урок — набор живых фраз, которые реально спасают за границей и постоянно звучат в сериалах."
   },
   {
    "type": "h",
    "text": "Культура вежливости"
   },
   {
    "type": "p",
    "text": "В Америке и Британии вежливость — часть культурного кода. Там постоянно извиняются (*sorry, sorry, really sorry*) и говорят *please* после каждой просьбы. В русской культуре лишние извинения иногда считают слабостью, там — это норма. Лучше быть «слишком вежливым», чем грубым."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Универсальная формула вежливой просьбы:"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "Excuse me",
       "просьба",
       "please"
      ]
     }
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Excuse me, could you help me, please?*",
      "audio": "a1-13-01.mp3"
     },
     {
      "en": "*Excuse me, how do I get to the train station?*",
      "audio": "a1-13-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Excuse me или Sorry?"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Excuse me**",
      "ru": "привлечь внимание, начать разговор с незнакомцем, пройти мимо. Если вы уже разговариваете, *excuse me* не нужно.",
      "audio": "a1-13-03.mp3"
     },
     {
      "en": "**Sorry**",
      "ru": "извиниться (*Sorry, I'm late. Sorry, I gave you the wrong card*) или переспросить (*Sorry? Sorry, I didn't catch that*).",
      "audio": "a1-13-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Could > can.** В любых просьбах *could* звучит мягче: *Could you…? Could I have…?* Сомневаешься — бери *could* и добавляй *please*."
   },
   {
    "type": "h",
    "text": "☕ В кафе"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Тебя спросят:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Hi! What can I get you?*",
      "ru": "Что вам принести?",
      "audio": "a1-13-05.mp3"
     },
     {
      "en": "*What would you like?*",
      "audio": "a1-13-06.mp3"
     },
     {
      "en": "*For here or to go?*",
      "ru": "Здесь или с собой?",
      "audio": "a1-13-07.mp3"
     },
     {
      "en": "*Would you like anything else?*",
      "ru": "Что-нибудь ещё?",
      "audio": "a1-13-08.mp3"
     },
     {
      "en": "*What size?* — *Small, medium or large?*",
      "audio": "a1-13-09.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Как заказать** (все варианты правильные, от нейтрального к живому):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Can I get a latte, please?*",
      "ru": "самый частый в Америке.",
      "audio": "a1-13-10.mp3"
     },
     {
      "en": "*Could I have a latte, please?*",
      "ru": "вежливо.",
      "audio": "a1-13-11.mp3"
     },
     {
      "en": "*I'd like a latte, please.* (= *I would like*)",
      "ru": "вежливо, чуть формальнее.",
      "audio": "a1-13-12.mp3"
     },
     {
      "en": "*I'll have the chicken salad, please.*",
      "ru": "«я возьму» (решение в момент, урок 16). Запомни целым блоком.",
      "audio": "a1-13-13.mp3"
     },
     {
      "en": "*I'll go with the chicken sandwich.*",
      "ru": "живое «я, пожалуй, возьму».",
      "audio": "a1-13-14.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "❌ *I have the salad* — это «у меня есть салат» или «я ем салат обычно», а не заказ. Только **I'll have**."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Как уточнить заказ:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**with**",
      "ru": "с: *with extra cheese, with oat milk*",
      "audio": "a1-13-15.mp3"
     },
     {
      "en": "**without / no**",
      "ru": "без: *without sugar, no ice*",
      "audio": "a1-13-16.mp3"
     },
     {
      "en": "*with oat milk and no sugar, please*",
      "audio": "a1-13-17.mp3"
     },
     {
      "en": "**Hold the onions**",
      "ru": "«без лука» (буквально «придержите лук»). *I'll have the burger, but hold the onions, please.*",
      "audio": "a1-13-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Как закончить:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*That's all, thanks.*",
      "ru": "Это всё, спасибо.",
      "audio": "a1-13-19.mp3"
     },
     {
      "en": "*For here, please. / To go, please.*",
      "audio": "a1-13-20.mp3"
     },
     {
      "en": "*Can I have the bill, please?* (брит.) / *Can I get the check, please?*",
      "note": "амер.",
      "audio": "a1-13-21.mp3"
     },
     {
      "en": "*Can I pay by card?* / *I'll pay in cash.*",
      "audio": "a1-13-22.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Мини-диалог:"
   },
   {
    "type": "examples",
    "dialog": true,
    "items": [
     {
      "en": "*Hi! What can I get you?*",
      "audio": "a1-13-23.mp3"
     },
     {
      "en": "*Hi! Can I get a medium latte with oat milk, please?*",
      "audio": "a1-13-24.mp3"
     },
     {
      "en": "*Sure. For here or to go?*",
      "audio": "a1-13-25.mp3"
     },
     {
      "en": "*To go, please.*",
      "audio": "a1-13-26.mp3"
     },
     {
      "en": "*Anything else?*",
      "audio": "a1-13-27.mp3"
     },
     {
      "en": "*That's all, thanks.*",
      "audio": "a1-13-28.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "Как попросить примерить вещь?",
    "options": [
     "Can I try on it?",
     "Can I try it on?",
     "Can I try it in?"
    ],
    "answer": 1,
    "why": "Местоимение встаёт между частями: try it on."
   },
   {
    "type": "h",
    "text": "🛍 В магазине"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Попросить помощь и найти вещь:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Excuse me, could you help me, please?*",
      "audio": "a1-13-29.mp3"
     },
     {
      "en": "*I'm looking for a black T-shirt.* — Я ищу… (*look for*",
      "ru": "искать)",
      "audio": "a1-13-30.mp3"
     },
     {
      "en": "*I'm just looking, thanks.*",
      "ru": "Я просто смотрю (когда подходит продавец).",
      "audio": "a1-13-31.mp3"
     },
     {
      "en": "*Do you sell jackets?* / *Do you have any jackets?*",
      "note": "вопрос о наличии → any, урок 12",
      "audio": "a1-13-32.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Цвет и размер:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Do you have this jacket in black?* — в чёрном цвете (цвет",
      "ru": "через **in**)",
      "audio": "a1-13-33.mp3"
     },
     {
      "en": "*Do you have it in a medium?* / *in size M?*",
      "ru": "в размере M",
      "audio": "a1-13-34.mp3"
     },
     {
      "en": "*Do you have a larger / smaller size?*",
      "audio": "a1-13-35.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Цена — два правильных способа, не смешивай их:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*How much **is** this T-shirt?* / *How much is it?*",
      "good": true,
      "audio": "a1-13-36.mp3"
     },
     {
      "en": "*How much **for** this T-shirt?*",
      "note": "разговорно",
      "good": true,
      "audio": "a1-13-37.mp3"
     },
     {
      "en": "*How much does it cost?*",
      "good": true,
      "audio": "a1-13-38.mp3"
     },
     {
      "en": "*How much is for this T-shirt?*",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Примерка:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Can I try this on?* — Можно примерить? (*try on* — примерять, *take off*",
      "ru": "снимать)",
      "audio": "a1-13-39.mp3"
     },
     {
      "en": "*Where are the fitting rooms?*",
      "ru": "Где примерочные?",
      "audio": "a1-13-40.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Местоимение встаёт **между** частями: *try **it** on, take **it** off* (❌ *try on it*)."
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*It fits perfectly!* — Сидит идеально. *It doesn't fit.*",
      "ru": "Не подходит по размеру.",
      "audio": "a1-13-41.mp3"
     },
     {
      "en": "*It's too big / too small / too tight.*",
      "ru": "Слишком большое / маленькое / тесное.",
      "audio": "a1-13-42.mp3"
     },
     {
      "en": "*I'll take it / them.*",
      "ru": "Беру!",
      "audio": "a1-13-43.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Оплата:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*How would you like to pay?*",
      "audio": "a1-13-44.mp3"
     },
     {
      "en": "*By card, please.* / *I'll pay in cash.*",
      "audio": "a1-13-45.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Бонус: *I have nothing to wear!* = *I don't have anything to wear!* — «Мне нечего надеть!»"
   },
   {
    "type": "h",
    "text": "🗺 Как спросить дорогу"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Вопросы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Excuse me, how do I get to the train station?*",
      "ru": "Как добраться до…?",
      "audio": "a1-13-46.mp3"
     },
     {
      "en": "*Where is the nearest pharmacy?*",
      "ru": "Где ближайшая аптека?",
      "audio": "a1-13-47.mp3"
     },
     {
      "en": "*Is there a subway station near here?*",
      "ru": "Есть поблизости метро? (*there is*, урок 10)",
      "audio": "a1-13-48.mp3"
     },
     {
      "en": "*Which way is the city center?*",
      "ru": "В какую сторону центр?",
      "audio": "a1-13-49.mp3"
     },
     {
      "en": "*Is it far from here?* / *Is it near here?*",
      "audio": "a1-13-50.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Ответы — повелительное наклонение** (урок 11): глагол без подлежащего."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Go straight.*",
      "ru": "Идите прямо.",
      "audio": "a1-13-51.mp3"
     },
     {
      "en": "*Turn left / right.*",
      "ru": "Поверните налево/направо.",
      "audio": "a1-13-52.mp3"
     },
     {
      "en": "*Cross the street.*",
      "ru": "Перейдите улицу.",
      "audio": "a1-13-53.mp3"
     },
     {
      "en": "*Go past the bank.*",
      "ru": "Пройдите мимо банка.",
      "audio": "a1-13-54.mp3"
     },
     {
      "en": "*It's on your left / right.*",
      "ru": "Будет слева/справа.",
      "audio": "a1-13-55.mp3"
     },
     {
      "en": "*It's next to / opposite / between…*",
      "audio": "a1-13-56.mp3"
     },
     {
      "en": "*Don't cross here, the traffic is crazy.*",
      "ru": "отрицание через **Don't**.",
      "audio": "a1-13-57.mp3"
     }
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Улицы и предлоги:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Названия улиц **без артиклей**: *Peach Road, Main Street.*",
     "Идти **по** улице, на которой ты уже стоишь: *go straight **on** Peach Road*.",
     "Повернуть **на перекрёстке** с другой улицей: *turn right **at** Purple Road* — **at** = точка поворота."
    ]
   },
   {
    "type": "p",
    "text": "*Go straight on Peach Road. Turn right at Purple Road. Go straight and cross Orange Road. Sakura Park will be on your left.*"
   },
   {
    "type": "h",
    "text": "🔁 Когда не понял — переспроси"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Sorry, I didn't catch that.*",
      "ru": "Извините, я не расслышал(а).",
      "audio": "a1-13-58.mp3"
     },
     {
      "en": "*Could you repeat that, please?*",
      "audio": "a1-13-59.mp3"
     },
     {
      "en": "*Could you say that again, please?*",
      "audio": "a1-13-60.mp3"
     },
     {
      "en": "*Could you say that again **more slowly**, please?* / *Could you speak a little more slowly?*",
      "audio": "a1-13-61.mp3"
     },
     {
      "en": "*Sorry, did you say left or right? / fifteen or fifty?*",
      "ru": "уточнить.",
      "audio": "a1-13-62.mp3"
     },
     {
      "en": "*Could you show me on the map, please?*",
      "ru": "на карте: **on** the map.",
      "audio": "a1-13-63.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Коротко в живой речи: *Sorry?* (с вопросительной интонацией) или *What did you say?*. Разговорное *Come again?* — только с друзьями."
    ]
   },
   {
    "type": "check",
    "prompt": "Как переспросить, если не расслышал?",
    "options": [
     "Sorry, I didn't catch that",
     "Say again slow",
     "Repeat!"
    ],
    "answer": 0,
    "why": "Вежливо и естественно — Sorry, I didn't catch that."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I have the salad (заказ)",
      "good": "**I'll have the salad.**",
      "why": ""
     },
     {
      "bad": "How much is for this T-shirt?",
      "good": "**How much is this T-shirt? / How much for this T-shirt?**",
      "why": ""
     },
     {
      "bad": "Can I try this in?",
      "good": "**Can I try this on?**",
      "why": ""
     },
     {
      "bad": "Can I try on it?",
      "good": "**Can I try it on?**",
      "why": ""
     },
     {
      "bad": "You turning right",
      "good": "**Turn right.**",
      "why": ""
     },
     {
      "bad": "Not cross here",
      "good": "**Don't cross here.**",
      "why": ""
     },
     {
      "bad": "Turn right on the Purple Road",
      "good": "**Turn right at Purple Road.**",
      "why": ""
     },
     {
      "bad": "Say again slow",
      "good": "**Could you say that again more slowly, please?**",
      "why": ""
     },
     {
      "bad": "Do you have some jackets? (вопрос о наличии)",
      "good": "**Do you have any jackets?**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-13-q01",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "Sorry, where is the station?",
     "Excuse me, where is the station?",
     "Hey you, where is station?",
     "Please, where station?"
    ],
    "answer": 1,
    "prompt": "Как обратиться к незнакомцу на улице?",
    "explain": "Excuse me — привлечь внимание."
   },
   {
    "id": "a1-13-q02",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "I have the salad",
     "I'll have the salad, please",
     "I am have the salad",
     "I having the salad"
    ],
    "answer": 1,
    "prompt": "Как заказать салат?",
    "explain": "Заказ — I'll have: решение прямо сейчас."
   },
   {
    "id": "a1-13-q03",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "Подержите лук",
     "Добавьте ещё лука",
     "Без лука",
     "Лук отдельно"
    ],
    "answer": 2,
    "prompt": "Что значит «Hold the onions»?",
    "explain": "Hold the onions — «придержите лук», то есть без него."
   },
   {
    "id": "a1-13-q04",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "How much is for this T-shirt?",
     "How much is this T-shirt?",
     "How many is this T-shirt?",
     "How much costs this T-shirt?"
    ],
    "answer": 1,
    "prompt": "Как правильно спросить цену?",
    "explain": "How much is this…? — без for после is."
   },
   {
    "id": "a1-13-q05",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "in",
     "on",
     "at",
     "up"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Can I try this ___?",
    "explain": "Try on — примерять."
   },
   {
    "id": "a1-13-q06",
    "type": "fill",
    "tag": "real-life phrases",
    "options": [
     "on",
     "in",
     "at",
     "to"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Turn right ___ Purple Road.",
    "explain": "At — точка поворота."
   },
   {
    "id": "a1-13-q07",
    "type": "fix",
    "tag": "imperative",
    "prompt": "Найди ошибку",
    "text": "Not cross the street here.",
    "note": "",
    "answer": 0,
    "fixed": "Don't cross the street here.",
    "explain": "Запрет — Don't + глагол."
   },
   {
    "id": "a1-13-q08",
    "type": "build",
    "tag": "real-life phrases",
    "prompt": "Собери: «Не могли бы вы повторить помедленнее?»",
    "tiles": [
     "could you",
     "say that again",
     "more slowly",
     "please",
     "slow",
     "can"
    ],
    "extra": 2,
    "answer": "Could you say that again more slowly, please?",
    "explain": "Could you… please — вежливо; «помедленнее» — more slowly."
   },
   {
    "id": "a1-13-q09",
    "type": "choice",
    "tag": "real-life phrases",
    "options": [
     "I'm just watching",
     "I'm just looking, thanks",
     "I look only",
     "I'm just seeing"
    ],
    "answer": 1,
    "prompt": "Продавец подходит, а ты просто смотришь. Что скажешь?",
    "explain": "I'm just looking — «я просто смотрю»."
   },
   {
    "id": "a1-13-q10",
    "type": "listen",
    "tag": "real-life phrases",
    "options": [
     "Извините, я не поймал мяч",
     "Извините, я не расслышал",
     "Извините, я опоздал",
     "Извините, я не понял шутку"
    ],
    "answer": 1,
    "audio": "Sorry, I didn't catch that.",
    "prompt": "Что это значит?",
    "explain": "Catch здесь — «расслышать, уловить»."
   },
   {
    "id": "a1-13-q11",
    "tag": "real-life phrases",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Excuse me, how do I get to the train station?",
    "options": [
     "Excuse me, how do I get to the train station?",
     "Excuse me, where is the train station?",
     "Excuse me, how do I get to the bus station?",
     "Sorry, how do I get to the train station?"
    ],
    "answer": 0,
    "explain": "How do I get to…? — «как добраться до…»."
   },
   {
    "id": "a1-13-q12",
    "tag": "real-life phrases",
    "type": "type",
    "prompt": "Переведи: «Можно счёт, пожалуйста?»",
    "answer": "Can I have the bill, please?",
    "accept": [
     "Could I have the bill, please?",
     "Can I get the check, please?",
     "Could I get the check, please?",
     "Can I have the check, please?",
     "Can I get the bill, please?",
     "Could I have the check, please?"
    ],
    "explain": "Bill — по-британски, check — по-американски."
   },
   {
    "id": "a1-13-q13",
    "tag": "real-life phrases",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "Do you have this jacket ___ black?",
    "options": [
     "in",
     "on",
     "at",
     "with"
    ],
    "answer": 0,
    "explain": "Цвет — через in: in black."
   },
   {
    "id": "a1-13-q14",
    "tag": "real-life phrases",
    "type": "choice",
    "prompt": "Как вежливо заказать кофе?",
    "options": [
     "Give me a coffee",
     "Can I get a coffee, please?",
     "I have a coffee",
     "Coffee me, please"
    ],
    "answer": 1,
    "explain": "Can I get…, please? — самый частый способ заказать."
   }
  ],
  "summary": {
   "text": "Начинай с **Excuse me**, заканчивай **please**, просьбы строй через **Could you…?**. Заказ — **I'll have / Can I get**, цена — **How much is this?**, примерка — **Can I try it on?**. Дорогу объясняют повелительным наклонением (*Turn right at…*), а если не понял — *Sorry, I didn't catch that.*",
   "example": {
    "en": "Excuse me, could I have a latte with oat milk, please? To go.",
    "ru": "Извините, можно мне латте на овсяном молоке? С собой."
   }
  }
 },
 {
  "id": "a1-14",
  "level": "A1",
  "title": "Past Simple — простое прошедшее время",
  "goal": "Рассказываю о прошлом: was / were, -ed и неправильные глаголы",
  "match": [
   "Past Simple",
   "прошедшее время",
   "was/were",
   "неправильные глаголы",
   "irregular verbs",
   "did",
   "Past Simple — простое прошедшее время"
  ],
  "tags": [
   "past simple",
   "irregular verbs"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Зачем и когда"
   },
   {
    "type": "p",
    "text": "Past Simple помогает рассказать о прошлом: что было вчера, три года назад, в детстве. Это одно из **самых частых времён** в английской речи."
   },
   {
    "type": "p",
    "text": "==Действие, событие или состояние в прошлом, которое завершилось. Что было в прошлом — там и осталось.=="
   },
   {
    "type": "p",
    "text": "Мы ничего не тянем в настоящее: просто факт из прошлого."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I **worked** yesterday.*",
      "ru": "Я работал вчера.",
      "audio": "a1-14-01.mp3"
     },
     {
      "en": "*We **met** two years ago.*",
      "audio": "a1-14-02.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Маркеры прошлого"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**yesterday** — вчера; **the day before yesterday**",
      "ru": "позавчера",
      "audio": "a1-14-03.mp3"
     },
     {
      "en": "**last** week / month / year / weekend / summer / Friday",
      "ru": "на прошлой неделе… (без предлога и артикля: ❌ *in last week, the last week*)",
      "audio": "a1-14-04.mp3"
     },
     {
      "en": "**… ago**",
      "ru": "назад, ставится **после** периода: *two days **ago**, a month **ago**, five years **ago***",
      "audio": "a1-14-05.mp3"
     },
     {
      "en": "**in** 2020, **in** May; **when** I was a child",
      "audio": "a1-14-06.mp3"
     },
     {
      "en": "*in yesterday*",
      "ru": "у *yesterday* предлога нет.",
      "bad": true
     }
    ]
   },
   {
    "type": "h",
    "text": "Два типа глаголов — как в настоящем"
   },
   {
    "type": "p",
    "text": "Всё, что ты знаешь про Present Simple, накладывается на Past Simple почти «калькой», только формы другие:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**to be**",
      "ru": "описываем состояние, кто, какой, где;",
      "audio": "a1-14-07.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**все остальные глаголы** — действия и чувства."
    ]
   },
   {
    "type": "h",
    "text": "1. To be в прошлом: was / were"
   },
   {
    "type": "table",
    "head": [
     "Кто",
     "Форма",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "I / he / she / it",
      "**was**",
      "wasn't",
      "**Was** she tired?"
     ],
     [
      "you / we / they",
      "**were**",
      "weren't",
      "**Were** you at home?"
     ]
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I **was** so tired yesterday.*",
      "ru": "Я вчера так устала.",
      "audio": "a1-14-08.mp3"
     },
     {
      "en": "*They **were** at home last night.*",
      "audio": "a1-14-09.mp3"
     },
     {
      "en": "*She **wasn't** upset.* — *Was it just a game to you?*",
      "audio": "a1-14-10.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Ответы: *Yes, she **was**. / No, she **wasn't**. Yes, they **were**. / No, they **weren't**.*"
    ]
   },
   {
    "type": "p",
    "text": "To be и в прошлом «самостоятельный»: вопросы и отрицания строит сам, без did."
   },
   {
    "type": "p",
    "text": "**There was / there were** — «было, находилось» (урок 10 в прошедшем):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "***There was** a phone on the table.*",
      "audio": "a1-14-11.mp3"
     },
     {
      "en": "***There were** no tables available.*",
      "ru": "Свободных столиков не было.",
      "audio": "a1-14-12.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "2. Обычные глаголы: V2"
   },
   {
    "type": "p",
    "text": "Для утверждения нужна **вторая форма глагола (V2)**. Она образуется двумя способами."
   },
   {
    "type": "h",
    "sub": true,
    "text": "Правильные глаголы — окончание -ed:"
   },
   {
    "type": "table",
    "head": [
     "Правило",
     "Примеры"
    ],
    "rows": [
     [
      "Обычно **+ed**",
      "work → work**ed**, watch → watch**ed**, play → play**ed**, want → want**ed**"
     ],
     [
      "Кончается на **-e** → **+d**",
      "live → liv**ed**, like → lik**ed**, love → lov**ed**"
     ],
     [
      "Согласная + **y** → **-ied**",
      "study → stud**ied**, try → tr**ied**"
     ],
     [
      "Гласная + **y** → **+ed**",
      "play → play**ed**, stay → stay**ed**"
     ],
     [
      "Короткий «согласная-гласная-согласная» → удваиваем",
      "stop → sto**pp**ed, plan → pla**nn**ed"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Как читается -ed (на слух):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**[t]** после глухих звуков: *worked, watched, liked*",
      "audio": "a1-14-13.mp3"
     },
     {
      "en": "**[d]** после звонких и гласных: *played, lived, called*",
      "audio": "a1-14-14.mp3"
     },
     {
      "en": "**[ɪd]** после **t** и **d**: *wanted, needed*",
      "ru": "тут появляется лишний слог",
      "audio": "a1-14-15.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Неправильные глаголы (irregular verbs)** — вторую форму надо просто запомнить. Та самая таблица в конце учебника: у каждого глагола три формы — V1 (инфинитив), **V2 (Past Simple)**, V3 (для Perfect, позже)."
   },
   {
    "type": "p",
    "text": "Топ-20 для старта:"
   },
   {
    "type": "table",
    "head": [
     "V1",
     "V2",
     "Перевод"
    ],
    "rows": [
     [
      "be",
      "was / were",
      "быть"
     ],
     [
      "have",
      "had",
      "иметь"
     ],
     [
      "do",
      "did",
      "делать"
     ],
     [
      "go",
      "went",
      "идти, ехать"
     ],
     [
      "get",
      "got",
      "получать, добираться"
     ],
     [
      "make",
      "made",
      "делать, создавать"
     ],
     [
      "see",
      "saw",
      "видеть"
     ],
     [
      "say",
      "said",
      "сказать"
     ],
     [
      "come",
      "came",
      "приходить"
     ],
     [
      "take",
      "took",
      "брать"
     ],
     [
      "eat",
      "ate",
      "есть"
     ],
     [
      "meet",
      "met",
      "встречать"
     ],
     [
      "buy",
      "bought",
      "покупать"
     ],
     [
      "think",
      "thought",
      "думать"
     ],
     [
      "leave",
      "left",
      "уходить, оставлять"
     ],
     [
      "write",
      "wrote",
      "писать"
     ],
     [
      "give",
      "gave",
      "давать"
     ],
     [
      "know",
      "knew",
      "знать"
     ],
     [
      "find",
      "found",
      "находить"
     ],
     [
      "feel",
      "felt",
      "чувствовать"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Полная таблица — в Приложении 1."
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**read** — пишется одинаково во всех формах, но читается по-разному: *I **read** [рид] books every day. I **read** [рэд] this book three times.*"
   },
   {
    "type": "check",
    "prompt": "«Мы были дома»:",
    "options": [
     "We was at home",
     "We were at home",
     "We did at home"
    ],
    "answer": 1,
    "why": "С we — were."
   },
   {
    "type": "h",
    "text": "Утверждение, отрицание, вопрос"
   },
   {
    "type": "p",
    "text": "V2 работает **только в утверждении**. Для отрицания и вопроса есть помощник **did** — один для всех лиц."
   },
   {
    "type": "table",
    "head": [
     "➕",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "She work**ed** yesterday.",
      "She **didn't** work_ yesterday.",
      "**Did** she work_ yesterday?"
     ],
     [
      "They **went** home.",
      "They **didn't** go_ home.",
      "**Did** they go_ home?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "==Did забирает прошедшее время себе== — так же, как does забирал -s. Глагол после did — **голый V1**."
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I didn't went.* ✅ **I didn't go.**",
      "bad": true
     },
     {
      "en": "*Did you saw it?* ✅ **Did you see it?**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "Ответы: *Did you work yesterday? — Yes, I **did**. / No, I **didn't**.*"
   },
   {
    "type": "h",
    "text": "Специальные вопросы"
   },
   {
    "type": "p",
    "text": "Как и раньше, вопросительное слово встаёт вперёд, а остальное не меняется:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Where did** she **go**? **What did** she **buy**? **When did** they **arrive**? **Why did** he **leave**?",
      "audio": "a1-14-16.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "С to be: **Where were** you yesterday? **Why was** she upset?"
    ]
   },
   {
    "type": "h",
    "text": "⭐ Вопрос к подлежащему — без did"
   },
   {
    "type": "p",
    "text": "Когда спрашиваем, **кто или что** совершил действие, **who / what** сами становятся подлежащим. Тогда помощник не нужен, глагол сразу в V2:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Who called** you? — *My mom called me.* (❌ *Who did call you?*)",
      "audio": "a1-14-17.mp3"
     },
     {
      "en": "**What happened?**",
      "ru": "*Что случилось?* (❌ *What did happen?*)",
      "audio": "a1-14-18.mp3"
     },
     {
      "en": "**Who said** that?",
      "audio": "a1-14-19.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Сравни:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Who called** you?",
      "ru": "*Кто тебе звонил?* (спрашиваем о звонившем)",
      "audio": "a1-14-20.mp3"
     },
     {
      "en": "**Who did** you **call**? — *Кому ты звонил?*",
      "note": "подлежащее — you",
      "audio": "a1-14-21.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Главная ловушка: was + глагол"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I was go to the cinema.*",
      "ru": "смесь to be и действия.",
      "bad": true
     },
     {
      "en": "**I went to the cinema.**",
      "good": true,
      "audio": "a1-14-22.mp3"
     },
     {
      "en": "*I was worked yesterday.* → ✅ **I worked yesterday.**",
      "bad": true
     }
    ]
   },
   {
    "type": "p",
    "text": "Правило то же, что в настоящем: **либо was/were, либо V2, никакого микса**."
   },
   {
    "type": "h",
    "text": "Расскажи о вчерашнем дне"
   },
   {
    "type": "p",
    "text": "*Yesterday I **woke up** at 7, **made** breakfast and **went** to work. I **was** absolutely exhausted in the evening. I **didn't cook** dinner — I **ordered** pizza.*"
   },
   {
    "type": "check",
    "prompt": "Выбери верное отрицание:",
    "options": [
     "I didn't went",
     "I didn't go",
     "I wasn't go"
    ],
    "answer": 1,
    "why": "После did — голый глагол."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I didn't went",
      "good": "**I didn't go.**",
      "why": ""
     },
     {
      "bad": "Did you saw Jack?",
      "good": "**Did you see Jack?**",
      "why": ""
     },
     {
      "bad": "I was go to the cinema",
      "good": "**I went to the cinema.**",
      "why": ""
     },
     {
      "bad": "Where you were yesterday?",
      "good": "**Where were you yesterday?**",
      "why": ""
     },
     {
      "bad": "Who did call you?",
      "good": "**Who called you?**",
      "why": ""
     },
     {
      "bad": "We meet two days ago",
      "good": "**We met two days ago.**",
      "why": ""
     },
     {
      "bad": "studyed",
      "good": "**studied**",
      "why": ""
     },
     {
      "bad": "stoped",
      "good": "**stopped.**",
      "why": ""
     },
     {
      "bad": "in yesterday / in last week",
      "good": "**yesterday / last week.**",
      "why": ""
     },
     {
      "bad": "before two days",
      "good": "**two days ago.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-14-q01",
    "type": "fill",
    "tag": "past simple",
    "options": [
     "was",
     "were",
     "did",
     "are"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We ___ at home last night.",
    "explain": "We → were."
   },
   {
    "id": "a1-14-q02",
    "type": "fill",
    "tag": "irregular verbs",
    "options": [
     "go",
     "goes",
     "went",
     "did go"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "She ___ to work yesterday.",
    "explain": "Go — неправильный: went."
   },
   {
    "id": "a1-14-q03",
    "type": "choice",
    "tag": "past simple",
    "options": [
     "I didn't ate breakfast",
     "I didn't eat breakfast",
     "I wasn't eat breakfast",
     "I not ate breakfast"
    ],
    "answer": 1,
    "prompt": "Выбери правильное отрицание.",
    "explain": "Did забирает прошедшее время."
   },
   {
    "id": "a1-14-q04",
    "type": "choice",
    "tag": "past simple",
    "options": [
     "Did you saw Jack?",
     "Did you see Jack?",
     "Were you see Jack?",
     "You did see Jack?"
    ],
    "answer": 1,
    "prompt": "Выбери правильный вопрос.",
    "explain": "Did забирает прошедшее время: see не меняется."
   },
   {
    "id": "a1-14-q05",
    "type": "fill",
    "tag": "past simple",
    "options": [
     "were",
     "was",
     "did",
     "is be"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "There ___ a phone on the table.",
    "explain": "A phone — один."
   },
   {
    "id": "a1-14-q06",
    "type": "fill",
    "tag": "past simple",
    "options": [
     "before",
     "ago",
     "last",
     "after"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We met two days ___.",
    "explain": "Ago — после периода."
   },
   {
    "id": "a1-14-q07",
    "type": "choice",
    "tag": "past simple",
    "options": [
     "studyed",
     "studied",
     "studed",
     "studyied"
    ],
    "answer": 1,
    "prompt": "Как пишется прошедшая форма «study»?",
    "explain": "Согласная + y → -ied."
   },
   {
    "id": "a1-14-q08",
    "type": "fix",
    "tag": "past simple",
    "prompt": "Найди ошибку",
    "text": "Who did call you yesterday?",
    "note": "",
    "answer": 1,
    "fixed": "Who called you yesterday?",
    "explain": "Вопрос к подлежащему — без did."
   },
   {
    "id": "a1-14-q09",
    "type": "build",
    "tag": "past simple",
    "prompt": "Собери: «Где Мия оставила свой телефон?»",
    "tiles": [
     "where",
     "did",
     "Mia",
     "leave",
     "her phone",
     "left",
     "was"
    ],
    "extra": 2,
    "answer": "Where did Mia leave her phone?",
    "explain": "Where + did + Mia + голый глагол leave."
   },
   {
    "id": "a1-14-q10",
    "type": "type",
    "tag": "past simple",
    "prompt": "Переведи: «Я вчера ходил в кино».",
    "answer": "I went to the cinema yesterday.",
    "accept": [
     "Yesterday I went to the cinema"
    ],
    "explain": "Go — неправильный глагол: went."
   },
   {
    "id": "a1-14-q11",
    "tag": "irregular verbs",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "We met two years ago.",
    "options": [
     "We met two years ago",
     "We meet two years ago",
     "We met two years later",
     "We'll meet in two years"
    ],
    "answer": 0,
    "explain": "Met — прошедшее от meet, ago — «назад»."
   },
   {
    "id": "a1-14-q12",
    "tag": "past simple",
    "type": "type",
    "prompt": "Переведи: «Где ты был вчера?»",
    "answer": "Where were you yesterday?",
    "accept": [],
    "explain": "You → were, и to be выходит перед подлежащим."
   },
   {
    "id": "a1-14-q13",
    "tag": "past simple",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "Who ___ you yesterday?",
    "options": [
     "called",
     "did call",
     "calls",
     "did called"
    ],
    "answer": 0,
    "explain": "Вопрос к подлежащему — без did, глагол сразу в V2."
   },
   {
    "id": "a1-14-q14",
    "tag": "irregular verbs",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "She buyed a new dress last week.",
    "answer": 1,
    "fixed": "She bought a new dress last week.",
    "explain": "Buy — неправильный глагол: bought."
   }
  ],
  "summary": {
   "text": "Past Simple — **законченное действие в прошлом** (*yesterday, last week, two days ago*). To be: **was / were**; остальные глаголы в утверждении — **V2** (-ed или неправильная форма), а в отрицании и вопросе **did + голый глагол**: *I didn't go, Did you see?*",
   "example": {
    "en": "I went to the cinema yesterday, but I didn't like the film.",
    "ru": "Вчера я ходил в кино, но фильм мне не понравился."
   }
  }
 },
 {
  "id": "a1-15",
  "level": "A1",
  "title": "Present и Past в жизни: выбираем время",
  "goal": "Быстро выбираю время: обычно, сейчас или вчера",
  "match": [
   "повторение времён",
   "Present и Past",
   "выбор времени",
   "практика времён",
   "Present и Past в жизни: выбираем время"
  ],
  "tags": [
   "tenses",
   "past simple"
  ],
  "theory": [
   {
    "type": "p",
    "text": "Это практический урок: собираем всё, что знаем — Present Simple, Present Continuous и Past Simple — и учимся **быстро выбирать нужное время** в живой ситуации. Один человек, три момента: обычно, сейчас, вчера."
   },
   {
    "type": "h",
    "text": "Алгоритм выбора за 3 шага"
   },
   {
    "type": "h",
    "sub": true,
    "text": "Шаг 1. Ищи маркер."
   },
   {
    "type": "table",
    "head": [
     "Маркер",
     "Время"
    ],
    "rows": [
     [
      "always, usually, often, every day, on Fridays",
      "Present **Simple**"
     ],
     [
      "now, right now, at the moment, today, this week, Look!",
      "Present **Continuous**"
     ],
     [
      "yesterday, last…, … ago, in 2020",
      "Past **Simple**"
     ],
     [
      "tonight / tomorrow + личная договорённость",
      "Present **Continuous**"
     ],
     [
      "время по расписанию (поезд, кино, магазин)",
      "Present **Simple**"
     ]
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Шаг 2. Есть действие или только состояние?"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Действие → нужен обычный глагол (и do/does/did для ➖ и ❓).",
     "Состояние (кто, какой, где) → to be (am/is/are/was/were)."
    ]
   },
   {
    "type": "p",
    "text": "**Шаг 3. Подбери форму под подлежащее.** He/she/it → -s в Simple; I/he/she/it → was."
   },
   {
    "type": "h",
    "text": "Таблица помощников — один взгляд"
   },
   {
    "type": "table",
    "head": [
     "Помощник",
     "Время",
     "➖ / ❓"
    ],
    "rows": [
     [
      "**do / does**",
      "Present Simple, обычные глаголы",
      "She **doesn't** work. **Does** she work?"
     ],
     [
      "**am / is / are**",
      "to be в настоящем + Continuous",
      "She **isn't** tired. **Is** she working?"
     ],
     [
      "**did**",
      "Past Simple, обычные глаголы",
      "She **didn't** work. **Did** she work?"
     ],
     [
      "**was / were**",
      "to be в прошлом",
      "She **wasn't** tired. **Was** she tired?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Правило одно на всё: **в предложении правит один король**."
   },
   {
    "type": "check",
    "prompt": "Какое время в «Yesterday she went to the café»?",
    "options": [
     "Present Simple",
     "Present Continuous",
     "Past Simple"
    ],
    "answer": 2,
    "why": "Маркер yesterday — прошлое."
   },
   {
    "type": "h",
    "text": "История: один день Эммы"
   },
   {
    "type": "examples",
    "story": true,
    "items": [
     {
      "en": "Emma **usually goes** to a café near her office. The café **is** quiet and there **aren't** usually many people there.",
      "audio": "a1-15-01.mp3"
     },
     {
      "en": "**Yesterday** after work she **went** to her favourite café, but it **was** very busy. There **were** no tables available, so she **got** a coffee to go. She **didn't get** a table.",
      "audio": "a1-15-02.mp3"
     },
     {
      "en": "**Today** Emma **is working** from her favourite café again. There **are** only three people there now, and she **is sitting** by the window.",
      "audio": "a1-15-03.mp3"
     },
     {
      "en": "**Tonight** she **is meeting** her friend Anna for dinner. Her train home **leaves** at 10 pm.",
      "audio": "a1-15-04.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Разбор:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*usually goes*",
      "ru": "привычка → Simple;",
      "audio": "a1-15-05.mp3"
     },
     {
      "en": "*went, was, were, got, didn't get*",
      "ru": "вчера → Past;",
      "audio": "a1-15-06.mp3"
     },
     {
      "en": "*is working, is sitting*",
      "ru": "сегодня, сейчас → Continuous;",
      "audio": "a1-15-07.mp3"
     },
     {
      "en": "*is meeting*",
      "ru": "договорённость на вечер → Continuous;",
      "audio": "a1-15-08.mp3"
     },
     {
      "en": "*leaves at 10 pm*",
      "ru": "расписание → Simple.",
      "audio": "a1-15-09.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Вопросы к истории"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Where **does** Emma usually **go**?*",
      "ru": "к привычке.",
      "audio": "a1-15-10.mp3"
     },
     {
      "en": "*Where **did** Emma **go** yesterday?*",
      "ru": "к прошлому.",
      "audio": "a1-15-11.mp3"
     },
     {
      "en": "*Where **is** Emma **working** today?*",
      "ru": "к «сейчас».",
      "audio": "a1-15-12.mp3"
     },
     {
      "en": "*What **is** Emma **doing** right now?*",
      "audio": "a1-15-13.mp3"
     },
     {
      "en": "*Who **is** Emma **meeting** tonight?*",
      "audio": "a1-15-14.mp3"
     },
     {
      "en": "***Were** there any tables available yesterday?* — *No, there weren't.*",
      "audio": "a1-15-15.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Полезные слова"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**miss** — два разных значения! *I **miss** you* — скучаю. *I **missed** the bus / my flight*",
      "ru": "опоздал, пропустил.",
      "audio": "a1-15-16.mp3"
     },
     {
      "en": "**busy**",
      "ru": "занятой (о человеке) и **людный, загруженный** (о месте): *The café was busy.*",
      "audio": "a1-15-17.mp3"
     },
     {
      "en": "**crowded**",
      "ru": "переполненный людьми.",
      "audio": "a1-15-18.mp3"
     },
     {
      "en": "**available**",
      "ru": "свободный, доступный: *Are there any tables available?*",
      "audio": "a1-15-19.mp3"
     },
     {
      "en": "**to go**",
      "ru": "с собой (о еде и напитках).",
      "audio": "a1-15-20.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Даже у людей с идеальным английским бывают дни, когда «двух слов не связать». Это нормально: язык — навык, а не экзамен. Главное — продолжать."
   },
   {
    "type": "check",
    "prompt": "«Я опоздал на автобус»:",
    "options": [
     "I miss the bus",
     "I missed the bus",
     "I'm missing the bus"
    ],
    "answer": 1,
    "why": "Miss здесь — «пропустить», и это прошлое."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "Yesterday Emma miss her bus",
      "good": "**Yesterday Emma missed her bus.**",
      "why": ""
     },
     {
      "bad": "The café were busy yesterday",
      "good": "**The café was busy yesterday.**",
      "why": ""
     },
     {
      "bad": "She didn't got a table",
      "good": "**She didn't get a table.**",
      "why": ""
     },
     {
      "bad": "There wasn't no tables",
      "good": "**There were no tables.**",
      "why": ""
     },
     {
      "bad": "The train is leaving at 10 tonight (расписание)",
      "good": "**The train leaves at 10 tonight.**",
      "why": ""
     },
     {
      "bad": "What does Emma do right now?",
      "good": "**What is Emma doing right now?**",
      "why": ""
     },
     {
      "bad": "Did Emma went to the café?",
      "good": "**Did Emma go to the café?**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-15-q01",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "go",
     "goes",
     "is going",
     "went"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Emma usually ___ to a café near her office.",
    "explain": "Usually — привычка."
   },
   {
    "id": "a1-15-q02",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "sits",
     "sat",
     "is sitting",
     "sit"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "Right now Emma ___ by the window.",
    "explain": "Right now — процесс сейчас: is sitting."
   },
   {
    "id": "a1-15-q03",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "miss",
     "misses",
     "is missing",
     "missed"
    ],
    "answer": 3,
    "prompt": "Вставь слово",
    "text": "Yesterday Emma ___ her bus.",
    "explain": "Здесь miss — пропустить."
   },
   {
    "id": "a1-15-q04",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "were",
     "was",
     "did",
     "is"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The café ___ very busy yesterday.",
    "explain": "Café — одно."
   },
   {
    "id": "a1-15-q05",
    "type": "fill",
    "tag": "tenses",
    "options": [
     "was",
     "were",
     "wasn't",
     "weren't"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "There ___ no tables available yesterday.",
    "explain": "Tables — много; no уже отрицание."
   },
   {
    "id": "a1-15-q06",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "The train is leaving at 9 pm",
     "The train leaves at 9 pm",
     "The train left at 9 pm",
     "The train leave at 9 pm"
    ],
    "answer": 1,
    "prompt": "«Поезд уходит в 9 вечера» (по расписанию).",
    "explain": "Расписание — Present Simple."
   },
   {
    "id": "a1-15-q07",
    "type": "choice",
    "tag": "tenses",
    "options": [
     "Emma meets Anna tonight",
     "Emma is meeting Anna tonight",
     "Emma met Anna tonight",
     "Emma meet Anna tonight"
    ],
    "answer": 1,
    "prompt": "«Эмма встречается с Анной сегодня вечером».",
    "explain": "Договорённость — Continuous."
   },
   {
    "id": "a1-15-q08",
    "type": "fix",
    "tag": "tenses",
    "prompt": "Найди ошибку",
    "text": "She didn't got a table.",
    "note": "",
    "answer": 2,
    "fixed": "She didn't get a table.",
    "explain": "После didn't — голый глагол: get."
   },
   {
    "id": "a1-15-q09",
    "type": "build",
    "tag": "tenses",
    "prompt": "Собери: «Куда Эмма ходила вчера?»",
    "tiles": [
     "where",
     "did",
     "Emma",
     "go",
     "yesterday",
     "went",
     "does"
    ],
    "extra": 2,
    "answer": "Where did Emma go yesterday?",
    "explain": "Yesterday — прошлое: did + голый go."
   },
   {
    "id": "a1-15-q10",
    "type": "type",
    "tag": "tenses",
    "prompt": "Переведи: «Я скучаю по тебе».",
    "answer": "I miss you.",
    "accept": [],
    "explain": "Miss — «скучать», это состояние: Present Simple."
   },
   {
    "id": "a1-15-q11",
    "tag": "tenses",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Right now she is sitting by the window.",
    "options": [
     "Right now she is sitting by the window",
     "Right now she sits by the window",
     "Yesterday she sat by the window",
     "Right now she was sitting by the window"
    ],
    "answer": 0,
    "explain": "Right now — Continuous: is sitting."
   },
   {
    "id": "a1-15-q12",
    "tag": "tenses",
    "type": "type",
    "prompt": "Переведи: «Что Эмма делает прямо сейчас?»",
    "answer": "What is Emma doing right now?",
    "accept": [
     "What is Emma doing now?"
    ],
    "explain": "Right now — Continuous: is + doing."
   },
   {
    "id": "a1-15-q13",
    "tag": "tenses",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "Every Friday we ___ pizza.",
    "options": [
     "have",
     "are having",
     "had",
     "has"
    ],
    "answer": 0,
    "explain": "Every Friday — привычка, Present Simple."
   },
   {
    "id": "a1-15-q14",
    "tag": "tenses",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "The café were very busy yesterday.",
    "answer": 2,
    "fixed": "The café was very busy yesterday.",
    "explain": "Café — одно, прошлое to be — was."
   }
  ],
  "summary": {
   "text": "Время выбираем по маркеру: **usually / every** → Simple, **now / today** → Continuous, **yesterday / ago** → Past; расписание → Simple, договорённость → Continuous. Помощники: **do/does** — настоящее, **did** — прошлое, **am/is/are** и **was/were** — для to be.",
   "example": {
    "en": "I usually work from home, today I'm working at a café, and yesterday I worked in the office.",
    "ru": "Обычно я работаю из дома, сегодня работаю в кафе, а вчера работал в офисе."
   }
  }
 },
 {
  "id": "a1-16",
  "level": "A1",
  "title": "Будущее: will и be going to",
  "goal": "Говорю о будущем: will, be going to и договорённости",
  "match": [
   "Future Simple",
   "будущее время",
   "will",
   "be going to",
   "планы",
   "future",
   "Будущее: will и be going to"
  ],
  "tags": [
   "future"
  ],
  "theory": [
   {
    "type": "p",
    "text": "Теперь мы видим ситуации «в 3D»: прошлое, настоящее и будущее. Будущее в английском передают несколькими способами, и каждый несёт свой смысл. Главные — **will** и **be going to**, плюс уже знакомый Present Continuous."
   },
   {
    "type": "h",
    "text": "Часть 1. Future Simple — will"
   },
   {
    "type": "h",
    "text": "Форма"
   },
   {
    "type": "p",
    "text": "==will + V1== — для **всех лиц**, без -s и без to."
   },
   {
    "type": "table",
    "head": [
     "➕",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "I **will** call you. = I**'ll** call you.",
      "I **will not** = **won't** call you.",
      "**Will** you call me?"
     ],
     [
      "She**'ll** be late.",
      "She **won't** be late.",
      "**Will** she be late?"
     ],
     [
      "They**'ll** help.",
      "They **won't** help.",
      "**Will** they help?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Ответы: *Yes, I **will**. / No, I **won't**.* В речи will почти всегда сокращается: **I'll, you'll, she'll, we'll, they'll** (апостроф + две L)."
   },
   {
    "type": "h",
    "text": "Shall — для I и we"
   },
   {
    "type": "p",
    "text": "Раньше будущее с I/we строили через *shall* (*I shall go*). Сейчас для всех лиц используется will. **Shall** осталось в одном случае — **вежливые предложения**:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "***Shall I** open the window?*",
      "ru": "Мне открыть окно?",
      "audio": "a1-16-01.mp3"
     },
     {
      "en": "***Shall I** help you?*",
      "audio": "a1-16-02.mp3"
     },
     {
      "en": "***Shall we** start?* / *Guys, shall we go?*",
      "ru": "Ну что, начнём / пойдём?",
      "audio": "a1-16-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Похожее по смыслу: ***Let's** go to the movies!*"
   },
   {
    "type": "h",
    "text": "Когда will"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Решение в момент речи (спонтанно)** — идея пришла прямо сейчас:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*The phone is ringing! — **I'll answer** it.*",
      "audio": "a1-16-04.mp3"
     },
     {
      "en": "*I'**ll have** the burger, please.*",
      "note": "то самое из кафе, урок 13",
      "audio": "a1-16-05.mp3"
     },
     {
      "en": "*We don't have any milk! — OK, **I'll buy** some.*",
      "audio": "a1-16-06.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Обещание:** *I **won't tell** anyone, I promise.* / *I**'ll call** you tonight.* / *I**'ll be** there for you.*",
     "**Предложение помощи:** *That bag looks heavy. **I'll carry** it for you.*",
     "**Прогноз-мнение** (без явных признаков, «мне кажется»): часто с *I think, I'm sure, probably*:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I think you**'ll like** this movie.*",
      "audio": "a1-16-07.mp3"
     },
     {
      "en": "*I'm sure she**'ll pass** the exam.*",
      "audio": "a1-16-08.mp3"
     },
     {
      "en": "*Next year **will be** my year!*",
      "audio": "a1-16-09.mp3"
     }
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "**I don't think…** — отрицание ставим на *think*, а не на will: ✅ ***I don't think** they'**ll** come.* (звучит естественнее, чем *I think they won't come*). Например, гости опаздывают на 30 минут и не берут трубку — это твой прогноз."
   },
   {
    "type": "h",
    "text": "Часть 2. Be going to"
   },
   {
    "type": "check",
    "prompt": "Звонит телефон: «Я отвечу!»",
    "options": [
     "I'll answer it!",
     "I'm going to answer it!",
     "I answer it!"
    ],
    "answer": 0,
    "why": "Решение в момент речи — will."
   },
   {
    "type": "h",
    "text": "Форма"
   },
   {
    "type": "formula",
    "rows": [
     {
      "joiner": "+",
      "parts": [
       "am/is/are",
       "going to",
       "V1"
      ]
     }
    ]
   },
   {
    "type": "table",
    "head": [
     "➕",
     "➖",
     "❓"
    ],
    "rows": [
     [
      "I**'m going to** travel.",
      "I**'m not going to** travel.",
      "**Am** I **going to**…?"
     ],
     [
      "He **is going to** travel.",
      "He **isn't going to** travel.",
      "**Is** he **going to** travel?"
     ],
     [
      "They **are going to** travel.",
      "They **aren't going to** travel.",
      "**Are** they **going to** travel?"
     ]
    ]
   },
   {
    "type": "p",
    "text": "После *going to* — голый глагол: ❌ *She is going to travels / traveling*."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "В живой речи, сериалах и TikTok вместо *going to* почти всегда звучит **gonna**: *I'm **gonna** do it!* Это норма для разговора, но на письме и в тестах пиши *going to*."
   },
   {
    "type": "h",
    "text": "Когда going to"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Намерение, план, решённый заранее:**"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'**m going to** start working out.*",
      "ru": "*Я собираюсь начать тренироваться* (решил давно).",
      "audio": "a1-16-10.mp3"
     },
     {
      "en": "*She **is going to** look for a new job.*",
      "audio": "a1-16-11.mp3"
     },
     {
      "en": "*We'**re going to** visit Italy next month.*",
      "audio": "a1-16-12.mp3"
     }
    ]
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Прогноз по признакам** — видим, что сейчас произойдёт:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*Look at those clouds! It'**s going to** rain.*",
      "audio": "a1-16-13.mp3"
     },
     {
      "en": "*Be careful! You'**re going to** fall!*",
      "audio": "a1-16-14.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Will или going to — главное сравнение"
   },
   {
    "type": "table",
    "head": [
     "will",
     "be going to"
    ],
    "rows": [
     [
      "решил **прямо сейчас**",
      "решил **заранее**"
     ],
     [
      "*We don't have any milk! — OK, **I'll buy** some.*",
      "*I'**m going to buy** some milk after work* (уже собирался)."
     ],
     [
      "прогноз-мнение: *I think it **will** rain tomorrow.*",
      "прогноз по признакам: *Look at the clouds, it'**s going to** rain.*"
     ],
     [
      "обещание, предложение помощи",
      "намерение"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Диалог-пример:"
   },
   {
    "type": "examples",
    "dialog": true,
    "items": [
     {
      "en": "*Honey, we don't have any milk left.*",
      "audio": "a1-16-15.mp3"
     },
     {
      "en": "*I know, I'**m going to buy** some after work.*",
      "note": "план уже был",
      "audio": "a1-16-16.mp3"
     },
     {
      "en": "*And can you get some bread?*",
      "audio": "a1-16-17.mp3"
     },
     {
      "en": "*Sure, **I'll get** some.* (решил сейчас) *Don't worry, I **won't forget**.*",
      "note": "обещание",
      "audio": "a1-16-18.mp3"
     }
    ]
   },
   {
    "type": "h",
    "text": "Часть 3. Present Continuous для договорённостей"
   },
   {
    "type": "p",
    "text": "Если всё уже **договорено** — время, место, билеты, встреча, — носители чаще говорят в Present Continuous (урок 6):"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*I'**m meeting** Anna at 7.*",
      "ru": "*Встречаюсь с Анной в 7* (договорились).",
      "audio": "a1-16-19.mp3"
     },
     {
      "en": "*We'**re flying** to Rome on Friday.*",
      "note": "билеты есть",
      "audio": "a1-16-20.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Going to — «собираюсь» (намерение), Continuous — «уже договорено». Иногда подходят оба."
   },
   {
    "type": "h",
    "text": "Маркеры будущего"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**tomorrow**, **the day after tomorrow**",
      "ru": "завтра, послезавтра",
      "audio": "a1-16-21.mp3"
     },
     {
      "en": "**next** week / month / year / Monday",
      "ru": "без предлога и артикля (❌ *on next week, the next week*)",
      "audio": "a1-16-22.mp3"
     },
     {
      "en": "**soon** — скоро; **later** — позже; **tonight**",
      "ru": "сегодня вечером",
      "audio": "a1-16-23.mp3"
     },
     {
      "en": "**in** + период = **через**: *in a week, in a month, in a year* (артикль **a**, потому что один), но *in two weeks* (множественное",
      "ru": "без артикля)",
      "audio": "a1-16-24.mp3"
     },
     {
      "en": "**in the near future**",
      "ru": "в ближайшем будущем",
      "audio": "a1-16-25.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "«Через два дня»:",
    "options": [
     "after two days",
     "in two days",
     "two days ago"
    ],
    "answer": 1,
    "why": "«Через» период — in."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I will to go",
      "good": "**I will go.**",
      "why": ""
     },
     {
      "bad": "She will calls you",
      "good": "**She will call you.**",
      "why": ""
     },
     {
      "bad": "I going to call her",
      "good": "**I'm going to call her.**",
      "why": ""
     },
     {
      "bad": "She is going to buys",
      "good": "**She is going to buy.**",
      "why": ""
     },
     {
      "bad": "It is going rain",
      "good": "**It is going to rain.**",
      "why": ""
     },
     {
      "bad": "Will you to help me?",
      "good": "**Will you help me?**",
      "why": ""
     },
     {
      "bad": "I think they won't come",
      "good": "естественнее: **I don't think they'll come.**",
      "why": ""
     },
     {
      "bad": "after two weeks (через)",
      "good": "**in two weeks.**",
      "why": ""
     },
     {
      "bad": "on next Monday",
      "good": "**next Monday.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-16-q01",
    "type": "fill",
    "tag": "future",
    "options": [
     "am going to answer",
     "'ll answer",
     "answer",
     "answered"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "The phone is ringing. — I ___ it!",
    "explain": "Решение в момент речи."
   },
   {
    "id": "a1-16-q02",
    "type": "fill",
    "tag": "future",
    "options": [
     "will rain",
     "is going to rain",
     "rains",
     "is raining tomorrow"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "Look at those dark clouds! It ___.",
    "explain": "Прогноз по признакам."
   },
   {
    "id": "a1-16-q03",
    "type": "choice",
    "tag": "future",
    "options": [
     "She will calls you later",
     "She will call you later",
     "She wills call you later",
     "She will to call you later"
    ],
    "answer": 1,
    "prompt": "Выбери правильное предложение.",
    "explain": "После will — голый глагол."
   },
   {
    "id": "a1-16-q04",
    "type": "choice",
    "tag": "future",
    "options": [
     "I'm not going to tell anyone",
     "I don't tell anyone",
     "I won't tell anyone",
     "I not will tell anyone"
    ],
    "answer": 2,
    "prompt": "Обещание: «Я никому не скажу».",
    "explain": "Обещание — will: won't tell."
   },
   {
    "id": "a1-16-q05",
    "type": "fill",
    "tag": "future",
    "options": [
     "will",
     "are going to",
     "shall",
     "visit"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "We ___ visit Italy next month — we've already booked hotels.",
    "explain": "План, решённый заранее."
   },
   {
    "id": "a1-16-q06",
    "type": "fill",
    "tag": "future",
    "options": [
     "Will",
     "Shall",
     "Am",
     "Do"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "___ I open the window?",
    "explain": "Вежливое предложение с I."
   },
   {
    "id": "a1-16-q07",
    "type": "fix",
    "tag": "future",
    "prompt": "Найди ошибку",
    "text": "He is going to travels to Rome.",
    "note": "",
    "answer": 4,
    "fixed": "He is going to travel to Rome.",
    "explain": "После going to — голый глагол."
   },
   {
    "id": "a1-16-q08",
    "type": "choice",
    "tag": "future",
    "options": [
     "I think they don't come",
     "I don't think they'll come",
     "I don't think they come will",
     "I won't think they come"
    ],
    "answer": 1,
    "prompt": "«Я не думаю, что они придут».",
    "explain": "Отрицание ставим на think: I don't think…"
   },
   {
    "id": "a1-16-q09",
    "type": "build",
    "tag": "future",
    "prompt": "Собери: «Я позвоню тебе через неделю».",
    "tiles": [
     "I'll",
     "call you",
     "in",
     "a week",
     "after",
     "will to"
    ],
    "extra": 2,
    "answer": "I'll call you in a week.",
    "explain": "«Через неделю» — in a week; после I'll — голый глагол."
   },
   {
    "id": "a1-16-q10",
    "type": "type",
    "tag": "future",
    "prompt": "Переведи: «Не волнуйся, я помогу тебе».",
    "answer": "Don't worry, I'll help you.",
    "accept": [
     "I will help you"
    ],
    "explain": "Предложение помощи — will."
   },
   {
    "id": "a1-16-q11",
    "tag": "future",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "Look at the sky! It's going to rain.",
    "options": [
     "Look at the sky! It's going to rain",
     "Look at the sky! It will rain tomorrow",
     "Look at the sky! It's raining",
     "Look at the sky! It rained"
    ],
    "answer": 0,
    "explain": "Прогноз по признакам — going to."
   },
   {
    "id": "a1-16-q12",
    "tag": "future",
    "type": "type",
    "prompt": "Переведи: «Я позвоню тебе вечером».",
    "answer": "I'll call you tonight.",
    "accept": [
     "I'll call you in the evening."
    ],
    "explain": "Обещание — will + голый глагол."
   },
   {
    "id": "a1-16-q13",
    "tag": "future",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "___ I help you with your bag?",
    "options": [
     "Shall",
     "Will",
     "Do",
     "Am"
    ],
    "answer": 0,
    "explain": "Вежливое предложение с I — Shall I…?"
   },
   {
    "id": "a1-16-q14",
    "tag": "future",
    "type": "choice",
    "prompt": "Выбери правильное предложение.",
    "options": [
     "I going to visit my mom",
     "I am going to visit my mom",
     "I am going visit my mom",
     "I will going to visit my mom"
    ],
    "answer": 1,
    "explain": "Am/is/are + going to + голый глагол."
   }
  ],
  "summary": {
   "text": "**Will + V** — решение прямо сейчас, обещание, предложение помощи, прогноз-мнение (*I'll call you*). **Be going to + V** — заранее решённый план и прогноз по признакам (*Look at the clouds — it's going to rain*). Договорённость с точным временем — Present Continuous.",
   "example": {
    "en": "I'm going to learn English this year. — Great, I'll help you!",
    "ru": "Я собираюсь учить английский в этом году. — Отлично, я тебе помогу!"
   }
  }
 },
 {
  "id": "a1-17",
  "level": "A1",
  "title": "Предлоги и маркеры времени",
  "goal": "Ставлю in, on, at со временем и говорю «назад» и «через»",
  "match": [
   "предлоги времени",
   "in/on/at",
   "prepositions of time",
   "ago",
   "Предлоги и маркеры времени"
  ],
  "tags": [
   "prepositions"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Пирамида in → on → at"
   },
   {
    "type": "p",
    "text": "Представь перевёрнутую пирамиду: сверху самые большие промежутки времени, снизу — точные моменты."
   },
   {
    "type": "table",
    "head": [
     "Предлог",
     "Что",
     "Примеры"
    ],
    "rows": [
     [
      "**IN** — большое",
      "месяцы, годы, сезоны, века, части дня",
      "**in** May, **in** 2025, **in** summer, **in** the 21st century, **in** the morning / afternoon / evening"
     ],
     [
      "**ON** — день",
      "дни недели, даты, конкретный день",
      "**on** Monday, **on** 5 May, **on** my birthday, **on** New Year's Day, **on** Monday morning"
     ],
     [
      "**AT** — точка",
      "точное время, праздники как период, «точечные» выражения",
      "**at** 7 o'clock, **at** noon, **at** midnight, **at** night, **at** Christmas, **at** the weekend (брит.)"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Части дня — **in the** morning / afternoon / evening, но **at night**. А если день конкретный, побеждает **on**: *on Monday morning, on Friday night*."
   },
   {
    "type": "tip",
    "emoji": "🇬🇧🇺🇸",
    "text": "Выходные: британцы говорят **at the weekend**, американцы — **on the weekend / on weekends**. Обе формы правильные, только не смешивай их в одной фразе."
   },
   {
    "type": "h",
    "text": "Когда предлога нет"
   },
   {
    "type": "p",
    "text": "Перед **this, next, last, every** и со словами **today, tomorrow, yesterday, tonight** предлог не ставится:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "I'll see you **next week**. (❌ *on next week*)",
      "audio": "a1-17-01.mp3"
     },
     {
      "en": "We met **last Monday**. (❌ *on last Monday*)",
      "audio": "a1-17-02.mp3"
     },
     {
      "en": "I go to the gym **every day**.",
      "audio": "a1-17-03.mp3"
     },
     {
      "en": "She is coming **tomorrow**. (❌ *in tomorrow*)",
      "audio": "a1-17-04.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "___ Monday morning:",
    "options": [
     "in",
     "on",
     "at"
    ],
    "answer": 1,
    "why": "Конкретный день побеждает: on Monday morning."
   },
   {
    "type": "h",
    "text": "Ago, in, for — «назад», «через», «в течение»"
   },
   {
    "type": "table",
    "head": [
     "Слово",
     "Смысл",
     "Время",
     "Пример"
    ],
    "rows": [
     [
      "**… ago**",
      "назад",
      "прошлое",
      "I moved here **two years ago**."
     ],
     [
      "**in …**",
      "через",
      "будущее",
      "I'll be back **in two days**. / **in a week**"
     ],
     [
      "**for …**",
      "в течение, уже (длительность)",
      "любое",
      "I lived in Spain **for three years**."
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "⚠️",
    "text": "Русские «**через** два дня» и «два дня **назад**» по-английски **не** *after / before*: ❌ *after two days*, ❌ *before two days*. Правильно **in two days** и **two days ago**."
   },
   {
    "type": "h",
    "text": "Ещё полезные слова времени"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**from … to / till …**",
      "ru": "с … до …: *I work **from** 9 **to** 6.*",
      "audio": "a1-17-05.mp3"
     },
     {
      "en": "**until / till**",
      "ru": "до (какого-то момента): *Wait **until** Friday.*",
      "audio": "a1-17-06.mp3"
     },
     {
      "en": "**by**",
      "ru": "к (не позже): *Finish it **by** Monday.*",
      "audio": "a1-17-07.mp3"
     },
     {
      "en": "**during**",
      "ru": "во время: ***during** the lesson*",
      "audio": "a1-17-08.mp3"
     },
     {
      "en": "**before / after** + событие",
      "ru": "до / после: ***after** work, **before** dinner*",
      "audio": "a1-17-09.mp3"
     }
    ]
   },
   {
    "type": "check",
    "prompt": "«На следующей неделе»:",
    "options": [
     "on next week",
     "next week",
     "in next week"
    ],
    "answer": 1,
    "why": "С next предлог не нужен."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "in Monday",
      "good": "**on Monday.**",
      "why": ""
     },
     {
      "bad": "on the morning",
      "good": "**in the morning.**",
      "why": ""
     },
     {
      "bad": "at 2020 / on 2020",
      "good": "**in 2020.**",
      "why": ""
     },
     {
      "bad": "in night",
      "good": "**at night.**",
      "why": ""
     },
     {
      "bad": "on next week",
      "good": "**next week.**",
      "why": ""
     },
     {
      "bad": "before two days",
      "good": "**two days ago.**",
      "why": ""
     },
     {
      "bad": "after two days (через)",
      "good": "**in two days.**",
      "why": ""
     },
     {
      "bad": "in yesterday",
      "good": "**yesterday.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-17-q01",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "on",
     "at",
     "in",
     "—"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I was born ___ 2005.",
    "explain": "Год — in."
   },
   {
    "id": "a1-17-q02",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "in",
     "on",
     "at",
     "—"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "See you ___ Friday!",
    "explain": "День недели — on."
   },
   {
    "id": "a1-17-q03",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "in",
     "on",
     "at",
     "—"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "The lesson starts ___ 7 o'clock.",
    "explain": "Точное время — at."
   },
   {
    "id": "a1-17-q04",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "in",
     "on",
     "at",
     "—"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "I can't sleep ___ night.",
    "explain": "Ночь — исключение: at night."
   },
   {
    "id": "a1-17-q05",
    "type": "fill",
    "tag": "prepositions",
    "options": [
     "on",
     "in",
     "at",
     "—"
    ],
    "answer": 3,
    "prompt": "Вставь слово",
    "text": "We'll meet ___ next week.",
    "explain": "С next предлог не нужен."
   },
   {
    "id": "a1-17-q06",
    "type": "choice",
    "tag": "prepositions",
    "options": [
     "I came here before three years",
     "I came here three years ago",
     "I came here in three years",
     "I came here three years before"
    ],
    "answer": 1,
    "prompt": "«Я приехал сюда три года назад».",
    "explain": "«Назад» — ago, после периода."
   },
   {
    "id": "a1-17-q07",
    "type": "choice",
    "tag": "prepositions",
    "options": [
     "I'll be back after two days",
     "I'll be back two days ago",
     "I'll be back in two days",
     "I'll be back for two days"
    ],
    "answer": 2,
    "prompt": "«Я вернусь через два дня».",
    "explain": "«Через» — in + период."
   },
   {
    "id": "a1-17-q08",
    "type": "fix",
    "tag": "prepositions",
    "prompt": "Найди ошибку",
    "text": "I get up early in Mondays.",
    "note": "",
    "answer": 4,
    "fixed": "I get up early on Mondays.",
    "explain": "Дни недели — on."
   },
   {
    "id": "a1-17-q09",
    "type": "build",
    "tag": "prepositions",
    "prompt": "Собери: «Я работаю с 9 до 6».",
    "tiles": [
     "I",
     "work",
     "from 9",
     "to 6",
     "since",
     "at"
    ],
    "extra": 2,
    "answer": "I work from 9 to 6.",
    "explain": "«С… до…» — from… to…"
   },
   {
    "id": "a1-17-q10",
    "type": "type",
    "tag": "prepositions",
    "prompt": "Переведи: «Мой день рождения в мае».",
    "answer": "My birthday is in May.",
    "accept": [],
    "explain": "Месяц — in."
   },
   {
    "id": "a1-17-q11",
    "tag": "prepositions",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "The meeting is on Friday at three.",
    "options": [
     "The meeting is on Friday at three",
     "The meeting is in Friday at three",
     "The meeting was on Friday at three",
     "The meeting is on Thursday at three"
    ],
    "answer": 0,
    "explain": "День — on, точное время — at."
   },
   {
    "id": "a1-17-q12",
    "tag": "prepositions",
    "type": "type",
    "prompt": "Переведи: «Я переехал сюда два года назад».",
    "answer": "I moved here two years ago.",
    "accept": [
     "I came here two years ago."
    ],
    "explain": "«Назад» — ago, после периода."
   },
   {
    "id": "a1-17-q13",
    "tag": "prepositions",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "I was born ___ summer.",
    "options": [
     "in",
     "on",
     "at",
     "—"
    ],
    "answer": 0,
    "explain": "Сезоны — in."
   },
   {
    "id": "a1-17-q14",
    "tag": "prepositions",
    "type": "fix",
    "prompt": "Найди ошибку",
    "text": "I will see you at next Monday.",
    "answer": 4,
    "fixed": "I will see you next Monday.",
    "explain": "С next предлог не нужен."
   }
  ],
  "summary": {
   "text": "**In** — месяцы, годы, сезоны, части дня; **on** — дни и даты; **at** — точное время и *at night*. С **next, last, this, every, tomorrow, yesterday** предлог не нужен. «Назад» — **ago**, «через» — **in**, «в течение» — **for**.",
   "example": {
    "en": "I'll see you on Monday at 10, in two days.",
    "ru": "Увидимся в понедельник в 10, через два дня."
   }
  }
 },
 {
  "id": "a1-18",
  "level": "A1",
  "title": "Звучим нативно: думаем на английском и сильные прилагательные",
  "goal": "Звучу живо: готовые фразы и сильные прилагательные вместо very",
  "match": [
   "думать на английском",
   "звучать естественно",
   "сильные прилагательные",
   "strong adjectives",
   "словарный запас",
   "vocabulary",
   "Звучим нативно: думаем на английском и сильные прилагательные"
  ],
  "tags": [
   "vocabulary"
  ],
  "theory": [
   {
    "type": "h",
    "text": "Часть 1. Как реально начать думать на английском"
   },
   {
    "type": "p",
    "text": "Учителя часто говорят «Думай на английском!», но не объясняют, **как**. Разбираем механику."
   },
   {
    "type": "p",
    "text": "**Калька не работает.** Взять русское предложение и заменить каждое слово английским — путь в никуда: английский и русский устроены по-разному."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Мне очень нравится этот клуб» → ❌ *To me very likes this club* (носитель не поймёт ничего) → ✅ ***I really like this club.***"
    ]
   },
   {
    "type": "p",
    "text": "А вот **самая популярная и самая неловкая ошибка русскоязычных**:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "«Я чувствую себя хорошо» → ❌ ***I feel myself good*** 😳"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "⚠️ *feel myself* по-английски звучит как «трогаю себя» в интимном смысле. Представь лицо иностранца!",
      "audio": "a1-18-01.mp3"
     },
     {
      "en": "***I feel good.***",
      "ru": "*myself* тут вообще не нужен. Так же: *I feel tired, I feel better*.",
      "good": true,
      "audio": "a1-18-02.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "**Что значит «думать на английском».** Это не философские диалоги с собой, всё гораздо проще. Это значит **выкинуть русского посредника** и связывать английское слово **сразу с картинкой или действием**."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Новичок: видит яблоко → в голове «яблоко» → переводит → *apple*. Два шага, мозг устал.",
     "Тот, кто думает на английском: видит яблоко → сразу ***apple***. Один шаг — это и есть **активный словарь**."
    ]
   },
   {
    "type": "h",
    "text": "Как переключить тумблер — 3 привычки"
   },
   {
    "type": "p",
    "text": "**1. Комментируй то, что видишь.** Идёшь по кухне — называй предметы: *window, table, coffee, cat*. Получается? Усложняй: *The coffee is hot. The cat is sleeping.* Так мозг привыкает выдавать слово сразу на вещь, без перевода."
   },
   {
    "type": "p",
    "text": "**2. Учи не слова, а фразы-конструкторы.** Не учи *depend* (зависеть) отдельно от *on*. Запоминай целым блоком: ***It depends on…*** Не собирай «Я согласен» из кирпичиков *I + am + agree* — это ошибка. Запомни один кусок: ***I agree.*** Мозг не будет тратить время на сборку — он просто «выплюнет» готовый блок."
   },
   {
    "type": "p",
    "text": "Фразы-конструкторы для старта:"
   },
   {
    "type": "table",
    "head": [
     "Блок",
     "Перевод"
    ],
    "rows": [
     [
      "**It depends on** the weather.",
      "Это зависит от погоды."
     ],
     [
      "**I agree / I don't agree** with you.",
      "Я согласен / не согласен."
     ],
     [
      "**I'm interested in** music.",
      "Мне интересна музыка."
     ],
     [
      "**I'm good at** cooking.",
      "Я хорошо готовлю."
     ],
     [
      "**Thank you for** your help.",
      "Спасибо за помощь."
     ],
     [
      "**listen to** music",
      "слушать музыку"
     ],
     [
      "**wait for** a bus",
      "ждать автобус"
     ],
     [
      "**look at** the photo",
      "смотреть на фото"
     ],
     [
      "**look for** my keys",
      "искать ключи"
     ],
     [
      "**I'm afraid of** spiders.",
      "Я боюсь пауков."
     ]
    ]
   },
   {
    "type": "p",
    "text": "**3. Перестань переводить слова на русский** (когда уже немного понимаешь язык). Пользуйся англо-английским словарём (Longman, Cambridge): там слово объясняется английскими словами."
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Вместо *donkey — осёл*:"
    ]
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "*donkey",
      "ru": "**an animal that looks like a small horse with long ears*** (животное, похожее на маленькую лошадь с длинными ушами).",
      "audio": "a1-18-03.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "Так ты перестаёшь цепляться за русский как за костыль."
   },
   {
    "type": "h",
    "text": "Часть 2. Base и Strong adjectives — уходим от бесконечного very"
   },
   {
    "type": "p",
    "text": "Прилагательные делятся на две группы:"
   },
   {
    "type": "examples",
    "items": [
     {
      "en": "**Base (базовые, слабые)**",
      "ru": "качество по шкале, его можно усилить: *very cold, very big*.",
      "audio": "a1-18-04.mp3"
     },
     {
      "en": "**Strong (сильные, предельные)**",
      "ru": "уже содержат «очень» внутри: *freezing* (= уже очень холодный), *huge* (= уже очень большой). С *very* их **не используют**.",
      "audio": "a1-18-05.mp3"
     }
    ]
   },
   {
    "type": "p",
    "text": "==Главное правило сочетаемости=="
   },
   {
    "type": "table",
    "head": [
     "С base",
     "С strong"
    ],
    "rows": [
     [
      "**very**, **extremely**, **a bit**, **slightly**",
      "**absolutely**, **totally**, **completely**, **utterly**"
     ],
     [
      "very tired, a bit cold",
      "absolutely exhausted, totally freezing"
     ]
    ]
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "**Really** дружит с обоими: *really cold, really freezing*."
   },
   {
    "type": "check",
    "prompt": "Как сказать «Я чувствую себя хорошо»?",
    "options": [
     "I feel myself good",
     "I feel good",
     "I am feel good"
    ],
    "answer": 1,
    "why": "Myself здесь не нужен."
   },
   {
    "type": "h",
    "text": "Почему это поднимает уровень"
   },
   {
    "type": "list",
    "ordered": true,
    "items": [
     "**Богатый словарь.** Бесконечные *very big, very bad, very tired* звучат монотонно (уровень A2–B1). Замена на *enormous, terrible, exhausted* сразу переводит речь на B2–C1 — на экзаменах (IELTS, TOEFL, Cambridge) это прямо влияет на балл.",
     "**Точность.** *Furious* сильнее и точнее, чем *very angry*: сразу рисует картинку.",
     "**Естественность.** Носители редко говорят *very tasty* или *very dirty* — они скажут *delicious* и *filthy*. Так говорят в фильмах, сериалах и интервью."
    ]
   },
   {
    "type": "h",
    "sub": true,
    "text": "Сравни:"
   },
   {
    "type": "list",
    "ordered": false,
    "items": [
     "Новичок: *The weather was **very bad**, and I was **very wet** and **very cold**.* (бедно и по-детски)",
     "Продвинутый: *The weather was **awful**, and I was **soaked** and **freezing**.* (зрело, живо, уверенно)"
    ]
   },
   {
    "type": "h",
    "text": "Топ-12 пар"
   },
   {
    "type": "table",
    "head": [
     "Base",
     "Strong",
     "Перевод strong"
    ],
    "rows": [
     [
      "good",
      "**wonderful / fantastic / great**",
      "замечательный, отличный"
     ],
     [
      "bad",
      "**terrible / awful**",
      "ужасный"
     ],
     [
      "big",
      "**huge / enormous**",
      "огромный"
     ],
     [
      "small",
      "**tiny**",
      "крошечный"
     ],
     [
      "cold",
      "**freezing**",
      "ледяной"
     ],
     [
      "hot",
      "**boiling**",
      "кипящий, очень жаркий"
     ],
     [
      "tired",
      "**exhausted**",
      "обессиленный"
     ],
     [
      "angry",
      "**furious**",
      "разъярённый"
     ],
     [
      "happy",
      "**thrilled**",
      "в восторге"
     ],
     [
      "beautiful",
      "**gorgeous**",
      "ослепительный"
     ],
     [
      "funny",
      "**hilarious**",
      "уморительный"
     ],
     [
      "hungry",
      "**starving**",
      "умирающий от голода"
     ]
    ]
   },
   {
    "type": "p",
    "text": "Бонус: wet → **soaked** (промокший насквозь), dirty → **filthy** (грязнющий), tasty → **delicious** (восхитительный)."
   },
   {
    "type": "tip",
    "emoji": "💡",
    "text": "Учи **парами** и ставь их в одно предложение: *I'm not just tired, I'm **exhausted**!*"
   },
   {
    "type": "check",
    "prompt": "___ freezing:",
    "options": [
     "very",
     "absolutely",
     "a bit"
    ],
    "answer": 1,
    "why": "Сильные прилагательные — с absolutely."
   },
   {
    "type": "trap",
    "items": [
     {
      "bad": "I feel myself good",
      "good": "**I feel good.**",
      "why": ""
     },
     {
      "bad": "I am agree",
      "good": "**I agree.**",
      "why": ""
     },
     {
      "bad": "It depends from",
      "good": "**It depends on.**",
      "why": ""
     },
     {
      "bad": "I'm interested on / about",
      "good": "**I'm interested in.**",
      "why": ""
     },
     {
      "bad": "very delicious",
      "good": "**absolutely delicious / really delicious.**",
      "why": ""
     },
     {
      "bad": "absolutely tired",
      "good": "**absolutely exhausted / very tired.**",
      "why": ""
     },
     {
      "bad": "very freezing",
      "good": "**absolutely freezing / really freezing.**",
      "why": ""
     },
     {
      "bad": "I listen music",
      "good": "**I listen to music.**",
      "why": ""
     }
    ]
   }
  ],
  "quiz": [
   {
    "id": "a1-18-q01",
    "type": "choice",
    "tag": "vocabulary",
    "options": [
     "I feel myself good",
     "I feel good",
     "I am feel good",
     "Me feels good"
    ],
    "answer": 1,
    "prompt": "«Я чувствую себя хорошо».",
    "explain": "Myself здесь не нужен."
   },
   {
    "id": "a1-18-q02",
    "type": "choice",
    "tag": "vocabulary",
    "options": [
     "cold → hot",
     "tired → exhausted",
     "big → tiny",
     "angry → happy"
    ],
    "answer": 1,
    "prompt": "Какая пара base → strong верна?",
    "explain": "Exhausted — «очень уставший», сильная форма tired."
   },
   {
    "id": "a1-18-q03",
    "type": "fill",
    "tag": "vocabulary",
    "options": [
     "very",
     "absolutely",
     "a bit",
     "slightly"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "I'm ___ freezing!",
    "explain": "Strong — с absolutely."
   },
   {
    "id": "a1-18-q04",
    "type": "fill",
    "tag": "vocabulary",
    "options": [
     "absolutely",
     "totally",
     "very",
     "completely"
    ],
    "answer": 2,
    "prompt": "Вставь слово",
    "text": "It's ___ cold today.",
    "explain": "Base — с very."
   },
   {
    "id": "a1-18-q05",
    "type": "fill",
    "tag": "vocabulary",
    "options": [
     "from",
     "on",
     "of",
     "at"
    ],
    "answer": 1,
    "prompt": "Вставь слово",
    "text": "It depends ___ the weather.",
    "explain": "Depend всегда с on."
   },
   {
    "id": "a1-18-q06",
    "type": "choice",
    "tag": "vocabulary",
    "options": [
     "The food was very tasty",
     "The food was delicious",
     "The food was very delicious",
     "The food was absolutely tasty"
    ],
    "answer": 1,
    "prompt": "Как звучит естественнее?",
    "explain": "Носители говорят delicious, а не very tasty."
   },
   {
    "id": "a1-18-q07",
    "type": "fix",
    "tag": "vocabulary",
    "prompt": "Найди ошибку",
    "text": "I am agree with you.",
    "note": "",
    "answer": 1,
    "fixed": "I agree with you.",
    "explain": "Agree — уже глагол: I agree."
   },
   {
    "id": "a1-18-q08",
    "type": "build",
    "tag": "vocabulary",
    "prompt": "Собери: «Мне интересна музыка».",
    "tiles": [
     "I'm",
     "interested",
     "in",
     "music",
     "on",
     "interesting"
    ],
    "extra": 2,
    "answer": "I'm interested in music.",
    "explain": "Interested всегда с in: I'm interested in."
   },
   {
    "id": "a1-18-q09",
    "type": "choice",
    "tag": "vocabulary",
    "options": [
     "thrilled",
     "boiling",
     "starving",
     "tiny"
    ],
    "answer": 2,
    "prompt": "Strong-форма для «hungry»:",
    "explain": "Hungry → starving: «умираю с голоду»."
   },
   {
    "id": "a1-18-q10",
    "type": "type",
    "tag": "vocabulary",
    "prompt": "Скажи сильнее: «The film was very funny».",
    "answer": "The film was hilarious.",
    "accept": [
     "The film was absolutely hilarious.",
     "The film was really hilarious."
    ],
    "explain": "Funny → hilarious; с very сильную форму не ставят."
   },
   {
    "id": "a1-18-q11",
    "tag": "vocabulary",
    "type": "listen",
    "prompt": "Что ты услышал?",
    "audio": "I'm not just hungry, I'm starving!",
    "options": [
     "I'm not just hungry, I'm starving!",
     "I'm not just angry, I'm furious!",
     "I'm very hungry, I'm starving!",
     "I'm not hungry, I'm starving!"
    ],
    "answer": 0,
    "explain": "Hungry → starving: «умираю с голоду»."
   },
   {
    "id": "a1-18-q12",
    "tag": "vocabulary",
    "type": "type",
    "prompt": "Скажи сильнее: «The room was very small».",
    "answer": "The room was tiny.",
    "accept": [
     "The room was really tiny.",
     "The room was absolutely tiny."
    ],
    "explain": "Small → tiny; с very сильную форму не ставят."
   },
   {
    "id": "a1-18-q13",
    "tag": "vocabulary",
    "type": "fill",
    "prompt": "Вставь слово",
    "text": "I listen ___ music every day.",
    "options": [
     "to",
     "—",
     "at",
     "for"
    ],
    "answer": 0,
    "explain": "Listen всегда с to: listen to music."
   },
   {
    "id": "a1-18-q14",
    "tag": "vocabulary",
    "type": "choice",
    "prompt": "Какая пара base → strong верна?",
    "options": [
     "hot → boiling",
     "happy → angry",
     "small → huge",
     "good → bad"
    ],
    "answer": 0,
    "explain": "Boiling — «очень жаркий», сильная форма hot."
   }
  ],
  "summary": {
   "text": "Не переводи пословно, а учи **готовые блоки**: *It depends on, I agree, I feel good*. Base-прилагательные усиливай **very**, а лучше заменяй на strong (*tired → exhausted, cold → freezing*), которые идут с **absolutely**, а не с very.",
   "example": {
    "en": "I'm not just tired — I'm absolutely exhausted!",
    "ru": "Я не просто устал — я совершенно вымотан!"
   }
  }
 }
]);
