"use client";

import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-4 left-0 w-full z-50 px-4">
      <div className="max-w-7xl mx-auto">

        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-full px-5 md:px-8 py-4 flex items-center justify-between shadow-2xl">

          {/* Logo */}
          <div>
            <h1 className="text-2xl md:text-4xl font-black uppercase leading-none">
              <span className="text-white">THE OUTFIT</span>
              <br />
              <span className="text-lime-400">WAREHOUSE</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold">
            <a href="#collections" className="hover:text-lime-400 transition">
              Collections
            </a>

            <a href="#sneakers" className="hover:text-lime-400 transition">
              Sneakers
            </a>

            <a href="#gallery" className="hover:text-lime-400 transition">
              Gallery
            </a>

            <a href="#contact" className="hover:text-lime-400 transition">
              Contact
            </a>
          </nav>

          {/* Mobile Icon */}
          <button className="lg:hidden text-white">
            <Menu size={34} />
          </button>
        </div>
      </div>
    </header>
  );
}