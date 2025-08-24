import { useState } from 'react'

const images = [
  'src/assets/gallery/foto1.jpeg',
  'src/assets/gallery/foto2.jpeg',
  'src/assets/gallery/foto3.jpeg',
  'src/assets/gallery/foto4.jpg',
  'src/assets/gallery/foto5.webp',
  'src/assets/gallery/foto6.webp',
]

export default function Gallery() {
  const [startIndex, setStartIndex] = useState(0)
  const visibleCount = 4
  const total = images.length

  const mod = (n: number, m: number) => ((n % m) + m) % m

  const nextSlide = () => {
    setStartIndex((prev) => mod(prev + 1, total))
  }

  const prevSlide = () => {
    setStartIndex((prev) => mod(prev - 1, total))
  }

  const visibleImages = Array.from({ length: visibleCount }).map((_, i) => {
    const index = mod(startIndex + i, total)
    return images[index]
  })

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative bg-[#faf5ef]">
      <h2 className="text-3xl font-bold mb-12 text-center text-blue-900 drop-shadow-lg">Gallery</h2>

      <div className="relative flex items-center">
        {/* Tombol kiri */}
        <button
          onClick={prevSlide}
          className="absolute z-10 left-2 sm:left-0 bg-white/80 hover:bg-white text-   rounded-full p-2 sm:p-3 shadow-lg transition duration-300"
          aria-label="Previous"
        >
          &#10094;
        </button>

        {/* Image wrapper */}
        <div className="w-full overflow-hidden px-8">
          <div
            className="flex gap-6 transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(0)` }}
          >
            {visibleImages.map((img, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 bg-white rounded-2xl p-2 hover:scale-105 transform transition duration-300"
              >
                <img
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="rounded-xl w-full h-56 object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Tombol kanan */}
        <button
          onClick={nextSlide}
          className="absolute z-10 right-2 sm:right-0 bg-white/80 hover:bg-white text-black rounded-full p-2 sm:p-3 shadow-lg transition duration-300"
          aria-label="Next"
        >
          &#10095;
        </button>
      </div>
    </section>
  )
}
