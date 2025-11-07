// COINJARANG SIGNAL BOT — BASIC RESPONSE STARTER

const TOKEN = Deno.env.get("BOT_TOKEN")!;
const API = `https://api.telegram.org/bot${TOKEN}`;

async function sendMessage(chat_id: number, text: string) {
  await fetch(`${API}/sendMessage`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ chat_id, text })
  });
}

Deno.serve(async (req) => {
  const update = await req.json();
  const message = update.message;
  
  if (!message || !message.text) return new Response("ok");

  const chatId = message.chat.id;
  const text = message.text.trim().toLowerCase();

  if (text === "/start") {
    await sendMessage(chatId, 
`Welcome to *CoinjaraNG Signals* 📈🔥
Ask me:
→ /signal BTCUSDT
→ /signal ETHUSDT`);
  }

  if (text.startsWith("/signal")) {
    await sendMessage(chatId, 
"⏳ Fetching live market data...\n\n*Signal engine will be activated once hosting completes.*");
  }

  return new Response("ok");
});
