import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Header(){
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white shadow fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <p className="font-semibold">Школа №67</p>

        <nav className="hidden md:flex gap-6 text-sm">
          <Link to="/">Главная</Link>
          <Link to="/about">О школе</Link>
          <Link to="/courses">Курсы</Link>
          <Link to="/teachers">Преподаватели</Link>
          <Link to="/reviews">Отзывы</Link>
        </nav>

        <button className="md:hidden" onClick={()=>setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 text-sm">
          <Link onClick={()=>setOpen(false)} to="/">Главная</Link>
          <Link onClick={()=>setOpen(false)} to="/about">О школе</Link>
          <Link onClick={()=>setOpen(false)} to="/courses">Курсы</Link>
          <Link onClick={()=>setOpen(false)} to="/teachers">Преподаватели</Link>
          <Link onClick={()=>setOpen(false)} to="/reviews">Отзывы</Link>
        </div>
      )}
    </header>
  )
}
