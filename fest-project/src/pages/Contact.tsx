import { useEffect } from "react";
import { FaInfoCircle, FaExclamationTriangle } from "react-icons/fa";

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-[#2f95d2] to-[#2f95d2] min-h-screen">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-white drop-shadow-lg mb-6">
          Hubungi Kami
        </h1>

        <p className="text-center text-white/90 text-lg max-w-2xl mx-auto drop-shadow">
          Jika Anda memiliki pertanyaan, membutuhkan bantuan, atau ingin melaporkan sesuatu terkait festival <span className="font-semibold text-white">Bandung In The Clouds</span>, silakan hubungi kami melalui email resmi kami di bawah ini.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Pelaporan */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-red-200 hover:shadow-2xl transition duration-300 space-y-4">
            <FaExclamationTriangle className="text-3xl text-red-500" />
            <h3 className="text-xl font-semibold text-red-700">Laporkan Masalah atau Insiden</h3>
            <p className="text-gray-800">
              Gunakan email resmi kami untuk melaporkan kehilangan, pelanggaran, atau kejadian penting lainnya selama festival berlangsung.
            </p>
            <a
              href="mailto:report.headinbandung@gmail.com"
              className="inline-block mt-2 px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium transition"
            >
              Kirim Laporan via Email
            </a>
          </div>

          {/* Pertanyaan */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-blue-200 hover:shadow-2xl transition duration-300 space-y-4">
            <FaInfoCircle className="text-3xl text-blue-600" />
            <h3 className="text-xl font-semibold text-blue-700">Tanya Informasi Festival</h3>
            <p className="text-gray-800">
              Punya pertanyaan soal jadwal, tiket, lineup, atau hal lainnya? Tim kami siap membantu melalui email resmi berikut.
            </p>
            <a
              href="mailto:info.headinbandung@gmail.com"
              className="inline-block mt-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition"
            >
              Tanya via Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
