import i0 from "@/assets/products/clinique-happy-for-men.jpg.asset.json";
import i1 from "@/assets/products/paco-rabanne-invictus.jpg.asset.json";
import i2 from "@/assets/products/victoria-s-secret-bombshell.jpg.asset.json";
import i3 from "@/assets/products/lattafa-mallow-madness.jpg.asset.json";
import i4 from "@/assets/products/lattafa-asad-zanzibar.jpg.asset.json";
import i5 from "@/assets/products/paco-rabanne-fame.jpg.asset.json";
import i6 from "@/assets/products/black-afgano.jpg.asset.json";
import i7 from "@/assets/products/stronger-with-you-freeze.jpg.asset.json";
import i8 from "@/assets/products/very-sexy-night.jpg.asset.json";
import i9 from "@/assets/products/miss-dior.jpg.asset.json";
import i10 from "@/assets/products/bombshell-passion.jpg.asset.json";
import i11 from "@/assets/products/dg-the-one.jpg.asset.json";
import i12 from "@/assets/products/dg-q.jpg.asset.json";
import i13 from "@/assets/products/lattafa-yara.jpg.asset.json";
import i14 from "@/assets/products/moschino-toy-boy.jpg.asset.json";
import i15 from "@/assets/products/paco-rabanne-1-million.jpg.asset.json";
import i16 from "@/assets/products/paco-rabanne-pure-xs.jpg.asset.json";
import i17 from "@/assets/products/carolina-herrera-bad-boy.jpg.asset.json";
import i18 from "@/assets/products/carolina-herrera-good-girl.jpg.asset.json";
import i19 from "@/assets/products/jpg-le-male-elixir.jpg.asset.json";
import i20 from "@/assets/products/jpg-scandal.jpg.asset.json";
import i21 from "@/assets/products/versace-man-eau-fraiche.jpg.asset.json";
import i22 from "@/assets/products/invictus-victory-elixir.jpg.asset.json";
import i23 from "@/assets/products/ysl-mon-paris.jpg.asset.json";
import i24 from "@/assets/products/miss-dior-blooming-bouquet.jpg.asset.json";
import i25 from "@/assets/products/tiziana-terenzi-velorum.jpg.asset.json";
import i26 from "@/assets/products/jpg-le-male-blue.jpg.asset.json";
import type { Category, Product, StoreSettings } from "./types";


// 27 products from the owner's photos. Volumes were supplied by the owner; notes are left for the owner to fill in.
const p = (id: string, name: string, category: Category, price: number, image: string, i: number, ml = 0): Product => ({
  id, name, brandRef: "", category, family: "", volumes: [{ ml, price }],
  short: "", description: "", notes: { top: "", heart: "", base: "" }, image,
  status: "in_stock", createdAt: new Date(Date.UTC(2026, 11, 1, 0, 60 - i)).toISOString(),
});

