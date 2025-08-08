
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-['Pacifico'] text-2xl text-amber-600 hover:text-amber-700 transition-colors">
            Savori
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#menu" className="text-gray-700 hover:text-amber-600 transition-colors whitespace-nowrap">Menu</Link>
            <Link href="#locations" className="text-gray-700 hover:text-amber-600 transition-colors whitespace-nowrap">Locations</Link>
            <Link href="#about" className="text-gray-700 hover:text-amber-600 transition-colors whitespace-nowrap">About</Link>
            <Link href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors whitespace-nowrap">Contact</Link>
            <button className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition-all duration-300 transform hover:scale-105 whitespace-nowrap cursor-pointer">
              Book Table
            </button>
          </nav>

          <button 
            className="md:hidden w-6 h-6 flex flex-col justify-center cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-gray-700 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-0.5' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-700 mt-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-gray-700 mt-1 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4">
              <Link href="#menu" className="text-gray-700 hover:text-amber-600 transition-colors">Menu</Link>
              <Link href="#locations" className="text-gray-700 hover:text-amber-600 transition-colors">Locations</Link>
              <Link href="#about" className="text-gray-700 hover:text-amber-600 transition-colors">About</Link>
              <Link href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors">Contact</Link>
              <button className="bg-amber-600 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition-colors self-start cursor-pointer whitespace-nowrap">
                Book Table
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
