/**
 * COMPOSANT FORMULAIRE AVIS
 *
 * Permet aux clients de laisser un avis avec nom, message et note
 *
 * COMMENT MODIFIER :
 * - Pour changer les champs, modifiez le JSX du formulaire
 * - Pour ajouter une vraie sauvegarde, remplacez handleSubmit par un appel API
 * - Pour changer les couleurs, modifiez les classes Tailwind
 */

import { useState } from 'react';
import { Star, Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReviewFormProps {
  onSubmit: (review: { name: string; comment: string; rating: number }) => Promise<void> | void;
}

const ReviewForm = ({ onSubmit }: ReviewFormProps) => {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !comment.trim()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSubmit({ name, comment, rating });
      // Reinitialiser le formulaire
      setName('');
      setComment('');
      setRating(5);
    } catch (error) {
      setSubmitError('Une erreur est survenue. Merci de reessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Partagez votre expérience
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Nom */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Votre nom
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Jean Dupont"
            required
          />
        </div>

        {/* Note avec étoiles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Votre note
          </label>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={32}
                  className={`${
                    star <= (hoveredStar || rating)
                      ? 'fill-orange-500 text-orange-500'
                      : 'text-gray-300'
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
            Votre message
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            placeholder="Partagez votre expérience à l'Hotel Mon Afrik..."
            required
          />
        </div>

        {/* Bouton d'envoi */}
        {submitError && (
          <p className="text-sm text-red-600">{submitError}</p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
        >
          <Send size={20} />
          <span>{isSubmitting ? 'Envoi en cours...' : 'Publier mon avis'}</span>
        </button>
      </form>
    </motion.div>
  );
};

export default ReviewForm;
