// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export const clinic = {
  name: "Стоматологічна клініка 1",
  legalName: "ПП «СТОМАТОЛОГІЧНА КЛІНІКА 1»", // C-001
  phone: "+38 (068) 979 49 38", // C-003
  phoneHref: "tel:+380689794938",
  email: "stomat.klinika1@gmail.com", // C-003
  street: "вул. Щирецька, 36",
  landmark: "ТВК «Південний»", // C-002
  city: "Львів",
  postal: "79071",
  map: "https://maps.app.goo.gl/X1X7gaJfReG5QWBg8",
  facebook: "https://www.facebook.com/stomat.klinika1",
  instagram: "https://www.instagram.com/stomat.klinika1/",
  // C-024: Google Maps card of the clinic
  rating: { value: "4,9", of: "5", count: 522, countLabel: "522 відгуки в Google" },
} as const;

/** Opening hours, C-004. Day index: 0 = Sunday … 6 = Saturday (JS getDay). */
export const hours: { day: number; label: string; short: string; open: string | null; close: string | null }[] = [
  { day: 1, label: "Понеділок", short: "Пн", open: "09:00", close: "19:00" },
  { day: 2, label: "Вівторок", short: "Вт", open: "09:00", close: "19:00" },
  { day: 3, label: "Середа", short: "Ср", open: "09:00", close: "19:00" },
  { day: 4, label: "Четвер", short: "Чт", open: "09:00", close: "19:00" },
  { day: 5, label: "П'ятниця", short: "Пт", open: "09:00", close: "19:00" },
  { day: 6, label: "Субота", short: "Сб", open: "09:00", close: "15:00" },
  { day: 0, label: "Неділя", short: "Нд", open: null, close: null },
];

export const hoursShort = "Пн–Пт 9:00–19:00, Сб 9:00–15:00, Нд вихідний";

export interface PriceItem {
  name: string;
  /** Lowest value in hryvnias, used for the ruler. */
  min: number;
  /** Highest value when the price list gives a range. */
  max?: number;
  /** «від» before the price, only where the price list says so. */
  from?: boolean;
}

export interface Direction {
  id: string;
  /** Full name of the line of treatment (C-005). */
  name: string;
  /** Short label for the ruler button; the rest of the name goes to `note`. */
  short: string;
  note?: string;
  items: PriceItem[];
}

/** 7 lines of treatment (C-005) with prices from the clinic price list (company.products_services, C-006). */
export const directions: Direction[] = [
  {
    id: "hygiene",
    name: "Пародонтологія та професійна гігієна",
    short: "Пародонтологія",
    note: "та професійна гігієна",
    items: [
      { name: "Видалення зубних відкладень з поліруванням, 2 щелепи, ультразвук", min: 1300 },
      { name: "Закритий кюретаж Vector, 2 щелепи", min: 4500 },
    ],
  },
  {
    id: "aesthetic",
    name: "Естетична стоматологія",
    short: "Естетична стоматологія",
    items: [
      { name: "Фотополімерна пломба", min: 1000, from: true },
      { name: "Естетична реставрація", min: 1600, from: true },
      { name: "Відбілювання Philips Zoom, 2 щелепи", min: 4500 },
    ],
  },
  {
    id: "kids",
    name: "Дитяча стоматологія та лікування уві сні",
    short: "Дитяча стоматологія",
    note: "та лікування уві сні",
    items: [
      { name: "Герметизація фісур", min: 450, max: 650 },
      { name: "Видалення тимчасового зуба", min: 500 },
      { name: "Пломба тимчасового зуба", min: 700, max: 800 },
      { name: "Професійна гігієна", min: 800 },
      { name: "Фторування", min: 1000 },
    ],
  },
  {
    id: "orthodontics",
    name: "Ортодонтія (брекети, елайнери, пластинки)",
    short: "Ортодонтія",
    note: "брекети, елайнери, пластинки",
    items: [
      { name: "Елайнер", min: 3000, from: true },
      { name: "Ретейнер", min: 3000 },
      { name: "Знімний апарат", min: 4750 },
      { name: "Брекети металеві, 1 щелепа", min: 13000 },
      { name: "Брекети керамічні, 1 щелепа", min: 14000 },
      { name: "Брекети самолігуючі металеві, 1 щелепа", min: 16000 },
      { name: "Брекети самолігуючі керамічні, 1 щелепа", min: 17000 },
    ],
  },
  {
    id: "prosthetics",
    name: "Ортопедія (вініри, коронки, протезування)",
    short: "Ортопедія",
    note: "вініри, коронки, протезування",
    items: [
      { name: "Коронка металокерамічна", min: 4900 },
      { name: "Знімний пластинковий протез", min: 7500 },
      { name: "Коронка цирконієва", min: 8950 },
      { name: "Нейлоновий протез", min: 11000 },
      { name: "Бюгельний протез", min: 15000 },
    ],
  },
  {
    id: "implants",
    name: "Імплантологія та хірургічна стоматологія",
    short: "Імплантологія",
    note: "та хірургічна стоматологія",
    items: [
      { name: "Видалення постійного зуба", min: 900 },
      { name: "Складне видалення постійного зуба", min: 1200 },
      { name: "Видалення зуба мудрості", min: 3000, from: true },
      { name: "Імплантація, система Helix Bauer's", min: 15200 },
      { name: "Імплантація, система AnyRidge", min: 28200 },
      { name: "Імплантація, система Straumann", min: 51300 },
    ],
  },
  {
    id: "endo",
    name: "Ендодонтія (лікування під мікроскопом)",
    short: "Ендодонтія",
    note: "лікування під мікроскопом",
    items: [
      { name: "Пломбування каналу", min: 700 },
      { name: "1 канал", min: 950, from: true },
      { name: "3 канали", min: 1400, from: true },
      { name: "Видалення інструменту з каналу", min: 1500 },
      { name: "Первинне лікування каналу, 1 етап", min: 2000 },
      { name: "Вторинне лікування каналу", min: 2500 },
    ],
  },
];

/** Hryvnias with a thin space between thousands: 51300 → «51 300». */
export const uah = (n: number): string => n.toLocaleString("uk-UA").replace(/\s/g, " ");

export const priceText = (i: PriceItem): string =>
  `${i.from ? "від " : ""}${uah(i.min)}${i.max ? `–${uah(i.max)}` : ""} грн`;

/** Ruler domain: log scale from 400 to 60 000 грн (prices span 450 … 51 300). */
const LO = Math.log(400);
const HI = Math.log(60000);
export const pos = (n: number): number => +(((Math.log(n) - LO) / (HI - LO)) * 100).toFixed(2);
export const axisTicks = [500, 1000, 2000, 5000, 10000, 20000, 50000];

export const rangeOf = (d: Direction): { lo: number; hi: number } => {
  const vals = d.items.flatMap((i) => (i.max ? [i.min, i.max] : [i.min]));
  return { lo: Math.min(...vals), hi: Math.max(...vals) };
};
