# Статус — OSOBLYVA

## 2026-12-19 — перша версія
Готово: головна (відео-hero у 3 колонки з reels студії, напрями, онлайн-запис, магазин, сертифікат, команда, простір + Community,
контакти), `/poslugy` (повний прайс 80 позицій з Altegio), `/zapys` (4 кроки), `/magazyn` + картки товарів, `/sertyfikaty`,
`/checkout`, `/pro-studiyu` (команда, Community, правила), `/kontakty`, favicon/OG, 404, robots (noindex до запуску).

## Питання до клієнтки
1. **Список товарів** — надішле сама; зараз 27 позицій-чернеток (Comfort Zone, La Sultane de Saba, Emi Jay, Bali Body) з умовними цінами.
   Чи продаються також AROSHA, Styx, Thalgo, mesoestetic, Patchology (є в постах)?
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
