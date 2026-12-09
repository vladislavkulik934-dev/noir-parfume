import type { Product, StoreSettings } from "./types";


// 27 products from the owner's list. Category, notes and volume are left for the owner
// to confirm in the admin panel; photos are uploaded by the owner (no generated bottles).
const p = (id: string, name: string, price: number, i: number): Product => ({
  id, name, brandRef: "", category: "unisex", family: "", volumes: [{ ml: 0, price }],
  short: "", description: "", notes: { top: "", heart: "", base: "" }, image: "",
  status: "in_stock", createdAt: new Date(Date.UTC(2026, 11, 1, 0, 60 - i)).toISOString(),
});

export const SEED_PRODUCTS: Product[] = [
  p("clinique-happy-for-men", "Clinique Happy for Men", 800, 0),
  p("paco-rabanne-invictus", "Paco Rabanne Invictus", 800, 1),
  p("victoria-s-secret-bombshell", "Victoria's Secret Bombshell", 800, 2),
  p("lattafa-mallow-madness-give-me-love-gourmand", "Lattafa Mallow Madness Give Me Love Gourmand", 800, 3),
  p("lattafa-asad-zanzibar", "Lattafa Asad Zanzibar", 800, 4),
  p("paco-rabanne-fame", "Paco Rabanne Fame", 800, 5),
  p("black-afgano", "Black Afgano", 1000, 6),
  p("emporio-armani-stronger-with-you-freeze", "Emporio Armani Stronger With You Freeze", 800, 7),
  p("very-sexy-night", "Very Sexy Night", 800, 8),
  p("miss-dior", "Miss Dior", 800, 9),
  p("victoria-s-secret-bombshell-passion", "Victoria's Secret Bombshell Passion", 800, 10),
  p("dolce-gabbana-the-one", "Dolce & Gabbana The One", 800, 11),
  p("dolce-gabbana-q", "Dolce & Gabbana Q", 800, 12),
  p("lattafa-yara", "Lattafa Yara", 800, 13),
  p("moschino-toy-boy", "Moschino Toy Boy", 800, 14),
  p("paco-rabanne-1-million", "Paco Rabanne 1 Million", 800, 15),
  p("paco-rabanne-pure-xs", "Paco Rabanne Pure XS", 800, 16),
  p("carolina-herrera-bad-boy", "Carolina Herrera Bad Boy", 800, 17),
  p("carolina-herrera-good-girl", "Carolina Herrera Good Girl", 800, 18),
  p("jean-paul-gaultier-le-male-elixir", "Jean Paul Gaultier Le Male Elixir", 1500, 19),
  p("jean-paul-gaultier-scandal", "Jean Paul Gaultier Scandal", 1000, 20),
  p("draft-1", "Потрібно уточнити 1", 800, 21),
  p("draft-2", "Потрібно уточнити 2", 800, 22),
  p("draft-3", "Потрібно уточнити 3", 800, 23),
  p("draft-4", "Потрібно уточнити 4", 800, 24),
  p("draft-5", "Потрібно уточнити 5", 800, 25),
  p("draft-6", "Потрібно уточнити 6", 800, 26),
];

export const SEED_SETTINGS: StoreSettings = {
  phone: "+380 99 076 91 02",
  city: "",
  address: "",
  hours: "",
  delivery: "Доставка Новою поштою по всій Україні: у відділення, поштомат або кур'єром. Відправка в день замовлення.",
  payment: "Оплата при отриманні (накладений платіж) або переказ за реквізитами.",
  requisites: "Реквізити для переказу надішлемо після підтвердження замовлення.",
  adminEmail: "admin@noirparfum.ua",
  adminPassword: "noir2026",
};
