import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Teachers from './pages/Teachers'
import Courses from './pages/Courses'
import CourseIT from './pages/CourseIT'
import Reviews from './pages/Reviews'

export default function App(){
  return (
    <div className="bg-gradient-to-b from-green-400 to-rose-200 min-h-screen text-gray-800">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/teachers" element={<Teachers />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/it" element={<CourseIT />} />
        <Route path="/reviews" element={<Reviews />} />
      </Routes>
      <Footer />
    </div>
  )
}
