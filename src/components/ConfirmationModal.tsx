import { CheckCircle, X, Calendar, MapPin } from 'lucide-react';
import { Reservation } from '../types/Reservation';

interface ConfirmationModalProps {
  reservation: Reservation;
  isOpen: boolean;
  onClose: () => void;
}

export default function ConfirmationModal({ reservation, isOpen, onClose }: ConfirmationModalProps) {
  if (!isOpen) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Réservation confirmée !</h2>
              <p className="text-sm text-gray-600">Numéro: #{reservation.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">
              Un email de confirmation a été envoyé à <strong>{reservation.customerEmail}</strong>
            </p>
          </div>

          {/* Reservation Details */}
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Véhicule</h3>
              <p className="text-gray-700">{reservation.carName}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Période de location
              </h3>
              <p className="text-gray-700">Du {formatDate(reservation.startDate)}</p>
              <p className="text-gray-700">Au {formatDate(reservation.endDate)}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Lieu de prise en charge
              </h3>
              <p className="text-gray-700">{reservation.pickupLocation}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Client</h3>
              <p className="text-gray-700">{reservation.customerName}</p>
              <p className="text-gray-600 text-sm">{reservation.customerPhone}</p>
            </div>

            <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Montant total</span>
                <span className="text-2xl font-bold text-primary-600">{reservation.totalPrice}€</span>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
            <p className="font-semibold mb-2">Prochaines étapes :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Vérifiez votre email pour les détails complets</li>
              <li>Présentez-vous au lieu de prise en charge avec votre pièce d'identité</li>
              <li>Apportez votre permis de conduire valide</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
