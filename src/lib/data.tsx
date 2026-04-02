import { Film, Palette, Globe, Monitor, PenTool } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  span?: string;
  description: string;
  client?: string;
  year?: string;
}

export const services: Service[] = [
  {
    id: 'audiovisuel',
    title: 'Production Audiovisuelle',
    shortDesc: 'Films institutionnels, documentaires, reportages et motion design.',
    fullDesc:
      "Nous créons des contenus audiovisuels qui captent l'essence de votre message. De la conception à la post-production, notre équipe maîtrise l'art de raconter des histoires visuellement puissantes. Chaque projet est traité avec le plus grand soin, des repérages jusqu'à la livraison finale.",
    features: [
      'Films institutionnels',
      'Documentaires',
      'Reportages',
      "Captations d'événements",
      'Publicités TV & digitales',
      'Motion design et animation 2D/3D',
    ],
    image: '/images/service-audiovisuel.jpg',
    iconName: 'Film',
  },
  {
    id: 'branding',
    title: 'Identité Visuelle & Branding',
    shortDesc: 'Logos, chartes graphiques et stratégie de marque.',
    fullDesc:
      "Construisez une identité de marque forte et mémorable. Notre approche stratégique combine créativité et analyse de marché pour positionner votre marque de manière unique. De l'audit initial au brandbook final, nous vous accompagnons dans chaque étape.",
    features: [
      "Audit d'image",
      'Création de logos et chartes graphiques',
      'Définition du positionnement de marque',
      'Storytelling et brandbook',
    ],
    image: '/images/service-branding.jpg',
    iconName: 'Palette',
  },
  {
    id: 'conseil',
    title: 'Conseil en Communication Globale',
    shortDesc: 'Plans de communication, relations presse et formation.',
    fullDesc:
      "Notre expertise en communication globale vous aide à naviguer le paysage médiatique avec confiance. Nous développons des stratégies de communication qui renforcent votre crédibilité et votre influence auprès de vos publics cibles.",
    features: [
      'Plans de communication',
      'Relations presse et publiques',
      'Gestion de crise',
      'Formation à la prise de parole et média training',
    ],
    image: '/images/service-conseil.jpg',
    iconName: 'Globe',
  },
  {
    id: 'digital',
    title: 'Communication Digitale',
    shortDesc: 'Réseaux sociaux, campagnes publicitaires et sites web.',
    fullDesc:
      "Maximisez votre présence en ligne avec des stratégies digitales performantes. Du social media au SEO, nous créons des expériences numériques qui engagent et convertissent vos visiteurs en clients fidèles.",
    features: [
      'Stratégie et gestion des réseaux sociaux',
      'Campagnes publicitaires en ligne',
      'Email marketing',
      'Sites web et landing pages',
    ],
    image: '/images/service-digital.jpg',
    iconName: 'Monitor',
  },
  {
    id: 'contenu',
    title: 'Création de Contenu',
    shortDesc: 'Rédaction, photographie, vidéos courtes et podcasts.',
    fullDesc:
      "Du contenu de qualité qui résonne avec votre audience. Notre équipe créative produit des contenus variés et engageants pour nourrir votre stratégie de communication et renforcer votre présence sur tous les canaux.",
    features: [
      'Rédaction éditoriale',
      'Photographie professionnelle',
      'Vidéos courtes pour réseaux sociaux',
      'Production et montage de podcasts',
    ],
    image: '/images/service-content.jpg',
    iconName: 'PenTool',
  },
];

export const iconMap: Record<string, React.ReactNode> = {
  Film: <Film className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
  Monitor: <Monitor className="w-6 h-6" />,
  PenTool: <PenTool className="w-6 h-6" />,
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'documentaire-terre-espoir',
    title: 'Documentaire "Terre d\'Espoir"',
    category: 'Production Audiovisuelle',
    image: '/images/portfolio-1.jpg',
    span: 'sm:col-span-2 sm:row-span-2',
    description:
      "Un documentaire poétique sur la résilience des communautés agricoles du Sahel face au changement climatique. Tourné sur 3 mois entre Bamako, Mopti et Tombouctou. Ce projet a permis de donner une voix aux populations rurales et de sensibiliser le grand public aux enjeux climatiques en Afrique de l'Ouest.",
    client: 'UNICEF Mali',
    year: '2024',
  },
  {
    id: 'rebranding-malitel',
    title: 'Rebranding Mali Telecom',
    category: 'Identité Visuelle',
    image: '/images/portfolio-2.jpg',
    description:
      "Refonte complète de l'identité visuelle incluant logo, charte graphique, habillage véhicules et signalétique des 120 points de vente. Un projet d'envergure nationale qui a modernisé l'image de l'opérateur historique tout en conservant son ancrage culturel.",
    client: 'Malitel',
    year: '2024',
  },
  {
    id: 'campagne-sahel-food',
    title: 'Campagne Digitale Sahel Food',
    category: 'Communication Digitale',
    image: '/images/portfolio-3.jpg',
    description:
      "Stratégie digitale 360° : réseaux sociaux, site web e-commerce et campagnes publicitaires. +180% de ventes en ligne en 4 mois. Une campagne qui a transformé la présence digitale de la marque et ouvert de nouveaux canaux de distribution.",
    client: 'Sahel Agro Industries',
    year: '2023',
  },
  {
    id: 'podcast-voix-du-sahel',
    title: 'Podcast "Voix du Sahel"',
    category: 'Création de Contenu',
    image: '/images/portfolio-4.jpg',
    description:
      "Série de 12 épisodes donnant la parole aux entrepreneurs ouest-africains. Plus de 50 000 écoutes cumulées sur Spotify et Apple Podcasts. Un format intime et authentique qui met en lumière les success stories de la région.",
    client: 'Banque Mondiale',
    year: '2024',
  },
  {
    id: 'spot-institutionnel-bam',
    title: 'Spot Institutionnel BAM',
    category: 'Production Audiovisuelle',
    image: '/images/portfolio-5.jpg',
    span: 'sm:col-span-2',
    description:
      "Film institutionnel de 2 minutes pour promouvoir l'image de Bamako comme destination d'affaires en Afrique de l'Ouest. Diffusé sur TV5 Monde et dans les forums internationaux. Un projet qui a contribué à attirer de nouveaux investisseurs dans la capitale malienne.",
    client: 'Mairie du District de Bamako',
    year: '2023',
  },
  {
    id: 'captation-forum-economique',
    title: 'Captation Forum Économique',
    category: 'Production Audiovisuelle',
    image: '/images/portfolio-6.jpg',
    description:
      "Captation multi-caméras du Forum Économique de Bamako : 3 jours de conférences, tables rondes et entretiens avec 500+ participants. Une production technique de haut niveau qui a permis de documenter cet événement majeur pour la scène économique malienne.",
    client: 'Chambre de Commerce du Mali',
    year: '2024',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.id === slug);
}

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((p) => p.id === slug);
}
