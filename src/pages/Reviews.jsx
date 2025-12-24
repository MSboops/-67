export default function Reviews(){
  return (
    <section className="max-w-6xl mx-auto py-24 px-4">
      <h2 className="text-3xl font-semibold text-center mb-12">
        Отзывы родителей и учеников
      </h2>

      <p className="text-center max-w-3xl mx-auto mb-16 text-sm">
        Нам доверяют родители и ученики, потому что мы действительно
        заботимся о качестве образования и результате.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name:'Елена П.',
            text:'Мой сын с удовольствием посещает занятия. Видим реальный прогресс и интерес к обучению.'
          },
          {
            name:'Андрей К.',
            text:'Отличные преподаватели и современный подход. Ребёнок стал увереннее и мотивированнее.'
          },
          {
            name:'Мария С.',
            text:'Спасибо школе за внимательное отношение и качественное образование.'
          }
        ].map(r => (
          <div key={r.name} className="bg-white p-6 rounded-2xl shadow transition transform hover:-translate-y-2">
            <div className="h-20 w-20 bg-gray-200 rounded-full mb-4 flex items-center justify-center text-xs">
              Фото
            </div>
            <p className="text-sm mb-4">"{r.text}"</p>
            <p className="text-sm font-semibold">{r.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
