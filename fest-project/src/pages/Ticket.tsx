import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaInfoCircle } from 'react-icons/fa';

export default function Ticket() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

    const generalAdmission = [
    {
      title: 'SABTU AU',
      price: '450.000,00',
    },
    {
      title: 'MINGGU AU',
      price: '500.000,00',
    },
    {
      title: '2 HARI AU',
      detail: ['Tier 1 - 450.000,00', 'Tier 2 - 500.000,00', 'Tier 3 - 900.000,00'],
    },
  ];

  const vipPasses = [
    {
      title: 'SABTU VIP',
      price: '1.000.000,00',
    },
    {
      title: 'MINGGU VIP',
      price: '1.200.000,00',
    },
    {
      title: '2 HARI VIP',
      detail: ['Tier 1 - 1.000.000,00', 'Tier 2 - 1.200.000,00', 'Tier 3 - 1.800.000,00'],
    },
  ];

  const waNumber = '6285283270368'; // Nomer WA kamu

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }}       
      exit={{ opacity: 0, y: -30 }}         
      transition={{ duration: 0.5 }}      
    >
      {/* Bagian konten utama */}
      <div
        className="bg-white text-white py-20 px-6 md:px-20"
        style={{
          background: 'linear-gradient(to bottom, #2f95d2,#1547a2)',
        }}
      >
        <h1 className="text-5xl font-extrabold mb-6">TICKET</h1>
        <p className="text-lg font-semibold mb-6">TICKET ON SALE.</p>

        <ul className="list-disc pl-6 space-y-4 text-base mb-10 text-white rounded-lg p-6">
          <li>
            Tidak ada perbedaan antar tiket selain harga. Beli lebih awal untuk menghemat.
            <ul className="list-circle pl-6 mt-2"></ul>
          </li>
        </ul>

        <p className="font-semibold mb-2">JUMP TO</p>
        <div className="flex flex-wrap gap-4 text-3x1 font-semibold border-b pb-4">
          {[
            { label: 'General', href: '#general' },
            { label: 'VIP', href: '#vip' },
            { label: 'Add Ons', href: '#addons' },
          ].map((item, idx) => (
            <a key={idx} href={item.href} className="underline text-white hover:text-orange-300">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bagian "Passes Types" Full Width */}
      <div
        className="text-white w-full py-6"
        style={{
          background: 'linear-gradient(to bottom, #1547a2, #2f95d2)',
        }}
      >
        <div className="px-6 md:px-20">
          <h2 className="text-4xl font-bold tracking-wide uppercase">Tipe Tiket</h2>
          <hr className="mt-2" />
        </div>

        {/* General Admission Section */}
        <div
          id="general"
          className="bg-white text-black rounded-3xl p-8 md:p-12 mt-6 border border-blue-900 shadow-lg max-w-5xl mx-auto"
        >
          <div className="flex justify-between items-start flex-wrap gap-4 mb-6">
            <h3 className="text-3xl font-bold text-[#1547A2] uppercase">General</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaInfoCircle className="border rounded-full p-[2px] text-xs w-5 h-5" />
              <span>Tidak ada biaya tambahan.</span>
            </div>
          </div>

          <hr className="border-[#1547A2] mb-6" />

          <p className="mb-8">
            Tiket General mencakup semua akses AU. Tiket 2 hari berlaku untuk kedua hari.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generalAdmission.map((ticket, idx) => (
              <div
                key={idx}
                className="bg-gray-100 rounded-xl p-6 text-center min-h-[250px] flex flex-col justify-between shadow-md"
              >
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">{ticket.title}</h4>

                  {Array.isArray(ticket.detail) ? (
                    <div className="text-lg space-y-1 mb-4">
                      {ticket.detail.map((line, i) => (
                        <p
                          key={i}
                          className={`${line.includes('Tier 1') || line.includes('Tier 2')
                              ? 'line-through text-gray-500'
                              : ''
                            }`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="mb-4 text-lg font-semibold">{ticket.price}</p>
                  )}
                </div>

                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    Array.isArray(ticket.detail)
                      ? `Saya ingin membeli tiket ${ticket.title} (tersedia beberapa tier)`
                      : `Saya ingin membeli tiket ${ticket.title} seharga ${ticket.price}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-2 rounded-full mt-4 inline-block text-center"
                >
                  BUY NOW
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* VIP Section */}
        <div
          id="vip"
          className="bg-white text-black rounded-3xl p-8 md:p-12 mt-10 border border-yellow-600 shadow-lg max-w-5xl mx-auto"
        >
          <div className="flex justify-between items-start flex-wrap gap-4 mb-6">
            <h3 className="text-3xl font-bold text-yellow-600 uppercase">VIP</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaInfoCircle className="border rounded-full p-[2px] text-xs w-5 h-5" />
              <span>Tidak ada biaya tambahan</span>
            </div>
          </div>

          <hr className="border-yellow-600 mb-6" />

          <p className="mb-8">
            Tiket VIP mencakup semua akses AU plus area menonton VIP eksklusif, ruang santai VIP,
            dan jalur masuk khusus. Tiket 2 hari berlaku untuk kedua hari.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vipPasses.map((ticket, idx) => (
              <div
                key={idx}
                className="bg-yellow-100 rounded-xl p-6 text-center min-h-[250px] flex flex-col justify-between shadow-md"
              >
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">{ticket.title}</h4>

                  {Array.isArray(ticket.detail) ? (
                    <div className="text-lg space-y-1 mb-4">
                      {ticket.detail.map((line, i) => (
                        <p
                          key={i}
                          className={`${line.includes('Tier 1') || line.includes('Tier 2')
                              ? 'line-through text-gray-500'
                              : ''
                            }`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="mb-4 text-lg font-semibold">{ticket.price}</p>
                  )}
                </div>

                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                    Array.isArray(ticket.detail)
                      ? `Saya ingin membeli tiket ${ticket.title} (tersedia beberapa tier)`
                      : `Saya ingin membeli tiket ${ticket.title} seharga ${ticket.price}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold px-6 py-2 rounded-full mt-4 inline-block text-center"
                >
                  BUY NOW
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ADD ONS Section */}
        <div id="addons" className=" text-white w-full pt-0 mt-0">
          <div className="px-6 md:px-20">
            <h2 className="text-4xl font-bold tracking-wide uppercase">Add Ons</h2>
            <hr className="mt-2" />
          </div>

          <div className="max-w-5xl mx-auto mt-4 grid md:grid-cols-2 gap-8 items-center px-6 md:px-0 pb-0">
            <div>
              <img
                src="src/assets/keychain.png"
                alt="Merch Package"
                className="rounded-2xl shadow-lg"
              />
            </div>

            <div className="bg-white text-black rounded-2xl p-8 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-3xl font-bold text-[#1547A2] uppercase">Paket Merch</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaInfoCircle className="border rounded-full p-[2px] text-xs w-5 h-5" />
                  <span>Tidak ada biaya tambahan</span>
                </div>
              </div>

              <hr className="border-[#1547A2] mb-4" />

              <p className="text-xl font-bold mb-4">25.000,00</p>
              <p className="mb-2">
                Paket ini mencakup satu (1) keychain Bandung in the Clouds edisi terbatas.
              </p>
              <p className="mb-2 text-2x1 text-gray-700">
                Barang akan diterima saat di festival.
              </p>
              <p className="text-2x1 text-red-700 font-semibold">
                Tidak termasuk tiket masuk ke festival. Anda harus membeli tiket masuk secara
                terpisah.
              </p>

              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                  'Saya ingin membeli Paket Merch seharga 25.000,00'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-2 rounded-full mt-6 inline-block text-center"
              >
                BUY NOW
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
