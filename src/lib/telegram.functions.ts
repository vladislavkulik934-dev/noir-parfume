import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/telegram";

const item = z.object({ name: z.string().max(200), ml: z.number(), price: z.number(), qty: z.number().int().min(1).max(999) });
const orderSchema = z.object({
  number: z.string().max(30),
  type: z.enum(["cart", "callback"]),
  name: z.string().trim().min(1).max(100),
  phone: z.string().trim().min(5).max(30),
  city: z.string().max(80).optional(),
  branch: z.string().max(120).optional(),
  payment: z.enum(["cod", "transfer"]).optional(),
  comment: z.string().max(500).optional(),
  wish: z.string().max(500).optional(),
  items: z.array(item).max(100).optional(),
  total: z.number().optional(),
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const notifyOrderTelegram = createServerFn({ method: "POST" })
  .inputValidator((d) => orderSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env["LOVABLE_API_KEY"];
    const tg = process.env["TELEGRAM_API_KEY"];
    const chatId = process.env["TELEGRAM_CHAT_ID"];
    if (!key || !tg || !chatId) {
      console.error("Telegram is not configured");
      return { ok: false };
    }
    const lines = [
      data.type === "cart" ? `🛍 <b>Нове замовлення ${esc(data.number)}</b>` : `📞 <b>Заявка на дзвінок ${esc(data.number)}</b>`,
      `Ім'я: ${esc(data.name)}`,
      `Телефон: ${esc(data.phone)}`,
    ];
    if (data.city) lines.push(`Місто / село: ${esc(data.city)}`);
    if (data.branch) lines.push(`Відділення НП: ${esc(data.branch)}`);
    if (data.payment) lines.push(`Оплата: ${data.payment === "cod" ? "при отриманні" : "переказ за реквізитами"}`);
    if (data.items?.length) {
      lines.push("", "<b>Товари:</b>");
      data.items.forEach((i) => lines.push(`• ${esc(i.name)} — ${i.ml} мл × ${i.qty} = ${i.price * i.qty} ₴`));
    }
    if (data.total != null) lines.push(`<b>Разом: ${data.total} ₴</b>`);
    if (data.wish) lines.push("", `Побажання: ${esc(data.wish)}`);
    if (data.comment) lines.push("", `Коментар: ${esc(data.comment)}`);

    const res = await fetch(`${GATEWAY_URL}/sendMessage`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "X-Connection-Api-Key": tg, "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), parse_mode: "HTML" }),
    });
    if (!res.ok) {
      console.error(`Telegram sendMessage failed [${res.status}]: ${await res.text()}`);
      return { ok: false };
    }
    return { ok: true };
  });
