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
- Майстри: `src/data/team.ts` (фото з Altegio → `public/team/<id>.jpg`; `kind` manual/device — кого пропонувати на кроці «Майстер»).
- Товари — **чернетка** (клієнтка надішле свій список): `src/data/products.ts`, бренди, які студія вже продає (Comfort Zone,
  La Sultane de Saba, Emi Jay, Bali Body). Ціни-заглушки. Фото: офіційні packshot з Shopify-фідів брендів (`research/{cz,cz2,lsds,emi,bali}.json`)
  → `scripts/products.py` (перетоновує фон у `BG` = `--card`, однаковий масштаб, вирізає чорний фон La Sultane + тінь) → `public/products/<slug>.jpg`.
- Медіа: кадри й 8-сек. лупи з reels студії → `scripts/media.py` (`STILLS`/`CLIPS`, джерела `research/vid/*.mp4`) → `public/media`, `public/video`.
  CDN-посилання Instagram протухають — для нових кадрів перезняти `~/Desktop/_ig/osoblyva.json` (scrape.js) і `research/media.json`.
- Лого: SVG з Google Drive клієнтки → `src/components/Logo.tsx` (`LogoFull`, `Wordmark`, `LogoMark`, колір = currentColor). Фірмовий рожевий #FFB4C4.

## Запис і замовлення
- `/zapys` — 4 кроки (процедура → майстер → день і час → контакти), `?s=<variant id>` або `?dir=<напрям>` для передвибору.
  `/api/booking` → Telegram адміністраторів (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`); без бота відповідає `direct: true` —
  текст копіюється, гостя дзвонить / пише в Instagram. Слоти — 9:00–20:00 крок 30 хв, адміністратор підтверджує в Altegio
  (реальна зайнятість Altegio не підтягується — див. STATUS).
- Магазин: кошик у localStorage (`src/lib/store.tsx`), `/checkout` → `/api/orders` → Telegram; сертифікати 1 000–15 000 ₴ (`slug: "cert"`).

## Команди
```bash
./scripts/restart.sh                       # build + restart на порту з .port
npx tsc --noEmit && npm run lint           # має бути чисто
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/products.py [slug]          # фото товарів
$PY -I scripts/media.py [name]             # кадри/відео з reels
node ~/Desktop/_ig/cdpshot.mjs <url> <out.png> <width> [mobile=1]   # скриншоти (0 = desktop)
```

## Правила
- Тільки факти з Instagram/Altegio клієнтки (прайс, адреса, правила, Community від 50 000 ₴, сертифікати 1 000–15 000 ₴).
- Преміальний стиль: світлі (300) капси з широким трекінгом, Cormorant italic для акцентів, без нумерації «01 —», лічильників, емодзі, marquee.
- Ніколи не став state-класи на `[data-reveal]`. Перевіряй 390 px і 1440 px.
