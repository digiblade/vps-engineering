
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">About VPS Engineering</h1>
          <p className="text-xl max-w-3xl mx-auto">
            With over 18 years of experience, we are a leading provider of pneumatic, hydraulic, and electrical solutions for industrial applications across India.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#333333] mb-6">Our Legacy</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2006, VPS Engineering has grown from a small engineering firm to a trusted partner for major automotive manufacturers and Indian Railways. Our commitment to innovation, quality, and customer satisfaction has made us a preferred choice for complex industrial projects.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We specialize in designing, manufacturing, and implementing comprehensive solutions that enhance operational efficiency, reduce downtime, and improve overall system performance.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#265ea0] mb-2">18+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#265ea0] mb-2">500+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#265ea0] mb-2">100+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#265ea0] mb-2">2</div>
                  <div className="text-gray-600">Core Industries</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="./vps-engineering.jpg"
                alt="VPS Engineering Team"
                className="rounded-lg shadow-lg w-full h-auto object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-target-line text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#333333] mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To deliver innovative, reliable, and cost-effective engineering solutions that empower our clients to achieve operational excellence and maintain competitive advantage in their respective industries.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-eye-line text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#333333] mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the leading provider of integrated engineering solutions in India, recognized for our technical expertise, innovation, and commitment to sustainable industrial development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our growth story</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#265ea0]"></div>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-8 h-8 bg-[#265ea0] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <div className="text-[#f5b119] font-semibold">2006</div>
                    <h3 className="text-xl font-bold text-[#333333] mb-2">Company Founded</h3>
                    <p className="text-gray-600">VPS Engineering established with a focus on pneumatic solutions for small-scale industries.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-8 h-8 bg-[#265ea0] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <div className="text-[#f5b119] font-semibold">2010</div>
                    <h3 className="text-xl font-bold text-[#333333] mb-2">Hydraulic Division Launch</h3>
                    <p className="text-gray-600">Expanded services to include hydraulic solutions and secured first major automotive contract.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-8 h-8 bg-[#265ea0] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <div className="text-[#f5b119] font-semibold">2015</div>
                    <h3 className="text-xl font-bold text-[#333333] mb-2">Railway Projects</h3>
                    <p className="text-gray-600">Entered Indian Railways sector with specialized braking system solutions.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-8 h-8 bg-[#265ea0] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <div className="text-[#f5b119] font-semibold">2018</div>
                    <h3 className="text-xl font-bold text-[#333333] mb-2">Electrical Solutions</h3>
                    <p className="text-gray-600">Added electrical and automation solutions to become a complete engineering partner.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="w-8 h-8 bg-[#265ea0] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">5</span>
                  </div>
                  <div>
                    <div className="text-[#f5b119] font-semibold">2024</div>
                    <h3 className="text-xl font-bold text-[#333333] mb-2">Industry Leader</h3>
                    <p className="text-gray-600">Recognized as a trusted partner with 500+ completed projects and expanding client base.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-medal-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#333333] mb-4">Excellence</h3>
              <p className="text-gray-600">We strive for perfection in every project, ensuring the highest quality standards and customer satisfaction.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#333333] mb-4">Innovation</h3>
              <p className="text-gray-600">We continuously explore new technologies and methodologies to provide cutting-edge solutions.</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="ri-handshake-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#333333] mb-4">Integrity</h3>
              <p className="text-gray-600">We build trust through transparent communication, ethical practices, and reliable partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#265ea0] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Ready to partner with a team that brings 18+ years of engineering expertise to your project?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors whitespace-nowrap cursor-pointer">
              Get in Touch
            </Link>
            <Link href="/projects" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
