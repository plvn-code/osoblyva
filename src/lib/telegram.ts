/**
 * Telegram Bot API (server only) — booking requests and shop orders to the studio admins' chat.
 * TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID. Without them messages are only logged and the API answers `direct: true`,
 * so the visitor finishes the request by phone / Instagram instead — nothing is lost silently.
 */
export const tgConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

export async function notifyAdmins(html: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) {
    console.log("[telegram:demo]\n" + html);
    return false;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean; description?: string } | null;
  if (!data?.ok) throw new Error(`telegram: ${data?.description ?? res.status}`);
  return true;
}

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const str = (v: unknown, n = 120) => String(v ?? "").trim().slice(0, n);

const hits = new Map<string, number[]>();
/** max 6 requests / 10 min per IP */
export function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 6;
}
