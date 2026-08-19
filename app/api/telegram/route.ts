import { NextResponse } from "next/server";

type BookingRequest = {
  name?: unknown;
  phone?: unknown;
  date?: unknown;
  time?: unknown;
  problem?: unknown;
  website?: unknown;
  startedAt?: unknown;
};

const requestsByIp = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS = 3;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingRequest;

    const name = clean(body.name, 80);
    const phone = clean(body.phone, 30);
    const date = clean(body.date, 20);
    const time = clean(body.time, 20);
    const problem = clean(body.problem, 500);
    const website = clean(body.website, 200);
    const startedAt =
      typeof body.startedAt === "number" ? body.startedAt : 0;

    // Скрытое поле заполняют автоматические боты.
    if (website) {
      return NextResponse.json({ success: true });
    }

    // Человек физически не успеет заполнить форму быстрее чем за 3 секунды.
    const fillingTime = Date.now() - startedAt;
    if (
      !startedAt ||
      fillingTime < 3000 ||
      fillingTime > 2 * 60 * 60 * 1000
    ) {
      return NextResponse.json(
        { success: false, error: "Некорректное время заполнения формы" },
        { status: 400 }
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (
      name.length < 2 ||
      phoneDigits.length < 10 ||
      !date ||
      !time ||
      problem.length < 5
    ) {
      return NextResponse.json(
        { success: false, error: "Заполните все обязательные поля" },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const now = Date.now();
    const recentRequests = (requestsByIp.get(ip) || []).filter(
      (timestamp) => now - timestamp < RATE_LIMIT_WINDOW
    );

    if (recentRequests.length >= MAX_REQUESTS) {
      return NextResponse.json(
        { success: false, error: "Слишком много обращений. Попробуйте позже." },
        { status: 429 }
      );
    }

    requestsByIp.set(ip, [...recentRequests, now]);

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json(
        { success: false, error: "Сервис временно недоступен" },
        { status: 500 }
      );
    }

    const text = `🦷 Новая запись с сайта

👤 Имя: ${name}
📞 Телефон: ${phone}
📅 Дата: ${date}
🕐 Время: ${time}
📝 Жалобы: ${problem}`;

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    if (!telegramResponse.ok) {
      return NextResponse.json(
        { success: false, error: "Не удалось отправить обращение" },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Некорректный запрос" },
      { status: 400 }
    );
  }
}