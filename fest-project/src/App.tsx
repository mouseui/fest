import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Landing from './pages/Landing'
import Ticket from './pages/Ticket'
import Lineup from './pages/Lineup'
import Store from './pages/Store'
import Info from './pages/Info'
import FoodAndDrinks from './pages/FoodandDrinks'
import LostAndFound from './pages/LostandFound'
import SetTimes from './pages/SetTimes'
import Accessibility from './pages/Accessbility'
import TermsofUse from './pages/Termsofuse'
import HealthSafety from './pages/HealthSafety'
import Contact from './pages/Contact'

export default function App() {
  const [showLanding, setShowLanding] = useState(true)

  return (
    <>
      <Navbar setShowLanding={setShowLanding} />
      <div className="pt-20 min-h-screen flex flex-col">
        <main className="flex-grow">
          <Routes>
            {/* Landing page */}
            <Route path="/" element={showLanding ? <Landing /> : null} />
            <Route path="/ticket" element={<Ticket />} />
            <Route path="/lineup" element={<Lineup />} />
            <Route path="/store" element={<Store />} />
            <Route path="/info" element={<Info />} />
            <Route path="/foodanddrinks" element={<FoodAndDrinks />} />
            <Route path="/lostandfound" element={<LostAndFound />} />
            <Route path="/settimes" element={<SetTimes />} />
            <Route path="/accessibility" element={<Accessibility />} />
            <Route path="/termsofuse" element={<TermsofUse />} />
            <Route path="/healthandsafety" element={<HealthSafety />} />
            <Route path="/contact" element={<Contact />} />
            {/* Halaman landing */}
            <Route path="/landing" element={<Landing />} />
          </Routes>
        </main>
        <Footer /> {/* Footer ada di semua halaman */}
      </div>
    </>
  )
}
