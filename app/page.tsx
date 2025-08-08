
'use client';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import MenuPreview from '../components/MenuPreview';
import TableBooking from '../components/TableBooking';
import LocationsSection from '../components/LocationsSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <MenuPreview />
      <TableBooking />
      <LocationsSection />
      <Footer />
    </div>
  );
}
