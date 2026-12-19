/** Masters — names, roles and photos from the studio's Altegio booking page. `kind` decides who is offered in the booking step. */
export type Kind = "manual" | "device";
export interface Master { id: number; name: string; role: string; kind: Kind; photo: string; note?: string }

export const TEAM: Master[] = [
  { id: 3100818, name: "Світлана Оленіна", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/3100818.jpg", note: "Остеопатичний підхід" },
  { id: 3051360, name: "Ольга Федюніна", role: "Ручний масаж", kind: "manual", photo: "/team/3051360.jpg", note: "Остеопатичний підхід" },
  { id: 3048107, name: "Євгенія Жмуріна", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/3048107.jpg" },
  { id: 3036273, name: "Ілона Ровна", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/3036273.jpg" },
  { id: 2889490, name: "Наталія Стрижак", role: "Ручний масаж та естетика тіла", kind: "manual", photo: "/team/2889490.jpg" },
  { id: 2840650, name: "Катерина Войтюшенко", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/2840650.jpg" },
  { id: 2778176, name: "Яна Хаблак", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/2778176.jpg", note: "Навчання на фабриці AROSHA, Італія" },
  { id: 2702429, name: "Марина Клименко", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/2702429.jpg" },
  { id: 2666102, name: "Катерина Каратаєва", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/2666102.jpg" },
  { id: 2666099, name: "Анна Куліченко", role: "Апаратний масаж та естетика тіла", kind: "device", photo: "/team/2666099.jpg", note: "Comfort Zone Village, Парма" },
];
