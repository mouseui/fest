import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [updateConsent, setUpdateConsent] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);

  return (
    <section id="form" className="py-12 bg-[#faf5ef]">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-start">

        {/* Gambar */}
        <img
          src="src/assets/fest.webp"
          alt="Event"
          className="w-full md:w-1/2 rounded-lg object-cover"
        />

        {/* Formulir */}
        <form className="flex-1 bg-white p-6 rounded-lg shadow space-y-4">
          <h2 className="text-xl font-bold mb-2">
            Tetap Terhubung Dengan Kami
          </h2>
          <input
            type="email"
            placeholder="contoh@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded outline-none"
          />

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={updateConsent}
              onChange={() => setUpdateConsent(!updateConsent)}
            />
            <label className="text-sm">
              Saya ingin menerima info dan pembaruan.
            </label>
          </div>

          <input
            type="text"
            placeholder="Nomor HP"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-1 border border-gray-300 rounded outline-none"
          />

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={smsConsent}
              onChange={() => setSmsConsent(!smsConsent)}
            />
            <label className="text-xs leading-snug">
              Saya setuju untuk menerima pesan promosi dari Bandung. Tarif SMS & data mungkin berlaku. Saya setuju dengan{" "}
              <Link to="/termsofuse" className="text-blue-600 hover:underline">
                Ketentuan Penggunaan.
              </Link>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Kirim
          </button>
        </form>
      </div>
    </section>
  );
}
