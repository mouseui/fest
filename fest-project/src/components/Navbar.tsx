import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Logo from '../assets/logo1.png';

interface NavbarProps {
  setShowLanding: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ setShowLanding }: NavbarProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLineupDropdown, setShowLineupDropdown] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const isActive = (path: string) => pathname === path;

  return (
    <nav
      className="fixed top-0 w-full h-20 bg-gradient-to-b from-[#1b4b9d] to-[#2f95d2] text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img src={Logo} className="h-20 w-20" />
          <span className="text-white font-bold font-sans text-2xl">Head In Bandung</span>
        </Link>

        <div className="flex items-center space-x-8 text-lg font-semibold relative">
          <Link
            to="/"
            onClick={() => setShowLanding(true)}
            className={`${isActive('/') ? 'text-orange-400' : 'hover:text-orange-400'}`}
          >
            Home
          </Link>

          <Link
            to="/ticket"
            className={`${isActive('/ticket') ? 'text-orange-400' : 'hover:text-orange-400'}`}
          >
            Ticket
          </Link>

          {/* Lineup dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowLineupDropdown(true)}
            onMouseLeave={() => setShowLineupDropdown(false)}
          >
            <div className="cursor-pointer select-none">
              <Link
                to="/lineup"
                className={`${isActive('/lineup') ? 'text-orange-400' : 'hover:text-orange-400'}`}
              >
                Lineup
              </Link>
            </div>

            {showLineupDropdown && (
              <div
                className="absolute top-full left-0 mt-2 w-48 rounded-md shadow-lg py-2 z-20"
                style={{
                  background: 'linear-gradient(to top, #1b4b9d, #2f95d2)',
                }}
              >
                <Link
                  to="/settimes"
                  className={`${isActive('/settimes') ? 'text-orange-400' : ''} block px-4 py-2 hover:text-orange-400`}
                >
                  Set Times
                </Link>
              </div>
            )}
          </div>

          {/* Info dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <div className="cursor-pointer select-none">
              <Link
                to="/info"
                className={`transition-colors duration-200 ${
                  pathname.startsWith('/info') ||
                  pathname.startsWith('/foodanddrinks') ||
                  pathname.startsWith('/lostandfound')
                    ? 'text-orange-400'
                    : 'hover:text-orange-400'
                }`}
                onClick={() => setShowDropdown(false)}
              >
                Info
              </Link>
            </div>

            {showDropdown && (
              <div
                className="absolute top-full left-0 mt-2 w-48 rounded-md shadow-lg py-2 z-10"
                style={{
                  background: 'linear-gradient(to top, #1b4b9d, #2f95d2)',
                }}
              >
                <Link
                  to="/info"
                  className={`${isActive('/info') ? 'text-orange-400' : ''} block px-4 py-2 hover:text-orange-400`}
                >
                  Event Info
                </Link>
                <Link
                  to="/foodanddrinks"
                  className={`${isActive('/foodanddrinks') ? 'text-orange-400' : ''} block px-4 py-2 hover:text-orange-400`}
                >
                  Food & Drinks
                </Link>
                <Link
                  to="/lostandfound"
                  className={`${isActive('/lostandfound') ? 'text-orange-400' : ''} block px-4 py-2 hover:text-orange-400`}
                >
                  Lost & Found
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/store"
            className="border border-white bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-full transition text-base font-bold"
          >
            Store
          </Link>
        </div>
      </div>
    </nav>
  );
}
