import { useState } from 'react';
import CarCard from './CarCard';
import { Car } from '../types/Car';
import { Reservation } from '../types/Reservation';
import carsData from '../data/cars.json';
import { Filter } from 'lucide-react';

interface CarListProps {
  onReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
}

export default function CarList({ onReservation }: CarListProps) {
  const [cars] = useState<Car[]>(carsData);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const categories = ['Tous', ...new Set(cars.map(car => car.category))];

  const filteredCars = selectedCategory === 'Tous'
    ? cars
    : cars.filter(car => car.category === selectedCategory);

  return (
    <section id="cars" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Notre Flotte de Véhicules
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de véhicules récents et bien entretenus,
            adaptés à tous vos besoins de déplacement.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <Filter className="w-5 h-5 text-gray-600" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} onReservation={onReservation} />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">
              {cars.length}+
            </div>
            <div className="text-gray-600">Véhicules disponibles</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">5000+</div>
            <div className="text-gray-600">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
            <div className="text-gray-600">Service client</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">15+</div>
            <div className="text-gray-600">Années d'expérience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
