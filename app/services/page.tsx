
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function Services() {
  const [activeTab, setActiveTab] = useState('pneumatic');

  const services = {
    pneumatic: {
      title: 'Pneumatic Solutions',
      icon: 'ri-air-balloon-line',
      description: 'Advanced pneumatic systems for automation and control applications across various industries.',
      features: [
        'Pneumatic actuators and cylinders',
        'Air compressor systems',
        'Pressure regulation equipment',
        'Pneumatic valves and fittings',
        'Automated control systems',
        'Maintenance and repair services'
      ],
      applications: [
        'Assembly line automation',
        'Material handling systems',
        'Packaging machinery',
        'Quality control equipment',
        'Robotic applications',
        'Process automation'
      ]
    },
    hydraulic: {
      title: 'Hydraulic Solutions',
      icon: 'ri-drop-line',
      description: 'High-performance hydraulic systems designed for heavy-duty industrial applications.',
      features: [
        'Hydraulic pumps and motors',
        'Hydraulic cylinders and actuators',
        'Filtration systems',
        'Hydraulic power units',
        'Custom hydraulic circuits',
        'System optimization services'
      ],
      applications: [
        'Heavy machinery operation',
        'Industrial presses',
        'Material handling equipment',
        'Construction machinery',
        'Manufacturing processes',
        'Railway braking systems'
      ]
    },
    electrical: {
      title: 'Electrical Solutions',
      icon: 'ri-flashlight-line',
      description: 'Complete electrical systems and automation solutions for modern industrial processes.',
      features: [
        'Control panel design',
        'PLC programming',
        'Motor control systems',
        'Power distribution',
        'Instrumentation solutions',
        'System integration services'
      ],
      applications: [
        'Industrial automation',
        'Process control systems',
        'Safety systems',
        'Power management',
        'Monitoring systems',
        'Energy optimization'
      ]
    },
    support: {
      title: 'Technical Support',
      icon: 'ri-tools-line',
      description: 'Comprehensive technical support and maintenance services to ensure optimal system performance.',
      features: [
        '24/7 technical support',
        'Preventive maintenance',
        'Emergency repairs',
        'System upgrades',
        'Training programs',
        'Remote monitoring'
      ],
      applications: [
        'System diagnostics',
        'Performance optimization',
        'Spare parts supply',
        'Training and consulting',
        'Warranty support',
        'Long-term partnerships'
      ]
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Comprehensive engineering solutions designed to meet the diverse needs of modern industrial applications
          </p>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">What We Offer</h2>
            <p className="text-xl text-gray-600">Choose a service category to learn more</p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(services).map(([key, service]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === key
                    ? 'bg-[#265ea0] text-white'
                    : 'bg-[#f5f5f5] text-[#333333] hover:bg-[#265ea0] hover:text-white'
                }`}
              >
                <i className={`${service.icon} mr-2`}></i>
                {service.title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-6xl mx-auto">
            {Object.entries(services).map(([key, service]) => (
              <div
                key={key}
                className={`${activeTab === key ? 'block' : 'hidden'} transition-all duration-300`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center">
                        <i className={`${service.icon} text-white text-2xl`}></i>
                      </div>
                      <h3 className="text-3xl font-bold text-[#333333]">{service.title}</h3>
                    </div>
                    
                    <p className="text-lg text-gray-600 mb-8">{service.description}</p>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xl font-semibold text-[#333333] mb-4">Key Features</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <i className="ri-check-line text-[#f5b119]"></i>
                              <span className="text-gray-600">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-xl font-semibold text-[#333333] mb-4">Applications</h4>
                        <ul className="space-y-2">
                          {service.applications.map((application, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <i className="ri-arrow-right-s-line text-[#265ea0]"></i>
                              <span className="text-gray-600">{application}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <img 
                      src={`./service.jpg`}
                      alt={service.title}
                      className="rounded-lg shadow-lg w-full h-auto object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we deliver exceptional results</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-2">Consultation</h3>
              <p className="text-gray-600">Understanding your requirements and challenges</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-2">Design</h3>
              <p className="text-gray-600">Creating customized solutions for your needs</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-2">Implementation</h3>
              <p className="text-gray-600">Professional installation and commissioning</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-2">Support</h3>
              <p className="text-gray-600">Ongoing maintenance and optimization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600">The advantages of partnering with VPS Engineering</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f5f5f5] p-8 rounded-lg">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-user-star-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">Expert Team</h3>
              <p className="text-gray-600">Skilled engineers with extensive experience in industrial applications</p>
            </div>
            
            <div className="bg-[#f5f5f5] p-8 rounded-lg">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-settings-2-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">Custom Solutions</h3>
              <p className="text-gray-600">Tailored engineering solutions designed for your specific requirements</p>
            </div>
            
            <div className="bg-[#f5f5f5] p-8 rounded-lg">
              <div className="w-16 h-16 bg-[#265ea0] rounded-lg flex items-center justify-center mb-6">
                <i className="ri-time-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#333333] mb-4">Timely Delivery</h3>
              <p className="text-gray-600">On-time project completion with quality assurance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#265ea0] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your project requirements and get a customized solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors whitespace-nowrap cursor-pointer">
              Contact Us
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
