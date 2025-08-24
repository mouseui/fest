import { useEffect } from "react";
import React from "react";

const Accessibility: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#2f95d2] to-[#2f95d2] text-white min-h-screen py-1">
      {/* Header */}
      <header className="py-10 text-center">
        <h1 className="text-4xl font-bold">Accessibility</h1>
        <p className="mt-2 text-lg">Komitmen kami untuk semua pengunjung</p>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto bg-white text-gray-800 p-8 rounded-xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">Akses untuk Semua</h2>
        <p className="mb-4">
          Head in Bandung berkomitmen untuk menyediakan pengalaman festival yang inklusif dan
          dapat diakses oleh semua pengunjung, termasuk mereka yang memiliki disabilitas. Kami
          terus berupaya memastikan website dan acara kami dapat diakses semaksimal mungkin.
        </p>

        <h3 className="text-xl font-semibold mb-2">Fitur Aksesibilitas Website</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Kontras warna yang jelas untuk membantu pengunjung dengan gangguan penglihatan.</li>
          <li>Dukungan navigasi keyboard penuh untuk pengguna yang tidak menggunakan mouse.</li>
          <li>Teks alternatif pada gambar utama.</li>
        </ul>

        <h3 className="text-xl font-semibold mb-2">Akses di Area Festival</h3>
        <ul className="list-disc list-inside mb-4">
          <li>Area khusus untuk kursi roda dan aksesibilitas.</li>
          <li>Toilet ramah disabilitas.</li>
          <li>Tim bantuan yang siap membantu di lokasi.</li>
        </ul>

        <h3 className="text-xl font-semibold mb-2">Butuh Bantuan?</h3>
        <p className="mb-4">
          Jika Anda membutuhkan bantuan tambahan terkait aksesibilitas atau memiliki pertanyaan
          khusus, silakan{" "}
          <a href="mailto:goatui43@gmail.com" className="text-blue-600 underline">
            hubungi kami via email
          </a>
        </p>
        <p>
          Kami berterima kasih atas masukan Anda untuk terus meningkatkan pengalaman festival kami.
        </p>
      </main>
    </div>
  );
};

export default Accessibility;
