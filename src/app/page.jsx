import { HomePage } from '../features/HomePage.jsx'; 
export default function Page() {
  return <HomePage />;
}



// import { BrowserRouter as Router, Routes, Route } from 'react-router';
// import { TopBar } from './components/TopBar';
// import { Header } from './components/Header';
// import { Footer } from './components/Footer';
// import { ScrollToTop } from './components/ScrollToTop';
// import { HomePage } from './pages/HomePage';
// import { AboutPage } from './pages/AboutPage';
// import { ServicesPage } from './pages/ServicesPage';
// import { CaseStudiesPage } from './pages/CaseStudiesPage';
// import { BlogPage } from './pages/BlogPage';
// import { CareersPage } from './pages/CareersPage';
// import { ContactPage } from './pages/ContactPage';

// export default function App() {
//   return (
//     <Router>
//       <ScrollToTop />
//       <div className="min-h-screen flex flex-col">
//         <TopBar />
//         <Header />
//         <main className="flex-grow">
//           <Routes>
//             <Route path="/" element={<HomePage />} />
//             <Route path="/about" element={<AboutPage />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/case-studies" element={<CaseStudiesPage />} />
//             <Route path="/blog" element={<BlogPage />} />
//             <Route path="/careers" element={<CareersPage />} />
//             <Route path="/contact" element={<ContactPage />} />
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// }