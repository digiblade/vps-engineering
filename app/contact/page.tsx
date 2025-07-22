
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Validate message length
    if (formData.message.length > 500) {
      setSubmitStatus('Message must be 500 characters or less');
      setIsSubmitting(false);
      return;
    }

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('Thank you for your message! We will get back to you within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('There was an error sending your message. Please try again.');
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
          <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Get in touch with our engineering experts to discuss your project requirements
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-[#333333] mb-6">Send Us a Message</h2>
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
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
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#333333] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[#333333] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm"
                      placeholder="Your company name"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#333333] mb-2">
                    Subject *
                  </label>
                  <div className="relative">
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm pr-8 appearance-none"
                    >
                      <option value="">Select a subject</option>
                      <option value="pneumatic">Pneumatic Solutions</option>
                      <option value="hydraulic">Hydraulic Solutions</option>
                      <option value="electrical">Electrical Solutions</option>
                      <option value="maintenance">Technical Support</option>
                      <option value="quote">Request Quote</option>
                      <option value="general">General Inquiry</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-3 top-3 text-gray-400"></i>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#333333] mb-2">
                    Message * (Max 500 characters)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    maxLength={500}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#265ea0] focus:border-transparent text-sm resize-none"
                    placeholder="Please describe your project requirements..."
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </p>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting || formData.message.length > 500}
                  className="w-full bg-[#265ea0] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#1e4a7a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                
                {submitStatus && (
                  <div className={`p-4 rounded-lg ${
                    submitStatus.includes('Thank you') 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {submitStatus}
                  </div>
                )}
              </form>
            </div>
            
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-[#333333] mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-mail-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#333333] mb-1">Email</h3>
                    <p className="text-gray-600">rana@vpsengineering.com</p>
                    <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#333333] mb-1">Phone</h3>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-sm text-gray-500">Mon-Fri: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-map-pin-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#333333] mb-1">Address</h3>
                    <p className="text-gray-600">Industrial Area, Sector-15<br />New Delhi, India - 110020</p>
                    <p className="text-sm text-gray-500">Visit us for technical discussions</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#265ea0] rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#333333] mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 9:00 AM - 2:00 PM</p>
                    <p className="text-sm text-gray-500">24/7 emergency support available</p>
                  </div>
                </div>
              </div>
              
              {/* Quick Response */}
              <div className="mt-8 p-6 bg-[#f5f5f5] rounded-lg">
                <h3 className="text-xl font-semibold text-[#333333] mb-3">Quick Response</h3>
                <p className="text-gray-600 mb-4">
                  For urgent technical support or emergency assistance, please call our 24/7 helpline.
                </p>
                <div className="flex items-center space-x-2">
                  <i className="ri-phone-fill text-[#f5b119]"></i>
                  <span className="font-semibold text-[#333333]">Emergency: +91 98765 99999</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#333333] mb-4">Find Us</h2>
            <p className="text-xl text-gray-600">Visit our facility for technical consultations</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.674930983118!2d77.22496787549308!3d28.654081375665823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd0683d9a4c5%3A0x8c8e18a2a5a4c4c5!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1647875563789!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#333333] mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Common questions about our services</p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-[#f5f5f5] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#333333] mb-2">What industries do you serve?</h3>
              <p className="text-gray-600">We specialize in automotive manufacturing and Indian Railways, providing pneumatic, hydraulic, and electrical solutions.</p>
            </div>
            
            <div className="bg-[#f5f5f5] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Do you provide 24/7 support?</h3>
              <p className="text-gray-600">Yes, we offer 24/7 emergency support for critical systems and scheduled maintenance services during business hours.</p>
            </div>
            
            <div className="bg-[#f5f5f5] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#333333] mb-2">What is your project timeline?</h3>
              <p className="text-gray-600">Project timelines vary based on complexity. We provide detailed schedules during the consultation phase and commit to on-time delivery.</p>
            </div>
            
            <div className="bg-[#f5f5f5] rounded-lg p-6">
              <h3 className="text-lg font-semibold text-[#333333] mb-2">Do you offer custom solutions?</h3>
              <p className="text-gray-600">Absolutely! We specialize in custom engineering solutions tailored to your specific requirements and operational needs.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
