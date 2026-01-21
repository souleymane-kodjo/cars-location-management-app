import { Shield, ThumbsUp, Clock, CreditCard } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Shield,
      title: 'Assurance complète',
      description: 'Tous nos véhicules sont couverts par une assurance tous risques pour votre tranquillité d\'esprit.',
    },
    {
      icon: ThumbsUp,
      title: 'Véhicules récents',
      description: 'Notre flotte est régulièrement renouvelée avec des modèles récents et bien entretenus.',
    },
    {
      icon: Clock,
      title: 'Disponibilité 24/7',
      description: 'Service de réservation et assistance disponibles à toute heure, tous les jours.',
    },
    {
      icon: CreditCard,
      title: 'Paiement flexible',
      description: 'Plusieurs options de paiement acceptées pour votre commodité.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nous offrons bien plus qu'une simple location de voiture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
