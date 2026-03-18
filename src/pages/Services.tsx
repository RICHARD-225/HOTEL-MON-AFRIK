/**
 * PAGE SERVICES
 *
 * Présente tous les services et équipements de l'hôtel
 *
 * COMMENT MODIFIER :
 * - Pour ajouter/supprimer des services, modifiez les tableaux de services
 * - Pour changer les icônes, importez d'autres icônes de lucide-react
 * - Pour modifier les catégories, ajoutez/supprimez des sections
 */

import { motion } from 'framer-motion';
import {
  Wifi,
  Globe,
  UtensilsCrossed,
  Coffee,
  Wine,
  Croissant,
  Waves,
  Armchair,
  Target,
  Bike,
  Car,
  Bus,
  Shield,
  Lock,
  Clock,
  Headphones,
  Dumbbell,
  Sparkles,
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { primaryPhoneNumber, whatsappConfig } from '../data/siteData';

const Services = () => {
  // SERVICES INTERNET - MODIFIER ICI
  const internetServices = [
    {
      icon: Wifi,
      title: 'Wi-Fi Gratuit',
      description: 'Connexion internet haut débit gratuite dans tout l\'hôtel, chambres et espaces communs.',
    },
    {
      icon: Globe,
      title: 'Internet Haut Débit',
      description: 'Connexion ultra-rapide pour vos besoins professionnels et de divertissement.',
    },
  ];

  // SERVICES RESTAURATION - MODIFIER ICI
  const restaurantServices = [
    {
      icon: UtensilsCrossed,
      title: 'Restaurant',
      description: 'Restaurant gastronomique proposant une cuisine locale et internationale de qualité.',
    },
    {
      icon: Wine,
      title: 'Bar',
      description: 'Bar élégant avec une sélection de boissons locales et internationales.',
    },
    {
      icon: Coffee,
      title: 'Snack-bar',
      description: 'Snack-bar ouvert toute la journée pour vos petites faims.',
    },
    {
      icon: Croissant,
      title: 'Petit-déjeuner',
      description: 'Petit-déjeuner buffet copieux servi chaque matin de 6h30 à 10h30.',
    },
  ];

  // SERVICES PISCINE - MODIFIER ICI
  const poolServices = [
    {
      icon: Waves,
      title: 'Piscine Extérieure',
      description: 'Grande piscine extérieure pour vous détendre et profiter du soleil.',
    },
    {
      icon: Armchair,
      title: 'Chaises Longues',
      description: 'Chaises longues confortables disponibles autour de la piscine.',
    },
    {
      icon: Sparkles,
      title: 'Parasols',
      description: 'Parasols pour vous protéger du soleil pendant vos moments de détente.',
    },
  ];

  // ACTIVITÉS - MODIFIER ICI
  const activities = [
    {
      icon: Target,
      title: 'Fléchettes',
      description: 'Jeu de fléchettes disponible dans l\'espace loisirs.',
    },
    {
      icon: Bike,
      title: 'Ping-pong',
      description: 'Table de ping-pong pour des moments de détente sportive.',
    },
    {
      icon: Dumbbell,
      title: 'Salle de Sport',
      description: 'Salle de fitness équipée pour maintenir votre forme pendant votre séjour.',
    },
  ];

  // SERVICES TRANSPORT - MODIFIER ICI
  const transportServices = [
    {
      icon: Car,
      title: 'Navette Aéroport',
      description: 'Service de navette depuis et vers l\'aéroport sur demande.',
    },
    {
      icon: Bus,
      title: 'Service d\'Autobus',
      description: 'Informations et assistance pour les transports en commun locaux.',
    },
    {
      icon: Lock,
      title: 'Parking Sécurisé',
      description: 'Parking privé gratuit et sécurisé pour tous nos clients.',
    },
  ];

  // SERVICES SÉCURITÉ - MODIFIER ICI
  const securityServices = [
    {
      icon: Shield,
      title: 'Sécurité 24h/24',
      description: 'Surveillance et sécurité assurées jour et nuit pour votre tranquillité.',
    },
    {
      icon: Clock,
      title: 'Réception 24h/24',
      description: 'Notre équipe est à votre disposition 24h/24 pour répondre à tous vos besoins.',
    },
    {
      icon: Headphones,
      title: 'Conciergerie',
      description: 'Service de conciergerie pour organiser vos activités et réservations.',
    },
  ];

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
              <Sparkles size={48} className="text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">Nos Services</h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Profitez d'une gamme complète de services et équipements
              pour rendre votre séjour inoubliable
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section Internet */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Internet</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {internetServices.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Restaurant & Bar */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Restaurant & Bar</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {restaurantServices.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Piscine */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Piscine & Détente</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {poolServices.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Activités */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Activités & Loisirs</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Transport */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Transport & Parking</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transportServices.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Sécurité & Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-3">Sécurité & Assistance</h2>
            <div className="w-20 h-1 bg-orange-600" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {securityServices.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Section informations supplémentaires */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Services Additionnels
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Inclus dans votre séjour :</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">✓</span>
                    <span>Service de ménage quotidien</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">✓</span>
                    <span>Articles de toilette gratuits</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">✓</span>
                    <span>Serviettes de piscine</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">✓</span>
                    <span>Coffre-fort dans la chambre</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-3">Services sur demande :</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Service de blanchisserie</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Service d'étage 24h/24</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Location de voiture</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>Réservation de restaurants</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Des questions sur nos services ?
            </h2>
            <p className="text-gray-600 mb-8">
              Notre équipe est à votre disposition pour vous renseigner
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.a
                href={`https://wa.me/${whatsappConfig.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contacter sur WhatsApp
              </motion.a>
              <motion.a
                href={`tel:+${primaryPhoneNumber}`}
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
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

export default Services;


