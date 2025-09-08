export interface Equipment {
  id: string;
  name: string;
  category: string;
  price: number;
  location: string;
  rating: number;
  image: string;
  description: string;
  owner: string;
  available: boolean;
}

export const equipments: Equipment[] = [
  {
    id: '1',
    name: 'Pelle mécanique Caterpillar',
    category: 'Construction',
    price: 450,
    location: 'Paris, France',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1516715720392-7001cefc2893?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Pelle mécanique haute performance, idéale pour les chantiers de taille moyenne. Excellente maniabilité et consommation réduite.',
    owner: 'Entreprise BTP Solutions',
    available: true
  },
  {
    id: '2',
    name: 'Chariot élévateur Toyota',
    category: 'Logistique',
    price: 250,
    location: 'Lyon, France',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1629721671030-a83e4827b353?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Chariot élévateur électrique avec capacité de charge de 2 tonnes. Idéal pour entrepôts et zones de stockage.',
    owner: 'LogiStock SARL',
    available: true
  },
  {
    id: '3',
    name: 'Grue mobile Liebherr',
    category: 'Construction',
    price: 1200,
    location: 'Marseille, France',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1508450468779-930a8ff3c416?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Grue mobile tout-terrain avec capacité de levage exceptionnelle. Parfaite pour les grands projets de construction.',
    owner: 'Constructions Méditerranée',
    available: true
  },
  {
    id: '4',
    name: 'Tracteur John Deere',
    category: 'Agriculture',
    price: 350,
    location: 'Bordeaux, France',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1585400336899-070f6d9a7abd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Tracteur agricole puissant avec équipements de labourage inclus. Performance et fiabilité garanties.',
    owner: 'Agri Solutions',
    available: false
  },
  {
    id: '5',
    name: 'Groupe électrogène Caterpillar',
    category: 'Énergie',
    price: 180,
    location: 'Nantes, France',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1564703049532-e7c28012db42?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Groupe électrogène diesel de 100kVA, parfait pour les chantiers isolés ou en cas de coupure de courant.',
    owner: 'PowerGen France',
    available: true
  },
  {
    id: '6',
    name: 'Échafaudage mobile',
    category: 'Construction',
    price: 85,
    location: 'Lille, France',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1519811438791-7bb9f00d8d22?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    description: 'Échafaudage mobile aluminium hauteur 6 mètres. Facile à monter et très stable pour les travaux en hauteur.',
    owner: 'Safe Height SARL',
    available: true
  }
];

export const categories = [
  { id: '1', name: 'Construction', count: 18, icon: '🏗️' },
  { id: '2', name: 'Logistique', count: 12, icon: '🚛' },
  { id: '3', name: 'Agriculture', count: 9, icon: '🚜' },
  { id: '4', name: 'Énergie', count: 7, icon: '⚡' },
  { id: '5', name: 'Transport', count: 14, icon: '🚚' },
  { id: '6', name: 'Jardinage', count: 6, icon: '🌱' },
  { id: '7', name: 'Audiovisuel', count: 8, icon: '🎥' },
  { id: '8', name: 'Événementiel', count: 11, icon: '🎪' }
];

export const testimonials = [
  {
    id: '1',
    name: 'Marie Dubois',
    company: 'Constructions Modernes',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    comment: 'Cette plateforme a révolutionné notre façon de gérer nos besoins en équipement. Fini les investissements massifs, nous louons désormais selon nos besoins réels.',
    rating: 5
  },
  {
    id: '2',
    name: 'Thomas Bernard',
    company: 'AgriTech Solutions',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    comment: 'Excellent service ! La qualité du matériel et la facilité de réservation ont dépassé toutes nos attentes.',
    rating: 4
  },
  {
    id: '3',
    name: 'Sophie Martin',
    company: 'Events Premium',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
    comment: 'Pour nos événements, nous avons besoin de matériel fiable et rapidement disponible. Cette plateforme répond parfaitement à ces exigences.',
    rating: 5
  }
];

export const statistics = [
  { label: 'Équipements disponibles', value: '7,500+', icon: '🔧' },
  { label: 'Utilisateurs actifs', value: '12,000+', icon: '👥' },
  { label: 'Villes couvertes', value: '230+', icon: '🏙️' },
  { label: 'Taux de satisfaction', value: '98%', icon: '⭐' }
];

export const featuredLocations = [
  { name: 'Paris', count: 450, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
  { name: 'Lyon', count: 320, image: 'https://images.unsplash.com/photo-1524396309943-e03f5249f002?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
  { name: 'Marseille', count: 280, image: 'https://images.unsplash.com/photo-1589786742305-f4a437503466?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' },
  { name: 'Bordeaux', count: 210, image: 'https://images.unsplash.com/photo-1589983846999-6e0574e4eabc?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80' }
];

export const howItWorks = [
  { title: 'Recherchez', description: 'Parcourez notre large sélection de matériel disponible dans votre région', icon: '🔍' },
  { title: 'Réservez', description: 'Sélectionnez les dates et effectuez votre réservation en quelques clics', icon: '📅' },
  { title: 'Utilisez', description: 'Récupérez le matériel auprès du propriétaire et utilisez-le selon vos besoins', icon: '🛠️' },
  { title: 'Retournez', description: 'Retournez le matériel dans l'état où vous l'avez reçu et partagez votre expérience', icon: '🔄' }
];

export const partners = [
  { name: 'Caterpillar', logo: 'https://images.unsplash.com/photo-1516715720392-7001cefc2893?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { name: 'John Deere', logo: 'https://images.unsplash.com/photo-1585400336899-070f6d9a7abd?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { name: 'Liebherr', logo: 'https://images.unsplash.com/photo-1508450468779-930a8ff3c416?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { name: 'Toyota Material Handling', logo: 'https://images.unsplash.com/photo-1629721671030-a83e4827b353?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' }
];
