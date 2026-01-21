import { useState } from 'react';
import { Car } from '../types/Car';
import { Reservation } from '../types/Reservation';
import { Star, Users, Fuel, Cog } from 'lucide-react';
import ReservationModal from './ReservationModal';

interface CarCardProps {
  car: Car;
  onReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
}

export default function CarCard({ car, onReservation }: CarCardProps) {
  const [showReservationModal, setShowReservationModal] = useState(false);

  const handleReservationClick = () => {
    if (car.available) {
      setShowReservationModal(true);
    }
  };

  const handleConfirmReservation = (reservation: Omit<Reservation, 'id' | 'createdAt'>) => {
    onReservation(reservation);
    setShowReservationModal(false);
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-sm font-semibold text-gray-700">{car.category}</span>
        </div>
        {!car.available && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
              Non disponible
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">{car.name}</h3>
            <p className="text-gray-500 text-sm">{car.year}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-5 h-5 text-yellow-400 fill-current" />
            <span className="font-semibold text-gray-900">{car.rating}</span>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="flex flex-col items-center text-center">
            <Users className="w-5 h-5 text-gray-400 mb-1" />
            <span className="text-xs text-gray-600">{car.seats} places</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Cog className="w-5 h-5 text-gray-400 mb-1" />
            <span className="text-xs text-gray-600">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Fuel className="w-5 h-5 text-gray-400 mb-1" />
            <span className="text-xs text-gray-600">{car.fuel}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {car.features.slice(0, 3).map((feature, index) => (
              <span
                key={index}
                className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full"
              >
                {feature}
              </span>
            ))}
            {car.features.length > 3 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                +{car.features.length - 3} autres
              </span>
            )}
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <span className="text-3xl font-bold text-primary-600">{car.price}€</span>
            <span className="text-gray-500 text-sm ml-1">/jour</span>
          </div>
          <button
            onClick={handleReservationClick}
            disabled={!car.available}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              car.available
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {car.available ? 'Réserver' : 'Indisponible'}
          </button>
        </div>
      </div>
    </div>

    <ReservationModal
      car={car}
      isOpen={showReservationModal}
      onClose={() => setShowReservationModal(false)}
      onConfirm={handleConfirmReservation}
    />
    </>
  );
}
