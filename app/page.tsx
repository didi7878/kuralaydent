"use client";

import BookingForm from "./BookingForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ===== ШАПКА ===== */}

      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-700 to-sky-500 text-2xl font-bold text-white shadow-lg">
              DK
            </div>

            <div>
              <div className="text-2xl font-bold text-sky-700">
                Dr. Kuralay
              </div>

              <p className="text-sm text-gray-500">
                Челюстно-лицевой хирург в Астане
              </p>
            </div>
          </div>

          <nav
            className="hidden gap-8 font-medium md:flex"
            aria-label="Основная навигация"
          >
            <a href="#about" className="hover:text-sky-700">
              О враче
            </a>

            <a href="#services" className="hover:text-sky-700">
              Услуги
            </a>

            <a href="#contacts" className="hover:text-sky-700">
              Контакты
            </a>
          </nav>
        </div>
      </header>

      {/* ===== ПЕРВЫЙ ЭКРАН ===== */}

      <section className="bg-gradient-to-r from-sky-800 to-sky-600 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          <div>
            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Челюстно-лицевой хирург
              <br />
              в Астане
            </h1>

            <p className="mb-3 text-2xl font-semibold">
              Dr. Kuralay — Куралай Алимбаева
            </p>

            <p className="mb-8 text-xl">
              Врач-стоматолог • Челюстно-лицевой хирург • Ортопед
            </p>

            <p className="mb-10 text-lg leading-8">
              Оказываю стоматологическую помощь взрослым и детям. Провожу
              лечение кариеса, пульпита и периодонтита, удаление зубов любой
              сложности, удаление зубов мудрости, протезирование,
              художественную реставрацию зубов и хирургическое лечение
              заболеваний полости рта.
            </p>

            <a
              href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20прием."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-900 shadow-xl transition hover:bg-yellow-300"
            >
              Записаться в WhatsApp
            </a>
          </div>

          <div className="flex justify-center">
            <div className="flex h-80 w-80 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm">
              <div className="text-center">
                <div className="text-8xl font-bold text-yellow-300">DK</div>

                <div className="mt-4 tracking-[8px] text-white">
                  DENTISTRY
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== О ВРАЧЕ ===== */}

      <section id="about" className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-10 text-center text-4xl font-bold">
            О враче
          </h2>

          <p className="text-center text-lg leading-9 text-gray-700">
            Я, Куралай Алимбаева, врач-стоматолог, челюстно-лицевой хирург
            и ортопед. Более 20 лет помогаю пациентам сохранять здоровье
            зубов, восстанавливать функцию жевания и возвращать красивую
            улыбку. В работе использую современные методы лечения, уделяя
            особое внимание безопасности, комфорту и индивидуальному
            подходу к каждому пациенту.
          </p>
        </div>
      </section>

      {/* ===== ОНЛАЙН-КОНСУЛЬТАЦИЯ ===== */}

      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold text-sky-800">
            Онлайн-консультация
          </h2>

          <p className="mb-8 text-lg leading-8 text-gray-700">
            Получите предварительную консультацию врача дистанционно.
            Вы можете отправить фотографии, рентгеновские снимки или
            результаты обследований и обсудить дальнейшие действия.
          </p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20получить%20онлайн-консультацию."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-sky-700 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-sky-600"
          >
            Получить онлайн-консультацию
          </a>
        </div>
      </section>

      {/* ===== УСЛУГИ ===== */}

      <section id="services" className="bg-gray-100 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-14 text-center text-4xl font-bold">
            Стоматологические услуги в Астане
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Хирургия */}

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-6 text-2xl font-bold text-sky-700">
                Хирургическая стоматология
              </h3>

              <ul className="space-y-3">
                <li>✔ Простое и сложное удаление зубов</li>
                <li>✔ Удаление зубов мудрости</li>
                <li>✔ Иссечение уздечки языка</li>
                <li>✔ Иссечение уздечки верхней губы</li>
                <li>✔ Удаление радикулярной кисты</li>
                <li>✔ Вскрытие и дренирование абсцессов</li>
                <li>
                  ✔ Удаление доброкачественных образований лица и полости рта
                </li>
              </ul>
            </article>

            {/* Терапия */}

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-6 text-2xl font-bold text-sky-700">
                Терапевтическая стоматология
              </h3>

              <ul className="space-y-3">
                <li>✔ Лечение кариеса</li>
                <li>✔ Лечение пульпита</li>
                <li>✔ Лечение периодонтита</li>
                <li>✔ Художественная реставрация зубов</li>
                <li>✔ Герметизация фиссур</li>
              </ul>
            </article>

            {/* Ортопедия */}

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-6 text-2xl font-bold text-sky-700">
                Ортопедическая стоматология
              </h3>

              <ul className="space-y-3">
                <li>✔ Металлокерамические коронки</li>
                <li>✔ Циркониевые коронки</li>
                <li>✔ Частичные съемные протезы</li>
                <li>✔ Полные съемные протезы</li>
                <li>✔ Бюгельное протезирование</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ===== СЕРТИФИКАТЫ ===== */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Сертификаты и повышение квалификации
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <a
              href="/certifikate/certificate-1.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-xl"
            >
              <img
                src="/certifikate/certificate-1.jpeg"
                alt="Сертификат по ортокраниодонтии Куралай Алимбаевой"
                className="h-72 w-full bg-gray-50 object-contain"
              />

              <p className="p-4 text-center font-semibold">
                Ортокраниодонтия. От старта до финиша
              </p>
            </a>

            <a
              href="/certifikate/certificate-2.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-xl"
            >
              <img
                src="/certifikate/certificate-2.jpeg"
                alt="Сертификат по имплантологии Куралай Алимбаевой"
                className="h-72 w-full bg-gray-50 object-contain"
              />

              <p className="p-4 text-center font-semibold">
                Имплантология от А до Я
              </p>
            </a>

            <a
              href="/certifikate/certificate-3.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-xl"
            >
              <img
                src="/certifikate/certificate-3.jpeg"
                alt="Сертификат по реконструктивной хирургии Куралай Алимбаевой"
                className="h-72 w-full bg-gray-50 object-contain"
              />

              <p className="p-4 text-center font-semibold">
                Реконструктивная хирургия с применением 3D-моделирования
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ===== ПОЛЕЗНЫЕ СТАТЬИ ===== */}

      <section id="articles" className="bg-gray-100 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-14 text-center text-4xl font-bold">
            Полезные статьи
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Когда зуб можно сохранить, а когда необходимо удалить?
              </h3>

              <p className="leading-7 text-gray-700">
                Современная стоматология стремится сохранить зуб, если это
                возможно. Однако удаление может потребоваться при глубоком
                разрушении, переломе корня, выраженной подвижности или
                хроническом воспалении. Решение принимается после осмотра
                и рентгенологического исследования.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Почему нельзя откладывать лечение кариеса?
              </h3>

              <p className="leading-7 text-gray-700">
                На ранней стадии кариес может не вызывать боли. Без лечения
                он способен привести к пульпиту, периодонтиту, разрушению
                зуба и необходимости более сложного вмешательства.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Что такое пульпит?
              </h3>

              <p className="leading-7 text-gray-700">
                Пульпит — это воспаление тканей внутри зуба. Он может
                проявляться острой или ночной болью, реакцией на холодное
                и горячее. Своевременное лечение помогает сохранить зуб.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Зубы мудрости: всегда ли их нужно удалять?
              </h3>

              <p className="leading-7 text-gray-700">
                Удаление требуется не всегда. Показаниями могут быть
                неправильное положение зуба, воспаление десны, повреждение
                соседнего зуба или повторяющиеся болевые ощущения.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Что такое периодонтит?
              </h3>

              <p className="leading-7 text-gray-700">
                Периодонтит — это воспаление тканей вокруг корня зуба.
                Оно может сопровождаться болью при накусывании, отеком
                десны и образованием свища. Своевременное лечение помогает
                сохранить зуб.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-2xl font-bold text-sky-700">
                Как подготовиться к удалению зуба?
              </h3>

              <p className="leading-7 text-gray-700">
                Перед удалением важно сообщить врачу о хронических
                заболеваниях, аллергии и принимаемых лекарствах.
                Также необходимо соблюдать рекомендации врача до и после
                процедуры.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== ПРЕИМУЩЕСТВА ===== */}

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Почему выбирают меня
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-sky-50 p-8">
              ✔ Более 20 лет профессионального опыта
            </div>

            <div className="rounded-xl bg-sky-50 p-8">
              ✔ Индивидуальный подход к каждому пациенту
            </div>

            <div className="rounded-xl bg-sky-50 p-8">
              ✔ Современные методы диагностики и лечения
            </div>

            <div className="rounded-xl bg-sky-50 p-8">
              ✔ Комфортное и безопасное лечение
            </div>
          </div>
        </div>
      </section>

      {/* ===== ОНЛАЙН-ЗАПИСЬ ===== */}

      <section id="booking" className="bg-sky-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <BookingForm />
        </div>
      </section>

      {/* ===== КОНТАКТЫ ===== */}

      <section id="contacts" className="bg-sky-800 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="mb-10 text-4xl font-bold">Контакты</h2>

          <p className="mb-3 text-xl">📍 г. Астана</p>

          <p className="mb-3 text-lg">
            ул. Ш. Құдайбердіұлы, 44
          </p>

          <p className="mb-3 text-xl">
            📞{" "}
            <a
  href="tel:+77051108473"
  onClick={() => {
    const gtag = (
      window as typeof window & {
        gtag?: (...args: unknown[]) => void;
      }
    ).gtag;

    gtag?.("event", "conversion", {
      send_to: "AW-18385370279/yV2WCISe2OMcEKf56b5E",
      value: 1.0,
      currency: "USD",
    });
  }}
  className="hover:underline"
>
              +7 705 110 84 73
            </a>
          </p>

          <p className="mb-3 text-lg">
            ✉{" "}
            <a
              href="mailto:kuralajalimbaeva@gmail.com"
              className="hover:underline"
            >
              kuralajalimbaeva@gmail.com
            </a>
          </p>

          <p className="mb-10 text-lg">
            Пн–Пт: 15:00–19:00 • Сб: 10:00–15:00 • Вс: выходной
          </p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20прием."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-900 shadow-lg transition hover:bg-yellow-300"
          >
            Записаться в WhatsApp
          </a>
        </div>
      </section>

      {/* ===== FOOTER ===== */}

      <footer className="bg-slate-900 py-8 text-gray-300">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="mb-3 text-2xl font-bold text-white">
            Dr. Kuralay
          </div>

          <p>
            © {new Date().getFullYear()} Куралай Алимбаева. Все права
            защищены.
          </p>
        </div>
      </footer>

      {/* ===== ПЛАВАЮЩАЯ КНОПКА WHATSAPP ===== */}

      <a
        href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20прием."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Записаться через WhatsApp"
        className="fixed bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white shadow-2xl transition hover:bg-green-600"
      >
        💬
      </a>
    </main>
  );
}