import { Instagram, Facebook, MessageCircle } from 'lucide-react'
export default function Footer(){
  return (
    <footer className="mt-20 py-10 text-center text-sm">
      <div className="flex justify-center gap-6 mb-4">
        <Instagram /><Facebook /><MessageCircle />
      </div>
      © 2023 Школа Современных Технологий. Все права защищены.
    </footer>
  )
}