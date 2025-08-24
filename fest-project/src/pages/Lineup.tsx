import { useEffect } from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const artists = [
  {
    name: ".Feast",
    image: "src/assets/artis/feast.jpeg"
  },
  {
    name: "Dewa 19",
    image: "src/assets/artis/dewa.jpg"
  },
  {
    name: "Fourtwnty",
    image: "src/assets/artis/four.webp"
  },
  {
    name: "Juicylucy",
    image: "src/assets/artis/juicy.jpg"

  },
  {
    name: "Nadine Amizah",
    image: "src/assets/artis/nadin1.jpeg"
  },
  {
    name: "Pamungkas",
    image: "src/assets/artis/pamungkas.jpg"
  },
  {
    name: "Rio Clappy",
    image: "src/assets/artis/rio1.jpg"
  },
  {
    name: "Sheila On 7",
    image: "src/assets/artis/so7.jpg"
  },
  {
    name: "The Lantis",
    image: "src/assets/artis/lantis.webp"
  },
  {
    name: "The Panturas",
    image: "src/assets/artis/panturas.jpg"
  },
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Lineup() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterLetter, setFilterLetter] = useState("");

  const filteredArtists = artists.filter((artist) => {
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2f95d2] to-[#2f95d2] text-white pt-20 px-4">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-6">
        <span className="bg-white text-blue-900 px-10 py-2 rounded-md inline-block">
          LINEUP
        </span>
      </h1>

      {/* Search */}
      <div className="flex flex-col items-center space-y-4 mb-6">
        <div className="border border-[#0e43a0] flex items-center bg-[#ffffff] rounded px-4 py-2 w-full max-w-md">
          <input
            type="text"
            placeholder="Search"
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
            onClick={() =>
              setFilterLetter((prev) => (prev === letter ? "" : letter))
            }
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

      {/* Artist Grid Only */}
      <div className="grid grid-cols-3 gap-12 max-w-6xl mx-auto pb-16">
        {filteredArtists.map((artist) => (
          <div
            key={artist.name}
            className="relative h-64 rounded-lg overflow-hidden shadow-lg"
          >
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover brightness-110"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <p className="text-white text-base md:text-lg font-semibold mt-53 px-3">
                {artist.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
