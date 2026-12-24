# Статус — OSOBLYVA

## 2026-12-19 — перша версія
Готово: головна (відео-hero у 3 колонки з reels студії, напрями, онлайн-запис, магазин, сертифікат, команда, простір + Community,
контакти), `/poslugy` (повний прайс 80 позицій з Altegio), `/zapys` (4 кроки), `/magazyn` + картки товарів, `/sertyfikaty`,
`/checkout`, `/pro-studiyu` (команда, Community, правила), `/kontakty`, favicon/OG, 404, robots (noindex до запуску).

## 2026-12-21 — правки клієнтки
- Палітра за її прикладом bloomstore.ua: пильна троянда #C0999E, нейтральний світло-сірий #F6F6F6, графітовий футер #393939
  (лого в шапці/футері, favicon, OG, кнопки, фон карток товарів перефарбовано). Нового файлу лого не було — лише новий відтінок.
- Нові студійні фото 10 спеціалістів → `public/team/<slug>.jpg`.
- Розділ «Спеціалісти»: `/spetsialisty` + сторінка кожної (`/spetsialisty/<slug>`) з процедурами та цінами, які вона реально
  виконує (Altegio staff × services → `scripts/staff.py` → `src/data/staff-services.json`), кнопка «Записатися до …» (`/zapys?m=<id>`).
  У записі майстри тепер фільтруються за цією картою.

- Лого-файли клієнтки (той самий вектор у фірмових кольорах): палітра сайту → рожевий #E5C7CD + сірий #777777 + білий;
  кнопки рожеві з темним текстом, футер сірий #777 з рожевим лого, favicon (рожевий знак на сірому), OG (сіре лого на рожевому).

## 2026-12-24 — повні каталоги брендів
- Магазин перебудовано: бренд → лінії/аромати → «обличчя / тіло / сонце / макіяж / аромати / набори», сторінка бренду з описом.
- Comfort Zone 142 (сайт бренду + позиції бланку: Thermal Mud, Cream Gel Megasize, Blend 30 мл), La Sultane 113, Colorescience 33
  лінійки з відтінками, Bali Body 39. Описи та фото — із сайтів, які надіслала клієнтка; ціни — без поточних знижок.
- Прибрано чернетки Emi Jay та інші — додамо, коли клієнтка надішле прайси.
- Не перенесено: 5 лімітованих наборів Comfort Zone «City» (Blue Horizons, Lanterns, Serenity, Sunset, Ochre) — їх немає на сайті
  бренду й немає фото; міні-пробники Colorescience (foil, без роздрібної ціни); свічка La Sultane OUD (немає у фіді дистрибʼютора).

## 2026-12-24 — Emi Jay
- 160 позицій: усі рядки прайсу (`scripts/shop/emijay_list.py`, РРЦ) + 14 моделей, які є в дистрибʼютора (thebeautyburo.com.ua,
  `bali.py emi-jay emijay`), але немає в прайсі. Позиції без сторінки в дистрибʼютора — фото з emijay.com, текст від тієї ж моделі.
  Лінії = моделі (Big Effing, Sweetheart, Lil, Petite, …), колекції (Toasted Sugar, Lychee Baby, Angel Hold, Eyelet) — у підзаголовку.
- Не додано (немає фото ніде): Petite Effing Clip Cherry Kiss, Petite Effing Clip Blueberry, Styling Brush Pink Chantilly.
- Червоні рядки прайсу збережено з позначкою `red` у catalog_raw.json — що вони означають (немає в наявності / знято)?

## 2026-12-24 — Patchology
- 38 карток (55 рядків прайсу офіційного дистрибʼютора ТОВ «Професіонал Кеа», `research/shop/lists/patchology.csv`, РРЦ;
  пачки 5/15/30 пар — варіанти однієї картки). Тексти й фото — fabo.ua (Nuxt, знято через Chrome → `patchology_fabo.json`).
- Не виставлено (позначки в прайсі): SOLD OUT — Lip Service, SmartMud Smooth, SmartMud Hydrate, SmartMud Duo Detox + Hydrate,
  Eye Want Cake 5 пар, The Glow Memo, Project: Undereye; coming soon — Firm Believer. Товари fabo поза прайсом не додавали.

## 2026-12-24 — Thalgo
- 123 картки з прайсу «ТНALGO 2026 Прайс Косметолог.xlsx» (`research/shop/lists/thalgo.xlsx`): лише роздрібні VT-позиції з «Рек. ціна»
  (кабінетні KT/BT-обʼєми пропущено). Тексти, склад і фото — thalgo.com.ua (WooCommerce Store API, `scripts/shop/thalgo.py` →
  `thalgo_site.json`); старі артикули прайсу → нові артикули сайту — `TH_ALIAS` у build.py. Еко-запаски — варіант «Еко-запаска»,
  BB-крем — відтінки Naturel / Doré / Ivory. Лінії = програми прайсу (Source Marine, Cold Cream Marine, Hyalu-Procollagène, …).
