/**
 * PAGE CHAMBRES
 *
 * Affiche toutes les chambres disponibles avec leurs détails
 *
 * COMMENT MODIFIER :
 * - Pour ajouter/supprimer des chambres, modifiez le tableau 'rooms'
 * - Pour changer les prix, éditez la propriété 'price' de chaque chambre
 * - Pour changer les images, modifiez les URLs des images
 */

import { motion } from 'framer-motion';
import RoomCard from '../components/RoomCard';
import { Bed } from 'lucide-react';
import { primaryPhoneNumber, whatsappConfig } from '../data/siteData';

const Rooms = () => {
  // LISTE DES CHAMBRES - MODIFIER ICI pour ajouter/supprimer/modifier des chambres
  const rooms = [
    {
      name: 'Chambre Standard',
      description: 'Notre chambre standard offre tout le confort nécessaire pour un séjour agréable. Équipée d\'un lit double confortable, d\'une salle de bain privée, de la climatisation et du Wi-Fi gratuit.',
      price: '30 000 FCFA / nuit',
      image: '/images/chambre1.jpg',
      capacity: '2 personnes',
      beds: '1 lit double',
      size: '25 m²',
    },
    {
      name: 'Chambre Standard Plus',
      description: 'Version améliorée de notre chambre standard avec un espace légèrement plus grand et un petit bureau de travail. Idéale pour les voyageurs d\'affaires.',
      price: '32 000 FCFA / nuit',
      image: '/images/chambre2.jpg',
      capacity: '2 personnes',
      beds: '1 lit double',
      size: '28 m²',
    },
    {
      name: 'Chambre Confort',
      description: 'Chambre spacieuse avec un coin salon confortable. Parfaite pour ceux qui recherchent plus d\'espace et de confort pendant leur séjour.',
      price: '35 000 FCFA / nuit',
      image: '/images/chambre3.jpg',
      capacity: '2 personnes',
      beds: '1 lit queen',
      size: '30 m²',
    },
    {
      name: 'Chambre Confort Twin',
      description: 'Chambre confort avec deux lits séparés, idéale pour les amis ou collègues voyageant ensemble. Espace généreux avec coin salon.',
      price: '35 000 FCFA / nuit',
      image: '/images/chmabre4.jpg',
      capacity: '2 personnes',
      beds: '2 lits simples',
      size: '32 m²',
    },
    {
      name: 'Chambre Deluxe',
      description: 'Chambre haut de gamme avec décoration soignée, grand lit king size, coin salon spacieux et vue dégagée. Pour un séjour vraiment confortable.',
      price: '40 000 FCFA / nuit',
      image: '/images/interieur1.jpg',
      capacity: '2 personnes',
      beds: '1 lit king',
      size: '35 m²',
    },
    {
      name: 'Suite Junior',
      description: 'Suite élégante avec chambre et salon séparés. Comprend un coin repas, un espace de travail et une salle de bain spacieuse avec baignoire.',
      price: '45 000 FCFA / nuit',
      image: '/images/interieur2.jpg',
      capacity: '3 personnes',
      beds: '1 lit king',
      size: '40 m²',
    },
    {
      name: 'Suite Premium',
      description: 'Notre suite la plus luxueuse avec salon séparé, salle à manger, balcon privé et vue panoramique. Idéale pour les séjours prolongés ou les occasions spéciales.',
      price: 'à partir de 50 000 FCFA / nuit',
      image: '/images/interieur3.jpg',
      capacity: '4 personnes',
      beds: '1 lit king + canapé-lit',
      size: '50 m²',
    },
    {
      name: 'Suite Familiale',
      description: 'Suite spacieuse parfaite pour les familles. Comprend deux chambres communicantes, deux salles de bain et un grand salon commun.',
      price: 'à partir de 55 000 FCFA / nuit',
      image: '/images/interieur4.jpg',
      capacity: '5 personnes',
      beds: '1 lit king + 2 lits simples',
      size: '60 m²',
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
              <Bed size={48} className="text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-4">Nos Chambres</h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              Choisissez parmi notre sélection de chambres confortables et élégantes,
              conçues pour répondre à tous vos besoins
            </p>
          </motion.div>
        </div>
      </section>

      {/* Liste des chambres */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <RoomCard key={index} {...room} />
            ))}
          </div>
        </div>
      </section>

      {/* Informations supplémentaires */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Équipements inclus dans toutes nos chambres
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Wi-Fi haut débit gratuit</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Climatisation réglable</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">TV écran plat avec chaînes satellite</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Mini-bar</span>
                </li>
              </ul>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Coffre-fort personnel</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Salle de bain privée avec douche</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Articles de toilette gratuits</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-orange-600 font-bold">✓</span>
                  <span className="text-gray-700">Service de ménage quotidien</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 p-6 bg-white rounded-lg">
              <h3 className="font-bold text-gray-800 mb-2">Informations importantes :</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Check-in : à partir de 14h00</li>
                <li>• Check-out : jusqu'à 12h00</li>
                <li>• Petit-déjeuner disponible de 6h30 à 10h30</li>
                <li>• Annulation gratuite jusqu'à 24h avant l'arrivée</li>
              </ul>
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
              Besoin d'aide pour choisir ?
            </h2>
            <p className="text-gray-600 mb-8">
              Notre équipe est disponible 24h/24 pour vous conseiller et répondre à toutes vos questions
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

export default Rooms;



