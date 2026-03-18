/**
 * COMPOSANT FOOTER
 *
 * Pied de page du site avec toutes les informations de contact
 *
 * COMMENT MODIFIER :
 * - Pour changer les coordonnées, modifiez les variables en haut du composant
 * - Pour ajouter des réseaux sociaux, ajoutez-les dans la section correspondante
 * - Pour modifier le design, changez les classes Tailwind
 */

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactInfo, whatsappConfig } from '../data/siteData';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Chambres', path: '/chambres' },
    { name: 'Services', path: '/services' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-500">HOTEL MON AFRIK</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Votre destination de luxe au cœur de Bouaké. Profitez d'un séjour
              inoubliable dans un cadre élégant et chaleureux.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-500">Liens Rapides</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-orange-500 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-500">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-sm">{contactInfo.address}</span>
              </li>
              {contactInfo.phones.map((phone) => (
                <li key={phone} className="flex items-center space-x-3">
                  <Phone size={18} className="text-orange-500 flex-shrink-0" />
                  <a
                    href={`tel:${phone.replace(/\s/g, '')}`}
                    className="text-gray-300 hover:text-orange-500 transition-colors text-sm"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-500 flex-shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-gray-300 hover:text-orange-500 transition-colors text-sm"
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-orange-500">Horaires</h3>
            <div className="flex items-center space-x-3">
              <Clock size={18} className="text-orange-500 flex-shrink-0" />
              <span className="text-gray-300 text-sm">{contactInfo.hours}</span>
            </div>
            <div className="mt-6">
              <p className="text-gray-300 text-sm mb-2">Réservez maintenant :</p>
              <a
                href={`https://wa.me/${whatsappConfig.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Hotel Mon Afrik. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



