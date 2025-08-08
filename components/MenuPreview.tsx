
'use client';

import { useState } from 'react';

const menuCategories = [
  { id: 'appetizers', name: 'Appetizers', active: true },
  { id: 'mains', name: 'Main Courses', active: false },
  { id: 'desserts', name: 'Desserts', active: false },
  { id: 'drinks', name: 'Beverages', active: false }
];

const menuItems = {
  appetizers: [
    {
      name: 'Truffle Arancini',
      description: 'Crispy risotto balls with black truffle and parmesan',
      price: '$18',
      image: 'https://readdy.ai/api/search-image?query=gourmet%20truffle%20arancini%20appetizer%20on%20elegant%20white%20plate%2C%20professional%20food%20photography%2C%20restaurant%20quality%20plating%2C%20golden%20crispy%20exterior%2C%20garnished%20with%20microgreens%2C%20luxury%20dining%20presentation&width=400&height=300&seq=app1&orientation=landscape'
    },
    {
      name: 'Seared Scallops',
      description: 'Pan-seared scallops with cauliflower puree and pancetta',
      price: '$24',
      image: 'https://readdy.ai/api/search-image?query=perfectly%20seared%20scallops%20on%20white%20plate%2C%20professional%20culinary%20photography%2C%20restaurant%20quality%20plating%2C%20golden%20brown%20sear%2C%20elegant%20garnish%2C%20fine%20dining%20presentation&width=400&height=300&seq=app2&orientation=landscape'
    },
    {
      name: 'Burrata Caprese',
      description: 'Fresh burrata with heirloom tomatoes and basil oil',
      price: '$16',
      image: 'https://readdy.ai/api/search-image?query=fresh%20burrata%20caprese%20salad%20on%20elegant%20plate%2C%20professional%20food%20photography%2C%20heirloom%20tomatoes%2C%20fresh%20basil%2C%20restaurant%20quality%20presentation%2C%20artisanal%20plating&width=400&height=300&seq=app3&orientation=landscape'
    }
  ],
  mains: [
    {
      name: 'Wagyu Ribeye',
      description: 'Prime wagyu ribeye with roasted vegetables and red wine jus',
      price: '$65',
      image: 'https://readdy.ai/api/search-image?query=premium%20wagyu%20ribeye%20steak%20on%20elegant%20plate%2C%20professional%20culinary%20photography%2C%20perfectly%20cooked%20medium%20rare%2C%20roasted%20vegetables%2C%20restaurant%20quality%20plating%2C%20fine%20dining%20presentation&width=400&height=300&seq=main1&orientation=landscape'
    },
    {
      name: 'Chilean Sea Bass',
      description: 'Miso-glazed sea bass with jasmine rice and bok choy',
      price: '$42',
      image: 'https://readdy.ai/api/search-image?query=miso%20glazed%20sea%20bass%20on%20elegant%20white%20plate%2C%20professional%20food%20photography%2C%20jasmine%20rice%2C%20bok%20choy%2C%20restaurant%20quality%20plating%2C%20asian%20fusion%20cuisine%2C%20fine%20dining%20presentation&width=400&height=300&seq=main2&orientation=landscape'
    },
    {
      name: 'Duck Confit',
      description: 'Slow-cooked duck leg with cherry gastrique and potato gratin',
      price: '$38',
      image: 'https://readdy.ai/api/search-image?query=duck%20confit%20on%20elegant%20plate%2C%20professional%20culinary%20photography%2C%20cherry%20gastrique%2C%20potato%20gratin%2C%20restaurant%20quality%20plating%2C%20french%20cuisine%2C%20fine%20dining%20presentation&width=400&height=300&seq=main3&orientation=landscape'
    }
  ]
};

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState('appetizers');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Our <span className="font-['Pacifico'] text-amber-600">Signature</span> Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, crafted by world-class chefs using the finest ingredients
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full p-2 shadow-lg">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-amber-600 text-white shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems]?.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-xl cursor-pointer ${
                hoveredItem === item.name ? 'animate-pulse' : ''
              }`}
              onMouseEnter={() => setHoveredItem(item.name)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                animationDelay: `${index * 100}ms`,
                opacity: 0,
                animation: `fadeInUp 0.6s ease-out ${index * 100}ms forwards`
              }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                  <span className="text-xl font-bold text-amber-600">{item.price}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-700 transform hover:scale-105 transition-all duration-300 shadow-lg cursor-pointer whitespace-nowrap">
            View Full Menu
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
