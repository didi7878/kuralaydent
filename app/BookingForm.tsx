"use client";

import { useState } from "react";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [problem, setProblem] = useState("");

  const sendWhatsApp = async () => {
    try {
      await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          message: `Дата: ${date}
Время: ${time}
Жалобы: ${problem || "-"}`,
        }),
      });
    } catch (error) {
      console.error(error);
    }

    const text = encodeURIComponent(
      `Здравствуйте! Хочу записаться на прием.

👤 Имя: ${name}
📞 Телефон: ${phone}
📅 Дата: ${date}
🕒 Время: ${time}
📝 Жалобы: ${problem}`
    );

    window.open(`https://wa.me/77051108473?text=${text}`, "_blank");
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-sky-700 mb-6">
        Онлайн-запись
      </h2>

      <input
        className="w-full border rounded-lg p-3 mb-4"
        placeholder="Ваше имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border rounded-lg p-3 mb-4"
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="date"
        className="w-full border rounded-lg p-3 mb-4"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        className="w-full border rounded-lg p-3 mb-4"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <textarea
        className="w-full border rounded-lg p-3 mb-4"
        rows={4}
        placeholder="Что вас беспокоит?"
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
      />

      <button
        onClick={sendWhatsApp}
        className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl"
      >
        Записаться через WhatsApp
      </button>
    </div>
  );
}