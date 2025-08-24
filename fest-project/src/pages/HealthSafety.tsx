import { useEffect } from "react";
import React from "react";

const HealthSafety: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#2f95d2] to-[#2f95d2] text-white min-h-screen py-1">
      {/* Header */}
      <header className="py-10 text-center">
        <h1 className="text-4xl font-bold">Health & Safety</h1>
        <p className="mt-2 text-lg">Panduan Kesehatan & Keselamatan Festival</p>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto bg-white text-gray-800 p-8 rounded-xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold mb-4">Komitmen Kami</h2>
        <p className="mb-4">
          Head in Bandung berkomitmen untuk menciptakan pengalaman festival yang aman, nyaman, dan menyenangkan bagi semua pengunjung, performer, dan kru.
        </p>

        <h2 className="text-2xl font-bold mb-4">Kesehatan Pengunjung</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Hindari datang jika sedang mengalami gejala sakit atau demam.</li>
          <li>Disarankan untuk tetap menjaga kebersihan pribadi dan mencuci tangan secara rutin.</li>
          <li>Fasilitas medis tersedia di area festival untuk pertolongan pertama.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Keamanan dan Tata Tertib</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Dilarang membawa barang berbahaya, senjata tajam, atau narkotika ke dalam area festival.</li>
          <li>Dilarang memanjat panggung, pagar pembatas, atau struktur lainnya.</li>
          <li>Ikuti arahan petugas keamanan selama acara berlangsung.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Prosedur Darurat</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Jalur evakuasi tersedia di beberapa titik strategis.</li>
          <li>Segera hubungi petugas terdekat jika membutuhkan bantuan.</li>
          <li>Informasi pos medis dapat ditemukan di peta area festival.</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Kontak Darurat</h2>
        <p>
          Jika memiliki pertanyaan lebih lanjut mengenai kesehatan dan keselamatan, silakan {" "}
          <a href="mailto:info@headinbandung.com" className="text-blue-600 underline">
            hubungi kami via email
          </a>
        </p>
      </main>
    </div>
  );
};

export default HealthSafety;
