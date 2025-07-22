
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#265ea0] rounded-lg flex items-center justify-center">
              <i className="ri-settings-3-line text-white text-xl"></i>
            </div>
            <span className="text-xl font-bold text-[#333333]">VPS Engineering</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Home
            </Link>
            <Link href="/about" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              About Us
            </Link>
            <Link href="/services" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Services
            </Link>
            <Link href="/industries" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Industries
            </Link>
            <Link href="/projects" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Projects
            </Link>
            <Link href="/contact" className="text-[#333333] hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Contact
            </Link>
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[#333333]">
              <i className="ri-mail-line text-[#265ea0]"></i>
              <span className="text-sm">rana@vpsengineering.com</span>
            </div>
            <Link href="/quote" className="bg-[#265ea0] text-white px-4 py-2 rounded-lg hover:bg-[#1e4a7a] transition-colors whitespace-nowrap cursor-pointer">
              Request Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-6 h-6 flex items-center justify-center cursor-pointer"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl text-[#333333]`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="flex flex-col py-4 space-y-2">
              <Link href="/" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                Home
              </Link>
              <Link href="/about" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                About Us
              </Link>
              <Link href="/services" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                Services
              </Link>
              <Link href="/industries" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                Industries
              </Link>
              <Link href="/projects" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                Projects
              </Link>
              <Link href="/contact" className="px-4 py-2 text-[#333333] hover:text-[#265ea0] transition-colors cursor-pointer">
                Contact
              </Link>
              <Link href="/quote" className="mx-4 mt-4 bg-[#265ea0] text-white px-4 py-2 rounded-lg hover:bg-[#1e4a7a] transition-colors text-center whitespace-nowrap cursor-pointer">
                Request Quote
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
