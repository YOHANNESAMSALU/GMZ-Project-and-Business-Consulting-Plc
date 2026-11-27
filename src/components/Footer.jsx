"use client";
import Link from 'next/link';
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook, ArrowRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f1729] text-white">
      <div className="container !mx-auto !px-4 max-w-7xl !py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 !mb-6">
             <div className="w-14 h-14 bg-white rounded-lg overflow-hidden flex items-center justify-center">
          <img
            src="/gmz-logo.webp"
            alt="GMZ Logo"
            width="56"
            height="56"
            loading="lazy"
            className="w-full h-full object-cover scale-125"
          />
            </div>
              <div>
                <div className="font-bold text-white text-lg">GMZ Consulting</div>
                <div className="text-xs text-gray-400">Plc</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm !mb-6">
              Transforming Ethiopian organizations through strategic excellence. Your trusted partner in business growth, project success, and local impact.
            </p>
            <div className="flex gap-4">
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

          <div>
            <h3 className="font-semibold text-lg !mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Case Studies', path: '/case-studies' },
                { name: 'Blog', path: '/blog' },
                { name: 'Careers', path: '/careers' }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-gray-400 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg !mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Strategic Planning',
                'Business Growth',
                'Organizational Design',
                'Feasibility Studies',
                'NGO Evaluation',
                'Training Programs'
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/services"
                    className="text-gray-400 hover:text-[#d4af37] transition-colors text-sm flex items-center gap-2"
                  >
                    <ArrowRight className="w-4 h-4" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg !mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 !mt-0.5" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a href="tel:+251911234567" className="hover:text-[#d4af37] transition-colors">
                  +251930296559
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <a href="mailto:gmzprojectbusinessconsulting@gmail.com" className="hover:text-[#d4af37] transition-colors">
                  gmzprojectbusinessconsulting@gmail.com
                </a>
              </li>
            </ul>

            <div className="!mt-6">
              <h4 className="text-sm font-semibold !mb-3">Newsletter</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 !px-4 !py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  className="!px-4 !py-2 bg-[#d4af37] rounded-lg hover:bg-[#b8941f] transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 !mt-12 !pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} GMZ Project and Business Consulting Plc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-[#d4af37] transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
