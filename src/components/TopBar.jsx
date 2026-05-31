import { Phone, Mail, Linkedin, Twitter, Facebook } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-[#0f1729] text-white !py-2.5 !px-4 text-sm">
      <div className="container !mx-auto flex justify-between items-center max-w-7xl">
        <div className="flex items-center gap-6">
          <a href="tel:+251911234567" className="flex items-center gap-2 hover:text-[#d4af37] transition-colors">
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">+251930296559</span>
          </a>
          <a href="mailto: gmzprojectbusinessconsulting@gmail.com" className="flex items-center gap-2 hover:text-[#d4af37] transition-colors">
            <Mail className="w-4 h-4" />
            <span className="hidden md:inline"> gmzprojectbusinessconsulting@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-[#d4af37] transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-[#d4af37] transition-colors">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#" className="hover:text-[#d4af37] transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
