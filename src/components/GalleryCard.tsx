/**
 * COMPOSANT CARTE GALERIE
 *
 * Affiche une image de la galerie avec animation et possibilité d'agrandissement
 *
 * COMMENT MODIFIER :
 * - Pour changer les animations, modifiez les propriétés motion
 * - Pour changer le design, modifiez les classes Tailwind
 */

import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

interface GalleryCardProps {
  image: string;
  title: string;
  category: string;
  onClick: () => void;
  delay?: number;
}

const GalleryCard = ({ image, title, category, onClick, delay = 0 }: GalleryCardProps) => {
  return (
    <motion.div
      className="relative group cursor-pointer overflow-hidden rounded-xl shadow-lg"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      onClick={onClick}
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-sm text-orange-400 mb-1">{category}</p>
          <h3 className="text-xl font-bold">{title}</h3>
        </div>

        {/* Icône d'agrandissement */}
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-2 rounded-full">
          <Maximize2 size={20} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export default GalleryCard;
