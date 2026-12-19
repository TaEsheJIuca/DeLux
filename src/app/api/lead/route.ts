import { NextResponse } from "next/server";

// Lead delivery goes through a server route so the bot token and chat id stay
// in server environment variables and never reach the browser bundle.
// Until TELEGRAM_CHAT_ID is set, the owner's chat is discovered from the
// latest message sent to the bot — the owner presses Start once and leads
// start arriving to that chat.
async function resolveChatId(token: string): Promise<string | null> {
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
    if (!response.ok) return null;
    const data = (await response.json()) as {
      result?: Array<{ message?: { chat?: { id?: number } } }>;
    };
    const updates = data.result ?? [];
    for (let i = updates.length - 1; i >= 0; i -= 1) {
      const id = updates[i]?.message?.chat?.id;
      if (typeof id === "number") return String(id);
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 503 }
    );
  }
  const chatId =
    process.env.TELEGRAM_CHAT_ID?.trim() || (await resolveChatId(token));
  if (!chatId) {
    return NextResponse.json({ ok: false, error: "no_chat" }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const fields = (payload ?? {}) as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim().slice(0, 100) : "";
  const phone = typeof fields.phone === "string" ? fields.phone.trim().slice(0, 40) : "";
  const comment =
    typeof fields.comment === "string" ? fields.comment.trim().slice(0, 1000) : "";

  if (!name || !phone) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  // Plain text (no parse_mode) so visitor input can never break formatting.
  const text = [
    "🔔 Новая заявка с сайта DeLux",
    "",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    ...(comment ? [`Комментарий: ${comment}`] : []),
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "telegram_failed" },
        { status: 502 }
      );
    }
  } catch {
    return NextResponse.json({ ok: false, error: "network" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
