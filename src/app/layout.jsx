import "./index.css";

import { TopBar } from '../components/TopBar.jsx';
import { Header } from '../components/Header.jsx';
import { Footer } from '../components/Footer.jsx';
import { ScrollToTop } from '../components/ScrollToTop.jsx';
import "leaflet/dist/leaflet.css";

export const metadata = {
  title: 'GMZ Consulting | Addis Ababa, Ethiopia',
  description: 'GMZ Consulting delivers Ethiopian-local strategic consulting, business planning, and project evaluation for NGOs, government institutions, and private enterprises.',
  robots: 'noindex, nofollow',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-ET" className="h-full">
      <body className="h-full m-0">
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
