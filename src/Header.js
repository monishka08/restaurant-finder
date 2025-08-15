import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-pink-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-pink-700">PlatePeek</h1>

        {/* Hamburger (mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-pink-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Menu items */}
        <nav className={`flex-col md:flex md:flex-row md:items-center md:space-x-6 absolute md:static top-16 left-0 w-full md:w-auto bg-pink-50 md:bg-transparent transition-all duration-300 ease-in-out z-10 ${menuOpen ? 'flex' : 'hidden'}`}>
          <a href="#" className="block px-4 py-2 md:p-0 text-pink-700 hover:text-pink-600">Home</a>
          <a href="#" className="block px-4 py-2 md:p-0 text-pink-700 hover:text-pink-600">Restaurants</a>
          <a href="#" className="block px-4 py-2 md:p-0 text-pink-700 hover:text-pink-600">About</a>
        </nav>
      </div>
    </header>
  );
}