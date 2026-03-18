/**
 * APPLICATION PRINCIPALE
 *
 * Configuration du routage et de la structure globale
 *
 * COMMENT MODIFIER :
 * - Pour ajouter une nouvelle page, ajoutez une route dans le BrowserRouter
 * - Pour modifier la structure, éditez les composants Navbar, Footer, etc.
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <Navbar />

        {/* Contenu principal */}
        <main className="flex-grow">
          <Routes>
            {/* Page d'accueil */}
            <Route path="/" element={<Home />} />

            {/* Page Chambres */}
            <Route path="/chambres" element={<Rooms />} />

            {/* Page Services */}
            <Route path="/services" element={<Services />} />

            {/* Page Galerie */}
            <Route path="/galerie" element={<Gallery />} />

            {/* Page Contact */}
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Pied de page */}
        <Footer />

        {/* Bouton WhatsApp flottant */}
        <WhatsappButton />
      </div>
    </Router>
  );
}

export default App;
