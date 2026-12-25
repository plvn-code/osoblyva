# OSOBLYVA massage & spa studio — сайт (Instagram @osoblyva_studio_)

**Говори с пользователем по-русски.** Сначала прочитай `docs/STATUS.md`.

- Клиент: студия апаратного/ручного масажу, естетики тіла та SPA, Дніпро, просп. Дмитра Яворницького, 72Б (ЖК «Люкс»),
  +380 99 192 77 01, щодня 9:00–20:00. Запис у студії ведеться в **Altegio** (n1221725.alteg.io, company 1167504).
- Бриф 2026-12-19: якісний преміальний дорогий сайт, **зручний онлайн-запис** + **продаж косметики**; кольори **білий,
  світло-сірий, світло-рожевий**; референси **od.p-de-p.com** (3 відео-колонки в hero, флоу запису «Салон→Послуга→Майстер→Час»)
  і **onebyone.ua** (білий преміальний магазин).
- Live preview: https://osoblyva-studio.vercel.app (Vercel team plvn1, `vercel deploy --prod --yes --scope plvn1`); GitHub plvn-code/osoblyva.
- Мова сайту — українська. Порт **3106**, Chrome. Next.js 15 (app router), без i18n, `node_modules` → symlink на `~/Desktop/nudes/node_modules`.

## Дані
- Прайс: `research/services.json` (знято з Altegio API віджета) → `python3 -I scripts/services.py` → `src/data/services.json`
  (напрями → групи → послуги, варіанти 60/90 хв злиті). Опис/фото напрямів — `DIR_META` у `src/lib/services.ts`.
- Спеціалісти: `src/data/team.ts` (студійні фото від клієнтки → `public/team/<slug>.jpg`, 3:4), хто що виконує —
  `src/data/staff-services.json` (Altegio staff × services, `scripts/staff.py`; виправлення студії — `STUDIO_FIX` там же). Розділ `/spetsialisty` + `/spetsialisty/<slug>`, запис `/zapys?m=<id>`.
  Next кешує оптимізовані фото за URL — при заміні фото міняй імʼя файлу.
- Магазин (2026-12-24): **повний асортимент брендів** за прайсами клієнтки — Comfort Zone, La Sultane de Saba, Colorescience,
  Bali Body, Emi Jay, Patchology, Thalgo, Collagen Rejuvenated, MARYMAX Home (669 товарів + відтінки/обʼєми). Прайси-таблиці — `research/shop/lists/`. Структура: `/magazyn` (бренди) → `/magazyn/<brand>` (опис бренду, фільтри
  Обличчя/Тіло/…, лінії/аромати, пошук) → `/magazyn/<brand>/<slug>` (`?v=<variant>`). Бренди й тексти — `src/data/shop.ts`.
  Конвеєр: `scripts/shop/cz.py` (comfortzoneskin.com.ua, артикул = код у бланку, ціна БЕЗ знижки), `bali.py` (thebeautyburo),
  `colorescience.py` (lullaby.ua, old_price) + `research/shop/colorescience_ua.json` (WC API colorescience.com.ua), La Sultane —
  Shopify-фід sinklitbeauty-partners.com.ua (за Cloudflare → тільки через Playwright у Chrome: fetch `/products.json`, зберегти в
  `research/shop/lsds_feed.json`; там ОПТ — роздріб з прайсу через таблицю `W2R` у build.py) → `build.py` (`catalog_raw.json`) →
  `images.py` (packshot на однаковий фон `BG` = `--card`, вирізка прямокутником без маски, масштаб; для Bali — офіційні фото balibodyco; результат у `public/goods/<brand>/`) → `src/data/catalog.json`
  (сервер) + `catalog-index.json` (кошик). Позиції бланку, яких немає на сайтах, — ціна з бланку (CZ: € × 49, Colorescience: $ × 46).
  Thalgo — `scripts/shop/thalgo.py` (WC Store API thalgo.com.ua) + xlsx-прайс через `scripts/shop/xlsx.py` (без openpyxl).
  Collagen Rejuvenated — `scripts/shop/rejuvenated.py --fetch` (OpenCart-сторінки collagen-rejuvenated.com.ua) + бланк `lists/rejuvenated.xlsx`.
  MARYMAX Home — `scripts/shop/marymax.py` (WC Store API marymax-home.com, лише аромадифузори, без Sample Set).
- Медіа: кадри й 8-сек. лупи з reels студії → `scripts/media.py` (`STILLS`/`CLIPS`, джерела `research/vid/*.mp4`) → `public/media`, `public/video`.
  CDN-посилання Instagram протухають — для нових кадрів перезняти `~/Desktop/_ig/osoblyva.json` (scrape.js) і `research/media.json`.
- Лого: SVG з Google Drive клієнтки → `src/components/Logo.tsx` (`LogoFull`, `Wordmark`, `LogoMark`), частини фарбуються CSS-змінними
  `--lg-main` / `--lg-tag` / `--lg-petal`. Фірмові кольори з її лого-дошок (2026-12-21): рожевий **#E5C7CD**, сірий **#777777**, білий
  («MASSAGE & SPA» і пелюстки в «O» білі). Шапка — сіре лого; футер — сірий фон, рожеве лого (як її дошка на сірому).

## Запис і замовлення
- `/zapys` — 4 кроки (процедура → майстер → день і час → контакти), `?s=<variant id>` або `?dir=<напрям>` для передвибору.
  `/api/booking` → Telegram адміністраторів (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`); без бота відповідає `direct: true` —
  текст копіюється, гостя дзвонить / пише в Instagram. Слоти — 9:00–20:00 крок 30 хв, адміністратор підтверджує в Altegio
  (реальна зайнятість Altegio не підтягується — див. STATUS).
- Магазин: кошик у localStorage (`src/lib/store.tsx`), `/checkout` → `/api/orders` → Telegram; сертифікати лише номіналами 1 000 / 2 000 / 3 000 / 5 000 / 10 000 / 15 000 ₴, не на процедуру, термін 6 місяців (`slug: "cert"`).

## Команди
```bash
./scripts/restart.sh                       # build + restart на порту з .port
npx tsc --noEmit && npm run lint           # має бути чисто
PY=~/Desktop/nudes/research/.venv/bin/python
python3 -I scripts/shop/cz.py && python3 -I scripts/shop/bali.py && python3 -I scripts/shop/colorescience.py
python3 -I scripts/shop/build.py && $PY -I scripts/shop/images.py [--only=<brand>]   # каталог магазину (bali.py emi-jay emijay — Emi Jay)
$PY -I scripts/media.py [name]             # кадри/відео з reels
node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]   # скриншоти (0 = desktop)
```

## Правила
- Команда студії — **«спеціалісти»**, ніколи «майстри» (прохання клієнтки 2026-12-25; `scripts/services.py` замінює й у текстах Altegio).
- Тільки факти з Instagram/Altegio клієнтки (прайс, адреса, рекомендації перед візитом, Community від 50 000 ₴, сертифікати 1 000–15 000 ₴).
- Преміальний стиль: світлі (300) капси з широким трекінгом, Cormorant italic для акцентів, без нумерації «01 —», лічильників, емодзі, marquee.
- Ніколи не став state-класи на `[data-reveal]`. Перевіряй 390 px і 1440 px.
