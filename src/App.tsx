import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarList from './components/CarList';
import Features from './components/Features';
import Footer from './components/Footer';
import ConfirmationModal from './components/ConfirmationModal';
import AdminPanel from './components/AdminPanel';
import { Reservation } from './types/Reservation';

function App() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [currentConfirmation, setCurrentConfirmation] = useState<Reservation | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  // Charger les réservations depuis localStorage au démarrage
  useEffect(() => {
    const savedReservations = localStorage.getItem('reservations');
    if (savedReservations) {
      try {
        const parsed = JSON.parse(savedReservations);
        setReservations(parsed);
      } catch (error) {
        console.error('Erreur lors du chargement des réservations:', error);
      }
    }
  }, []);

  const handleReservation = (reservation: Omit<Reservation, 'id' | 'createdAt'>) => {
    const newReservation: Reservation = {
      ...reservation,
      id: `RES-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    setReservations(prev => [...prev, newReservation]);
    setCurrentConfirmation(newReservation);
    setShowConfirmation(true);

    // Sauvegarde dans localStorage
    const updatedReservations = [...reservations, newReservation];
    localStorage.setItem('reservations', JSON.stringify(updatedReservations));
  };

  const handleDeleteReservation = (id: string) => {
    const updatedReservations = reservations.filter(res => res.id !== id);
    setReservations(updatedReservations);
    localStorage.setItem('reservations', JSON.stringify(updatedReservations));
  };

  if (showAdmin) {
    return (
      <AdminPanel
        reservations={reservations}
        onBack={() => setShowAdmin(false)}
        onDeleteReservation={handleDeleteReservation}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Header onAdminClick={() => setShowAdmin(true)} />
      <main>
        <Hero />
        <CarList onReservation={handleReservation} />
        <Features />
      </main>
      <Footer />

      {currentConfirmation && (
        <ConfirmationModal
          reservation={currentConfirmation}
          isOpen={showConfirmation}
          onClose={() => setShowConfirmation(false)}
        />
      )}
    </div>
  );
}

export default App;
