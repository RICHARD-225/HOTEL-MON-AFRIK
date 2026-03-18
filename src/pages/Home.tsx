/**
 * PAGE D'ACCUEIL
 *
 * Page principale du site avec toutes les sections
 *
 * SECTIONS INCLUSES :
 * - Hero (bannière principale)
 * - Carousel d'images
 * - Services principaux
 * - Chambres en vedette
 * - Avis clients
 * - Formulaire pour laisser un avis
 *
 * COMMENT MODIFIER :
 * - Pour changer les images, modifiez les URLs dans le tableau heroImages et carouselImages
 * - Pour modifier les chambres affichées, éditez le tableau featuredRooms
 * - Pour ajouter des avis, éditez le tableau testimonials
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Wifi, UtensilsCrossed, Waves, Car, Shield, Clock } from 'lucide-react';
import RoomCard from '../components/RoomCard';
import ServiceCard from '../components/ServiceCard';
import ImageCarousel from '../components/ImageCarousel';
import TestimonialCard from '../components/TestimonialCard';
import ReviewForm from '../components/ReviewForm';
import { fallbackReviewImage, primaryPhoneNumber, whatsappConfig } from '../data/siteData';
import { supabase } from '../lib/supabaseClient';

const Home = () => {
  const navigate = useNavigate();

  // IMAGES HERO - MODIFIER ICI pour changer l'image principale
  // Utiliser des images locales dans /public/images
  const heroImage = '/images/imageheros.jpg';

  // IMAGES DU CAROUSEL - MODIFIER ICI pour ajouter/supprimer des images
  const carouselImages = [
    '/images/exterieur1.jpg',
    '/images/exterieur2.jpg',
    '/images/interieur1.jpg',
    '/images/interieur2.jpg',
    '/images/picine.jpg',
    '/images/platBoison1.jpg',
  ];

  // SERVICES PRINCIPAUX - MODIFIER ICI pour changer les services
  const mainServices = [
    {
      icon: Wifi,
      title: 'Wi-Fi Gratuit',
      description: 'Connexion internet haut débit dans tout l\'hôtel',
    },
    {
      icon: Waves,
      title: 'Piscine Extérieure',
      description: 'Profitez de notre belle piscine avec transats',
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurant',
      description: 'Cuisine locale et internationale de qualité',
    },
    {
      icon: Car,
      title: 'Parking Gratuit',
      description: 'Parking sécurisé disponible pour tous nos clients',
    },
    {
      icon: Clock,
      title: 'Réception 24h/24',
      description: 'Notre équipe est à votre service jour et nuit',
    },
    {
      icon: Shield,
      title: 'Sécurité',
      description: 'Sécurité assurée 24h/24 pour votre tranquillité',
    },
  ];

  // CHAMBRES EN VEDETTE - MODIFIER ICI pour changer les chambres affichées
  const featuredRooms = [
    {
      name: 'Chambre Standard',
      description: 'Chambre confortable avec toutes les commodites essentielles pour un sejour agreable.',
      price: '30 000 FCFA / nuit',
      image: '/images/chambre1.jpg',
      capacity: '2 personnes',
      beds: '1 lit double',
      size: '25 m2',
    },
    {
      name: 'Chambre Confort',
      description: 'Espace plus grand avec un coin salon pour plus de confort et de detente.',
      price: '35 000 FCFA / nuit',
      image: '/images/chambre2.jpg',
      capacity: '2 personnes',
      beds: '1 lit queen',
      size: '30 m2',
    },
    {
      name: 'Suite Premium',
      description: 'Notre suite la plus luxueuse avec salon separe et vue panoramique.',
      price: 'a partir de 45 000 FCFA / nuit',
      image: '/images/chambre3.jpg',
      capacity: '3 personnes',
      beds: '1 lit king',
      size: '45 m2',
    },
  ];

  // AVIS CLIENTS - MODIFIER ICI pour ajouter/supprimer des avis
  const defaultTestimonials = [
    {
      name: 'Kouame Marie',
      comment: 'Excellent hotel, personnel tres accueillant. Les chambres sont propres et spacieuses.',
      rating: 5,
      image: '/images/interieur3.jpg',
    },
    {
      name: 'Traore Ibrahim',
      comment: 'Tres bon rapport qualite-prix. La piscine est magnifique et le restaurant sert des plats delicieux.',
      rating: 5,
      image: '/images/picine2.jpg',
    },
    {
      name: 'Diallo Fatou',
      comment: 'Sejour tres agreable dans un cadre moderne et elegant. Service impeccable.',
      rating: 5,
      image: '/images/interieur4.jpg',
    },
  ];

  const [testimonials, setTestimonials] = useState(defaultTestimonials);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let isActive = true;

    const loadReviews = async () => {
      const { data, error } = await supabase
        .from('reviews')
        .select('id, name, comment, rating, image_url, created_at')
        .order('created_at', { ascending: false })
        .limit(12);

      if (error) {
        console.error(error);
        return;
      }

      if (isActive && data && data.length > 0) {
        const mapped = data.map((review) => ({
          name: review.name,
          comment: review.comment,
          rating: review.rating,
          image: review.image_url || fallbackReviewImage,
        }));
        setTestimonials(mapped);
      }
    };

    loadReviews();

    return () => {
      isActive = false;
    };
  }, [fallbackReviewImage, supabase]);


  // Fonction pour ajouter un nouvel avis
  const handleNewReview = async (review: { name: string; comment: string; rating: number }) => {
    if (!supabase) {
      const newTestimonial = {
        ...review,
        image: fallbackReviewImage,
      };
      setTestimonials((prev) => [newTestimonial, ...prev]);
      return;
    }

    const { data, error } = await supabase
      .from('reviews')
      .insert({
        name: review.name,
        comment: review.comment,
        rating: review.rating,
        image_url: fallbackReviewImage,
      })
      .select('id, name, comment, rating, image_url, created_at')
      .single();

    if (error) {
      throw error;
    }

    const newTestimonial = {
      name: data.name,
      comment: data.comment,
      rating: data.rating,
      image: data.image_url || fallbackReviewImage,
    };

    setTestimonials((prev) => [newTestimonial, ...prev]);
  };

  return (
    <div className="min-h-screen">
      {/* SECTION HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Hotel Mon Afrik"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>

        {/* Contenu */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="text-orange-500" size={24} />
              <span className="text-orange-500 font-semibold uppercase tracking-wider">
                Bienvenue
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              HOTEL MON AFRIK
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Votre destination de luxe au cœur de Bouaké
              <br />
              Un séjour inoubliable dans un cadre élégant et chaleureux
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                onClick={() => navigate('/chambres')}
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center space-x-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Voir les chambres</span>
                <ArrowRight size={20} />
              </motion.button>

              <motion.a
                href={`https://wa.me/${whatsappConfig.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Réserver maintenant
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Indicateur de scroll */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* SECTION CAROUSEL D'IMAGES */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Découvrez nos installations
            </h2>
            <p className="text-gray-600 text-lg">
              Un aperçu de notre magnifique hôtel
            </p>
          </motion.div>
        </div>

        <ImageCarousel images={carouselImages} />
      </section>

      {/* SECTION SERVICES PRINCIPAUX */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Nos Services
            </h2>
            <p className="text-gray-600 text-lg">
              Tout ce dont vous avez besoin pour un séjour parfait
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION CHAMBRES EN VEDETTE */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Nos Chambres
            </h2>
            <p className="text-gray-600 text-lg">
              Choisissez la chambre qui vous convient
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredRooms.map((room, index) => (
              <RoomCard key={index} {...room} />
            ))}
          </div>

          <div className="text-center">
            <motion.button
              onClick={() => navigate('/chambres')}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Voir toutes les chambres</span>
              <ArrowRight size={20} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* SECTION AVIS CLIENTS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Avis de nos clients
            </h2>
            <p className="text-gray-600 text-lg">
              Ce que nos clients disent de nous
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} delay={index * 0.1} />
            ))}
          </div>

          {/* Formulaire pour laisser un avis */}
          <ReviewForm onSubmit={handleNewReview} />
        </div>
      </section>

      {/* SECTION CALL TO ACTION */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Prêt à réserver votre séjour ?
            </h2>
            <p className="text-xl mb-8 text-orange-100">
              Contactez-nous dès maintenant pour bénéficier de nos meilleures offres
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.a
                href={`https://wa.me/${whatsappConfig.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Réserver sur WhatsApp
              </motion.a>
              <motion.a
                href={`tel:+${primaryPhoneNumber}`}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-orange-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Appeler maintenant
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
