/**
 * COMPOSANT CARTE CHAMBRE
 *
 * Affiche les informations d'une chambre avec image, prix et description
 *
 * COMMENT MODIFIER :
 * - Les données des chambres se trouvent dans la page où ce composant est utilisé
 * - Pour changer le design, modifiez les classes Tailwind
 * - Pour changer le bouton WhatsApp, modifiez la fonction handleBooking
 */

import { Wifi, Tv, Coffee, Wind, Users, Bed } from 'lucide-react';
import { motion } from 'framer-motion';
import { whatsappConfig } from '../data/siteData';

interface RoomCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  capacity: string;
  beds: string;
  size?: string;
}

const RoomCard = ({ name, description, price, image, capacity, beds, size }: RoomCardProps) => {
  // Fonction pour réserver via WhatsApp
  const handleBooking = () => {
    const message = `Bonjour, je souhaite reserver une ${name} a ${price}/nuit.`;
    const url = `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Équipements standard de toutes les chambres
  const amenities = [
    { icon: Wifi, label: 'Wi-Fi gratuit' },
    { icon: Tv, label: 'TV écran plat' },
    { icon: Coffee, label: 'Mini-bar' },
    { icon: Wind, label: 'Climatisation' },
  ];

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Image de la chambre */}
      <div className="relative h-64 overflow-hidden group">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-orange-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
          {price}
        </div>
      </div>

      {/* Contenu */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>

        {/* Informations capacité */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Users size={18} className="text-orange-600" />
            <span>{capacity}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Bed size={18} className="text-orange-600" />
            <span>{beds}</span>
          </div>
          {size && (
            <div className="text-gray-500">
              <span>{size}</span>
            </div>
          )}
        </div>

        {/* Équipements */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {amenities.map((amenity, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
              <amenity.icon size={16} className="text-orange-600" />
              <span>{amenity.label}</span>
            </div>
          ))}
        </div>

        {/* Bouton de réservation */}
        <button
          onClick={handleBooking}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
        >
          <span>Réserver maintenant</span>
        </button>
      </div>
    </motion.div>
  );
};

export default RoomCard;

