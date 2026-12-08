import b1 from "@/assets/bottle-1.jpg.asset.json";
import b2 from "@/assets/bottle-2.jpg.asset.json";
import b3 from "@/assets/bottle-3.jpg.asset.json";
import b4 from "@/assets/bottle-4.jpg.asset.json";
import type { Product, StoreSettings } from "./types";

const d = "2026-12-01T10:00:00.000Z";

export const SEED_PRODUCTS: Product[] = [
  { id: "good-girl", name: "Good Girl", brandRef: "Аналог Carolina Herrera", category: "women", family: "Квітково-східна",
    volumes: [{ ml: 50, price: 890 }, { ml: 100, price: 1490 }], short: "Тубероза, жасмин, какао та тонка.",
    description: "Сміливий і чуттєвий аромат-контраст: світла квіткова сторона та темна, солодка глибина какао й тонки. Для вечорів, коли хочеться бути в центрі уваги.",
    notes: { top: "Мигдаль, кава, бергамот", heart: "Тубероза, жасмин самбак, троянда", base: "Боби тонка, какао, ваніль, сандал" },
    image: b1.url, status: "new", createdAt: "2026-12-06T10:00:00.000Z" },
  { id: "erba-pura", name: "Erba Pura", brandRef: "Аналог Xerjoff", category: "unisex", family: "Фруктово-мускусна",
    volumes: [{ ml: 50, price: 990 }, { ml: 100, price: 1690 }], short: "Сицилійський апельсин, фрукти, білий мускус.",
    description: "Соковитий фруктовий шлейф, що тримається годинами. Яскравий старт цитрусів переходить у теплий мускус і амбру.",
    notes: { top: "Сицилійський апельсин, лимон, бергамот", heart: "Фруктовий акорд", base: "Білий мускус, ваніль, амбра" },
    image: b2.url, status: "new", createdAt: "2026-12-05T10:00:00.000Z" },
  { id: "oud-noir", name: "Oud Noir", brandRef: "Аналог Tom Ford", category: "men", family: "Деревна",
    volumes: [{ ml: 50, price: 1090 }], short: "Уд, рожеве дерево, кардамон і ветивер.",
    description: "Глибокий, димний аромат для впевнених. Благородний уд у поєднанні зі спеціями та сухими деревами.",
    notes: { top: "Рожеве дерево, кардамон", heart: "Уд, сандал", base: "Ветивер, боби тонка, амбра" },
    image: b3.url, status: "in_stock", createdAt: "2026-12-04T10:00:00.000Z" },
  { id: "baccarat-rouge", name: "Rouge 540", brandRef: "Аналог Maison Francis Kurkdjian", category: "unisex", family: "Амброва",
    volumes: [{ ml: 50, price: 1190 }, { ml: 100, price: 1990 }], short: "Шафран, жасмин, амброксан, кедр.",
    description: "Культовий кристалічний шлейф: повітряна солодкість паленого цукру, шафрану й амбри.",
    notes: { top: "Шафран, жасмин", heart: "Амбергріс, амброксан", base: "Ялицева смола, кедр" },
    image: b2.url, status: "in_stock", createdAt: "2026-12-03T10:00:00.000Z" },
  { id: "libre", name: "Libre", brandRef: "Аналог Yves Saint Laurent", category: "women", family: "Квітково-східна",
    volumes: [{ ml: 50, price: 890 }], short: "Лаванда, апельсиновий цвіт, ваніль.",
    description: "Аромат свободи: контраст прохолодної лаванди та гарячої ванілі з квітковим серцем.",
    notes: { top: "Лаванда, мандарин, чорна смородина", heart: "Апельсиновий цвіт, жасмин", base: "Ваніль, мускус, кедр" },
    image: b4.url, status: "in_stock", createdAt: "2026-12-02T10:00:00.000Z" },
  { id: "aventus", name: "Aventus", brandRef: "Аналог Creed", category: "men", family: "Фруктово-мускусна",
    volumes: [{ ml: 50, price: 1090 }, { ml: 100, price: 1790 }], short: "Ананас, береза, мускус, дубовий мох.",
    description: "Аромат лідерів: свіжість ананасу та бергамоту на фоні димної берези й мускусу.",
    notes: { top: "Ананас, бергамот, чорна смородина", heart: "Береза, пачулі, жасмин", base: "Мускус, дубовий мох, амбра" },
    image: b3.url, status: "in_stock", createdAt: "2026-12-01T10:00:00.000Z" },
  { id: "wood-sage", name: "Wood Sage & Sea Salt", brandRef: "Аналог Jo Malone", category: "unisex", family: "Цитрусова",
    volumes: [{ ml: 50, price: 790 }], short: "Морська сіль, шавлія, грейпфрут.",
    description: "Свіжий мінеральний аромат узбережжя: вітер, сіль і трави. Ідеальний на кожен день.",
    notes: { top: "Амбретта, грейпфрут", heart: "Морська сіль, водорості", base: "Шавлія, деревні ноти" },
    image: b1.url, status: "in_stock", createdAt: d },
  { id: "lost-cherry", name: "Lost Cherry", brandRef: "Аналог Tom Ford", category: "women", family: "Амброва",
    volumes: [{ ml: 50, price: 1090 }], short: "Вишня, гіркий мигдаль, лікер, тонка.",
    description: "Спокусливий гурманський аромат з насиченою вишнею, лікером і теплим деревним шлейфом.",
    notes: { top: "Чорна вишня, вишневий лікер, гіркий мигдаль", heart: "Слива, турецька троянда, жасмин", base: "Перуанський бальзам, тонка, сандал" },
    image: b4.url, status: "out_of_stock", createdAt: d },
];

export const SEED_SETTINGS: StoreSettings = {
  phone: "+380 99 076 91 02",
  city: "Київ",
  address: "Київ, Україна",
  hours: "Щодня 09:00–21:00",
  delivery: "Доставка Новою поштою по всій Україні: у відділення, поштомат або кур'єром. Відправка в день замовлення.",
  payment: "Оплата при отриманні (накладений платіж) або переказ за реквізитами.",
  requisites: "Реквізити для переказу надішлемо після підтвердження замовлення.",
  adminEmail: "admin@noirparfum.ua",
  adminPassword: "noir2026",
};
