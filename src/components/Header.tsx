import { Car as LucideCar, Menu, Shield, User } from 'lucide-react';

interface HeaderProps {
  onAdminClick: () => void;
}

export default function Header({ onAdminClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <LucideCar className="w-8 h-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">
              Auto<span className="text-primary-600">Loc</span>
            </span>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-600 transition">
              Accueil
            </a>
            <a href="#cars" className="text-gray-700 hover:text-primary-600 transition">
              Nos Véhicules
            </a>
            <a href="#about" className="text-gray-700 hover:text-primary-600 transition">
              À propos
            </a>
            <a href="#contact" className="text-gray-700 hover:text-primary-600 transition">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onAdminClick}
              className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition"
              title="Administration"
            >
              <Shield className="w-6 h-6" />
              <span className="text-sm font-medium">Admin</span>
            </button>
            <button className="text-gray-700 hover:text-primary-600 transition">
              <User className="w-6 h-6" />
            </button>
            <a
              href="#cars"
              className="bg-primary-600 text-white px-6 py-2 rounded-full hover:bg-primary-700 transition"
            >
              Réserver
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
