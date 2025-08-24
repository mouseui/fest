import { useEffect } from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const artists = [
  {
    name: ".Feast",
    image: "src/assets/artis/feast.jpeg",
    day: "Saturday",
    time: "19:00",
  },
  {
    name: "Dewa 19",
    image: "src/assets/artis/dewa.jpg",
    day: "Sunday",
    time: "21:00",
  },
  {
    name: "Fourtwnty",
    image: "src/assets/artis/four.webp",
    day: "Saturday",
    time: "20:00",
  },
  {
    name: "Juicylucy",
    image: "src/assets/artis/juicy.jpg",
    day: "Sunday",
    time: "18:30",
  },
  {
    name: "Nadine Amizah",
    image: "src/assets/artis/nadin1.jpeg",
    day: "Saturday",
    time: "21:30",
  },
  {
    name: "Pamungkas",
    image: "src/assets/artis/pamungkas.jpg",
    day: "Sunday",
    time: "20:30",
  },
  {
    name: "Rio Clappy",
    image: "src/assets/artis/rio1.jpg",
    day: "Saturday",
    time: "17:00",
  },
  {
    name: "Sheila On 7",
    image: "src/assets/artis/so7.jpg",
    day: "Sunday",
    time: "19:30",
  },
  {
    name: "The Lantis",
    image: "src/assets/artis/lantis.webp",
    day: "Saturday",
    time: "18:00",
  },
  {
    name: "The Panturas",
    image: "src/assets/artis/panturas.jpg",
    day: "Sunday",
    time: "17:30",
  },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function SetTimes() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterLetter, setFilterLetter] = useState("");

  const filterArtists = (day: string) => {
    return artists
      .filter((artist) => artist.day === day)
      .filter((artist) => {
        const name = artist.name.toLowerCase();
        const matchesSearch = name.includes(searchTerm.toLowerCase());
        const startsWithAlpha = /^[a-zA-Z]/.test(artist.name);
        const matchesLetter =
          filterLetter === ""
            ? true
            : filterLetter === "#"
              ? !startsWithAlpha
              : artist.name.startsWith(filterLetter);
        return matchesSearch && matchesLetter;
      });
  };

  const saturdayArtists = filterArtists("Saturday");
  const sundayArtists = filterArtists("Sunday");

  return (
    <div
      className="min-h-screen bg-[#2f95d2] text-white pt-20 px-4">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-6">SET TIMES</h1>

      {/* Search */}
      <div className="flex justify-center mb-4">
        <div className="border border-[#0e43a0] flex items-center bg-white rounded px-4 py-2 w-full max-w-md">
          <input
            type="text"
            placeholder="Search artist"
            className="flex-grow text-[#0e43a0] outline-none bg-transparent px-2 py-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="text-[#0e43a0]" />
        </div>
      </div>

      {/* Alphabet Filter */}
      <div className="flex flex-wrap justify-center gap-1 mb-8 text-sm font-medium">
        {alphabet.map((letter) => (
          <button
            key={letter}
            onClick={() => setFilterLetter((prev) => (prev === letter ? "" : letter))}
            className={`border px-2 py-1 rounded-md transition-all ${filterLetter === letter
              ? "bg-[#0e43a0] text-white font-bold border-white"
              : "text-white border-[#0e43a0]"
              } hover:text-orange-600 hover:font-bold hover:border-orange-600`}
          >
            {letter}
          </button>
        ))}
        <button
          onClick={() => setFilterLetter((prev) => (prev === "#" ? "" : "#"))}
          className={`border px-2 py-1 rounded-md transition-all ${filterLetter === "#"
            ? "bg-[#0e43a0] text-white font-bold border-white"
            : "text-white border-[#0e43a0]"
            } hover:text-orange-400 hover:font-bold hover:border-orange-400`}
        >
          #
        </button>
      </div>

      {/* Saturday */}
      {saturdayArtists.length > 0 && (
        <section id="saturday" className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-6">SATURDAY</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {saturdayArtists.map((artist) => (
              <div
                key={artist.name}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg"
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover brightness-110"
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-2 text-center">
                  <p className="text-white text-base font-bold">{artist.name}</p>
                  <p className="text-gray-300 text-sm">{artist.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sunday */}
      {sundayArtists.length > 0 && (
        <section id="sunday">
          <h2 className="text-2xl font-bold text-center mb-6">SUNDAY</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pb-16">
            {sundayArtists.map((artist) => (
              <div
                key={artist.name}
                className="relative h-64 rounded-lg overflow-hidden shadow-lg"
              >
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover brightness-110"
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center px-2 text-center">
                  <p className="text-white text-base font-bold">{artist.name}</p>
                  <p className="text-gray-300 text-sm">{artist.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
