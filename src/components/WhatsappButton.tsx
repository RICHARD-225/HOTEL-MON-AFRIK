/**
 * COMPOSANT BOUTON WHATSAPP FLOTTANT
 *
 * Bouton fixe en bas a droite pour contacter rapidement via WhatsApp
 *
 * COMMENT MODIFIER :
 * - Pour changer le numero WhatsApp, modifiez siteData.ts
 * - Pour changer la position, modifiez les classes 'bottom-6 right-6'
 * - Pour changer la couleur, modifiez 'bg-green-600'
 */

import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { whatsappConfig } from '../data/siteData';

const WhatsappButton = () => {
  const handleClick = () => {
    const url = `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(
      whatsappConfig.message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.button
      onClick={handleClick}
      className="group fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contacter via WhatsApp"
    >
      <MessageCircle size={28} />

      {/* Animation de notification */}
      <motion.span
        className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        1
      </motion.span>

      {/* Texte au survol (desktop) */}
      <motion.span
        className="hidden lg:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 pointer-events-none transition-opacity group-hover:opacity-100"
      >
        Contactez-nous sur WhatsApp
      </motion.span>
    </motion.button>
  );
};

export default WhatsappButton;