- **Ціни** = звичайна (без знижки) ціна thalgo.com.ua — вона ≈10 % вища за «Рек. ціну» прайсу; якщо на сайті товару немає — «Рек. ціна».
- Не додано: аромати для приміщень (VT20010, BT16019, BT23003, BT20001), засоби після депіляції VT18007, VT18005, старі
  антицелюлітні VT17021, VT15027, VT15022 (немає на сайті), Revitalising Marine Scrub VT22008 (немає фото).

## 2026-12-24 — Collagen Rejuvenated
- 15 карток = усі 18 рядків бланку «Бланк Collagen Rejuvenated партнери» (`research/shop/lists/rejuvenated.xlsx`), ціна —
  «Ціна для продажу» (збігається з сайтом). Смузі Банан / Шоколад / Полуниця — одна картка зі смаками. Тексти, склад, фото —
  collagen-rejuvenated.com.ua (OpenCart, `scripts/shop/rejuvenated.py [--fetch]` → `rejuvenated_site.json`).
- Не додано: 13 комбо-наборів сайту (Collagen Powder + H3O, Female Hormone + Calm тощо, курс на 3 місяці) — їх немає в бланку.
- Підпис варіантів: «Смак», «Формат» (еко-запаски Thalgo), «Відтінок», «Кількість», «Обʼєм».

## 2026-12-24 — MARYMAX Home
- 6 аромадифузорів з категорії marymax-home.com/product-category/aromadyfuzory (`scripts/shop/marymax.py`, WooCommerce Store API +
  акордеон «Ноти аромату» / «Як користуватись»). Обʼєми 100 мл / 150 мл / 100 мл Pink Edition — варіанти, свої фото й ціни;
  ціни — початкові, без знижки (1 250 / 1 650 ₴). Емодзі з текстів бренду прибрано. Фото — студійні на сірому градієнті бренду
  (обрізані до 4:5), плитка бренду — фото на всю половину (`coverFull`).
- Не додано на прохання клієнтки: Набір ароматів Sample Set 6 × 5 мл; також «Тестовий товар» сайту.

## Питання до клієнтки
0a. Ціни Comfort Zone = ціни офіційного сайту (бланк € × 49). Якщо курс зміниться — оновити? Рукавичка Кесса (La Sultane) — немає
   в прайсі, поставлено ≈520 ₴; потрібна її роздрібна ціна. Чи потрібні набори «City» та свічка OUD?
0. **Біо спеціалістів**: досвід, освіта, сертифікати, улюблені процедури — зараз лише факти з Instagram (остеопатичний підхід
   Ольги й Світлани, навчання Яни в AROSHA, Анни в Comfort Zone Village).
1. **Список товарів** — надішле сама; зараз 27 позицій-чернеток (Comfort Zone, La Sultane de Saba, Emi Jay, Bali Body) з умовними цінами.
   Чи продаються також AROSHA, Styx, mesoestetic (є в постах)? Thalgo: ціни сайту (≈+10 % до «Рек. ціни») чи ціни прайсу? Rejuvenated: чи додати комбо-набори з сайту?
2. **Telegram для заявок**: створити бота й дати TOKEN + chat id адміністраторів (зараз заявка копіюється й відкривається дзвінок/Instagram).
3. **Altegio**: залишаємо запис через сайт → адміністратор, чи підключити віджет/API Altegio з реальними вільними слотами
   (потрібен partner-токен Altegio)?
4. Тривалість процедур, де її немає в Altegio (обгортання, тейпування, догляди Comfort Zone, SPA La Sultane — у пості 90 хв).
5. Фото команди: у Ілони Ровної фото з іншим фоном — чи є студійне?
6. Термін дії сертифіката, чи можна оплатити сертифікат онлайн.
7. Домен (наприклад osoblyva.com.ua) і чи ставити бейдж «Developed by superio».

## Публікація
- GitHub: https://github.com/plvn-code/osoblyva (public, main).
- Превʼю: https://osoblyva-studio.vercel.app — **власний Vercel (команда plvn1)**: токен у ~/.vercel-crm недійсний, а CLI-логін
  не має права створювати проєкти в vladgogals-projects. Передеплой: `vercel deploy --prod --yes --scope plvn1`.
