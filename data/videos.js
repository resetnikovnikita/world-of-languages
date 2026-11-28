/* WordDeck — подборка видео для перерыва (раз в 3 урока).
   Перерывов на уровень = уроков / 3:  A1 18→6 · A2 24→8 · B1 30→10 · B2 30→10 · C1 28→9  = 43 видео.
   Формат:
     [A1] … [C1]          — уровень, к которому относятся ссылки ниже
     [сцены] / [ролики]   — сцены из фильмов / ролики блогеров; показ чередуется: сцена → ролик → сцена…
     # …                  — комментарий, приложение его не читает
     одна ссылка = одна строка; начало можно указать через &t=95
   Все ссылки проверены 27.11.2026: видео открываются и разрешают встраивание. Все горизонтальные. */
window.VIDEO_LINKS = `
[A1]
[сцены]
# Форрест Гамп — «Жизнь как коробка шоколадных конфет»
https://www.youtube.com/watch?v=m6rXRAmaQiE
# В погоне за счастьем — сын и отец на баскетбольной площадке
https://www.youtube.com/watch?v=UZb2NOHPA2A
# Один дома — Кевин один в доме
https://www.youtube.com/watch?v=_qu4ZBCU6Fc
[ролики]
# Gordon Ramsay — 5 базовых кулинарных навыков (7:40)
https://www.youtube.com/watch?v=ZJy1ajvMU1k
# National Geographic — Солнечная система за 4 минуты (4:11)
https://www.youtube.com/watch?v=libKVRa01L8
# Mark Rober — трюк с арбузом для вечеринки (2:52)
https://www.youtube.com/watch?v=Q6vVuj3iggE

[A2]
[сцены]
# Рокки Бальбоа — речь Рокки сыну
https://www.youtube.com/watch?v=vyYDz_A6HO8
# Бэтмен: Начало — «Зачем мы падаем, Брюс?» (неофициальная загрузка, может пропасть)
https://www.youtube.com/watch?v=HIcGuFnl7ZU
# Назад в будущее — «1,21 гигаватт!»
https://www.youtube.com/watch?v=BDuZqYeNiOA
# Один дома — Кевин сбегает от грабителей
https://www.youtube.com/watch?v=mDUSjBiHYeY
[ролики]
# Joshua Weissman — лучший горячий шоколад, 4 способа (6:14)
https://www.youtube.com/watch?v=pn-W0DVQw8Y
# TED-Ed — что будет, если не пить воду (4:52)
https://www.youtube.com/watch?v=9iMGFqMmUFs
# BBC Earth — белый медведь против моржа (3:33)
https://www.youtube.com/watch?v=PvWLbK_mNw0
# Nick DiGiovanni — как приготовить идеальный стейк (17:42)
https://www.youtube.com/watch?v=G8xELw231qs

[B1]
[сцены]
# Тёмный рыцарь — Альфред: «Некоторые люди просто хотят видеть, как горит мир»
https://www.youtube.com/watch?v=SIYkhb2NjfE
# Бэтмен: Начало — Гордон и Бэтмен, карта Джокера
https://www.youtube.com/watch?v=KjeqOm6K1qQ
# Бэтмен: Начало — тренировка, разговор Брюса и Дюкарда
https://www.youtube.com/watch?v=LX32DQX0CpQ
# Человек-паук — «С большой силой приходит большая ответственность»
https://www.youtube.com/watch?v=kb4jEHmH_kU
# Паддингтон 2 — Паддингтон в тюрьме (британский английский)
https://www.youtube.com/watch?v=7tKwtj8I93M
[ролики]
# Jeff Nippard — как набрать мышцы и сбросить жир одновременно (10:49)
https://www.youtube.com/watch?v=M4K0s792wAU
# TED-Ed — загадка про шляпы заключённых (4:35)
https://www.youtube.com/watch?v=N5vJSNXPEwA
# Kurzgesagt — «Яйцо», короткий рассказ (8:06)
https://www.youtube.com/watch?v=h6fcK_fRYaI
# Mark Rober — самый большой бассейн из желе (10:28)
https://www.youtube.com/watch?v=DPZzrlFCD_I
# WIRED — Райан Рейнольдс и Джейк Джилленхол отвечают на вопросы из интернета (6:12)
https://www.youtube.com/watch?v=z2VZ_OGz0RU

[B2]
[сцены]
# Тёмный рыцарь — финал, монолог Гордона о Бэтмене
https://www.youtube.com/watch?v=QEBCT-Lsh-A
# Бэтмен: Начало — Брюс Уэйн и Кармайн Фальконе
https://www.youtube.com/watch?v=4DjGB-wPGkc
# Умница Уилл Хантинг — монолог Робина Уильямса на скамейке
https://www.youtube.com/watch?v=8GY3sO47YYo
# Побег из Шоушенка — Ред на комиссии по досрочному освобождению
https://www.youtube.com/watch?v=s0ADj-PzbF0
# Поймай меня, если сможешь — телефонный разговор Фрэнка и агента Хэнретти
https://www.youtube.com/watch?v=Zb8exHKOaK0
[ролики]
# Veritasium — зачем на водохранилище 96 миллионов чёрных шаров (12:07)
https://www.youtube.com/watch?v=uxPdPpi5W4o
# MKBHD — распаковка Samsung Galaxy Fold (5:05)
https://www.youtube.com/watch?v=x4yF3a3Zn4Y
# OverSimplified — Вторая мировая, часть 1 (13:46)
https://www.youtube.com/watch?v=_uk_6vfqwTA
# Top Gear — Bugatti Veyron против истребителя (8:42)
https://www.youtube.com/watch?v=7NZ9X9A2efA
# Vanity Fair — Билли Айлиш: одно интервью с разницей в год (10:58)
https://www.youtube.com/watch?v=Cm0MGnuRnH0

[C1]
[сцены]
# Дьявол носит Prada — Миранда и голубой свитер
https://www.youtube.com/watch?v=-rDTRuCOs9g
# Поймай меня, если сможешь — Фрэнк притворяется учителем
https://www.youtube.com/watch?v=PkGN64d2O2c
# Человек, который изменил всё — «Это моё предложение» (переговоры)
https://www.youtube.com/watch?v=Ofkb_7EnunM
# Игра в имитацию — взлом кода «Энигмы»
https://www.youtube.com/watch?v=SkETN-xENAM
# Король говорит! — речь короля
https://www.youtube.com/watch?v=wgJlse93dr8
[ролики]
# TED — Тим Урбан: в голове у мастера прокрастинации (14:04)
https://www.youtube.com/watch?v=arj7oStGLkU
# TED — Джеймс Вейтч: что будет, если ответить на спам (9:49)
https://www.youtube.com/watch?v=_QdPW8JrYzQ
# TED — Джулиан Трежер: как говорить, чтобы тебя хотели слушать (9:59)
https://www.youtube.com/watch?v=eIho2S0ZahI
# Vsauce — что будет, если все люди одновременно подпрыгнут (7:13)
https://www.youtube.com/watch?v=jHbyQ_AQP8c
`;
