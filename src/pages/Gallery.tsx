/**
 * PAGE GALERIE
 *
 * Affiche une galerie d'images de l'hôtel avec lightbox
 *
 * COMMENT MODIFIER :
 * - Pour ajouter/supprimer des images, modifiez le tableau 'galleryImages'
 * - Pour changer les catégories, modifiez le tableau 'categories'
 * - Pour modifier le design, changez les classes Tailwind
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import GalleryCard from '../components/GalleryCard';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('Tout');

  // IMAGES DE LA GALERIE - MODIFIER ICI pour ajouter/supprimer des images
  const galleryImages = [
    {
      image: '/images/exterieur1.jpg',
      title: "Facade de l'hotel",
      category: 'Exterieur',
    },
    {
      image: '/images/chambre1.jpg',
      title: 'Chambre Standard',
      category: 'Chambres',
    },
    {
      image: '/images/chambre2.jpg',
      title: 'Chambre Confort',
      category: 'Chambres',
    },
    {
      image: '/images/chambre3.jpg',
      title: 'Suite Premium',
      category: 'Chambres',
    },
    {
      image: '/images/picine.jpg',
      title: 'Piscine',
      category: 'Piscine',
    },
    {
      image: '/images/picine2.jpg',
      title: 'Espace piscine',
      category: 'Piscine',
    },
    {
      image: '/images/platBoison1.jpg',
      title: 'Restaurant',
      category: 'Restaurant',
    },
    {
      image: '/images/platBoison2.jpg',
      title: 'Salle de restaurant',
      category: 'Restaurant',
    },
    {
      image: '/images/interieur1.jpg',
      title: 'Reception',
      category: 'Espaces communs',
    },
    {
      image: '/images/chmabre4.jpg',
      title: 'Chambre Twin',
      category: 'Chambres',
    },
    {
      image: '/images/interieur2.jpg',
      title: 'Suite Junior',
      category: 'Chambres',
    },
    {
      image: '/images/exterieur2.jpg',
      title: 'Vue exterieure',
      category: 'Exterieur',
    },
  ];

  // CATÉGORIES - MODIFIER ICI pour ajouter/supprimer des catégories
  const categories = [
    'Tout',
    'Chambres',
    'Piscine',
    'Restaurant',
    'Exterieur',
    'Espaces communs',
  ];

  // Filtrer les images par catégorie
  const filteredImages =
    selectedCategory === 'Tout'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  // Navigation dans le lightbox
  const handlePrevious = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null && selectedImage < filteredImages.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
  };

  // Gérer les touches du clavier
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrevious();
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'Escape') setSelectedImage(null);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* En-tête de la page */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center mb-4">
              <Camera size={48} className="text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">Galerie</h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Découvrez en images l'élégance et le confort de l'Hotel Mon Afrik
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filtres par catégorie */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Grille d'images */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((item, index) => (
              <GalleryCard
                key={index}
                {...item}
                onClick={() => setSelectedImage(index)}
                delay={index * 0.05}
              />
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Aucune image dans cette catégorie</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Bouton fermer */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
            >
              <X size={24} className="text-white" />
            </button>

            {/* Navigation précédente */}
            {selectedImage > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevious();
                }}
                className="absolute left-4 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
              >
                <ChevronLeft size={32} className="text-white" />
              </button>
            )}

            {/* Navigation suivante */}
            {selectedImage < filteredImages.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
              >
                <ChevronRight size={32} className="text-white" />
              </button>
            )}

            {/* Image principale */}
            <motion.div
              className="max-w-6xl max-h-[90vh] mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[selectedImage].image}
                alt={filteredImages[selectedImage].title}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4 text-white">
                <h3 className="text-2xl font-bold mb-1">
                  {filteredImages[selectedImage].title}
                </h3>
                <p className="text-orange-400">{filteredImages[selectedImage].category}</p>
                <p className="text-sm text-gray-400 mt-2">
                  {selectedImage + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm text-center">
              <p className="text-gray-400">
                Utilisez les flèches ← → pour naviguer | Échap pour fermer
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
