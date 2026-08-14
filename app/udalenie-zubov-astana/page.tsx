import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Удаление зубов в Астане | Dr. Kuralay",
  description:
    "Удаление зубов в Астане. Простое и сложное удаление зубов по показаниям после консультации врача. Запись на приём Dr. Kuralay.",
  alternates: {
    canonical: "https://www.kuralaydent.kz/udalenie-zubov-astana",
  },
  openGraph: {
    title: "Удаление зубов в Астане | Dr. Kuralay",
    description:
      "Удаление зубов в Астане после консультации и диагностики. Запись на приём.",
    url: "https://www.kuralaydent.kz/udalenie-zubov-astana",
    type: "website",
  },
};

const whatsappUrl =
  "https://wa.me/77051108473?text=Здравствуйте!%20Хочу%20записаться%20на%20консультацию%20по%20удалению%20зуба.";

export default function UdalenieZubovPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <a href="/" className="text-2xl font-bold text-sky-800">
            Dr. Kuralay
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-600 px-5 py-3 text-center font-semibold text-white"
          >
            Записаться в WhatsApp
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-r from-sky-950 to-sky-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <p className="mb-4 text-lg text-sky-100">
            Dr. Kuralay • Куралай Алимбаева
          </p>

          <h1 className="mb-6 max-w-5xl text-4xl font-bold leading-tight md:text-6xl">
            Удаление зубов в Астане
          </h1>

          <p className="max-w-3xl text-xl leading-9 text-sky-50">
            Консультация и удаление зубов по показаниям. Тактика лечения
            определяется врачом после осмотра и оценки клинической ситуации.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950"
            >
              Записаться на консультацию
            </a>

            <a
              href="tel:+77051108473"
              className="rounded-xl border border-white px-8 py-4 font-semibold text-white"
            >
              +7 705 110 84 73
            </a>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            Когда может потребоваться удаление зуба
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              Решение об удалении зуба принимается после осмотра и оценки
              состояния зуба, окружающих тканей и возможности его сохранения.
            </p>

            <p>
              Врач учитывает жалобы пациента, состояние коронки и корней зуба,
              наличие воспалительных изменений и другие клинические факторы.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-sky-900 md:text-4xl">
            Виды удаления зубов
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Простое удаление зуба
              </h3>
              <p className="leading-7 text-gray-700">
                Может выполняться в случаях, когда зуб доступен для удаления и
                клиническая ситуация не требует сложного хирургического
                вмешательства.
              </p>
            </article>

            <article className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-sky-800">
                Сложное удаление зуба
              </h3>
              <p className="leading-7 text-gray-700">
                Может потребоваться при особенностях положения зуба, строения
                корней или других анатомических и клинических факторах.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            Когда стоит обратиться к врачу
          </h2>

          <ul className="space-y-4 text-lg leading-8 text-gray-700">
            <li>• Боль в области зуба.</li>
            <li>• Разрушение зуба.</li>
            <li>• Воспаление или отёк.</li>
            <li>• Дискомфорт при жевании.</li>
            <li>• Подвижность зуба.</li>
            <li>• Необходимость хирургической оценки перед лечением.</li>
          </ul>

          <p className="mt-7 text-lg leading-8 text-gray-700">
            Наличие жалоб не означает, что зуб обязательно нужно удалять. После
            осмотра врач определяет, возможно ли его сохранить.
          </p>
        </div>
      </section>

      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-3xl font-bold text-sky-900 md:text-4xl">
            Как проходит удаление зуба
          </h2>

          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                1. Консультация и осмотр
              </h3>
              <p className="leading-7 text-gray-700">
                Врач оценивает состояние зуба и окружающих тканей.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                2. Диагностика
              </h3>
              <p className="leading-7 text-gray-700">
                При необходимости назначается дополнительная диагностика для
                оценки корней зуба и окружающих структур.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                3. Обезболивание
              </h3>
              <p className="leading-7 text-gray-700">
                Вид обезболивания определяется врачом с учётом клинической
                ситуации.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                4. Удаление зуба
              </h3>
              <p className="leading-7 text-gray-700">
                Процедура проводится с учётом положения зуба и особенностей его
                корневой системы.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <h3 className="mb-2 text-xl font-bold text-sky-800">
                5. Рекомендации после удаления
              </h3>
              <p className="leading-7 text-gray-700">
                После процедуры врач даёт индивидуальные рекомендации по уходу
                и восстановлению.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-3xl font-bold text-sky-900 md:text-4xl">
            После удаления зуба
          </h2>

          <div className="space-y-5 text-lg leading-8 text-gray-700">
            <p>
              После удаления важно соблюдать рекомендации врача и не
              травмировать область вмешательства.
            </p>

            <p>
              Срок восстановления зависит от сложности удаления и
              индивидуальных особенностей организма.
            </p>

            <p>
              Если врач назначил контрольный осмотр, важно прийти в
              рекомендованный срок.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-10 text-3xl font-bold text-sky-900 md:text-4xl">
            Частые вопросы
          </h2>

          <div className="space-y-6">
            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Всегда ли зуб мудрости нужно удалять?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Нет. Решение зависит от положения зуба, состояния окружающих
                тканей, наличия воспаления и других клинических факторов.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Можно ли сохранить сильно разрушенный зуб?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Это зависит от состояния зуба и его корней. Возможность
                сохранения врач оценивает после осмотра и диагностики.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Больно ли удалять зуб?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Перед удалением применяется обезболивание. Подход к
                обезболиванию определяется врачом индивидуально.
              </p>
            </details>

            <details className="rounded-2xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-bold">
                Сколько длится восстановление?
              </summary>
              <p className="mt-4 leading-7 text-gray-700">
                Сроки индивидуальны и зависят от сложности удаления и
                особенностей заживления.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-7 text-3xl font-bold text-sky-900">
            Другие услуги
          </h2>

          <div className="flex flex-wrap gap-4">
            <a
              href="/chelyustno-licevoj-hirurg-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800"
            >
              Челюстно-лицевой хирург
            </a>

            <a
              href="/issechenie-uzdechki-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800"
            >
              Иссечение уздечки
            </a>

            <a
              href="/lechenie-kariesa-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800"
            >
              Лечение кариеса
            </a>

            <a
              href="/protezirovanie-zubov-astana"
              className="rounded-xl border border-sky-200 px-5 py-3 font-semibold text-sky-800"
            >
              Протезирование зубов
            </a>
          </div>
        </div>
      </section>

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
              className="inline-block rounded-xl bg-yellow-400 px-8 py-4 font-bold text-sky-950"
            >
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-center text-gray-300">
        <a href="/" className="hover:text-white">
          ← Вернуться на главную
        </a>

        <p className="mx-auto mt-4 max-w-3xl px-6 text-sm text-gray-500">
          Информация на сайте носит ознакомительный характер. Необходимость и
          метод лечения определяются врачом после консультации.
        </p>
      </footer>
    </main>
  );
}