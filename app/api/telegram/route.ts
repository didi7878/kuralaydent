export async function POST(request: Request) {
  const { name, phone, message } = await request.json();

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const text = `
🦷 Новая запись с сайта

👤 Имя: ${name}
📞 Телефон: ${phone}
💬 Сообщение: ${message || "-"}
`;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text,
    }),
  });

  return Response.json({ success: true });
}