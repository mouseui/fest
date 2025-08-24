import { Link } from "react-router-dom";
import food from "../assets/about/food1.jpg";
import storeimage from "../assets/about/desain2.png";
import fest from "../assets/about/festiv.webp";
import nightMarketImage from "../assets/about/fest.webp";

const contentItems = [
  {
    title: "MAKANAN DAN MINUMAN",
    text: "PASAR MALAM TELAH DATANG! Daftar makanan & minuman kami menghadirkan pilihan favorit lokal, menu baru, dan masih banyak lagi.",
    image: food,
    link: "/foodanddrinks",
  },
  {
    title: "MERCHANDISE",
    text: "Temukan koleksi eksklusif Euphoric Beats, mulai dari sweter hingga aksesori edisi terbatas yang siap melengkapi gaya festivalmu!",
    image: storeimage,
    link: "/store",
  },
  {
    title: "SIARAN LANGSUNG GLOBAL",
    text: "Nyalakan YouTube dan saksikan siaran langsung kami yang disiarkan ke seluruh dunia selama dua hari penuh festival.",
    image: fest,
    link: "https://www.youtube.com/watch?v=78cGfleQYWo",
  },
  {
    title: "Bandung In Clouds Bersama Korban Bandung Lautan Api",
    text: "Kami selalu disambut hangat oleh warga Bandung. Sebagai bentuk solidaritas, festival ini mendukung komunitas yang terdampak tragedi Bandung Lautan Api dan berkomitmen membantu pemulihan mereka.",
    image: nightMarketImage,
    link: "/get-involved",
  }
];

export default function About() {
  return (
    <section className="px-6 py-16 bg-[#faf5ef]">
      <div className="max-w-6xl mx-auto space-y-16">
        {contentItems.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
              } items-center gap-8`}
          >
            {/* Gambar */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full md:w-1/2 rounded-2xl shadow-md object-cover"
            />

            {/* Konten */}
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">
                {item.title}
              </h3>
              <p className="text-blue-700 mb-6">{item.text}</p>

              {item.title !== "Bandung In Clouds Bersama Korban Bandung Lautan Api" && (
                <Link
                  to={item.link}
                  className="inline-block px-6 py-2 rounded-full border-2 border-blue-800 text-blue-800 font-semibold hover:bg-blue-800 hover:text-white transition"
                >
                  SELENGKAPNYA
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
