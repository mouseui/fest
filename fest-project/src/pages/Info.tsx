import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Info() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <motion.div
      className="min-h-screen px-6 py-20 bg-[#2f95d2] text-white font-sans"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-3xl font-bold uppercase mb-4">Event Info</h1>
      <hr className="border-white mb-6" />

      <ul className="space-y-3 text-base leading-relaxed">
        <li>
          Euphoric Beats adalah festival musik 2 hari yang akan diadakan pada
          Sabtu & Minggu, 15 – 16 Agustus 2025 di Eldorado Dome, Bandung.
        </li>
        <li>Alamat lengkap : Jl. Dr. Setiabudi No.438, Gudangkahuripan, Kec. Lembang, Kota Bandung.</li>
        <li>Venue dibuka pukul 14.00 WIB setiap hari sabtu dan minggu.</li>
        <li>Acara berlangsung dalam kondisi hujan maupun cerah.</li>
        <li>Tidak diperkenankan keluar - masuk venue (no ins/outs).</li>
        <li>Terbuka untuk semua usia.</li>
        <li>Makanan & minuman dijual secara terpisah di dalam area festival.</li>
        <li>Susunan artis dan jadwal dapat berubah sewaktu-waktu tanpa pemberitahuan.</li>
        <li>
          Silakan kunjungi halaman{" "}
          <span className="text-yellow-300 font-semibold">
            <Link to="/accessibility" className="hover:underline">Aksesibilitas</Link>
          </span>{" "}
          untuk info lebih lanjut.
        </li>
        <li>Jam malam: Sabtu pukul 23.00 WIB / Minggu pukul 22.00 WIB.</li>
      </ul>
    </motion.div>
  );
}
