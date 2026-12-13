import { describe, expect, it } from "vitest";
import legacyBlackAfgano from "../assets/products/black-afgano.jpg.asset.json";
import { migrateSeedImages, SEED_PRODUCTS } from "../lib/seed";

describe("studio product images", () => {
  it("provides a distinct image for every one of the 27 products", () => {
    const images = SEED_PRODUCTS.map((product) => product.image);
    expect(images).toHaveLength(27);
    expect(images.every(Boolean)).toBe(true);
    expect(new Set(images).size).toBe(27);
  });

  it("updates the previous seeded photo without overwriting custom admin images", () => {
    const original = SEED_PRODUCTS.find((product) => product.id === "black-afgano")!;
    const custom = { ...original, image: "https://example.com/owner-upload.jpg" };
    const saved = { ...original, image: legacyBlackAfgano.url };

    const migrated = migrateSeedImages([saved, custom]);
    expect(migrated[0]?.image).toBe(original.image);
    expect(migrated[0]?.image).not.toBe(legacyBlackAfgano.url);
    expect(migrated[1]?.image).toBe(custom.image);
    expect(migrated[0]?.name).toBe(saved.name);
    expect(migrated[0]?.volumes).toEqual(saved.volumes);
  });
});
