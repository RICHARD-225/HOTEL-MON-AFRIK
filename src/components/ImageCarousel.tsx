/**
 * COMPOSANT CAROUSEL D'IMAGES
 *
 * Affiche un defilement automatique d'images de gauche a droite
 *
 * COMMENT MODIFIER :
 * - Pour ajouter/supprimer des images, modifiez le tableau 'images' passe en prop
 * - Pour changer la vitesse, ajustez le calcul de la duree
 * - Pour changer la direction, inversez la valeur dans l'animation CSS
 */

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel = ({ images }: ImageCarouselProps) => {
  const setRef = useRef<HTMLDivElement | null>(null);
  const [scrollDistance, setScrollDistance] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!setRef.current) return;
      setScrollDistance(setRef.current.scrollWidth);
    };

    update();

    if (typeof ResizeObserver !== 'undefined' && setRef.current) {
      const observer = new ResizeObserver(update);
      observer.observe(setRef.current);
      return () => observer.disconnect();
    }
  }, [images]);

  const duration = scrollDistance ? Math.max(scrollDistance / 32, 20) : 60;

  return (
    <div className="carousel-container overflow-hidden py-8 bg-gray-50">
      <div
        className="carousel-track flex"
        style={
          {
            '--scroll-distance': `${scrollDistance}px`,
            '--scroll-duration': `${duration}s`,
          } as CSSProperties
        }
      >
        <div ref={setRef} className="flex gap-6">
          {images.map((image, index) => (
            <motion.div
              key={`set-1-${index}`}
              className="flex-shrink-0 w-96 h-64 rounded-xl overflow-hidden shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image}
                alt={`Carousel ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
        <div className="flex gap-6" aria-hidden="true">
          {images.map((image, index) => (
            <motion.div
              key={`set-2-${index}`}
              className="flex-shrink-0 w-96 h-64 rounded-xl overflow-hidden shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image}
                alt={`Carousel ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center mt-4 text-sm text-gray-600">
        Survolez les images pour mettre en pause
      </div>
    </div>
  );
};

export default ImageCarousel;
