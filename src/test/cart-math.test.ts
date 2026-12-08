import { describe, expect, it } from "vitest";
import { addLine, cartCount, cartTotal, setQty } from "../lib/cart-math";

const gg = { productId: "good-girl", name: "Good Girl", brandRef: "", image: "", ml: 50, price: 890 };
const ep = { productId: "erba-pura", name: "Erba Pura", brandRef: "", image: "", ml: 50, price: 990 };

describe("cart", () => {
  it("sums price × quantity in UAH", () => {
    const lines = addLine(addLine(addLine([], gg), gg), ep);
    expect(cartTotal(lines)).toBe(890 * 2 + 990);
    expect(cartCount(lines)).toBe(3);
  });
  it("removes a line when quantity drops to zero", () => {
    const lines = setQty(addLine([], gg), "good-girl-50", 0);
    expect(lines).toHaveLength(0);
  });
});
