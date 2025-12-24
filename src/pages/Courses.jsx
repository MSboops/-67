import { Link } from 'react-router-dom'

export default function Courses(){
  return (
    <section className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-2xl font-semibold mb-10 text-center">
        Каталог образовательных курсов
      </h2>

      <p className="text-center max-w-3xl mx-auto mb-12 text-sm">
        В нашей школе представлены современные образовательные программы,
        направленные на развитие практических навыков, логического мышления
        и подготовку к будущей профессии. Каждый курс разработан с учётом
        возрастных особенностей и уровня подготовки учеников.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* IT COURSE */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="h-40 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-sm">
            Изображение курса
          </div>
          <h3 className="font-semibold mb-2">Основы IT и цифровых технологий</h3>
          <p className="text-sm mb-4">
            Курс знакомит учеников с основами компьютерных систем,
            программирования и цифровой грамотности. Отличный старт
            для дальнейшего обучения в IT-сфере.
          </p>
          <ul className="text-sm list-disc pl-5 mb-4 space-y-1">
            <li>Возраст: 12–17 лет</li>
            <li>Длительность: 9 месяцев</li>
            <li>Формат: очно / онлайн</li>
          </ul>
          <Link
            to="/courses/it"
            className="inline-block mt-2 bg-gray-100 px-6 py-2 rounded-full text-sm"
          >
            Подробнее о курсе
          </Link>
        </div>

        {/* TEACHER COURSE */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="h-40 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-sm">
            Изображение курса
          </div>
          <h3 className="font-semibold mb-2">Курс педагога</h3>
          <p className="text-sm mb-4">
            Программа для тех, кто хочет связать свою карьеру с образованием.
            Курс развивает педагогические навыки, коммуникацию и работу с детьми.
          </p>
          <ul className="text-sm list-disc pl-5 mb-4 space-y-1">
            <li>Возраст: 18+</li>
            <li>Длительность: 6 месяцев</li>
            <li>Формат: очно</li>
          </ul>
          <button className="mt-2 bg-gray-100 px-6 py-2 rounded-full text-sm">
            Записаться
          </button>
        </div>

        {/* GAME DEV */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="h-40 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-sm">
            Изображение курса
          </div>
          <h3 className="font-semibold mb-2">Создание видеоигр</h3>
          <p className="text-sm mb-4">
            Практический курс по созданию игр: от идеи и дизайна
            до программирования и тестирования готового продукта.
          </p>
          <ul className="text-sm list-disc pl-5 mb-4 space-y-1">
            <li>Возраст: 14–18 лет</li>
            <li>Длительность: 8 месяцев</li>
            <li>Формат: очно / онлайн</li>
          </ul>
          <button className="mt-2 bg-gray-100 px-6 py-2 rounded-full text-sm">
            Записаться
          </button>
        </div>

        {/* ART */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="h-40 bg-gray-200 rounded-xl mb-4 flex items-center justify-center text-sm">
            Изображение курса
          </div>
          <h3 className="font-semibold mb-2">Искусство и дизайн</h3>
          <p className="text-sm mb-4">
            Творческое направление для развития воображения,
            художественного вкуса и визуального мышления.
          </p>
          <ul className="text-sm list-disc pl-5 mb-4 space-y-1">
            <li>Возраст: 10–16 лет</li>
            <li>Длительность: 6 месяцев</li>
            <li>Формат: очно</li>
          </ul>
          <button className="mt-2 bg-gray-100 px-6 py-2 rounded-full text-sm">
            Записаться
          </button>
        </div>

      </div>
    </section>
  )
}
