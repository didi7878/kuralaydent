export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ===== ШАПКА ===== */}

      <header className="sticky top-0 bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sky-700 to-sky-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              DK
            </div>

            <div>
              <h1 className="text-2xl font-bold text-sky-700">
                Dr. Kuralay
              </h1>

              <p className="text-sm text-gray-500">
                Врач-стоматолог • Челюстно-лицевой хирург • Ортопед
              </p>
            </div>

          </div>

          <nav className="hidden md:flex gap-8 font-medium">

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

        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">

          <div>

            <h2 className="text-6xl font-bold mb-6">

              Куралай

              <br />

              Алимбаева

            </h2>

            <p className="text-2xl mb-8">
              Стоматолог-хирург • Ортопед
            </p>

            <p className="text-lg leading-8 mb-10">

              ДСовременная стоматологическая помощь с использованием современных методов диагностики и лечения.

Индивидуальный подход, безопасность и внимательное отношение к каждому пациенту.ля меня важно, чтобы каждый пациент чувствовал спокойствие,
          

            </p>

            <a

              href="https://wa.me/77051108473"

              target="_blank"

              className="inline-block bg-yellow-400 hover:bg-yellow-300 text-sky-900 px-8 py-4 rounded-xl font-bold shadow-xl transition"

            >

              Записаться в WhatsApp

            </a>

          </div>

          <div className="flex justify-center">

            <div className="w-80 h-80 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl">

              <div className="text-center">

                <div className="text-8xl font-bold text-yellow-300">

                  DK

                </div>

                <div className="tracking-[8px] mt-4 text-white">

                  DENTISTRY

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>      {/* ===== О ВРАЧЕ ===== */}

      <section id="about" className="py-20">

        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-10">
            О враче
          </h2>

          <p className="text-lg leading-9 text-center text-gray-700">

            Я врач-стоматолог • Челюстно-лицевой хирург • Ортопед

            Более 20 лет помогаю пациентам сохранять здоровье зубов,
            восстанавливать функцию жевания и возвращать красивую улыбку.

            В своей работе использую современные методы лечения,
            уделяя особое внимание безопасности, комфорту
            и индивидуальному подходу.

          </p>

        </div>

      </section>

      {/* ===== УСЛУГИ ===== */}

      <section id="services" className="bg-gray-100 py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Услуги
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-6 text-sky-700">
                Хирургическая стоматология
              </h3>

              <ul className="space-y-3">

                <li>✔ Удаление зубов</li>

                <li>✔ Удаление зубов мудрости</li>

                <li>✔ Амбулаторные хирургические операции</li>

              </ul>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-6 text-sky-700">
                Терапевтическая стоматология
              </h3>

              <ul className="space-y-3">

                <li>✔ Лечение кариеса</li>

                <li>✔ Лечение пульпита</li>

                <li>✔ Лечение периодонтита</li>

              </ul>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-6 text-sky-700">
                Реставрация зубов
              </h3>

              <ul className="space-y-3">

                <li>✔ Художественная реставрация</li>

                <li>✔ Восстановление формы зубов</li>

                <li>✔ Эстетическая коррекция улыбки</li>

              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* ===== ПРЕИМУЩЕСТВА ===== */}

      <section className="py-20">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">

            Почему выбирают меня

          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-sky-50 rounded-xl p-8">
              ✔ Более 20 лет профессионального опыта
            </div>

            <div className="bg-sky-50 rounded-xl p-8">
              ✔ Индивидуальный подход к каждому пациенту
            </div>

            <div className="bg-sky-50 rounded-xl p-8">
              ✔ Современные методы лечения
            </div>

            <div className="bg-sky-50 rounded-xl p-8">
              ✔ Комфортное и безопасное лечение
            </div>

          </div>

        </div>

      </section>      {/* ===== КОНТАКТЫ ===== */}

      <section id="contacts" className="bg-sky-800 text-white py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold mb-10">
            Контакты
          </h2>

          <p className="text-xl mb-3">
            📍 г. Астана
          </p>

          <p className="text-lg mb-3">
            ул. Ш. Құдайбердіұлы, 44
          </p>

          <p className="text-xl mb-3">
            📞 +7 705 110 84 73
          </p>

          <p className="text-lg mb-10">
            ✉ kuralajalimbaeva@gmail.com
          </p>

          <a
            href="https://wa.me/77051108473"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-sky-900 px-8 py-4 rounded-xl font-bold shadow-lg transition"
          >
            Записаться в WhatsApp
          </a>

        </div>

      </section>

      {/* ===== FOOTER ===== */}

      <footer className="bg-slate-900 text-gray-300 py-8">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <div className="text-2xl font-bold text-white mb-3">
            Dr. Kuralay
          </div>

          <p>
            © {new Date().getFullYear()} Куралай Алимбаева.
            Все права защищены.
          </p>

        </div>

      </footer>

      {/* ===== КНОПКА WHATSAPP ===== */}

      <a
        href="https://wa.me/77051108473"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white text-3xl flex items-center justify-center shadow-2xl transition"
      >
        💬
      </a>

    </main>
  );
}