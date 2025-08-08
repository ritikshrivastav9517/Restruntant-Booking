
'use client';

import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)), url('https://readdy.ai/api/search-image?query=elegant%20restaurant%20interior%20with%20warm%20ambient%20lighting%2C%20modern%20sophisticated%20dining%20room%20with%20marble%20tables%2C%20professional%20photography%2C%20high-end%20culinary%20establishment%20with%20minimalist%20design%2C%20luxury%20dining%20experience%20atmosphere&width=1920&height=1080&seq=hero1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="container mx-auto px-6 text-center relative z-10 w-full">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight">
            Exceptional Dining
            <span className="block font-['Pacifico'] text-4xl md:text-6xl text-amber-400 mt-2">
              Awaits You
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience culinary excellence across our restaurant chain. Reserve your perfect table and embark on an unforgettable gastronomic journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-700 transform hover:scale-105 transition-all duration-300 shadow-lg whitespace-nowrap cursor-pointer">
              Reserve Table Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white hover:text-gray-900 transition-all duration-300 whitespace-nowrap cursor-pointer">
              Explore Menu
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
