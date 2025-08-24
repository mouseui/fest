import { FaTiktok, FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="text-white bg-gradient-to-t from-[#1b4b9d] to-[#2f95d2] px-6 md:px-20 py-6 border-t">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {/* Logo & Social Media */}
        <div className="flex flex-col items-center">
          <img
            src="src/assets/logo1.png"
            alt="Bandung"
            className="w-40 py-8"
          />
          <p className="text-sm -mt-10 mb-4">
            Festival tahunan terbesar di Bandung yang menghadirkan pengalaman musik dan seni tak terlupakan.
          </p>
          <div className="flex gap-4">
            <a href="#" aria-label="TikTok">
              <FaTiktok className="text-white text-xl hover:text-black transition" />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram className="text-white text-xl hover:text-black transition" />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebookF className="text-white text-xl hover:text-black transition" />
            </a>
            <a href="#" aria-label="Twitter / X">
              <FaXTwitter className="text-white text-xl hover:text-black transition" />
            </a>
          </div>
        </div>

        {/* Navigasi */}
        <div>
          <h3 className="text-2xl font-bold min-h-[144px] flex items-center justify-center">
            Navigasi
          </h3>
          <ul className="space-y-3">
            <li>
              <Link to="/healthandsafety" className="hover:underline">
                Kesehatan & Keselamatan
              </Link>
            </li>
            <li>
              <Link to="/accessibility" className="hover:underline">
                Aksesibilitas
              </Link>
            </li>
            <li>
              <Link to="/termsofuse" className="hover:underline">
                Syarat Penggunaan
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Hubungi Kami
              </Link>
            </li>
            <li>
              <Link to="/ticket" className="hover:underline">
                Tiket Festival
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info / Location */}
        <div>
          <h3 className="text-2xl font-bold min-h-[144px] flex items-center justify-center">
            Informasi Kontak
          </h3>
          <div className="space-y-4 text-sm text-white/90">
            <div className="flex items-center justify-center gap-3">
              <FaMapMarkerAlt className="text-blue-300" />
              <span>Eldorado Dome, Bandung</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaEnvelope className="text-blue-300" />
              <span>info@headinbandung.com</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <FaPhoneAlt className="text-blue-300" />
              <span>+62 852-8327-0368</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-white/70">
        &copy; 2025 Head in Bandung. All rights reserved.
      </div>
    </footer>
  );
}
