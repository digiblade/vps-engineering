
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Automotive Assembly Line Automation',
      category: 'automotive',
      industry: 'Automotive',
      description: 'Complete pneumatic and electrical automation system for car assembly line increasing production efficiency by 45%.',
      technologies: ['Pneumatic Systems', 'PLC Controls', 'Robotics Integration'],
      image: 'Modern automotive assembly line with robotic arms, conveyor systems, precision machinery, organized industrial workspace, clean manufacturing environment, automated production processes, professional automotive factory setting',
      results: ['45% increase in production efficiency', '30% reduction in defects', '20% cost savings']
    },
    {
      id: 2,
      title: 'Railway Braking System Upgrade',
      category: 'railway',
      industry: 'Indian Railways',
      description: 'Advanced pneumatic braking system installation for passenger trains with enhanced safety features.',
      technologies: ['Pneumatic Brakes', 'Safety Controls', 'Monitoring Systems'],
      image: 'Railway braking system components, hydraulic brake equipment, precision railway brake mechanisms, professional railway maintenance facility, organized brake system workshop, modern railway safety equipment',
      results: ['99.9% brake system reliability', '25% faster stopping distance', 'Enhanced passenger safety']
    },
    {
      id: 3,
      title: 'Hydraulic Press Manufacturing',
      category: 'automotive',
      industry: 'Automotive',
      description: 'Custom hydraulic press systems for automotive parts manufacturing with precise pressure control.',
      technologies: ['Hydraulic Systems', 'Pressure Control', 'Quality Monitoring'],
      image: 'Industrial hydraulic press machinery, precision manufacturing equipment, organized automotive parts production facility, modern hydraulic systems, professional manufacturing environment',
      results: ['60% improvement in part quality', '35% reduction in cycle time', 'Improved operator safety']
    },
    {
      id: 4,
      title: 'Railway Signaling Control System',
      category: 'railway',
      industry: 'Indian Railways',
      description: 'Electrical signaling and communication systems for safe and efficient train operations.',
      technologies: ['Electrical Controls', 'Communication Systems', 'Safety Monitoring'],
      image: 'Railway signaling control panel, electrical control systems, signal equipment, professional railway control room, organized signaling workspace, modern railway communication systems',
      results: ['Zero signaling failures', '40% improvement in train scheduling', 'Enhanced operational safety']
    },
    {
      id: 5,
      title: 'Pneumatic Material Handling',
      category: 'automotive',
      industry: 'Automotive',
      description: 'Automated pneumatic material handling system for automotive component distribution.',
      technologies: ['Pneumatic Conveyors', 'Automation Controls', 'Inventory Management'],
      image: 'Pneumatic material handling system, conveyor belts, automated warehouse equipment, organized industrial material handling facility, modern logistics automation',
      results: ['50% faster material handling', '90% reduction in manual labor', 'Improved inventory accuracy']
    },
    {
      id: 6,
      title: 'Train Maintenance Equipment',
      category: 'railway',
      industry: 'Indian Railways',
      description: 'Specialized hydraulic and pneumatic tools for efficient railway maintenance operations.',
      technologies: ['Hydraulic Tools', 'Pneumatic Equipment', 'Maintenance Systems'],
      image: 'Railway maintenance workshop with hydraulic equipment, train maintenance tools, professional railway repair facility, organized maintenance bay, modern railway service equipment',
      results: ['70% reduction in maintenance time', '85% equipment uptime', 'Lower maintenance costs']
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Showcasing our expertise through successful implementations across automotive and railway industries
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#265ea0] text-white'
                  : 'bg-white text-[#333333] hover:bg-[#265ea0] hover:text-white'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setFilter('automotive')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filter === 'automotive'
                  ? 'bg-[#265ea0] text-white'
                  : 'bg-white text-[#333333] hover:bg-[#265ea0] hover:text-white'
              }`}
            >
              <i className="ri-car-line mr-2"></i>
              Automotive
            </button>
            <button
              onClick={() => setFilter('railway')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filter === 'railway'
                  ? 'bg-[#265ea0] text-white'
                  : 'bg-white text-[#333333] hover:bg-[#265ea0] hover:text-white'
              }`}
            >
              <i className="ri-train-line mr-2"></i>
              Railways
            </button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                <div className="relative">
                  <img 
                    src={`./project.jpg`}
                    alt={project.title}
                    className="w-full h-48 object-cover object-top rounded-t-lg"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.category === 'automotive' 
                        ? 'bg-[#265ea0] text-white' 
                        : 'bg-[#f5b119] text-[#333333]'
                    }`}>
                      {project.industry}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#333333] mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-[#333333] mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-[#f5f5f5] text-[#333333] rounded text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-[#333333] mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {project.results.map((result, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <i className="ri-check-line text-[#f5b119] text-sm mt-0.5"></i>
                          <span className="text-xs text-gray-600">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Project Statistics</h2>
            <p className="text-xl text-gray-600">Our track record of successful implementations</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">100+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">99%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#265ea0] mb-2">18+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">Our Project Process</h2>
            <p className="text-xl text-gray-600">How we ensure successful project delivery</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-search-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Analysis</h3>
              <p className="text-sm text-gray-600">Thorough requirement analysis and feasibility study</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-draft-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Design</h3>
              <p className="text-sm text-gray-600">Custom solution design and engineering</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-hammer-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Build</h3>
              <p className="text-sm text-gray-600">Manufacturing and assembly of components</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-settings-3-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Install</h3>
              <p className="text-sm text-gray-600">Professional installation and commissioning</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-customer-service-2-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Support</h3>
              <p className="text-sm text-gray-600">Ongoing maintenance and technical support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#333333] mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Testimonials from our satisfied clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mr-4">
                  <i className="ri-user-fill text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-[#333333]">Rajesh Kumar</h4>
                  <p className="text-sm text-gray-600">Plant Manager, Auto Components Ltd</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic">"VPS Engineering transformed our assembly line with their pneumatic solutions. The 45% efficiency increase exceeded our expectations."</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mr-4">
                  <i className="ri-user-fill text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-[#333333]">Priya Sharma</h4>
                  <p className="text-sm text-gray-600">Chief Engineer, Indian Railways</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic">"The braking system upgrade has significantly enhanced our safety standards. Excellent technical support and reliability."</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mr-4">
                  <i className="ri-user-fill text-white"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-[#333333]">Amit Patel</h4>
                  <p className="text-sm text-gray-600">Operations Director, Manufacturing Corp</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm italic">"Professional team with deep expertise. The hydraulic press system has improved our production quality significantly."</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#265ea0] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join our satisfied clients and experience the VPS Engineering difference in your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#f5b119] text-[#333333] px-8 py-4 rounded-lg font-semibold hover:bg-[#e6a015] transition-colors whitespace-nowrap cursor-pointer">
              Start Your Project
            </Link>
            <Link href="/quote" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#265ea0] transition-colors whitespace-nowrap cursor-pointer">
              Get Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
