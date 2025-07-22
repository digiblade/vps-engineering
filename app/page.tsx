
'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('./bg-1.jpg')`,
            opacity: 0.15
          }}
        />
        
        <div className="relative z-10 container mx-auto px-4 flex items-center min-h-screen">
          <div className="w-full max-w-4xl">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Pneumatic, Hydraulic & 
                <span className="text-[#f5b119]"> Electrical Solutions</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 max-w-2xl">
                Enhancing performance, reliability, and lifecycle value with 18+ years of engineering excellence
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors text-center whitespace-nowrap cursor-pointer">
                  Contact Us
                </Link>
                <Link href="/quote" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#265ea0] transition-colors text-center whitespace-nowrap cursor-pointer">
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Why Choose VPS Engineering?</h2>
            <p className="text-xl text-gray-600">Trusted expertise in industrial engineering solutions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-time-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">18+ Years Experience</h3>
              <p className="text-gray-600">Proven track record in delivering high-quality engineering solutions across multiple industries.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-award-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">Premium Quality</h3>
              <p className="text-gray-600">Commitment to excellence with rigorous quality control and precision engineering standards.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-customer-service-2-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock technical support and maintenance services for uninterrupted operations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Core Services</h2>
            <p className="text-xl text-gray-600">Comprehensive solutions for all your industrial needs</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-air-balloon-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-2">Pneumatic Solutions</h3>
                  <p className="text-gray-600">Advanced pneumatic systems for automation and control applications.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-drop-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-2">Hydraulic Solutions</h3>
                  <p className="text-gray-600">High-performance hydraulic systems for heavy-duty industrial applications.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-flashlight-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-2">Electrical Solutions</h3>
                  <p className="text-gray-600">Complete electrical systems and automation solutions for industrial processes.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-tools-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-2">Technical Support</h3>
                  <p className="text-gray-600">End-to-end technical support, maintenance, and system optimization services.</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="./industrial-service.jpg"
                alt="Industrial Engineering Services"
                className="rounded-lg shadow-lg w-full h-auto object-cover object-top"
              />
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services" className="bg-[#265ea0] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1e4a7a] transition-colors whitespace-nowrap cursor-pointer">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600">Specialized solutions for key industrial sectors</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center">
                  <i className="ri-car-line text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#333333]">Automotive</h3>
                  <p className="text-gray-600">Manufacturing & Assembly</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Comprehensive solutions for automotive manufacturing processes, including assembly line automation, quality control systems, and precision tooling.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Assembly line automation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Quality control systems</span>
                </li>
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Precision tooling solutions</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center">
                  <i className="ri-train-line text-white text-2xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#333333]">Indian Railways</h3>
                  <p className="text-gray-600">Transportation Infrastructure</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Specialized engineering solutions for railway infrastructure, including braking systems, signaling equipment, and maintenance facilities.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Braking system solutions</span>
                </li>
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Signaling equipment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <i className="ri-check-line text-[#f5b119]"></i>
                  <span>Maintenance facilities</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/industries" className="bg-[#265ea0] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1e4a7a] transition-colors whitespace-nowrap cursor-pointer">
              Learn More About Industries
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#265ea0] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get in touch with our engineering experts to discuss your requirements and receive a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors whitespace-nowrap cursor-pointer">
              Contact Us Today
            </Link>
            <Link href="/quote" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
