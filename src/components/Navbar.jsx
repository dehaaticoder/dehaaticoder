import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  const isActive = (path) => pathname === path

  return (
    <nav className="border-b border-stone-200 bg-white sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/dehaaticoder/" className="flex items-center gap-2 font-bold text-xl text-stone-800">
          🌾 <span>Dehaati Coder</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium text-stone-500">
          <Link
            to="/dehaaticoder/roadmap"
            className={`transition ${isActive('/dehaaticoder/roadmap') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Roadmap
          </Link>
          <Link
            to="/dehaaticoder/cheatsheet/backtracking"
            className={`transition ${pathname.startsWith('/dehaaticoder/cheatsheet') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Cheatsheets
          </Link>
          <Link
            to="/dehaaticoder/cheatsheet/oop"
            className={`transition ${pathname === '/dehaaticoder/cheatsheet/oop' ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            OOP/LLD
          </Link>
          <Link
            to="/dehaaticoder/topic/designpatterns"
            className={`transition ${pathname.startsWith('/dehaaticoder/topic/designpatterns') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Design Patterns
          </Link>
          <Link
            to="/dehaaticoder/topic/machinecoding"
            className={`transition ${pathname.startsWith('/dehaaticoder/topic/machinecoding') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Machine Coding
          </Link>
          <Link
            to="/dehaaticoder/topic/sql"
            className={`transition ${pathname.startsWith('/dehaaticoder/topic/sql') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            SQL
          </Link>
          <Link
            to="/dehaaticoder/cheatsheet/concurrency"
            className={`transition ${pathname === '/dehaaticoder/cheatsheet/concurrency' ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Concurrency
          </Link>
          <Link
            to="/dehaaticoder/cheatsheet/systemdesign"
            className={`transition ${pathname === '/dehaaticoder/cheatsheet/systemdesign' ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            System Design
          </Link>
          <Link
            to="/dehaaticoder/interviews"
            className={`transition ${pathname.startsWith('/dehaaticoder/interviews') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Interviews
          </Link>
          <Link
            to="/dehaaticoder/practice"
            className={`transition ${pathname.startsWith('/dehaaticoder/practice') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Practice
          </Link>
          <Link
            to="/dehaaticoder/formulas"
            className={`transition ${pathname.startsWith('/dehaaticoder/formulas') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Formulas
          </Link>
          <Link
            to="/dehaaticoder/resources"
            className={`transition ${pathname.startsWith('/dehaaticoder/resources') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Resources
          </Link>
          <Link
            to="/dehaaticoder/contests"
            className={`transition ${pathname.startsWith('/dehaaticoder/contests') ? 'text-green-600 font-semibold' : 'hover:text-green-600'}`}
          >
            Contests
          </Link>
          <Link
            to="/dehaaticoder/"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </nav>
  )
}
