'use client';

import { motion } from 'framer-motion';
import { Check, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface PricingItem {
  name: string;
  price: string;
  features: string[];
  highlighted: boolean;
}

const pricing: PricingItem[] = [
  {
    name: 'Création de Contenu',
    price: '150 000',
    features: [
      'Rédaction éditoriale',
      'Photographie professionnelle',
      'Vidéos courtes pour réseaux sociaux',
      'Production et montage de podcasts',
    ],
    highlighted: false,
  },
  {
    name: 'Communication Digitale',
    price: '300 000',
    features: [
      'Stratégie réseaux sociaux',
      'Campagnes publicitaires en ligne',
      'Email marketing',
      'Sites web et landing pages',
    ],
    highlighted: false,
  },
  {
    name: 'Conseil en Communication',
    price: '400 000',
    features: [
      'Plans de communication',
      'Relations presse et publiques',
      'Gestion de crise',
      'Média training',
    ],
    highlighted: false,
  },
  {
    name: 'Production Audiovisuelle',
    price: '800 000',
    features: [
      'Films institutionnels',
      'Documentaires & reportages',
      'Captations d\'événements',
      'Publicités TV & digitales',
      'Motion design 2D/3D',
    ],
    highlighted: true,
  },
  {
    name: 'Identité Visuelle & Branding',
    price: '1 000 000',
    features: [
      'Audit d\'image',
      'Création de logos',
      'Chartes graphiques',
      'Positionnement de marque',
      'Storytelling & brandbook',
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-4 block">
            Nos offres
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Tarification
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Des tarifs transparents et adaptés à chaque besoin. Tous les prix sont en FCFA.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {pricing.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className={`relative rounded-lg overflow-hidden transition-all duration-500 ${
                item.highlighted
                  ? 'bg-crimson/5 border-2 border-crimson/30 shadow-md shadow-crimson/10'
                  : 'bg-white dark:bg-[#141414] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg'
              }`}
            >
              {/* Glassmorphism effect */}
              <div className="absolute inset-0 backdrop-blur-xl bg-white/[0.02] dark:bg-white/[0.02] pointer-events-none" />

              <div className="relative p-5 sm:p-6">
                {/* Recommended badge */}
                {item.highlighted && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 bg-crimson text-white text-xs font-semibold px-3 py-1 rounded-b-md">
                      <Star className="w-3 h-3 fill-current" />
                      Recommandé
                    </div>
                  </div>
                )}

                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-4 pt-2">
                  {item.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-gray-500 dark:text-gray-400 text-sm">À partir de</span>
                  </div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                      {item.price}
                    </span>
                    <span className="text-crimson text-sm font-medium">FCFA</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {item.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-crimson flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600 dark:text-gray-400 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={item.highlighted ? 'default' : 'outline'}
                  className={`w-full ${
                    item.highlighted
                      ? 'bg-crimson hover:bg-crimson-dark text-white'
                      : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                  } transition-all duration-300`}
                  asChild
                >
                  <Link href="/contact">
                    Demander un devis
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 dark:text-gray-500 text-sm">
            <span className="text-crimson font-medium">Institutions publiques</span> — Sur devis
            &nbsp;|&nbsp;
            <span className="text-crimson font-medium">Écoles & Universités</span> — À partir de 300 000 FCFA
          </p>
        </motion.div>
      </div>
    </section>
  );
}
