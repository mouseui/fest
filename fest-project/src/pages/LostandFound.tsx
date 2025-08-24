import { useEffect } from 'react'
import { useState } from 'react'

interface Item {
  id: number
  title: string
  description: string
  category: 'Elektronik' | 'Kunci' | 'Kartu' | 'Random'
  date: string
}

const items: Item[] = [
  { id: 1, title: 'Smartphone Xiaomi', description: 'Ditemukan di dekat taman.', category: 'Elektronik', date: '2025-05-20' },
  { id: 2, title: 'Kunci Motor Honda', description: 'Kunci dengan gantungan Doraemon.', category: 'Kunci', date: '2025-05-21' },
  { id: 3, title: 'Kartu ATM BCA', description: 'Ditemukan di dekat kantin utama.', category: 'Kartu', date: '2025-05-22' },
  { id: 4, title: 'Payung Hitam', description: 'Tertinggal di ruang tunggu.', category: 'Random', date: '2025-05-23' },
  { id: 5, title: 'Earphone Samsung', description: 'Tertinggal di ruang komputer.', category: 'Elektronik', date: '2025-05-24' },
]

const categories = [
  { label: 'Semua', value: 'All', icon: 'https://img.icons8.com/ios-filled/50/0000FF/inbox.png' },
  { label: 'Elektronik', value: 'Elektronik', icon: 'https://img.icons8.com/ios-filled/50/000000/smartphone.png' },
  { label: 'Kunci', value: 'Kunci', icon: 'https://img.icons8.com/ios-filled/50/000000/key.png' },
  { label: 'Kartu', value: 'Kartu', icon: 'https://img.icons8.com/ios-filled/50/000000/bank-card-back-side.png' },
  { label: 'Random', value: 'Random', icon: 'https://img.icons8.com/ios-filled/50/000000/box.png' },
]

type Category = 'All' | 'Elektronik' | 'Kunci' | 'Kartu' | 'Random'

export default function LostAndFound() {
  useEffect(() => {
    window.scrollTo(0, 0) // Scroll ke atas saat komponen dimuat
  }, [])

  const [filter, setFilter] = useState<Category>('All')

  const shownItems = filter === 'All'
    ? items
    : items.filter(item => item.category === filter)

  return (
    <section className="w-full py-10 bg-[#2f95d2]">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-8">Lost & Found</h2>

        {/* Kategori Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map(({ label, value, icon }) => (
            <button
              key={value}
              onClick={() => setFilter(value as Category)}
              className={`w-20 h-20 flex flex-col items-center justify-center rounded-lg transition ${filter === value
                  ? 'bg-blue-500 text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-gray-200'
                }`}
              title={label}
            >
              <img src={icon} alt={label} className="w-6 h-6 mb-1" />
              <span className="text-xs text-center">{label}</span>
            </button>
          ))}
        </div>

        {/* Daftar Item */}
        {shownItems.length > 0 ? (
          <ul className="grid gap-4">
            {shownItems.map(({ id, title, description, date }) => (
              <li key={id} className="bg-white p-4 rounded shadow border">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-gray-700">{description}</p>
                <p className="text-sm text-gray-500 mt-1">Dilaporkan: {date}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-white">Tidak ada barang ditemukan di kategori ini.</p>
        )}
      </div>
    </section>
  )
}
