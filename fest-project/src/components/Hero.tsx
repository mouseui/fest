import { useEffect } from 'react';
import bg from '../assets/bg1.webp';
import heroImage from '../assets/hero2.png';

export default function Hero() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);
  return (
    <section
      className="h-screen flex flex-col justify-end items-center bg-gradient-to-r from-purple-700 to-indigo-900 text-white px-6 text-center relative"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay opsional untuk gelapkan background */}
      <div className="absolute inset-0 bg-black/40 z-0" />

      {/* Konten utama */}
      <div className="relative z-20 flex flex-col items-center">
        <img
          src={heroImage}
          alt="Hero"
          className="w-fit h-auto mb-1"
        />
      </div>
    </section>
  );
}
