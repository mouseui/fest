import { useEffect } from "react";
import React from "react";

const TermsOfUse: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#2f95d2] to-[#2f95d2] text-white min-h-screen py-1">
      {/* Header */}
      <header className="py-10 text-center">
        <h1 className="text-4xl font-bold">Terms of Use</h1>
        <p className="mt-2 text-lg">Syarat & Ketentuan Penggunaan</p>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto bg-white text-gray-800 p-8 rounded-xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">1. Persetujuan</h2>
        <p className="mb-4">
          Dengan mengakses dan menggunakan situs Head in Bandung, Anda dianggap telah membaca,
          memahami, dan menyetujui semua syarat dan ketentuan yang berlaku di halaman ini.
        </p>

        <h2 className="text-2xl font-bold mb-4">2. Penggunaan Konten</h2>
        <p className="mb-4">
          Semua konten di website ini, termasuk teks, gambar, logo, dan elemen grafis lainnya,
          dilindungi oleh hak cipta dan hanya boleh digunakan untuk keperluan pribadi,
          non-komersial, kecuali jika dinyatakan lain secara tertulis.
        </p>

        <h2 className="text-2xl font-bold mb-4">3. Batas Tanggung Jawab</h2>
        <p className="mb-4">
          Kami tidak bertanggung jawab atas kerugian atau kerusakan yang timbul dari penggunaan
          situs ini atau ketidakmampuan mengakses situs ini.
        </p>

        <h2 className="text-2xl font-bold mb-4">4. Perubahan Ketentuan</h2>
        <p className="mb-4">
          Head in Bandung berhak untuk mengubah syarat dan ketentuan ini kapan saja tanpa
          pemberitahuan sebelumnya. Anda diharapkan untuk secara berkala meninjau halaman ini.
        </p>

        <h2 className="text-2xl font-bold mb-4">5. Hukum yang Berlaku</h2>
        <p className="mb-4">
          Syarat dan ketentuan ini diatur dan ditafsirkan sesuai dengan hukum yang berlaku di
          Indonesia.
        </p>

        <h2 className="text-2xl font-bold mb-4">6. Kontak</h2>
        <p>
          Jika Anda memiliki pertanyaan terkait Syarat Penggunaan ini, silakan {""}
          <a href="mailto:goatui43@gmail.com" className="text-blue-600 underline">
            hubungi kami via email
          </a>
          .
        </p>
      </main>
    </div>
  );
};

export default TermsOfUse;
