/**
 * Shop: brands the studio works with (client's price lists, 2026-12-24). Products: src/data/catalog.json, built by
 * scripts/shop/{cz,bali,colorescience}.py + build.py + images.py from the brands' Ukrainian sites (texts, photos, regular
 * prices) and the studio's own price lists (full assortment, retail prices).
 */
export type BrandId = "comfort-zone" | "la-sultane-de-saba" | "colorescience" | "bali-body" | "emi-jay" | "patchology" | "thalgo" | "rejuvenated" | "marymax";
export type Area = "face" | "body" | "sun" | "makeup" | "home" | "sets" | "acc" | "inner";

export interface Brand {
  id: BrandId;
  name: string;
  origin: string;
  tagline: string;
  intro: string[];
  /** filter order of product lines inside the brand */
  lines: string[];
  linesLabel: string;
  cover: string;
  /** cover is a full studio photo (not a packshot on the card backdrop) → fill the tile half */
  coverFull?: boolean;
}

export const BRANDS: Brand[] = [
  {
    id: "comfort-zone",
    name: "Comfort Zone",
    origin: "Італія · Парма",
    tagline: "Conscious skin science",
    intro: [
      "Італійський бренд професійної косметики з Парми, частина Davines Group і сертифікована B Corporation. Comfort Zone поєднує клінічно доведену ефективність, високий відсоток інгредієнтів природного походження та відповідальне ставлення до планети.",
      "Саме на засобах Comfort Zone наші спеціалісти проводять догляди за обличчям і тілом, а навчання проходили на заводі Comfort Zone у Пармі. Підкажемо, як продовжити ефект процедур удома.",
    ],
    lines: ["Sublime Skin", "Hydramemory", "Skin Regimen", "Luminant", "Remedy", "Renight", "Active Pureness", "Essential", "Body Strategist", "Tranquillity", "Specialist", "Sun Soul", "Набори", "Аксесуари"],
    linesLabel: "Лінії",
    cover: "/goods/comfort-zone/hydramemory-rich-sorbet-cream-12107.jpg",
  },
  {
    id: "la-sultane-de-saba",
    name: "La Sultane de Saba",
    origin: "Франція · Париж",
    tagline: "Ритуали краси Сходу",
    intro: [
      "Французький бренд, натхненний давніми ритуалами краси Сходу — від марокканського хамаму до аюрведи. Кожна колекція — це окрема подорож: Тадж Палас, Малайзія, Балі, Удаіпур, троянда, лукум.",
      "У студії ми проводимо 90-хвилинний SPA-ритуал La Sultane de Saba — а вдома продовжити його допоможуть молочко, олії краси, масло каріте та скраби улюбленого аромату.",
    ],
    lines: ["Троянда", "Тадж Палас", "Аюрведа", "Амбра · Мускус · Сандал", "Малайзія", "Балі", "Таїті", "Удаіпур", "Зелений чай · Імбир", "Квіти апельсину", "Лукум", "Ритуал хаммам", "Еліксир нареченої", "Золото", "Арган", "Морква", "Алоє вера", "Мінеральна лінія", "Для чоловіків", "Парфуми", "Лімітована колекція"],
    linesLabel: "Аромати",
    cover: "/goods/la-sultane-de-saba/maslo-krasy-troianda-30040.jpg",
  },
  {
    id: "colorescience",
    name: "Colorescience",
    origin: "США",
    tagline: "Мінеральний захист і макіяж",
    intro: [
      "Американський бренд мінеральної косметики та сонцезахисту, який рекомендують дерматологи й косметологи. Лише мінеральні фільтри, технологія EnviroScreen® — захист від ультрафіолету, блакитного світла, забруднень та інфрачервоного випромінювання.",
      "Сонцезахисні пудри з пензлем, флюїди й креми SPF 50, мінеральний макіяж і космецевтика для чутливої шкіри та пігментації.",
    ],
    lines: ["UV-захист", "Мінеральна косметика", "Макіяж", "Космецевтика"],
    linesLabel: "Категорії",
    cover: "/goods/colorescience/brush-on-shield.jpg",
  },
  {
    id: "bali-body",
    name: "Bali Body",
    origin: "Австралія",
    tagline: "Засмага й сяйво шкіри",
    intro: [
      "Австралійський бренд засобів для засмаги, автозасмаги та догляду за тілом. Натуральні олії, рівний природний відтінок і легкий доглядовий ефект — для сяйва шкіри цілий рік.",
      "Олії для засмаги з SPF, експрес-автозасмага за годину, засоби для обличчя та аксесуари для ідеального нанесення.",
    ],
    lines: ["Автозасмага для тіла", "Автозасмага для обличчя", "Сонцезахисні засоби", "Догляд за тілом", "Аксесуари"],
    linesLabel: "Категорії",
    cover: "/goods/bali-body/light-medium-self-tanning-mousse-lmsse.jpg",
  },
  {
    id: "emi-jay",
    name: "Emi Jay",
    origin: "США · Лос-Анджелес",
    tagline: "Аксесуари для волосся",
    intro: [
      "Бренд аксесуарів для волосся з Лос-Анджелеса, який прославився культовими крабиками Big Effing Clip — достатньо великими, щоб утримати густе волосся, і достатньо гарними, щоб носити їх щодня.",
      "Крабики всіх розмірів, заколки Popstar і Papillon, квіти Super Bloom, шовкові й вʼязані резинки, щітки з натуральної щетини та косметички — у ніжних відтінках і лімітованих колекціях Toasted Sugar, Lychee Baby, Angel Hold.",
    ],
    lines: ["Big Effing Clip", "Sweetheart Clip", "Lil Effing Clip", "Petite Effing Clip", "Half Moon · Mini Moon", "Super Bloom", "Baby Sets", "Popstar Clips", "Papillon Clip", "Резинки", "Щітки та гребінці", "Косметички та маски"],
    linesLabel: "Моделі",
    cover: "/goods/emi-jay/big-effing-clip-in-s-more-love.jpg",
  },
  {
    id: "patchology",
    name: "Patchology",
    origin: "США",
    tagline: "Патчі та маски миттєвої дії",
    intro: [
      "Американський бренд, який народився з медичних розробок: фахівці, що створювали патчі для хірургії, застосували свої знання в косметиці. Так зʼявилися патчі й маски Patchology — догляд, який дає видимий результат за 5–10 хвилин.",
      "Гідрогелеві та тканинні патчі для зони навколо очей, маски для обличчя, рук і ніг, детокс-маски SmartMud і святкові набори — з пептидами, колагеном, гіалуроновою кислотою, кофеїном і рослинними екстрактами.",
    ],
    lines: ["FlashPatch", "Moodpatch", "Serve Chilled", "Hydrogel", "Moodmask", "RareCycle", "SmartMud", "Skin Remedy", "Limited Life", "Special Treatments", "Набори"],
    linesLabel: "Лінії",
    cover: "/goods/patchology/flashpatch-eye-gels.jpg",
  },
  {
    id: "thalgo",
    name: "Thalgo",
    origin: "Франція",
    tagline: "La beauté marine",
    intro: [
      "Французький бренд морської косметики, заснований у 1964 році: Thalgo першим перетворив силу океану — водорості, морську воду, мінерали й мікроводорості — на професійний догляд за шкірою. Сьогодні бренд працює у SPA та косметологічних кабінетах більш ніж 90 країн.",
      "Програми для обличчя — від зволоження Source Marine і живлення Cold Cream Marine до антивікових Hyalu-Procollagène, Silicium Lift, Exception Marine і Prodige des Océans; ритуали для тіла «Морські подорожі», догляд за фігурою, сонцезахист і морські нутрицевтики. Підкажемо, як продовжити ефект процедур удома.",
    ],
    lines: ["Очищення", "Відлущення", "Shot Masks", "Pureté Marine", "Cica Marine", "Cold Cream Marine", "Source Marine", "Lumière Marine", "Морські пілінги", "Spiruline Boost", "Hyalu-Procollagène", "Silicium Lift", "Exception Marine", "Prodige des Océans", "Thalgomen", "Сонце Рив'єри", "Очищення тіла", "Живлення тіла", "Легкість ніг", "Французька Рив'єра", "Індійський океан", "Острови Тихого океану", "Схуднення", "Трав'яні настої", "Нутрицевтики"],
    linesLabel: "Програми",
    cover: "/goods/thalgo/hydrating-melting-cream-vt22018.jpg",
  },
  {
    id: "rejuvenated",
    name: "Collagen Rejuvenated",
    origin: "Велика Британія · Лондон",
    tagline: "Краса зсередини",
    intro: [
      "Британський бренд питного колагену та нутрицевтиків, який у 2009 році заснувала Кетрін Данзі. Rejuvenated — переможець численних міжнародних beauty awards: формули зі 100 % активних інгредієнтів, без барвників, ароматизаторів і консервантів.",
      "Морський колаген 10 000 мг з ягодами асаї, клітинне зволоження H3O, капсули для сяйва шкіри, гормонального балансу, спокою та відновлення клітин, протеїнові смузі. Догляд, що доповнює процедури зсередини.",
    ],
    lines: ["Колаген", "Клітинне зволоження", "Капсули", "Протеїн", "Набори", "Аксесуари"],
    linesLabel: "Лінії",
    cover: "/goods/rejuvenated/collagen-powder.jpg",
  },
  {
    id: "marymax",
    name: "MARYMAX Home",
    origin: "Україна",
    tagline: "Інтерʼєрна парфумерія",
    intro: [
      "Український бренд інтерʼєрної парфумерії: авторські композиції на чистих ефірних оліях, що перетворюють аромат на елемент невидимого дизайну простору. Формула безпечна для людей і тварин.",
      "Шість ароматів — від цитрусового I. Amour до лісового VI. Solitude — у матових флаконах 100 і 150 мл та в лімітованій Pink Edition. Більше паличок — насиченіше звучання, менше — ніжний фон. А лінія Iconic — парфумовані крем для тіла, гель для душу й крем для рук.",
    ],
    lines: ["Аромадифузори", "Iconic"],
    linesLabel: "Лінії",
    cover: "/goods/marymax/amour-mx25165.jpg",
    coverFull: true,
  },
];

export const AREAS: { id: Area; label: string }[] = [
  { id: "face", label: "Обличчя" },
  { id: "body", label: "Тіло" },
  { id: "sun", label: "Сонце" },
  { id: "makeup", label: "Макіяж" },
  { id: "home", label: "Аромати й дім" },
  { id: "sets", label: "Набори" },
  { id: "acc", label: "Аксесуари" },
  { id: "inner", label: "Нутрицевтики" },
];

export const brandById = (id: string) => BRANDS.find((b) => b.id === id);

/** Gift certificates — amounts from the studio's post (from 1 000 to 15 000 ₴). */
export const CERT_AMOUNTS = [1000, 2000, 3000, 5000, 10000, 15000];
