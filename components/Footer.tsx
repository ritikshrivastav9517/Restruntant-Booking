
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="font-['Pacifico'] text-3xl text-amber-400 hover:text-amber-300 transition-colors">
              Savori
            </Link>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Experience culinary excellence across our restaurant chain. Every dish tells a story of passion, quality, and exceptional taste.
            </p>
            <div className="flex space-x-4 mt-6">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <i className="ri-twitter-line text-lg"></i>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors cursor-pointer">
                <i className="ri-youtube-line text-lg"></i>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="#menu" className="text-gray-400 hover:text-amber-400 transition-colors">Menu</Link></li>
              <li><Link href="#locations" className="text-gray-400 hover:text-amber-400 transition-colors">Locations</Link></li>
              <li><Link href="#about" className="text-gray-400 hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link href="#contact" className="text-gray-400 hover:text-amber-400 transition-colors">Contact</Link></li>
              <li><Link href="#events" className="text-gray-400 hover:text-amber-400 transition-colors">Private Events</Link></li>
              <li><Link href="#careers" className="text-gray-400 hover:text-amber-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center mr-3">
                  <i className="ri-phone-line text-amber-400"></i>
                </div>
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center mr-3">
                  <i className="ri-mail-line text-amber-400"></i>
                </div>
                <span className="text-gray-400">info@savorirestaurant.com</span>
              </div>
              <div className="flex items-start">
                <div className="w-5 h-5 flex items-center justify-center mr-3 mt-1">
                  <i className="ri-map-pin-line text-amber-400"></i>
                </div>
                <span className="text-gray-400">123 Main Street<br/>Downtown District</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">Stay updated with our latest menu items and exclusive offers.</p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-white placeholder-gray-500"
              />
              <button className="bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition-colors font-medium cursor-pointer whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Savori Restaurant Chain. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#privacy" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">Privacy Policy</Link>
              <Link href="#terms" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">Terms of Service</Link>
              <Link href="#accessibility" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
