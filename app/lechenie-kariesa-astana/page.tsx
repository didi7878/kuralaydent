import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Лечение кариеса в Астане | Dr. Kuralay",
  description:
    "Лечение кариеса зубов в Астане. Диагностика, лечение начального, среднего и глубокого кариеса, восстановление формы зуба. Запись на консультацию.",
  alternates: {
    canonical: "https://www.kuralaydent.kz/lechenie-kariesa-astana",
  },
};

export default function LechenieKariesaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* ШАПКА */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold text-sky-800">
            Dr. Kuralay
          </a>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20лечение%20кариеса."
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
            Dr. Kuralay • Стоматология в Астане
          </p>

          <h1 className="mb-6 max-w-4xl text-4xl font-bold md:text-6xl">
            Лечение кариеса в Астане
          </h1>

          <p className="max-w-3xl text-xl leading-9">
            Диагностика и лечение кариеса с восстановлением формы и функции
            зуба. Объем лечения определяется после осмотра и оценки состояния
            зуба.
          </p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20лечение%20кариеса."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950"
          >
            Записаться на приём
          </a>
        </div>
      </section>

      {/* ЧТО ТАКОЕ КАРИЕС */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-4xl font-bold text-sky-900">
            Что такое кариес
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              Кариес — это процесс разрушения твердых тканей зуба. На ранних
              стадиях он может практически не беспокоить пациента, поэтому
              изменения иногда обнаруживаются во время профилактического
              осмотра.
            </p>

            <p>
              По мере развития кариеса могут появляться чувствительность к
              холодному, горячему или сладкому, дискомфорт во время еды и
              видимые изменения поверхности зуба.
            </p>
          </div>
        </div>
      </section>

      {/* СТАДИИ */}
      <section className="bg-gray-100 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Лечение кариеса на разных стадиях
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Начальный кариес
              </h3>
              <p className="leading-7 text-gray-700">
                Изменения могут проявляться в виде пятна на поверхности зуба.
                Тактика лечения зависит от состояния эмали и результатов
                осмотра.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Средний кариес
              </h3>
              <p className="leading-7 text-gray-700">
                При повреждении твердых тканей проводится удаление измененных
                тканей и восстановление зуба пломбировочным материалом.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-7 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-sky-800">
                Глубокий кариес
              </h3>
              <p className="leading-7 text-gray-700">
                При глубоком поражении требуется особенно тщательная
                диагностика, чтобы определить состояние тканей зуба и выбрать
                дальнейшую тактику лечения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ЭТАПЫ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-4xl font-bold text-sky-900">
            Как проходит лечение кариеса
          </h2>

          <div className="space-y-4 text-lg leading-8 text-gray-700">
            <p>1. Осмотр зубов и полости рта.</p>
            <p>2. Диагностика глубины поражения.</p>
            <p>3. Обезболивание при необходимости.</p>
            <p>4. Удаление пораженных тканей зуба.</p>
            <p>5. Восстановление анатомической формы зуба.</p>
            <p>6. Проверка контактов и прикуса.</p>
          </div>
        </div>
      </section>

      {/* ПОЧЕМУ НЕ СТОИТ ОТКЛАДЫВАТЬ */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-4xl font-bold text-sky-900">
            Почему лечение кариеса лучше не откладывать
          </h2>

          <p className="text-lg leading-8 text-gray-700">
            Без лечения кариозный процесс может распространяться глубже.
            Поэтому при появлении боли, чувствительности или заметных изменений
            зуба рекомендуется обратиться к стоматологу для диагностики.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-4xl font-bold text-sky-900">
            Частые вопросы
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="mb-2 text-xl font-bold">
                Может ли кариес не болеть?
              </h3>
              <p className="leading-7 text-gray-700">
                Да. На ранних стадиях кариес может протекать без выраженных
                симптомов. Поэтому важны регулярные профилактические осмотры.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-bold">
                Нужно ли делать снимок?
              </h3>
              <p className="leading-7 text-gray-700">
                Не во всех случаях. Необходимость рентгенологического
                исследования врач определяет после осмотра.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-bold">
                Можно ли лечить несколько зубов за один прием?
              </h3>
              <p className="leading-7 text-gray-700">
                Возможность лечения нескольких зубов определяется
                индивидуально с учетом объема лечения и клинической ситуации.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ */}
      <section className="bg-sky-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-4xl font-bold">
            Запись на лечение кариеса
          </h2>

          <p className="mb-2 text-xl">г. Астана</p>
          <p className="mb-2 text-lg">ул. Ш. Құдайбердіұлы, 44</p>
          <p className="mb-8 text-xl">+7 705 110 84 73</p>

          <a
            href="https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20лечение%20кариеса."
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