import BookingForm from "./BookingForm";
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
              Врач-стоматолог • Челюстно-лицевой хирург • Ортопед
            </p>

            <p className="text-lg leading-8 mb-10">

              Для меня важно, чтобы каждый пациент чувствовал спокойствие,
              уверенность и получал лечение,
              соответствующее современным международным стандартам.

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

          <h2 className="text-4xl font-bold text-center mb-10">{/* ===== ОНЛАЙН-КОНСУЛЬТАЦИЯ ===== */}

<section className="py-20 bg-sky-50">
  <div className="max-w-5xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-bold mb-6 text-sky-800">
      Онлайн-консультация
    </h2>

    <p className="text-lg leading-8 text-gray-700 mb-8">
      Получите предварительную консультацию врача дистанционно.
      Вы можете отправить фотографии, рентгеновские снимки
      или результаты обследований и обсудить дальнейшие действия.
    </p>

    <a
      href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20получить%20онлайн-консультацию."
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-sky-700 hover:bg-sky-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition"
    >
      Получить онлайн-консультацию
    </a>

  </div>
</section>
            О враче
          </h2>

          <p className="text-lg leading-9 text-center text-gray-700">

            Врач-стоматолог • Челюстно-лицевой хирург • Ортопед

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

                <li>✔ Удаление зубов (простое, сложное)</li>

                <li>✔ Удаление зубов мудрости</li>

                <li>✔ Иссечение уздечки верхней губы и языка</li>
                <li>✔ Удаление радикулярной кисты</li>
                <li>✔Вскрытие и дренирование абсцессов </li>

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
                <li>✔ Профессиональная гигиена полости рта</li> 
                <li>✔ Художественная реставрация зубов</li>
                 <li>✔  Герметизация фиссур</li>


              


              </ul>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-6 text-sky-700">
                Ортопедическая стоматология
              </h3>

              <ul className="space-y-3">

                <li>✔  Металлокерамические коронки</li>

                

                <li>✔ Циркониевые коронки </li>
                <li>✔ Частичные съемные протезы</li>
                <li>✔ Полные съемные протезы</li>
                <li>✔ Бюгельное протезирование</li>

              </ul>

            </div>

          </div>

        </div>

      </section>
      {/* ===== СЕРТИФИКАТЫ ===== */}

<section className="py-20 bg-white">
<div className="max-w-6xl mx-auto px-6"></div>

  <h2 className="text-4xl font-bold text-center mb-12">
    Сертификаты и повышение квалификации
  </h2>

<div className="grid md:grid-cols-3 gap-8">
  <a
  href="/certifikate/ortokraniodontiya.jpg"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
>
  <img
    src="/certifikate/certificate-1.jpeg"
    alt="Ортокраниодонтия"
    className="w-full h-72 object-contain bg-gray-50"
  />
  <p className="p-4 text-center font-semibold">
    Ортокраниодонтия. От старта до финиша
  </p>
</a>

<a
  href="/certifikate/implantology.jpg"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
>
  <img
    src="/certifikate/certificate-2.jpeg"
    alt="Имплантология"
    className="w-full h-72 object-contain bg-gray-50"
  />
  <p className="p-4 text-center font-semibold">
    Имплантология от А до Я
  </p>
</a>

<a
  href="/certifikate/umc.jpg"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
>
  <img
    src="/certifikate/certificate-3.jpeg"
    alt="Обучение в UMC"
    className="w-full h-72 object-contain bg-gray-50"
  />
  <p className="p-4 text-center font-semibold">
    Реконструктивная хирургия с применением 3D-моделирования
  </p>
</a>

  


</div>
</section>

      {/* ===== ПОЛЕЗНЫЕ СТАТЬИ ===== */}

<section id="articles" className="bg-gray-100 py-20">
  <div className="max-w-6xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center mb-14">
      Полезные статьи
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Когда зуб можно сохранить, а когда необходимо удалить?
        </h3>

        <p className="text-gray-700 leading-7">
          Современная стоматология стремится сохранить зуб, если это возможно.
          Однако удаление может потребоваться при глубоком разрушении,
          переломе корня, выраженной подвижности или хроническом воспалении.
          Решение принимается после осмотра и рентгенологического исследования.
        </p>
      </article>

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Почему нельзя откладывать лечение кариеса?
        </h3>

        <p className="text-gray-700 leading-7">
          На ранней стадии кариес может не вызывать боли.
          Без лечения он способен привести к пульпиту, периодонтиту,
          разрушению зуба и необходимости более сложного вмешательства.
        </p>
      </article>

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Профессиональная гигиена полости рта
        </h3>

        <p className="text-gray-700 leading-7">
          Профессиональная гигиена помогает удалить мягкий и твердый зубной налет,
          снизить риск кариеса и заболеваний десен,
          а также сохранить здоровье полости рта.
        </p>
      </article>

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Зубы мудрости: всегда ли их нужно удалять?
        </h3>

        <p className="text-gray-700 leading-7">
          Удаление требуется не всегда.
          Показаниями могут быть неправильное положение зуба,
          воспаление десны, повреждение соседнего зуба
          или повторяющиеся болевые ощущения.
        </p>
      </article>

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Что такое периодонтит?
        </h3>

        <p className="text-gray-700 leading-7">
          Периодонтит — это воспаление тканей вокруг корня зуба.
          Оно может сопровождаться болью при накусывании,
          отеком десны и образованием свища.
          Своевременное лечение помогает сохранить зуб.
        </p>
      </article>

      <article className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-sky-700 mb-4">
          Как подготовиться к удалению зуба?
        </h3>

        <p className="text-gray-700 leading-7">
          Перед удалением важно сообщить врачу о хронических заболеваниях,
          аллергии и принимаемых лекарствах.
          Также необходимо соблюдать рекомендации врача
          до и после процедуры.
        </p>
      </article>

    </div>

  </div>
</section>{/* ===== ПРЕИМУЩЕСТВА ===== */}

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
<section id="booking" className="bg-sky-50 py-20">
  <div className="max-w-6xl mx-auto px-6">
    <BookingForm />
  </div>
</section>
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