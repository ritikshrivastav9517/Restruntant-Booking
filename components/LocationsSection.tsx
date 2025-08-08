
'use client';

import { useState } from 'react';

const locations = [
  {
    id: 'downtown',
    name: 'Downtown Location',
    address: '123 Main Street, Downtown District',
    phone: '+1 (555) 123-4567',
    hours: 'Mon-Thu: 5PM-10PM, Fri-Sat: 5PM-11PM, Sun: 5PM-9PM',
    image: 'https://readdy.ai/api/search-image?query=elegant%20restaurant%20exterior%20in%20downtown%20area%2C%20modern%20architectural%20design%2C%20large%20glass%20windows%2C%20sophisticated%20entrance%2C%20urban%20setting%20with%20warm%20lighting%2C%20professional%20photography&width=600&height=400&seq=loc1&orientation=landscape',
    features: ['Private Dining', 'Wine Cellar', 'Chef\'s Table', 'Valet Parking']
  },
  {
    id: 'westside',
    name: 'Westside Branch',
    address: '456 Oak Avenue, Westside Plaza',
    phone: '+1 (555) 234-5678',
    hours: 'Mon-Thu: 5PM-10PM, Fri-Sat: 5PM-11PM, Sun: 5PM-9PM',
    image: 'https://readdy.ai/api/search-image?query=upscale%20restaurant%20exterior%20in%20westside%20plaza%2C%20contemporary%20design%2C%20outdoor%20seating%20area%2C%20beautiful%20landscaping%2C%20evening%20ambiance%2C%20professional%20architectural%20photography&width=600&height=400&seq=loc2&orientation=landscape',
    features: ['Outdoor Terrace', 'Live Music', 'Cocktail Lounge', 'Group Events']
  },
  {
    id: 'marina',
    name: 'Marina District',
    address: '789 Harbor View, Marina District',
    phone: '+1 (555) 345-6789',
    hours: 'Currently Closed for Renovation',
    image: 'https://readdy.ai/api/search-image?query=waterfront%20restaurant%20with%20marina%20view%2C%20elegant%20dining%20establishment%20by%20the%20water%2C%20boats%20in%20background%2C%20sunset%20lighting%2C%20luxury%20dining%20venue%2C%20professional%20photography&width=600&height=400&seq=loc3&orientation=landscape',
    features: ['Waterfront Views', 'Yacht Access', 'Seafood Bar', 'Sunset Dining'],
    closed: true
  },
  {
    id: 'uptown',
    name: 'Uptown Plaza',
    address: '321 Plaza Boulevard, Uptown',
    phone: '+1 (555) 456-7890',
    hours: 'Mon-Thu: 5PM-10PM, Fri-Sat: 5PM-11PM, Sun: 5PM-9PM',
    image: 'https://readdy.ai/api/search-image?query=sophisticated%20restaurant%20in%20uptown%20plaza%2C%20luxury%20shopping%20district%2C%20high-end%20dining%20establishment%2C%20modern%20glass%20facade%2C%20upscale%20neighborhood%2C%20professional%20photography&width=600&height=400&seq=loc4&orientation=landscape',
    features: ['Rooftop Bar', 'Business Dining', 'Wine Sommelier', 'Corporate Events']
  }
];

export default function LocationsSection() {
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  return (
    <section id="locations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Our <span className="font-['Pacifico'] text-amber-600">Locations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience exceptional dining across our premium locations, each offering unique ambiance and cuisine
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-1">
            <div className="space-y-4">
              {locations.map((location) => (
                <div
                  key={location.id}
                  onClick={() => setSelectedLocation(location)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    selectedLocation.id === location.id
                      ? 'bg-white shadow-lg border-2 border-amber-200 transform scale-105'
                      : 'bg-white/70 hover:bg-white hover:shadow-md'
                  } ${location.closed ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">
                        {location.name}
                        {location.closed && (
                          <span className="ml-2 text-sm bg-red-100 text-red-600 px-2 py-1 rounded-full">Closed</span>
                        )}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">{location.address}</p>
                      <p className="text-gray-500 text-sm">{location.phone}</p>
                    </div>
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className={`ri-arrow-right-line text-lg ${
                        selectedLocation.id === location.id ? 'text-amber-600' : 'text-gray-400'
                      }`}></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="relative h-80">
                <img
                  src={selectedLocation.image}
                  alt={selectedLocation.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedLocation.name}</h3>
                  <p className="text-gray-200">{selectedLocation.address}</p>
                </div>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-3">
                          <i className="ri-phone-line text-amber-600"></i>
                        </div>
                        <span className="text-gray-700">{selectedLocation.phone}</span>
                      </div>
                      <div className="flex items-start">
                        <div className="w-5 h-5 flex items-center justify-center mr-3 mt-0.5">
                          <i className="ri-time-line text-amber-600"></i>
                        </div>
                        <span className="text-gray-700">{selectedLocation.hours}</span>
                      </div>
                      <div className="flex items-start">
                        <div className="w-5 h-5 flex items-center justify-center mr-3 mt-0.5">
                          <i className="ri-map-pin-line text-amber-600"></i>
                        </div>
                        <span className="text-gray-700">{selectedLocation.address}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Features & Amenities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedLocation.features.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <button 
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                      selectedLocation.closed
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-amber-600 text-white hover:bg-amber-700 transform hover:scale-105'
                    }`}
                    disabled={selectedLocation.closed}
                  >
                    {selectedLocation.closed ? 'Currently Closed' : 'Book This Location'}
                  </button>
                  <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-medium hover:border-amber-600 hover:text-amber-600 transition-colors cursor-pointer whitespace-nowrap">
                    View on Map
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
