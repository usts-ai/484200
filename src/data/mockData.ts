export interface Professional {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  location: string;
  image: string;
  verified: boolean;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
}

export interface Formation {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  level: string;
  price: number;
  image: string;
  students: number;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export const professionals: Professional[] = [
  {
    id: 1,
    name: 'Dr. Sophie Martin',
    specialty: 'Naturopathe',
    rating: 4.9,
    reviews: 127,
    location: 'Paris',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop',
    verified: true,
  },
  {
    id: 2,
    name: 'Marc Dubois',
    specialty: 'Coach bien-être',
    rating: 4.8,
    reviews: 89,
    location: 'Lyon',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop',
    verified: true,
  },
  {
    id: 3,
    name: 'Emma Laurent',
    specialty: 'Professeure de yoga',
    rating: 5.0,
    reviews: 203,
    location: 'Bordeaux',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop',
    verified: true,
  },
  {
    id: 4,
    name: 'Dr. Thomas Leroy',
    specialty: 'Ostéopathe',
    rating: 4.7,
    reviews: 156,
    location: 'Marseille',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=500&fit=crop',
    verified: true,
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Huile essentielle de lavande bio',
    category: 'Aromathérapie',
    price: 24.9,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a6326537?w=400&h=400&fit=crop',
    badge: 'Best-seller',
  },
  {
    id: 2,
    name: 'Complément magnésium naturel',
    category: 'Nutrition',
    price: 19.5,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Tapis de yoga écologique',
    category: 'Accessoires',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    badge: 'Nouveau',
  },
  {
    id: 4,
    name: 'Diffuseur ultrasonique',
    category: 'Bien-être',
    price: 39.9,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a6326537?w=400&h=400&fit=crop',
  },
];

export const formations: Formation[] = [
  {
    id: 1,
    title: 'Méditation guidée pour débutants',
    instructor: 'Emma Laurent',
    duration: '4 semaines',
    level: 'Débutant',
    price: 49.0,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop',
    students: 1240,
  },
  {
    id: 2,
    title: 'Nutrition holistique avancée',
    instructor: 'Dr. Sophie Martin',
    duration: '8 semaines',
    level: 'Intermédiaire',
    price: 89.0,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop',
    students: 856,
  },
  {
    id: 3,
    title: 'Yoga thérapeutique au quotidien',
    instructor: 'Marc Dubois',
    duration: '6 semaines',
    level: 'Tous niveaux',
    price: 69.0,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50e?w=400&h=250&fit=crop',
    students: 2103,
  },
];

export const features: Feature[] = [
  {
    id: 1,
    title: 'Annuaire de professionnels',
    description:
      'Trouvez des praticiens certifiés en naturopathie, ostéopathie, coaching et bien plus encore.',
    icon: 'users',
  },
  {
    id: 2,
    title: 'Mise en relation directe',
    description:
      'Connectez-vous facilement avec des experts du bien-être près de chez vous ou en visio.',
    icon: 'connect',
  },
  {
    id: 3,
    title: 'Boutique bien-être',
    description:
      'Découvrez des produits naturels, bio et éthiques sélectionnés par nos experts.',
    icon: 'shop',
  },
  {
    id: 4,
    title: 'Formations en ligne',
    description:
      'Accédez à des cours certifiants pour développer vos connaissances en santé holistique.',
    icon: 'learn',
  },
];

export const stats = [
  { label: 'Professionnels', value: 2500, suffix: '+' },
  { label: 'Utilisateurs actifs', value: 45000, suffix: '+' },
  { label: 'Produits disponibles', value: 1200, suffix: '+' },
  { label: 'Formations en ligne', value: 180, suffix: '+' },
];

export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Professionnels', href: '#professionnels' },
  { label: 'Boutique', href: '#boutique' },
  { label: 'Formations', href: '#formations' },
  { label: 'À propos', href: '#apropos' },
];
