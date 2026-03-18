/**
 * COMPOSANT CARTE AVIS CLIENT
 *
 * Affiche un avis client avec photo, nom, commentaire et note
 *
 * COMMENT MODIFIER :
 * - Les données des avis se trouvent dans la page où ce composant est utilisé
 * - Pour changer le design, modifiez les classes Tailwind
 */

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  name: string;
  comment: string;
  rating: number;
  image: string;
  delay?: number;
}

const TestimonialCard = ({ name, comment, rating, image, delay = 0 }: TestimonialCardProps) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
    >
      {/* En-tête avec photo et nom */}
      <div className="flex items-center space-x-4 mb-4">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-4 border-orange-200"
        />
        <div>
          <h4 className="font-bold text-gray-800">{name}</h4>
          {/* Étoiles */}
          <div className="flex space-x-1 mt-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={16}
                className={`${
                  index < rating
                    ? 'fill-orange-500 text-orange-500'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Commentaire */}
      <p className="text-gray-600 leading-relaxed italic">"{comment}"</p>
    </motion.div>
  );
};

export default TestimonialCard;
