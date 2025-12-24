export default function Teachers(){
  return (
    <section className="max-w-6xl mx-auto py-24 px-4">
      <h2 className="text-3xl font-semibold mb-12 text-center">
        Команда профессиональных преподавателей
      </h2>

      <p className="text-center max-w-3xl mx-auto mb-16 text-sm">
        В нашей школе работают преподаватели с высшим профильным образованием,
        практическим опытом и искренней заинтересованностью в успехе каждого ученика.
      </p>

      {[
        {
          name:'Анна Соловьёва',
          role:'IT и веб-разработка',
          text:'Эксперт с более чем 8-летним опытом. Участвовала в коммерческих проектах и образовательных программах.'
        },
        {
          name:'Максим Смирнов',
          role:'Маркетинг и педагогика',
          text:'Специалист по развитию навыков коммуникации, аналитического мышления и командной работы.'
        },
        {
          name:'Сергей Кузнецов',
          role:'Создание видеоигр',
          text:'Практик в области разработки игр, обучает учеников через реальные проекты.'
        }
      ].map(t => (
        <div key={t.name} className="bg-white rounded-2xl p-6 shadow mb-10 flex gap-6 items-center">
          <div className="w-28 h-28 bg-gray-200 rounded-xl flex items-center justify-center text-xs">
            Фото преподавателя
          </div>
          <div>
            <h3 className="font-semibold text-lg">{t.name}</h3>
            <p className="text-sm mb-2">{t.role}</p>
            <p className="text-sm">{t.text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
