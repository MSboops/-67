export default function Home(){
  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-4xl font-bold mb-6">
          Школа Современных Технологий №67
        </h1>
        <p className="text-lg max-w-3xl mx-auto mb-4">
          Мы создаём образовательную среду, в которой знания превращаются в навыки,
          а обучение — в уверенный шаг к успешному будущему.
        </p>
        <p className="max-w-2xl mx-auto text-sm">
          Более 25 лет опыта, сильная команда преподавателей и современные программы
          обучения позволяют нам готовить учеников к реальным вызовам современного мира.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-8 mb-24">
        {[
          'Современные образовательные программы',
          'Практико-ориентированное обучение',
          'Индивидуальный подход',
          'Поддержка на всех этапах обучения'
        ].map(item => (
          <div key={item} className="bg-white rounded-2xl p-6 shadow text-center text-sm">
            {item}
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold text-center mb-10">
        Популярные направления обучения
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {['IT-курсы','Курс педагога','Создание игр','Искусство и дизайн'].map(c => (
          <div key={c} className="bg-white rounded-2xl p-4 shadow">
            <div className="h-32 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-sm">
              Изображение курса
            </div>
            <p className="font-semibold mb-2">{c}</p>
            <p className="text-sm">
              Продуманная программа, направленная на развитие ключевых навыков
              и практическое применение знаний.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
