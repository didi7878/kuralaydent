import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Иссечение уздечки языка и губы в Астане | Dr. Kuralay",
  description:
    "Иссечение и пластика уздечки языка и губы в Астане. Френулотомия и френулопластика по показаниям после консультации врача.",
  alternates: {
    canonical: "https://www.kuralaydent.kz/issechenie-uzdechki-astana",
  },
  openGraph: {
    title: "Иссечение уздечки языка и губы в Астане | Dr. Kuralay",
    description:
      "Консультация и хирургическая коррекция уздечки языка и губы в Астане.",
    url: "https://www.kuralaydent.kz/issechenie-uzdechki-astana",
    type: "website",
  },
};

const whatsappUrl =
  "https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20консультацию%20по%20поводу%20уздечки%20языка%20или%20губы.";

export default function IssechenieUzdechkiPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ШАПКА */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <a href="/" className="text-2xl font-bold text-sky-800">
            Dr. Kuralay
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-green-700"
          >
            Записаться в WhatsApp
          </a>
        </div>
      </header>

      {/* ПЕРВЫЙ ЭКРАН */}
      <section className="bg-gradient-to-r from-sky-950 to-sky-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="mb-4 text-lg text-sky-100">
            Dr. Kuralay • Куралай Алимбаева
          </p>

          <h1 className="mb-6 max-w-5xl text-4xl font-bold leading-tight md:text-6xl">
            Иссечение уздечки языка и губы в Астане
          </h1>

          <p className="max-w-3xl text-xl leading-9 text-sky-50">
            Консультация при короткой или неправильно прикреплённой уздечке
            языка и губы. Показания к френулотомии или френулопластике
            определяются врачом после осмотра.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950 transition hover:bg-yellow-300"
            >
              Записаться на консультацию
            </a>

            <a
              href="tel:+77051108473"
              className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-sky-900"
            >
              +7 705 110 84 73
            </a>
          </div>
        </div>
      </section>

      {/* ЧТО ТАКОЕ УЗДЕЧКА */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            Что такое уздечка языка и губы
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              Уздечка — это складка слизистой оболочки, соединяющая язык или
              губу с окружающими тканями полости рта.
            </p>

            <p>
              Особенности длины, толщины или места прикрепления уздечки могут
              влиять на подвижность языка или губы. Необходимость хирургической
              коррекции определяется индивидуально после осмотра.
            </p>

            <p>
              В зависимости от клинической ситуации врач может рассматривать
              френулотомию, иссечение или пластику уздечки.
            </p>
          </div>
        </div>
      </section>

      {/* ВИДЫ ПРОЦЕДУР */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-sky-900 md:text-4xl">
            Коррекция уздечки языка и губы
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Иссечение уздечки языка
              </h3>

              <p className="leading-7 text-gray-700">
                Хирургическая коррекция уздечки языка проводится при наличии
                показаний. Перед процедурой врач оценивает строение уздечки,
                её прикрепление и подвижность языка.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Иссечение уздечки губы
              </h3>

              <p className="leading-7 text-gray-700">
                Коррекция уздечки верхней или нижней губы может выполняться
                при соответствующих клинических показаниях после осмотра
                полости рта.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Френулотомия
              </h3>

              <p className="leading-7 text-gray-700">
                Френулотомия предполагает рассечение уздечки. Подходит ли
                такой вариант конкретному пациенту, врач определяет после
                клинического осмотра.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Френулопластика
              </h3>

              <p className="leading-7 text-gray-700">
                Френулопластика направлена на хирургическую коррекцию формы
                или прикрепления уздечки. Метод вмешательства выбирается
                индивидуально.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ПОКАЗАНИЯ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            Когда стоит обратиться на консультацию
          </h2>

          <p className="mb-7 text-lg leading-8 text-gray-700">
            Консультация врача может быть рекомендована, если есть жалобы или
            особенности, связанные с уздечкой языка или губы.
          </p>

          <ul className="space-y-4 text-lg leading-8 text-gray-700">
            <li>• Ограничение подвижности языка.</li>
            <li>• Короткая или плотная уздечка языка.</li>
            <li>• Особенности прикрепления уздечки губы.</li>
            <li>• Дискомфорт или натяжение тканей.</li>
            <li>
              • Необходимость оценки уздечки перед дальнейшим стоматологическим
              или ортодонтическим лечением.
            </li>
          </ul>

          <p className="mt-7 text-lg leading-8 text-gray-700">
            Наличие одного из этих признаков само по себе не означает, что
            операция обязательно нужна. Решение принимается после осмотра.
          </p>
        </div>
      </section>

      {/* КАК ПРОХОДИТ */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-3xl font-bold text-sky-900 md:text-4xl">
            Как проходит консультация и лечение
          </h2>

          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                1. Консультация
              </h3>
              <p className="leading-7 text-gray-700">
                Врач уточняет жалобы и оценивает состояние полости рта.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                2. Осмотр уздечки
              </h3>
              <p className="leading-7 text-gray-700">
                Оцениваются длина, толщина, место прикрепления уздечки и
                подвижность окружающих тканей.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                3. Определение показаний
              </h3>
              <p className="leading-7 text-gray-700">
                Врач определяет, требуется ли хирургическая коррекция и какой
                вариант вмешательства подходит в конкретной ситуации.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                4. Проведение процедуры
              </h3>
              <p className="leading-7 text-gray-700">
                При наличии показаний проводится выбранный вариант коррекции
                уздечки с соответствующим обезболиванием.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                5. Рекомендации
              </h3>
              <p className="leading-7 text-gray-700">
                После процедуры пациент получает индивидуальные рекомендации
                по уходу и восстановлению.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ПОСЛЕ ПРОЦЕДУРЫ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            После коррекции уздечки
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              После вмешательства врач объясняет, как ухаживать за областью
              процедуры и какие ограничения следует соблюдать в период
              восстановления.
            </p>

            <p>
              Рекомендации зависят от вида выполненной процедуры и
              индивидуальной клинической ситуации.
            </p>

            <p>
              Если врач назначил контрольный осмотр, важно прийти в
              рекомендованный срок для оценки заживления.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-3xl font-bold text-sky-900 md:text-4xl">
            Частые вопросы
          </h2>

          <div className="space-y-6">
            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Всегда ли короткую уздечку нужно иссекать?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Нет. Необходимость вмешательства определяется врачом после
                осмотра и оценки функции языка или губы.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Чем отличается френулотомия от френулопластики?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Френулотомия предполагает рассечение уздечки, а
                френулопластика — её хирургическую коррекцию. Выбор метода
                зависит от анатомии и клинических показаний.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Можно ли сначала прийти только на консультацию?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Да. На консультации врач проведёт осмотр и определит, требуется
                ли хирургическая коррекция уздечки.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Какой вид обезболивания используется?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Подход к обезболиванию определяется врачом с учётом вида
                вмешательства, возраста пациента и клинической ситуации.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Сколько длится восстановление?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Сроки восстановления индивидуальны и зависят от объёма
                вмешательства и особенностей заживления тканей.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* ВНУТРЕННИЕ ССЫЛКИ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-7 text-3xl font-bold text-sky-900">
            Другие услуги
          </h2>

          <div className="flex flex-wrap gap-4">
            <a
              href="/udalenie-zubov-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800 hover:bg-sky-50"
            >
              Удаление зубов
            </a>

            <a
              href="/lechenie-kariesa-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800 hover:bg-sky-50"
            >
              Лечение кариеса
            </a>

            <a
              href="/protezirovanie-zubov-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800 hover:bg-sky-50"
            >
              Протезирование зубов
            </a>

            <a
              href="/chelyustno-licevoj-hirurg-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800 hover:bg-sky-50"
            >
              Челюстно-лицевой хирург
            </a>
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ */}
      <section className="bg-sky-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Запись на консультацию в Астане
          </h2>

          <p className="mb-2 text-xl">Dr. Kuralay</p>
          <p className="mb-2 text-lg">г. Астана</p>
          <p className="mb-2 text-lg">ул. Ш. Құдайбердіұлы, 44</p>

          <a
            href="tel:+77051108473"
            className="mb-8 inline-block text-xl font-semibold"
          >
            +7 705 110 84 73
          </a>

          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950 transition hover:bg-yellow-300"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-8 text-center text-gray-300">
        <div className="mx-auto max-w-6xl px-6">
          <a href="/" className="hover:text-white">
            ← Вернуться на главную
          </a>

          <p className="mt-4 text-sm text-gray-500">
            Информация на сайте носит ознакомительный характер. Необходимость
            и метод лечения определяются врачом после консультации.
          </p>
        </div>
      </footer>
    </main>
  );
}