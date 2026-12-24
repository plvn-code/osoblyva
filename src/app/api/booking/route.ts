import { NextResponse } from "next/server";
import { TEAM } from "@/data/team";
import { byId, variantLabel } from "@/lib/services";
import { money } from "@/lib/format";
import { esc, limited, notifyAdmins, str, tgConfigured } from "@/lib/telegram";

/** Booking request → admins' Telegram. Services and prices are resolved on the server from the Altegio price list. */
const CH: Record<string, string> = { call: "дзвінок", telegram: "Telegram", viber: "Viber", instagram: "Instagram" };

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

  const services = (Array.isArray(b.services) ? b.services.slice(0, 12) : []).map((x) => byId(Number(x))).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const master = TEAM.find((m) => m.id === Number(b.master));
  const date = str(b.date, 10), time = str(b.time, 5);
  const name = str(b.name, 80), phone = str(b.phone, 24), comment = str(b.comment, 600);
  const channel = CH[str(b.channel, 20)] ?? "дзвінок";

  const errors: string[] = [];
  if (!services.some((s) => !s.addon)) errors.push("процедура");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) errors.push("дата й час");
  if (name.length < 2) errors.push("ім’я");
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.push("телефон");
  if (errors.length) return NextResponse.json({ ok: false, error: `Перевірте: ${errors.join(", ")}` }, { status: 422 });

  const id = `OS-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const [y, m, d] = date.split("-");
  const total = services.reduce((s, x) => s + x.variant.price, 0);
  const lines = services.map((s) => `• ${s.name}${variantLabel(s.variant) ? ` (${variantLabel(s.variant)})` : ""} — ${money(s.variant.price)}`);
  const text = [
    `Запис ${id} з сайту OSOBLYVA`,
    ...lines,
    `Разом: ${money(total)}`,
    `Дата: ${d}.${m}.${y} о ${time}`,
    `Спеціаліст: ${master ? master.name : "будь-який"}`,
    `Ім’я: ${name}`,
    `Телефон: ${phone}`,
    `Зв’язок: ${channel}`,
    comment ? `Коментар: ${comment}` : "",
  ].filter(Boolean).join("\n");

  if (!tgConfigured()) return NextResponse.json({ ok: true, direct: true, id, text });
  try {
    await notifyAdmins(`🗓 <b>Новий запис ${id}</b>\n\n${esc(text.split("\n").slice(1).join("\n"))}\n\nПідтвердьте час в Altegio та зв’яжіться з гостею.`);
  } catch (e) {
    console.error("[booking]", e);
    return NextResponse.json({ ok: true, direct: true, id, text });
  }
  return NextResponse.json({ ok: true, id });
}
