"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link'; 
import { usePathname } from 'next/navigation'; 
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react'; 
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname(); 

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Blog', path: '/blog' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-white'
      }`}
    >
      <div className="container !mx-auto !px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white rounded-lg overflow-hidden flex items-center justify-center">
          <img
            src="/gmz-logo.webp"
            alt="GMZ Logo"
            width="56"
            height="56"
            className="w-full h-full object-cover scale-125"
          />
            </div>
            <div className="hidden md:block">
              <div className="font-bold text-[#0f1729] text-lg leading-tight"><abbr title="Great Mission Zealous Execution">GMZ</abbr> Consulting</div>
            <div className="md:text-xs text-gray-600">
              Helping consultancy firms build high-impact digital presence
              </div>

            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.path}
                href={`${item.path}`}
                className={`text-sm font-medium transition-colors hover:text-[#d4af37] ${
                  pathname === item.path 
                    ? 'text-[#d4af37]'
                    : 'text-[#1a1f36]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-flex !px-6 !py-2.5 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Book Consultation
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden !p-2 text-[#1a1f36]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <nav className="container !mx-auto !px-4 !py-6 flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  href={`${item.path}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium transition-colors hover:text-[#d4af37] !py-2 ${
                    pathname === item.path 
                      ? 'text-[#d4af37]'
                      : 'text-[#1a1f36]'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex justify-center !px-6 !py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all"
              >
                Book Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
