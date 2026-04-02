'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film,
  Palette,
  Globe,
  Monitor,
  PenTool,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import Image from 'next/image';

interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    id: 'audiovisuel',
    title: 'Production Audiovisuelle',
    shortDesc: 'Films institutionnels, documentaires, reportages et motion design.',
    fullDesc:
      'Nous créons des contenus audiovisuels qui captent l\'essence de votre message. De la conception à la post-production, notre équipe maîtrise l\'art de raconter des histoires visuellement puissantes.',
    features: [
      'Films institutionnels',
      'Documentaires',
      'Reportages',
      'Captations d\'événements',
      'Publicités TV & digitales',
      'Motion design et animation 2D/3D',
    ],
    image: '/images/service-audiovisuel.jpg',
    icon: <Film className="w-6 h-6" />,
  },
  {
    id: 'branding',
    title: 'Identité Visuelle & Branding',
    shortDesc: 'Logos, chartes graphiques et stratégie de marque.',
    fullDesc:
      'Construisez une identité de marque forte et mémorable. Notre approche stratégique combine créativité et analyse de marché pour positionner votre marque de manière unique.',
    features: [
      'Audit d\'image',
      'Création de logos et chartes graphiques',
      'Définition du positionnement de marque',
      'Storytelling et brandbook',
    ],
    image: '/images/service-branding.jpg',
    icon: <Palette className="w-6 h-6" />,
  },
  {
    id: 'conseil',
    title: 'Conseil en Communication Globale',
    shortDesc: 'Plans de communication, relations presse et formation.',
    fullDesc:
      'Notre expertise en communication globale vous aide à naviguer le paysage médiatique avec confiance. Nous développons des stratégies de communication qui renforcent votre crédibilité et votre influence.',
    features: [
      'Plans de communication',
      'Relations presse et publiques',
      'Gestion de crise',
      'Formation à la prise de parole et média training',
    ],
    image: '/images/service-conseil.jpg',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    id: 'digital',
    title: 'Communication Digitale',
    shortDesc: 'Réseaux sociaux, campagnes publicitaires et sites web.',
    fullDesc:
      'Maximisez votre présence en ligne avec des stratégies digitales performantes. Du social media au SEO, nous créons des expériences numériques qui engagent et convertissent.',
    features: [
      'Stratégie et gestion des réseaux sociaux',
      'Campagnes publicitaires en ligne',
      'Email marketing',
      'Sites web et landing pages',
    ],
    image: '/images/service-digital.jpg',
    icon: <Monitor className="w-6 h-6" />,
  },
  {
    id: 'contenu',
    title: 'Création de Contenu',
    shortDesc: 'Rédaction, photographie, vidéos courtes et podcasts.',
    fullDesc:
      'Du contenu de qualité qui résonne avec votre audience. Notre équipe créative produit des contenus variés et engageants pour nourrir votre stratégie de communication.',
    features: [
      'Rédaction éditoriale',
      'Photographie professionnelle',
      'Vidéos courtes pour réseaux sociaux',
      'Production et montage de podcasts',
    ],
    image: '/images/service-content.jpg',
    icon: <PenTool className="w-6 h-6" />,
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-surface dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-4 block">
            Ce que nous faisons
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Nos Services
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Des solutions créatives complètes pour donner vie à vos projets et renforcer votre présence.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white dark:bg-[#141414] rounded-lg overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-crimson/20 transition-all duration-500"
              onClick={() => setSelectedService(service)}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                {/* Icon overlay */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-crimson/90 rounded-md flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-crimson transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
                <div className="flex items-center text-crimson text-sm font-medium group-hover:gap-3 gap-2 transition-all duration-300">
                  En savoir plus
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
          <DialogContent showCloseButton={false} className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 max-w-lg sm:max-w-2xl p-0 overflow-hidden">
            {selectedService && (
              <>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#141414] via-white/60 dark:via-[#141414]/60 to-transparent" />
                  <button
                    onClick={() => setSelectedService(null)}
                    className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-crimson transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-6 sm:p-8 -mt-12 relative">
                  <div className="w-12 h-12 bg-crimson rounded-lg flex items-center justify-center text-white mb-4">
                    {selectedService.icon}
                  </div>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedService.title}
                    </DialogTitle>
                    <DialogDescription className="text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                      {selectedService.fullDesc}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-6 space-y-3">
                    <h4 className="text-gray-900 dark:text-white font-semibold text-sm uppercase tracking-wider">
                      Nos expertises
                    </h4>
                    <ul className="space-y-2">
                      {selectedService.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-crimson rounded-full flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </AnimatePresence>
    </section>
  );
}
