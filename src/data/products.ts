/**
 * DRAFT shop — the studio will send its real list. Brands are the ones the studio already sells (posts: Comfort Zone,
 * La Sultane de Saba, Emi Jay, Bali Body…). Prices are placeholders in ₴. Photos: official packshots re-toned to one
 * backdrop by scripts/products.py → public/products/<slug>.jpg.
 */
export type Cat = "face" | "body" | "spa" | "acc";
export interface Product {
  slug: string;
  brand: string;
  name: string;
  kind: string; // what it is, in Ukrainian
  cat: Cat;
  size: string;
  price: number;
  desc: string;
  use: string;
  isNew?: boolean;
  hit?: boolean;
}

export const CATS: { id: Cat; label: string; title: string }[] = [
  { id: "face", label: "Обличчя", title: "Догляд за обличчям" },
  { id: "body", label: "Тіло", title: "Догляд за тілом" },
  { id: "spa", label: "SPA вдома", title: "Аромати та SPA вдома" },
  { id: "acc", label: "Аксесуари", title: "Аксесуари" },
];

export const PRODUCTS: Product[] = [
  { slug: "cz-sublime-serum", brand: "Comfort Zone", name: "Sublime Skin Intensive Serum", kind: "Ліфтинг-сироватка для обличчя", cat: "face", size: "30 мл", price: 5950, hit: true,
    desc: "Концентрована сироватка для зрілої шкіри: допомагає зменшити видимість зморшок, повертає пружність і щільність. Легка текстура швидко вбирається.",
    use: "Вранці та ввечері 2–3 краплі на очищену шкіру обличчя й шиї перед кремом." },
  { slug: "cz-sublime-cream", brand: "Comfort Zone", name: "Sublime Skin Cream", kind: "Крем для пружності шкіри", cat: "face", size: "60 мл", price: 5750,
    desc: "Насичений крем для зрілої та сухої шкіри. Підтримує щільність і еластичність, робить шкіру м’якшою та більш наповненою.",
    use: "Нанесіть на обличчя й шию після сироватки, вранці та/або ввечері." },
  { slug: "cz-sublime-eye", brand: "Comfort Zone", name: "Sublime Skin Lift Eye Cream", kind: "Крем для шкіри навколо очей", cat: "face", size: "15 мл", price: 3650,
    desc: "Розгладжувальний крем з кофеїном і рослинними екстрактами. Зменшує вигляд набряклості та дрібних зморшок навколо очей.",
    use: "Легкими поплескуваннями від внутрішнього кута ока до зовнішнього, вранці та ввечері." },
  { slug: "cz-glow-drops", brand: "Comfort Zone", name: "Sublime Skin Precious Glow Drops", kind: "Двофазний еліксир сяйва", cat: "face", size: "30 мл", price: 4250, isNew: true,
    desc: "Легкий двофазний бленд для миттєвого сяйва та еластичності шкіри. Можна використовувати окремо або додавати кілька крапель у крем.",
    use: "Збовтайте флакон, нанесіть 3–4 краплі на обличчя або змішайте з кремом." },
  { slug: "cz-hydra-sorbet", brand: "Comfort Zone", name: "Hydramemory Rich Sorbet Cream", kind: "Зволожувальний крем-сорбет", cat: "face", size: "50 мл", price: 3450, hit: true,
    desc: "Зволожувальний крем для сухої та зневодненої шкіри, яка втратила сяйво. Ніжна текстура-сорбет залишає відчуття комфорту на весь день.",
    use: "Вранці та ввечері на очищену шкіру обличчя й шиї." },
  { slug: "cz-hydra-serum", brand: "Comfort Zone", name: "Hydramemory Water Source Serum", kind: "Зволожувальна сироватка", cat: "face", size: "30 мл", price: 3450,
    desc: "Свіжа легка сироватка, що активує зволоження шкіри. Добре поєднується з будь-яким кремом і підходить для щоденного використання.",
    use: "2–3 краплі на очищену шкіру перед кремом." },
  { slug: "cz-lip-balm", brand: "Comfort Zone", name: "Hydramemory Plumping Lip Balm", kind: "Бальзам для об’єму губ", cat: "face", size: "10 мл", price: 1150,
    desc: "Зволожувальний бальзам з ефектом сяйва: губи виглядають більш гладкими й наповненими, без відчуття липкості.",
    use: "Наносьте на губи протягом дня, як потрібно." },
  { slug: "cz-renight-oil", brand: "Comfort Zone", name: "Renight Oil", kind: "Нічна вітамінна олія", cat: "face", size: "30 мл", price: 2750,
    desc: "Живильна мультивітамінна олія для обличчя — нічний догляд для шкіри, якій бракує живлення та комфорту.",
    use: "Ввечері 3–4 краплі розігрійте в долонях і нанесіть на обличчя легкими рухами." },
  { slug: "cz-thermo-cream", brand: "Comfort Zone", name: "Body Strategist Thermo Cream", kind: "Термоактивний крем проти целюліту", cat: "body", size: "200 мл", price: 3400, hit: true,
    desc: "Щоденний догляд для зон з проявами целюліту. Термоефект відчувається одразу після нанесення — ідеально між курсами масажу.",
    use: "Масажними рухами на проблемні зони 1–2 рази на день. Ретельно вимийте руки після нанесення." },
  { slug: "cz-peel-scrub", brand: "Comfort Zone", name: "Body Strategist Peel Scrub", kind: "Скраб подвійної дії", cat: "body", size: "200 мл", price: 2350,
    desc: "Скраб з абразивними частинками та кислотами оновлює шкіру й готує її до наступних засобів догляду. Саме з нього починається експрес-догляд у студії.",
    use: "1–2 рази на тиждень на вологу шкіру, помасажуйте та змийте." },
  { slug: "cz-cryo-leg", brand: "Comfort Zone", name: "Body Strategist Cryo Leg Gel", kind: "Охолоджувальний гель для ніг", cat: "body", size: "200 мл", price: 2950,
    desc: "Гель з миттєвим відчуттям свіжості для втомлених ніг. Особливо приємний увечері та в спекотні дні.",
    use: "Нанесіть знизу вгору від стоп до стегон легкими дренажними рухами." },
  { slug: "cz-body-oil", brand: "Comfort Zone", name: "Body Strategist Oil", kind: "Олія для еластичності шкіри", cat: "body", size: "100 мл", price: 3000,
    desc: "Щільна масажна олія для зон, які втратили тонус, та для профілактики розтяжок. Робить шкіру м’якою й еластичною.",
    use: "Масажними рухами на суху або злегка вологу шкіру щодня." },
  { slug: "cz-collagen-cream", brand: "Comfort Zone", name: "Body Strategist Collagen Cream", kind: "Колагеновий крем для пружності", cat: "body", size: "250 мл", price: 3990, isNew: true,
    desc: "Зміцнювальний крем для тіла, який допомагає підтримувати пружність і еластичність шкіри. Ніжна текстура, приємний аромат.",
    use: "Щодня на все тіло, особливо на зони з втратою тонусу." },
  { slug: "cz-tranq-lotion", brand: "Comfort Zone", name: "Tranquillity Body Lotion", kind: "Ароматичне молочко для тіла", cat: "body", size: "200 мл", price: 2450,
    desc: "Шовковисте зволожувальне молочко з фірмовим заспокійливим ароматом Tranquillity — тим самим, що й у студії.",
    use: "Нанесіть на чисту шкіру після душу." },
  { slug: "lsds-body-milk-rose", brand: "La Sultane de Saba", name: "Lait Corporel Rose", kind: "Молочко для тіла «Троянда»", cat: "body", size: "200 мл", price: 1750,
    desc: "Зволожувальне молочко, натхненне східними ритуалами краси. Кремова текстура та ніжний аромат свіжої троянди.",
    use: "Щодня на чисту шкіру тіла масажними рухами." },
  { slug: "lsds-shea-loukoum", brand: "La Sultane de Saba", name: "Beurre de Karité Loukoum", kind: "Олія ши «Лукум»", cat: "body", size: "300 мл", price: 1850,
    desc: "Багате масло ши з солодким ароматом лукуму — завершальний крок ритуалу хамаму, яким ми закінчуємо SPA-ритуал у студії.",
    use: "Невелику кількість розігрійте в долонях і нанесіть на суху шкіру." },
  { slug: "lsds-scrub-loukoum", brand: "La Sultane de Saba", name: "Sels de Gommage Loukoum", kind: "Сольовий скраб «Лукум»", cat: "body", size: "300 г", price: 1950,
    desc: "Делікатний сольовий скраб для гладкої, оксамитової шкіри. Залишає ледь відчутний аромат і живильну плівку олій.",
    use: "1–2 рази на тиждень на вологу шкіру, помасажуйте й змийте." },
  { slug: "cz-tranq-oil", brand: "Comfort Zone", name: "Tranquillity Oil", kind: "Ароматична олія для тіла та ванни", cat: "spa", size: "200 мл", price: 4600, hit: true,
    desc: "Живильна олія для тіла та ванни з фірмовим ароматом Tranquillity. Перетворює вечірній душ на маленький SPA-ритуал.",
    use: "Нанесіть на вологу шкіру або додайте кілька крапель у ванну." },
  { slug: "cz-tranq-candle", brand: "Comfort Zone", name: "Tranquillity Candle", kind: "Ароматична свічка", cat: "spa", size: "280 г", price: 2500,
    desc: "Свічка з упізнаваним ароматом Tranquillity — той самий спокій, що й у наших кабінетах, тепер у вас удома.",
    use: "Перше горіння — до рівномірного розплавлення поверхні. Підрізайте ґніт до 5 мм." },
  { slug: "cz-magnesium-mist", brand: "Comfort Zone", name: "Tranquillity Magnesium Body Mist", kind: "Двофазний спрей для тіла", cat: "spa", size: "100 мл", price: 2150, isNew: true,
    desc: "Ароматичний спрей з магнієм, який робить шкіру шовковистою та дарує відчуття розслаблення.",
    use: "Збовтайте та розпиліть на тіло з відстані 15–20 см." },
  { slug: "lsds-edp-rose", brand: "La Sultane de Saba", name: "Eau de Parfum Rose", kind: "Парфумована вода «Троянда»", cat: "spa", size: "100 мл", price: 4750,
    desc: "Делікатний квітковий аромат розквітлої троянди — витончений і світлий.",
    use: "Нанесіть на зап’ястя та шию." },
  { slug: "lsds-beauty-oil", brand: "La Sultane de Saba", name: "Huile de Beauté Jasmin", kind: "Олія краси «Жасмин і тропічні квіти»", cat: "spa", size: "200 мл", price: 2200,
    desc: "Дорогоцінна олія для тіла та волосся, натхненна квітучими пейзажами Малайзії. Живить і дарує шкірі сяйво.",
    use: "На вологу шкіру після душу або на кінчики волосся." },
  { slug: "cz-dry-brush", brand: "Comfort Zone", name: "Dry Brush", kind: "Щітка для сухого масажу", cat: "acc", size: "1 шт", price: 1990,
    desc: "Щітка з бука та натуральної щетини сизалю для сухого масажу або використання в душі — для дренажного ефекту та гладкої шкіри.",
    use: "Рухи від стоп угору до серця, 3–5 хвилин перед душем." },
  { slug: "emi-clip-pink", brand: "Emi Jay", name: "Big Effing Clip", kind: "Краб для волосся, Pink Mochi", cat: "acc", size: "1 шт", price: 1650,
    desc: "Культовий великий краб, що тримає навіть густе волосся. Лімітований матовий дизайн зі стразами-зірками.",
    use: "Ідеальний, щоб прибрати волосся перед процедурою чи доглядом за обличчям." },
  { slug: "emi-scrunchie", brand: "Emi Jay", name: "Sweet Dreams Silk Scrunchie", kind: "Шовкова резинка", cat: "acc", size: "1 шт", price: 1350,
    desc: "Резинка зі 100% шовку для сну й щодня — не заломлює волосся і зберігає його гладким.",
    use: "Носіть на ніч або вдень замість звичайної резинки." },
  { slug: "emi-hair-milk", brand: "Emi Jay", name: "Heavenly Hair Milk", kind: "Молочко для волосся 3 в 1", cat: "acc", size: "100 мл", price: 1750,
    desc: "Легке молочко перед укладанням: полегшує розчісування, захищає від високих температур і зменшує пухнастість.",
    use: "Нанесіть на вологе волосся по довжині перед сушінням." },
  { slug: "bali-brush", brand: "Bali Body", name: "Body Blending Brush", kind: "Пензель для нанесення засобів", cat: "acc", size: "1 шт", price: 790,
    desc: "М’який щільний пензель для рівномірного нанесення засобів для тіла — без розводів.",
    use: "Розподіліть засіб круговими рухами по шкірі." },
];

/** «Recommended» order for the shop grid — brands and colours alternate. */
const REC = ["cz-sublime-serum", "lsds-body-milk-rose", "cz-thermo-cream", "emi-clip-pink", "cz-hydra-sorbet", "lsds-edp-rose", "cz-tranq-candle", "cz-dry-brush",
  "cz-glow-drops", "lsds-scrub-loukoum", "cz-peel-scrub", "emi-scrunchie", "cz-sublime-cream", "lsds-beauty-oil", "cz-tranq-oil", "bali-brush",
  "cz-hydra-serum", "lsds-shea-loukoum", "cz-collagen-cream", "emi-hair-milk"];
export const recRank = (slug: string) => { const i = REC.indexOf(slug); return i < 0 ? 99 : i; };

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand)));

/** Gift certificates — amounts from the studio's post (from 1 000 to 15 000 ₴). */
export const CERT_AMOUNTS = [1000, 2000, 3000, 5000, 10000, 15000];
