import { describe, expect, it } from "vitest";
import { migrateSeedVolumes, SEED_PRODUCTS } from "../lib/seed";

const OWNER_VOLUMES: Record<string, number> = {
  "clinique-happy-for-men": 100,
  "paco-rabanne-invictus": 100,
  "victoria-s-secret-bombshell": 100,
  "lattafa-mallow-madness": 75,
  "lattafa-asad-zanzibar": 100,
  "versace-man-eau-fraiche": 100,
  "invictus-victory-elixir": 100,
  "paco-rabanne-fame": 80,
  "black-afgano": 30,
  "stronger-with-you-freeze": 100,
  "lattafa-yara": 100,
  "moschino-toy-boy": 100,
  "paco-rabanne-1-million": 100,
  "paco-rabanne-pure-xs": 100,
  "carolina-herrera-bad-boy": 100,
  "tiziana-terenzi-velorum": 100,
  "jpg-le-male-blue": 125,
  "jpg-le-male-elixir": 125,
  "carolina-herrera-good-girl": 80,
  "jpg-scandal": 100,
  "very-sexy-night": 100,
  "miss-dior": 100,
  "bombshell-passion": 100,
  "dg-the-one": 75,
  "ysl-mon-paris": 90,
  "dg-q": 100,
  "miss-dior-blooming-bouquet": 100,
};

describe("owner-provided product volumes", () => {
  it("sets the requested volume on every one of the 27 products", () => {
    expect(SEED_PRODUCTS).toHaveLength(27);
    expect(Object.fromEntries(SEED_PRODUCTS.map((product) => [product.id, product.volumes[0]?.ml]))).toEqual(OWNER_VOLUMES);
  });

  it("updates previously seeded browser values but preserves custom admin volumes", () => {
    const saved = SEED_PRODUCTS.filter((product) => product.id === "lattafa-mallow-madness" || product.id === "black-afgano")
      .map((product) => ({ ...product, volumes: [{ ...product.volumes[0]!, ml: 100 }] }));
    const migrated = migrateSeedVolumes(saved);
    expect(migrated.map((product) => product.volumes[0]?.ml)).toEqual([75, 30]);

    const custom = { ...saved[0]!, volumes: [{ ...saved[0]!.volumes[0]!, ml: 50 }] };
    expect(migrateSeedVolumes([custom])[0]?.volumes[0]?.ml).toBe(50);
  });
});
