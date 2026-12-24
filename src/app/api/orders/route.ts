import { NextResponse } from "next/server";
import { CERT_AMOUNTS, brandById } from "@/data/shop";
import { PRODUCTS } from "@/lib/catalog";
import { money } from "@/lib/format";
import { esc, limited, notifyAdmins, str, tgConfigured } from "@/lib/telegram";

/** Shop order → admins' Telegram. Prices come from the catalogue, never from the client. */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Забагато спроб. Зателефонуйте нам, будь ласка." }, { status: 429 });
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad json" }, { status: 400 });
  }
  if (str(b.website)) return NextResponse.json({ ok: true, id: "OS-0" });

  const raw = Array.isArray(b.lines) ? b.lines.slice(0, 30) : [];
  const lines = raw
    .map((l: Record<string, unknown>) => {
      const qty = Math.min(9, Math.max(1, Math.floor(Number(l.qty)) || 1));
      if (l.slug === "cert") {
        const amount = Number(l.amount);
        return CERT_AMOUNTS.includes(amount) ? { title: `Подарунковий сертифікат ${money(amount)}`, price: amount, qty } : null;
      }
      const p = PRODUCTS.find((x) => x.slug === str(l.slug, 90));
      if (!p) return null;
      const v = l.variant ? p.variants.find((x) => x.key === str(l.variant, 60)) : undefined;
      if (l.variant && !v) return null;
      const size = v?.size || p.size;
      const opt = v && v.label && v.label !== size ? v.label : "";
      return { title: [`${brandById(p.brand)?.name} ${p.name}`, opt, size].filter(Boolean).join(", "), price: v ? v.price : p.price, qty };
    })
    .filter((x): x is { title: string; price: number; qty: number } => Boolean(x));

  const name = str(b.name, 80), phone = str(b.phone, 24), comment = str(b.comment, 600);
  const delivery = str(b.delivery) === "np" ? "np" : "pickup";
  const city = str(b.city, 80), branch = str(b.branch, 160);
  const pay = str(b.pay) === "cod" ? "при отриманні" : "картою після підтвердження";
  const errors: string[] = [];
  if (!lines.length) errors.push("товари");
  if (name.length < 2) errors.push("ім’я");
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.push("телефон");
  if (delivery === "np" && (!city || !branch)) errors.push("доставка");
  if (errors.length) return NextResponse.json({ ok: false, error: `Перевірте: ${errors.join(", ")}` }, { status: 422 });

  const id = `OS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const text = [
    `Замовлення ${id} з сайту OSOBLYVA`,
    ...lines.map((l) => `• ${l.title} × ${l.qty} — ${money(l.price * l.qty)}`),
    `Разом: ${money(total)}`,
    `Ім’я: ${name}`,
    `Телефон: ${phone}`,
    `Отримання: ${delivery === "np" ? `Нова Пошта — ${city}, ${branch}` : "самовивіз зі студії"}`,
    `Оплата: ${pay}`,
    comment ? `Коментар: ${comment}` : "",
  ].filter(Boolean).join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, direct: true, id, text });
  try {
    await notifyAdmins(`🛍 <b>Нове замовлення ${id}</b>\n\n${esc(text.split("\n").slice(1).join("\n"))}`);
  } catch (e) {
    console.error("[orders]", e);
    return NextResponse.json({ ok: true, direct: true, id, text });
  }
  return NextResponse.json({ ok: true, id });
}
