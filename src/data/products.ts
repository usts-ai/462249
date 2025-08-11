export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  discount?: number;
  isNew?: boolean;
  colors?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Appareil photo mirrorless professionnel",
    description: "Capturez des images exceptionnelles avec cet appareil photo mirrorless haute résolution.",
    price: 1299.99,
    category: "Électronique",
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 124,
    colors: ["black", "silver"],
    isNew: true
  },
  {
    id: 2,
    name: "Écouteurs sans fil premium",
    description: "Profitez d'un son exceptionnel avec ces écouteurs sans fil à réduction de bruit active.",
    price: 249.99,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505751171710-1f6d0ace5a85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 98,
    colors: ["white", "black", "blue"]
  },
  {
    id: 3,
    name: "Smartphone dernière génération",
    description: "Le smartphone le plus puissant de notre gamme avec un appareil photo révolutionnaire.",
    price: 999.99,
    category: "Électronique",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 256,
    discount: 10,
    colors: ["graphite", "silver", "gold"],
    isNew: true
  },
  {
    id: 4,
    name: "Montre connectée série premium",
    description: "Suivez votre activité physique et restez connecté avec cette montre élégante et performante.",
    price: 399.99,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviews: 87,
    colors: ["black", "white", "blue"]
  },
  {
    id: 5,
    name: "Ordinateur portable ultraléger",
    description: "Performance et mobilité réunies dans cet ordinateur portable fin et puissant.",
    price: 1499.99,
    category: "Informatique",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 112,
    discount: 15
  },
  {
    id: 6,
    name: "Enceinte bluetooth portable",
    description: "Une qualité sonore impressionnante dans un format compact et résistant à l'eau.",
    price: 129.99,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 76,
    colors: ["black", "blue", "red"]
  },
  {
    id: 7,
    name: "Tablette graphique professionnelle",
    description: "L'outil idéal pour les artistes et designers avec une précision exceptionnelle.",
    price: 899.99,
    category: "Périphériques",
    image: "https://images.unsplash.com/photo-1561657819-51c0c4e3e052?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 65,
    isNew: true
  },
  {
    id: 8,
    name: "Casque de réalité virtuelle",
    description: "Immersion totale dans les jeux et expériences VR avec ce casque dernière génération.",
    price: 599.99,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 54,
    discount: 5
  }
];

export const categories = [
  { id: 1, name: "Tous les produits", value: "all" },
  { id: 2, name: "Électronique", value: "Électronique" },
  { id: 3, name: "Audio", value: "Audio" },
  { id: 4, name: "Informatique", value: "Informatique" },
  { id: 5, name: "Wearables", value: "Wearables" },
  { id: 6, name: "Gaming", value: "Gaming" },
  { id: 7, name: "Périphériques", value: "Périphériques" },
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Dubois",
    role: "Designer",
    comment: "J'ai été impressionnée par la qualité des produits et la rapidité de livraison. Je recommande vivement !",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Martin",
    role: "Développeur",
    comment: "Le service client est exceptionnel et les produits sont à la hauteur de mes attentes. Je suis un client fidèle depuis 2 ans.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    rating: 4.5
  },
  {
    id: 3,
    name: "Émilie Leclerc",
    role: "Photographe",
    comment: "Les articles sont exactement comme décrits, et le rapport qualité-prix est excellent. Je reviendrai !",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80",
    rating: 5
  }
];

export const trendingProducts = [
  {
    id: 1,
    name: "Écouteurs Ultra Pro",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Mini Drone Caméra HD",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1524143986875-3b5c3f5d2cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Enceinte portable étanche",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Batterie externe 20000mAh",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1585337645472-63db9500bits?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  }
];

export const banners = [
  {
    id: 1,
    title: "Nouvelles arrivées",
    description: "Découvrez notre nouvelle collection de produits high-tech.",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
    buttonText: "Découvrir"
  },
  {
    id: 2,
    title: "Offres exclusives",
    description: "Jusqu'à 30% de réduction sur une sélection d'articles.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
    buttonText: "Voir les offres"
  },
  {
    id: 3,
    title: "Collection Premium",
    description: "Des appareils haut de gamme pour les professionnels exigeants.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80",
    buttonText: "Explorer"
  }
];

export const stats = [
  { id: 1, value: "50k+", label: "Clients satisfaits" },
  { id: 2, value: "1500+", label: "Produits disponibles" },
  { id: 3, value: "24/7", label: "Support client" },
  { id: 4, value: "99%", label: "Livraisons réussies" }
];
