/** Studio facts — from Instagram @osoblyva_studio_ and the studio's Altegio booking page (n1221725.alteg.io). */
export const site = {
  name: "OSOBLYVA",
  full: "OSOBLYVA massage & spa studio",
  tagline: "massage & spa studio",
  city: "Дніпро",
  address: "просп. Дмитра Яворницького, 72Б",
  addressNote: "ЖК «Люкс»",
  phone: "+380 99 192 77 01",
  phoneHref: "tel:+380991927701",
  hours: "Щодня 9:00 – 20:00",
  open: 9,
  close: 20,
  instagram: "osoblyva_studio_",
  instagramUrl: "https://www.instagram.com/osoblyva_studio_/",
  altegio: "https://n1221725.alteg.io/",
  maps: "https://www.google.com/maps/search/?api=1&query=48.47057854,35.03569573",
  lat: 48.47057854,
  lng: 35.03569573,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3106",
  currency: "₴",
} as const;

export const NAV = [
  { href: "/poslugy", label: "Послуги та ціни" },
  { href: "/magazyn", label: "Магазин" },
  { href: "/sertyfikaty", label: "Сертифікати" },
  { href: "/spetsialisty", label: "Спеціалісти" },
  { href: "/pro-studiyu", label: "Про студію" },
  { href: "/kontakty", label: "Контакти" },
] as const;