export const SEED_PRODUCTS: Product[] = [
  p("clinique-happy-for-men", "Clinique Happy for Men", "men", 800, i0.url, 0, 100),
  p("paco-rabanne-invictus", "Paco Rabanne Invictus", "men", 800, i1.url, 1, 100),
  p("victoria-s-secret-bombshell", "Victoria's Secret Bombshell", "women", 800, i2.url, 2, 100),
  p("lattafa-mallow-madness", "Lattafa Mallow Madness Give Me Love Gourmand", "women", 800, i3.url, 3, 75),
  p("lattafa-asad-zanzibar", "Lattafa Asad Zanzibar", "men", 800, i4.url, 4, 100),
  p("paco-rabanne-fame", "Paco Rabanne Fame", "women", 800, i5.url, 5, 80),
  p("black-afgano", "Black Afgano", "unisex", 1000, i6.url, 6, 30),
  p("stronger-with-you-freeze", "Emporio Armani Stronger With You Freeze", "men", 800, i7.url, 7, 100),
  p("very-sexy-night", "Very Sexy Night", "women", 800, i8.url, 8, 100),
  p("miss-dior", "Miss Dior", "women", 800, i9.url, 9, 100),
  p("bombshell-passion", "Victoria's Secret Bombshell Passion", "women", 800, i10.url, 10, 100),
  p("dg-the-one", "Dolce & Gabbana The One", "women", 800, i11.url, 11, 75),
  p("dg-q", "Dolce & Gabbana Q", "women", 800, i12.url, 12, 100),
  p("lattafa-yara", "Lattafa Yara", "women", 800, i13.url, 13, 100),
  p("moschino-toy-boy", "Moschino Toy Boy", "men", 800, i14.url, 14, 100),
  p("paco-rabanne-1-million", "Paco Rabanne 1 Million", "men", 800, i15.url, 15, 100),
  p("paco-rabanne-pure-xs", "Paco Rabanne Pure XS", "men", 800, i16.url, 16, 100),
  p("carolina-herrera-bad-boy", "Carolina Herrera Bad Boy", "men", 800, i17.url, 17, 100),
  p("carolina-herrera-good-girl", "Carolina Herrera Good Girl", "women", 800, i18.url, 18, 80),
  p("jpg-le-male-elixir", "Jean Paul Gaultier Le Male Elixir", "men", 1500, i19.url, 19, 125),
  p("jpg-scandal", "Jean Paul Gaultier Scandal", "men", 1000, i20.url, 20, 100),
  p("versace-man-eau-fraiche", "Versace Man Eau Fraiche", "men", 800, i21.url, 21, 100),
  p("invictus-victory-elixir", "Paco Rabanne Invictus Victory Elixir", "men", 800, i22.url, 22, 100),
  p("ysl-mon-paris", "Yves Saint Laurent Mon Paris (уточнити версію)", "women", 800, i23.url, 23, 90),
  p("miss-dior-blooming-bouquet", "Miss Dior Blooming Bouquet", "women", 800, i24.url, 24, 100),
  p("tiziana-terenzi-velorum", "Tiziana Terenzi Velorum", "unisex", 800, i25.url, 25, 100),
  p("jpg-le-male-blue", "Jean Paul Gaultier Le Male (уточнити версію)", "men", 800, i26.url, 26, 125),
];

const PREVIOUS_DEFAULT_VOLUMES: Record<string, number> = {
  "lattafa-mallow-madness": 100,
  "black-afgano": 100,
};

const PREVIOUS_SEED_IMAGES: Record<string, string> = {
  "clinique-happy-for-men": i0.url,
  "paco-rabanne-invictus": i1.url,
  "victoria-s-secret-bombshell": i2.url,
  "lattafa-mallow-madness": i3.url,
  "lattafa-asad-zanzibar": i4.url,
  "paco-rabanne-fame": i5.url,
  "black-afgano": i6.url,
  "stronger-with-you-freeze": i7.url,
  "very-sexy-night": i8.url,
  "miss-dior": i9.url,
  "bombshell-passion": i10.url,
  "dg-the-one": i11.url,
  "dg-q": i12.url,
  "lattafa-yara": i13.url,
  "moschino-toy-boy": i14.url,
  "paco-rabanne-1-million": i15.url,
  "paco-rabanne-pure-xs": i16.url,
  "carolina-herrera-bad-boy": i17.url,
  "carolina-herrera-good-girl": i18.url,
  "jpg-le-male-elixir": i19.url,
  "jpg-scandal": i20.url,
  "versace-man-eau-fraiche": i21.url,
  "invictus-victory-elixir": i22.url,
  "ysl-mon-paris": i23.url,
  "miss-dior-blooming-bouquet": i24.url,
  "tiziana-terenzi-velorum": i25.url,
  "jpg-le-male-blue": i26.url,
};

// Replace only the original seeded photos; custom images uploaded in admin stay untouched.
export function migrateSeedImages(list: Product[]): Product[] {
  return list.map((product) => {
    const seed = SEED_PRODUCTS.find((item) => item.id === product.id);
    return seed && product.image === PREVIOUS_SEED_IMAGES[product.id]
      ? { ...product, image: seed.image }
      : product;
  });
}

// Update seeded volumes already saved in the browser without replacing custom admin values.
export function migrateSeedVolumes(list: Product[]): Product[] {
  return list.map((product) => {
    const seed = SEED_PRODUCTS.find((item) => item.id === product.id);
    const ml = seed?.volumes[0]?.ml ?? 0;
    const current = product.volumes[0]?.ml;
    const previousDefault = PREVIOUS_DEFAULT_VOLUMES[product.id];
    const canMigrate = product.volumes.length === 1 && (current === 0 || current === previousDefault);
    return ml && canMigrate ? { ...product, volumes: [{ ...product.volumes[0]!, ml }] } : product;
  });
}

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
