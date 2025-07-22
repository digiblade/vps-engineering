
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#265ea0] rounded-lg flex items-center justify-center">
                <i className="ri-settings-3-line text-white"></i>
              </div>
              <span className="text-lg font-bold">VPS Engineering</span>
            </div>
            <p className="text-gray-300 text-sm">
              18+ years of experience in pneumatic, hydraulic, and electrical solutions for automotive and railway industries.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                <i className="ri-linkedin-fill text-[#265ea0] hover:text-[#f5b119] transition-colors"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center cursor-pointer">
                <i className="ri-mail-fill text-[#265ea0] hover:text-[#f5b119] transition-colors"></i>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#f5b119]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-[#f5b119] transition-colors text-sm cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-[#f5b119] transition-colors text-sm cursor-pointer">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-gray-300 hover:text-[#f5b119] transition-colors text-sm cursor-pointer">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-300 hover:text-[#f5b119] transition-colors text-sm cursor-pointer">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#f5b119]">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Pneumatic Solutions</li>
              <li className="text-gray-300 text-sm">Hydraulic Solutions</li>
              <li className="text-gray-300 text-sm">Electrical Solutions</li>
              <li className="text-gray-300 text-sm">Technical Support</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#f5b119]">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <i className="ri-mail-line text-[#265ea0]"></i>
                <span className="text-gray-300 text-sm">rana@vpsengineering.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-phone-line text-[#265ea0]"></i>
                <span className="text-gray-300 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-map-pin-line text-[#265ea0]"></i>
                <span className="text-gray-300 text-sm">Industrial Area, New Delhi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 VPS Engineering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
