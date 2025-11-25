import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import WhatsAppButton from './components/WhatsAppButton';
import SEO from './components/SEO';

import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AlbumDetail from './pages/AlbumDetail';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="App">
        {/* <Cursor /> */}
        <Navbar />
        <WhatsAppButton />
        <ScrollToTop />
        
        <Routes>
          <Route path="/" element={<><SEO title="Lv Clicks - Best Wedding, Pre-Wedding & Baby Photographer in Gujarat | Vadodara, Mahisagar, Panchmahal" description="Professional wedding photographer in Vadodara, Mahisagar, and Panchmahal, Gujarat. Expert pre-wedding and baby photography services. 10+ years experience. Book your session today!" keywords="photographer Gujarat, wedding photographer Vadodara, wedding photographer Baroda, photographer Mahisagar, photographer Panchmahal, pre-wedding photographer Gujarat, baby photographer Vadodara, best photographer Gujarat" /><Home /></>} />
          <Route path="/about" element={<><SEO title="About Us - Lv Clicks Photography | Best Photographer in Vadodara, Gujarat" description="Learn about Lv Clicks - professional wedding, pre-wedding, and baby photographers serving Vadodara, Mahisagar, and Panchmahal, Gujarat. 10+ years of experience capturing life's precious moments." keywords="about photographer Vadodara, wedding photographer Gujarat, professional photographer Baroda, photography studio Mahisagar" /><About /></>} />
          <Route path="/gallery" element={<><SEO title="Photo Gallery - Lv Clicks Photography | Wedding, Pre-Wedding & Baby Photos" description="View our stunning photography portfolio featuring weddings, pre-wedding shoots, and baby sessions from Vadodara, Mahisagar, and Panchmahal, Gujarat." keywords="wedding photos Gujarat, pre-wedding gallery Vadodara, baby photography portfolio Baroda, wedding photography Mahisagar" /><Gallery /></>} />
          <Route path="/contact" element={<><SEO title="Contact Us - Lv Clicks Photography | Book Wedding Photographer in Vadodara, Gujarat" description="Contact Lv Clicks for professional wedding, pre-wedding, and baby photography in Vadodara, Baroda, Mahisagar, and Panchmahal, Gujarat. Book your session today!" keywords="contact photographer Vadodara, book wedding photographer Gujarat, photography booking Baroda, photographer contact Mahisagar" /><Contact /></>} />
          <Route path="/album/:id" element={<><SEO title="Photo Album - Lv Clicks Photography | Gujarat Wedding & Pre-Wedding Photos" description="Browse our beautiful photo albums featuring wedding, pre-wedding, and baby photography from Vadodara, Mahisagar, and Panchmahal, Gujarat." keywords="wedding album Gujarat, pre-wedding photos Vadodara, baby photos Baroda" /><AlbumDetail /></>} />
          <Route path="*" element={<><SEO title="Page Not Found - Lv Clicks Photography" description="Page not found. Visit Lv Clicks Photography for professional wedding, pre-wedding, and baby photography in Gujarat." /><NotFound /></>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

