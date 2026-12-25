import links from "./staff-services.json";

/**
 * Specialists — names, roles (Altegio «specialization») and the procedures each one performs come from the studio's Altegio
 * (staff × services, scripts/staff.py; studio corrections there). Osteopathic approach — only Світлана Оленіна and Ольга Федюніна.
 * Photos: studio portraits sent by the client 2026-12-21 → public/team/<slug>.jpg (3:4).
 * `facts` — only what the studio itself published (Instagram); bios to be completed by the client (docs/STATUS.md).
 */
export type Kind = "manual" | "device";
export interface Master {
  id: number;
  slug: string;
  name: string;
  /** first name in the genitive — «Записатися до Світлани» */
  gen: string;
  role: string;
  kind: Kind;
  photo: string;
  facts?: string[];
}

export const TEAM: Master[] = [
  { id: 3100818, slug: "svitlana-olenina", name: "Світлана Оленіна", gen: "Світлани", role: "Ручний масаж, естетика тіла, остеопатичний підхід", kind: "manual", photo: "/team/svitlana-olenina.jpg",
    facts: ["Працює з остеопатичним підходом: окрім м’язового напруження, приділяє увагу зонам скутості, дисбалансу та обмеженої рухливості."] },
  { id: 3051360, slug: "olha-fediunina", name: "Ольга Федюніна", gen: "Ольги", role: "Ручний масаж, остеопатичний підхід", kind: "manual", photo: "/team/olha-fediunina.jpg",
    facts: ["Працює з остеопатичним підходом — робота завжди адаптується під стан тіла та індивідуальний запит.", "Уважність, турбота та якісний підхід до кожної гості — цінності, які Ольга поділяє з Osoblyva."] },
  { id: 3048107, slug: "yevheniia-zhmurina", name: "Євгенія Жмуріна", gen: "Євгенії", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/yevheniia-zhmurina.jpg" },
  { id: 3036273, slug: "ilona-rovna", name: "Ілона Ровна", gen: "Ілони", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/ilona-rovna.jpg" },
  { id: 2889490, slug: "nataliia-stryzhak", name: "Наталія Стрижак", gen: "Наталії", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/nataliia-stryzhak.jpg" },
  { id: 2840650, slug: "kateryna-voitiushenko", name: "Катерина Войтюшенко", gen: "Катерини", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/kateryna-voitiushenko.jpg" },
  { id: 2778176, slug: "yana-khablak", name: "Яна Хаблак", gen: "Яни", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/yana-khablak.jpg",
    facts: ["Пройшла навчання безпосередньо у фахівців AROSHA на фабриці бренду в Італії."] },
  { id: 2702429, slug: "maryna-klymenko", name: "Марина Клименко", gen: "Марини", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/maryna-klymenko.jpg" },
  { id: 2666102, slug: "kateryna-karataieva", name: "Катерина Каратаєва", gen: "Катерини", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/kateryna-karataieva.jpg" },
  { id: 2666099, slug: "anna-kulichenko", name: "Анна Куліченко", gen: "Анни", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/anna-kulichenko.jpg",
    facts: ["Відвідала Comfort Zone Village у Пармі — познайомилася з виробництвом, науковими розробками та філософією бренду."] },
];

const LINKS = links as Record<string, number[]>;
/** Altegio service (variant) ids this master performs. */
export const servicesOf = (id: number) => LINKS[String(id)] ?? [];
export const canDo = (id: number, serviceId: number) => servicesOf(id).includes(serviceId);
export const masterBySlug = (slug: string) => TEAM.find((m) => m.slug === slug);
export const firstName = (m: Master) => m.name.split(" ")[0];
