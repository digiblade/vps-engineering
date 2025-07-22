
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';

export default function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: '',
    projectType: '',
    timeline: '',
    budget: '',
    description: '',
    specifications: '',
    location: '',
    requirements: {
      pneumatic: false,
      hydraulic: false,
      electrical: false,
      support: false
    }
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    if (name.startsWith('requirements.')) {
      const reqName = name.split('.')[1];
      setFormData({
        ...formData,
        requirements: {
          ...formData.requirements,
          [reqName]: checked
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Validate description length
    if (formData.description.length > 500) {
      setSubmitStatus('Project description must be 500 characters or less');
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('Thank you for your quote request! Our team will review your requirements and get back to you within 48 hours with a detailed proposal.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        industry: '',
        projectType: '',
        timeline: '',
        budget: '',
        description: '',
        specifications: '',
        location: '',
        requirements: {
          pneumatic: false,
          hydraulic: false,
          electrical: false,
          support: false
        }
      });
    } catch (error) {
      setSubmitStatus('There was an error submitting your request. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#265ea0] to-[#1e4a7a] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Request a Quote</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Get a detailed proposal for your engineering project with competitive pricing and timeline
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#f5f5f5] rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-[#333333] mb-4">Quote Request Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h3 className="font-semibold text-[#333333] mb-1">Submit Request</h3>
                  <p className="text-sm text-gray-600">Fill out detailed requirements</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h3 className="font-semibold text-[#333333] mb-1">Review & Analysis</h3>
                  <p className="text-sm text-gray-600">Our team analyzes your needs</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h3 className="font-semibold text-[#333333] mb-1">Detailed Proposal</h3>
                  <p className="text-sm text-gray-600">Receive comprehensive quote</p>
                </div>
              </div>
            </div>

            <form id="quote-form" onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#333333] mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#333333] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#333333] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#333333] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#333333] mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="Your company name"
                    />
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#333333] mb-4">Project Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-[#333333] mb-2">
                      Industry *
                    </label>
                    <div className="relative">
                      <select
                        id="industry"
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm pr-8 appearance-none"
                      >
                        <option value="">Select industry</option>
                        <option value="automotive">Automotive</option>
                        <option value="railways">Indian Railways</option>
                        <option value="manufacturing">General Manufacturing</option>
                        <option value="other">Other</option>
                      </select>
                      <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-400"></i>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-[#333333] mb-2">
                      Project Type *
                    </label>
                    <div className="relative">
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm pr-8 appearance-none"
                      >
                        <option value="">Select project type</option>
                        <option value="new-installation">New Installation</option>
                        <option value="upgrade">System Upgrade</option>
                        <option value="maintenance">Maintenance Contract</option>
                        <option value="consultation">Consultation</option>
                        <option value="repair">Repair & Service</option>
                      </select>
                      <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-400"></i>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-[#333333] mb-2">
                      Expected Timeline *
                    </label>
                    <div className="relative">
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm pr-8 appearance-none"
                      >
                        <option value="">Select timeline</option>
                        <option value="immediate">Immediate (1-2 weeks)</option>
                        <option value="1-month">1 Month</option>
                        <option value="3-months">3 Months</option>
                        <option value="6-months">6 Months</option>
                        <option value="flexible">Flexible</option>
                      </select>
                      <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-400"></i>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-[#333333] mb-2">
                      Estimated Budget Range
                    </label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm pr-8 appearance-none"
                      >
                        <option value="">Select budget range</option>
                        <option value="under-5lac">Under ₹5 Lakh</option>
                        <option value="5-10lac">₹5-10 Lakh</option>
                        <option value="10-25lac">₹10-25 Lakh</option>
                        <option value="25-50lac">₹25-50 Lakh</option>
                        <option value="50lac-1cr">₹50 Lakh - 1 Crore</option>
                        <option value="above-1cr">Above ₹1 Crore</option>
                      </select>
                      <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-400"></i>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <label htmlFor="location" className="block text-sm font-medium text-[#333333] mb-2">
                    Project Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                    placeholder="City, State"
                  />
                </div>
              </div>

              {/* Service Requirements */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#333333] mb-4">Service Requirements</h3>
                <p className="text-sm text-gray-600 mb-4">Select the services you need (check all that apply):</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="requirements.pneumatic"
                      checked={formData.requirements.pneumatic}
                      onChange={handleChange}
                      className="w-5 h-5 text-[#265ea0] border-gray-300 rounded focus:ring-[#265ea0]"
                    />
                    <div className="flex items-center space-x-2">
                      <i className="ri-air-balloon-line text-[#265ea0]"></i>
                      <span className="text-[#333333]">Pneumatic Solutions</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="requirements.hydraulic"
                      checked={formData.requirements.hydraulic}
                      onChange={handleChange}
                      className="w-5 h-5 text-[#265ea0] border-gray-300 rounded focus:ring-[#265ea0]"
                    />
                    <div className="flex items-center space-x-2">
                      <i className="ri-drop-line text-[#265ea0]"></i>
                      <span className="text-[#333333]">Hydraulic Solutions</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="requirements.electrical"
                      checked={formData.requirements.electrical}
                      onChange={handleChange}
                      className="w-5 h-5 text-[#265ea0] border-gray-300 rounded focus:ring-[#265ea0]"
                    />
                    <div className="flex items-center space-x-2">
                      <i className="ri-flashlight-line text-[#265ea0]"></i>
                      <span className="text-[#333333]">Electrical Solutions</span>
                    </div>
                  </label>
                  
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="requirements.support"
                      checked={formData.requirements.support}
                      onChange={handleChange}
                      className="w-5 h-5 text-[#265ea0] border-gray-300 rounded focus:ring-[#265ea0]"
                    />
                    <div className="flex items-center space-x-2">
                      <i className="ri-tools-line text-[#265ea0]"></i>
                      <span className="text-[#333333]">Technical Support</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Project Description */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#333333] mb-4">Project Description</h3>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-[#333333] mb-2">
                      Project Description * (Max 500 characters)
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      maxLength={500}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm resize-none"
                      placeholder="Please describe your project requirements, objectives, and any specific challenges..."
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      {formData.description.length}/500 characters
                    </p>
                  </div>
                  
                  <div>
                    <label htmlFor="specifications" className="block text-sm font-medium text-[#333333] mb-2">
                      Technical Specifications (Optional)
                    </label>
                    <textarea
                      id="specifications"
                      name="specifications"
                      value={formData.specifications}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm resize-none"
                      placeholder="Any specific technical requirements, dimensions, pressures, voltages, etc."
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting || formData.description.length > 500}
                  className="bg-[#265ea0] text-white py-4 px-12 rounded-lg font-semibold hover:bg-[#1e4a7a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg whitespace-nowrap"
                >
                  {isSubmitting ? 'Submitting Request...' : 'Submit Quote Request'}
                </button>
              </div>
              
              {submitStatus && (
                <div className={`p-6 rounded-lg text-center ${
                  submitStatus.includes('Thank you') 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {submitStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#333333] mb-4">What Happens Next?</h2>
            <p className="text-xl text-gray-600">Our structured approach to quote processing</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-file-text-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Analysis</h3>
              <p className="text-sm text-gray-600">We review your requirements and conduct initial feasibility analysis</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-phone-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Consultation</h3>
              <p className="text-sm text-gray-600">Our engineers contact you for detailed technical discussion</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-calculator-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Estimation</h3>
              <p className="text-sm text-gray-600">We prepare detailed cost estimation and project timeline</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-[#265ea0] rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-mail-send-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Proposal</h3>
              <p className="text-sm text-gray-600">You receive comprehensive proposal with all details</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
