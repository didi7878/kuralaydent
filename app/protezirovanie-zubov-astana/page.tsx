import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Протезирование зубов в Астане | Dr. Kuralay",
  description:
    "Протезирование зубов в Астане: металлокерамические и циркониевые коронки, частичные и полные съемные протезы, бюгельное протезирование. Dr. Kuralay.",
  alternates: {
    canonical: "https://www.kuralaydent.kz/protezirovanie-zubov-astana",
  },
};

export default function ProtezirovanieZubovPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ШАПКА */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold text-sky-800">
            Dr. Kuralay
          </a>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20консультацию%20по%20протезированию%20зубов."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-500 px-5 py-3 font-semibold text-white"
          >
            Записаться в WhatsApp
          </a>
        </div>
      </header>

      {/* ПЕРВЫЙ ЭКРАН */}
      <section className="bg-gradient-to-r from-sky-900 to-sky-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-4 text-lg text-sky-100">
            Dr. Kuralay • Куралай Алимбаева
          </p>

          <h1 className="mb-6 max-w-5xl text-4xl font-bold md:text-6xl">
            Протезирование зубов в Астане
          </h1>

          <p className="max-w-3xl text-xl leading-9">
            Восстановление жевательной функции и эстетики зубного ряда.
            Подбор конструкции проводится индивидуально после осмотра,
            диагностики и оценки состояния зубов и тканей полости рта.
          </p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20консультацию%20по%20протезированию%20зубов."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950"
          >
            Записаться на консультацию
          </a>
        </div>
      </section>

      {/* О ПРОТЕЗИРОВАНИИ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-4xl font-bold text-sky-900">
            Когда может потребоваться протезирование зубов
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              Протезирование применяется для восстановления утраченных
              или значительно разрушенных зубов, улучшения функции жевания
              и восстановления эстетики улыбки.
            </p>

            <p>
              Вид ортопедической конструкции подбирается индивидуально
              с учетом количества сохранённых зубов, их состояния,
              особенностей прикуса и клинической ситуации.
            </p>
          </div>
        </div>
      </section>

      {/* ВИДЫ ПРОТЕЗИРОВАНИЯ */}
      <section className="bg-gray-100 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Виды протезирования
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Металлокерамические коронки
              </h3>
              <p className="leading-7 text-gray-700">
                Используются для восстановления формы и функции зуба
                после значительного разрушения.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Циркониевые коронки
              </h3>
              <p className="leading-7 text-gray-700">
                Современный вариант несъемного протезирования
                с хорошими эстетическими характеристиками.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Частичные съемные протезы
              </h3>
              <p className="leading-7 text-gray-700">
                Применяются при отсутствии нескольких зубов
                и подбираются с учетом индивидуальной клинической ситуации.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Полные съемные протезы
              </h3>
              <p className="leading-7 text-gray-700">
                Используются при полном отсутствии зубов
                на одной или обеих челюстях.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm md:col-span-2">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Бюгельное протезирование
              </h3>
              <p className="leading-7 text-gray-700">
                Один из вариантов частичного съемного протезирования,
                который может применяться при наличии опорных зубов
                и соответствующих клинических показаний.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ЭТАПЫ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-4xl font-bold text-sky-900">
            Как проходит протезирование
          </h2>

          <div className="space-y-4 text-lg leading-8 text-gray-700">
            <p>1. Осмотр и консультация.</p>
            <p>2. Оценка состояния зубов, десен и прикуса.</p>
            <p>3. Выбор подходящего вида протезирования.</p>
            <p>4. Подготовка зубов при необходимости.</p>
            <p>5. Изготовление и примерка ортопедической конструкции.</p>
            <p>6. Установка и рекомендации по уходу.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-4xl font-bold text-sky-900">
            Частые вопросы
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="mb-2 text-xl font-bold">
                Как выбрать между металлокерамикой и цирконием?
              </h3>
              <p className="leading-7 text-gray-700">
                Выбор зависит от расположения зуба, эстетических требований,
                состояния тканей и других клинических факторов.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-bold">
                Можно ли восстановить несколько отсутствующих зубов?
              </h3>
              <p className="leading-7 text-gray-700">
                Да. Возможный вариант протезирования определяется
                после осмотра и оценки состояния оставшихся зубов.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-bold">
                Сколько времени занимает протезирование?
              </h3>
              <p className="leading-7 text-gray-700">
                Срок зависит от вида конструкции, объема подготовки
                и индивидуальной клинической ситуации.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ */}
      <section className="bg-sky-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold">
            Запись на консультацию
          </h2>

          <p className="mb-2 text-xl">г. Астана</p>
          <p className="mb-2 text-lg">ул. Ш. Құдайбердіұлы, 44</p>
          <p className="mb-8 text-xl">+7 705 110 84 73</p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20консультацию%20по%20протезированию%20зубов."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950"
          >
            Написать в WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-center text-gray-300">
        <a href="/">← Вернуться на главную</a>
      </footer>
    </main>
  );
}