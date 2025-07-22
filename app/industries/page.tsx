
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function Industries() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Industries We Serve</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Specialized engineering solutions tailored for the unique requirements of automotive and railway sectors
          </p>
        </div>
      </section>

      {/* Automotive Industry */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center">
                  <i className="ri-car-line text-white text-2xl"></i>
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-[#333333]">Automotive Industry</h2>
                  <p className="text-lg text-gray-600">Manufacturing & Assembly Solutions</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-600 mb-8">
                We provide comprehensive engineering solutions for automotive manufacturers, focusing on assembly line automation, quality control systems, and precision tooling that enhance productivity and ensure consistent quality output.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-4">Our Automotive Solutions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Assembly Line Automation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Quality Control Systems</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Precision Tooling</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Robotic Integration</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Material Handling</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Process Optimization</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-4">Key Benefits</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Increased production efficiency by 35-50%</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Reduced defect rates and improved quality consistency</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Lower operational costs and maintenance requirements</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Enhanced worker safety and ergonomics</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="./automotive.jpg"
                alt="Automotive Manufacturing"
                className="rounded-lg shadow-lg w-full h-auto object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Automotive Projects */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#333333] mb-4">Automotive Projects</h2>
            <p className="text-xl text-gray-600">Recent implementations in the automotive sector</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="./engine-assembly.jpg"
                alt="Engine Assembly Line"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Engine Assembly Line</h3>
              <p className="text-gray-600 text-sm">Automated pneumatic systems for engine assembly with precision torque control and quality monitoring.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="./paint-shop.jpg"
                alt="Paint Shop Systems"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Paint Shop Systems</h3>
              <p className="text-gray-600 text-sm">Hydraulic lift and conveyor systems for efficient paint shop operations with environmental controls.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="./quality-control.jpg"
                alt="Quality Control Station"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Quality Control Station</h3>
              <p className="text-gray-600 text-sm">Integrated electrical and pneumatic testing systems for comprehensive quality assurance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Indian Railways */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="./railway.jpg"
                alt="Railway Infrastructure"
                className="rounded-lg shadow-lg w-full h-auto object-cover object-top"
              />
            </div>
            
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center">
                  <i className="ri-train-line text-white text-2xl"></i>
                </div>
                <div>
                  <h2 className="text-4xl font-bold text-[#333333]">Indian Railways</h2>
                  <p className="text-lg text-gray-600">Transportation Infrastructure Solutions</p>
                </div>
              </div>
              
              <p className="text-lg text-gray-600 mb-8">
                Our railway solutions focus on critical safety systems, maintenance equipment, and infrastructure support that ensure reliable and safe railway operations across India's extensive network.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-4">Railway Solutions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Braking Systems</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Signaling Equipment</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Maintenance Systems</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Safety Controls</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Power Systems</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <i className="ri-check-line text-[#f5b119]"></i>
                      <span className="text-gray-600">Track Equipment</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-[#333333] mb-4">Impact & Benefits</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Enhanced safety standards and reduced accident rates</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Improved operational efficiency and schedule adherence</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Reduced maintenance costs and downtime</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <i className="ri-arrow-right-s-line text-[#265ea0] mt-1"></i>
                      <span className="text-gray-600">Extended equipment lifecycle and reliability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Railway Projects */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#333333] mb-4">Railway Projects</h2>
            <p className="text-xl text-gray-600">Critical infrastructure implementations for Indian Railways</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="./breaking.jpg"
                alt="Braking Systems"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Air Brake Systems</h3>
              <p className="text-gray-600 text-sm">Advanced pneumatic braking systems for passenger and freight trains with enhanced safety features.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="./signaling.jpg"
                alt="Signaling Systems"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Signaling Control</h3>
              <p className="text-gray-600 text-sm">Electrical signaling and communication systems for safe and efficient train operations.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <img 
                src="/maintainance.jpg"
                alt="Maintenance Equipment"
                className="w-full h-48 object-cover object-top rounded-lg mb-4"
              />
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Maintenance Equipment</h3>
              <p className="text-gray-600 text-sm">Specialized hydraulic and pneumatic tools for efficient railway maintenance operations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Statistics */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Industry Impact</h2>
            <p className="text-xl text-gray-600">Numbers that demonstrate our commitment to excellence</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">300+</div>
              <div className="text-gray-600">Automotive Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">200+</div>
              <div className="text-gray-600">Railway Installations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">99.8%</div>
              <div className="text-gray-600">System Reliability</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">24/7</div>
              <div className="text-gray-600">Support Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#265ea0] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Partner with Industry Experts</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join the leading automotive and railway companies that trust VPS Engineering for their critical systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors whitespace-nowrap cursor-pointer">
              Discuss Your Project
            </Link>
            <Link href="/projects" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
