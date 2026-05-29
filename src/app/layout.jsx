import "./index.css";
import "./globals.css";
import "./fonts.css";
import "./tailwind.css";
import "./theme.css";

import { TopBar } from '../components/TopBar.jsx';
import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';
import { ScrollToTop } from '../components/ScrollToTop.jsx';

export const metadata = {
  title: 'GMZ Corporate Consulting Website',
  description: 'GMZ corporate consulting website offers strategic business solutions for NGOs, government organizations, and private enterprises, featuring modern design and seamless user experience.',
  robots: 'noindex, nofollow',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full margin-0">
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <TopBar />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
