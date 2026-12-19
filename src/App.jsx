import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FarmVisitPopup from "./components/FarmVisitPopup";

// Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Product from "./pages/Product.jsx";
import Agency from "./pages/Agency.jsx";
import BookFarmVisit from "./pages/BookFarmVisit";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        {/* Scroll to top on route change */}
        <ScrollToTop />

        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Product />} />
          <Route path="/agency" element={<Agency />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-farm-visit" element={<BookFarmVisit />} />
        </Routes>

        {/* Footer */}
        <Footer />
        <FarmVisitPopup />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
