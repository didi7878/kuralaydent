"use client";

import { useRef, useState } from "react";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [problem, setProblem] = useState("");
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const startedAt = useRef(Date.now());

  const sendWhatsApp = async () => {
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanProblem = problem.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, "");

    if (website) return;

    if (
      cleanName.length < 2 ||
      phoneDigits.length < 10 ||
      !date ||
      !time ||
      cleanProblem.length < 5
    ) {
      alert(
        "Пожалуйста, заполните имя, телефон, дату, время и опишите, что вас беспокоит."
      );
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          date,
          time,
          problem: cleanProblem,
          website,
          startedAt: startedAt.current,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Не удалось отправить обращение. Попробуйте ещё раз."
        );
      }

      const text = encodeURIComponent(
        `Здравствуйте! Хочу записаться на приём.

👤 Имя: ${cleanName}
📞 Телефон: ${cleanPhone}
📅 Дата: ${date}
🕐 Время: ${time}
📝 Жалобы: ${cleanProblem}`
      );

      setSuccessMessage(
        "Заявка отправлена. Сейчас откроется WhatsApp для подтверждения записи."
      );

      window.open(
        `https://wa.me/77051108473?text=${text}`,
        "_blank",
        "noopener,noreferrer"
      );

      setName("");
      setPhone("");
      setDate("");
      setTime("");
      setProblem("");
      startedAt.current = Date.now();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Не удалось отправить обращение. Попробуйте ещё раз.";

      alert(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void sendWhatsApp();
      }}
      className="relative mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-xl"
    >
      <h2 className="mb-6 text-center text-3xl font-bold text-sky-700">
        Онлайн-запись
      </h2>

      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Не заполняйте это поле</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <input
        className="mb-4 w-full rounded-lg border p-3"
        type="text"
        placeholder="Ваше имя"
        value={name}
        onChange={(event) => setName(event.target.value)}
        minLength={2}
        maxLength={80}
        autoComplete="name"
        required
      />

      <input
        className="mb-4 w-full rounded-lg border p-3"
        type="tel"
        placeholder="Телефон"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        minLength={10}
        maxLength={30}
        autoComplete="tel"
        required
      />

      <input
        type="date"
        className="mb-4 w-full rounded-lg border p-3"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />

      <input
        type="time"
        className="mb-4 w-full rounded-lg border p-3"
        value={time}
        onChange={(event) => setTime(event.target.value)}
        required
      />

      <textarea
        className="mb-4 w-full rounded-lg border p-3"
        rows={4}
        placeholder="Что вас беспокоит?"
        value={problem}
        onChange={(event) => setProblem(event.target.value)}
        minLength={5}
        maxLength={500}
        required
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-green-500 p-3 font-semibold text-white hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Отправка..." : "Записаться через WhatsApp"}
      </button>

      {successMessage && (
        <p className="mt-4 text-center text-sm font-medium text-green-700">
          {successMessage}
        </p>
      )}
    </form>
  );
}