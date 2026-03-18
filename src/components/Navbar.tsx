/**
 * COMPOSANT NAVBAR
 *
 * Barre de navigation principale du site
 *
 * COMMENT MODIFIER :
 * - Pour changer le logo, modifiez la partie <h1>HOTEL MON AFRIK</h1>
 * - Pour ajouter/supprimer des liens, modifiez le tableau navLinks
 * - Pour changer les couleurs, modifiez les classes Tailwind
 */

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { primaryPhoneNumber } from '../data/siteData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Liste des liens de navigation - MODIFIER ICI pour ajouter/supprimer des liens
  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Chambres', path: '/chambres' },
    { name: 'Services', path: '/services' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - MODIFIER ICI le nom de l'hôtel */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">MA</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">HOTEL MON AFRIK</h1>
              <p className="text-xs text-orange-600">Bouaké, Côte d'Ivoire</p>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  location.pathname === link.path
                    ? 'text-orange-600 border-b-2 border-orange-600'
                    : 'text-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Bouton téléphone */}
            <a
              href={`tel:+${primaryPhoneNumber}`}
              className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
            >
              <Phone size={18} />
              <span className="text-sm font-medium">Appeler</span>
            </a>
          </div>

          {/* Bouton menu mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-4 rounded-lg transition-colors ${
                    location.pathname === link.path
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={`tel:+${primaryPhoneNumber}`}
                className="flex items-center justify-center space-x-2 bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700 transition-colors"
              >
                <Phone size={18} />
                <span>Appeler maintenant</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
