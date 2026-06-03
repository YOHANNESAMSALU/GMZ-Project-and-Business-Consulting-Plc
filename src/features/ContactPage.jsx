"use client"
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, Linkedin, Twitter, Facebook } from 'lucide-react';
import { useState } from 'react';
import dynamic from "next/dynamic";
import { AnimatedHeroHeading } from '../components/AnimatedHeroHeading';

const AddisMap = dynamic(
  () => import("../components/AddisMap"),
  { ssr: false }
);

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });

 
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
   
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const offices = [
    {
      city: 'Addis Ababa',
      country: 'Ethiopia',
      address: 'Addis Ababa, Ethiopia',
      phone: '+251930296559',
      email: 'gmzprojectbusinessconsulting@gmail.com',
      isHeadquarters: true,
    }
  
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative !py-20 sm:!py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] text-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl !mx-auto"
          >
            <AnimatedHeroHeading
              lines={['Get In Touch']}
              className="text-4xl sm:text-5xl md:text-6xl font-bold !mb-6 text-white"
              lineClassName="flex flex-wrap justify-center gap-x-4"
            />
            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl !mx-auto">
              Ready to transform your organization? Let's start a conversation about your strategic goals and how we can help you achieve them.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl shadow-xl !p-6 sm:!p-8 lg:!p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0f1729] !mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 !mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors"
                        placeholder="full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 !mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors"
                        placeholder="example@gmail.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 !mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors"
                        placeholder="+251*********"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 !mb-2">
                        Company/Organization
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors"
                        placeholder="Your Organization"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 !mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="strategic-planning">Strategic Planning</option>
                      <option value="business-growth">Business Growth Strategy</option>
                      <option value="organizational-design">Organizational Design</option>
                      <option value="feasibility-study">Feasibility Study</option>
                      <option value="business-plan">Business Plan Development</option>
                      <option value="ngo-evaluation">NGO Project Evaluation</option>
                      <option value="training">Training & Capability Building</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 !mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full !px-4 !py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37] transition-colors resize-none"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all shadow-lg hover:shadow-xl"
                  >
                    Send Message
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6 lg:space-y-8"
            >
              <div className="bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-3xl !p-6 sm:!p-8 text-white">
                <h3 className="text-xl sm:text-2xl font-bold !mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold !mb-1">Phone</div>
                      <a href="tel:+251911234567" className="text-gray-300 hover:text-[#d4af37] transition-colors">
                        +251930296559
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold !mb-1">Email</div>
                      <a href="mailto:gmzprojectbusinessconsulting@gmail.com" className="break-all text-gray-300 hover:text-[#d4af37] transition-colors">
                        gmzprojectbusinessconsulting@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold !mb-1">Headquarters</div>
                      <div className="text-gray-300">
                        Bole Road<br />
                        Addis Ababa, Ethiopia
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold !mb-1">Business Hours</div>
                      <div className="text-gray-300">
                        Monday - Friday: 8:00 AM - 6:00 PM<br />
                        Saturday: 9:00 AM - 1:00 PM<br />
                        Sunday: Closed
                      </div>
                    </div>
                  </div>
                </div>

                <div className="!mt-8 !pt-8 border-t border-white/20">
                  <h4 className="font-semibold !mb-4">Follow Us</h4>
                  <div className="flex gap-3">
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4af37] transition-all">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4af37] transition-all">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#d4af37] transition-all">
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl !p-6 sm:!p-8 shadow-xl">
                <h3 className="text-xl font-bold text-[#0f1729] !mb-4">Book a Consultation</h3>
                <p className="text-gray-600 !mb-6">
                  Schedule a free 30-minute consultation to discuss your strategic needs.
                </p>
                <button className="w-full !px-6 !py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all">
                  Schedule Now
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Our Offices
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
             Currently, we have offices in Addis Ababa, Ethiopia. Contact us to find out more about our local team and how they can support your organization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl !p-8 shadow-md hover:shadow-xl transition-all"
              >
                {office.isHeadquarters && (
                  <div className="inline-block !px-3 !py-1 bg-[#d4af37] text-white text-xs rounded-full !mb-4">
                    Headquarters
                  </div>
                )}
                <h3 className="text-2xl font-bold text-[#0f1729] !mb-2">{office.city}</h3>
                <div className="text-gray-600 !mb-6">{office.country}</div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 !mt-0.5" />
                    <span className="text-gray-700">{office.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                    <a href={`tel:${office.phone}`} className="text-gray-700 hover:text-[#d4af37] transition-colors">
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                    <a href={`mailto:${office.email}`} className="break-all text-gray-700 hover:text-[#d4af37] transition-colors">
                      {office.email}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="!py-0">
        <div className="w-full h-[320px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-xl">
          <AddisMap />
        </div>
      </section>
    </div>
  );
}
