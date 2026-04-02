'use client';

import { motion } from 'framer-motion';
import { MapPin, Award, Users, Settings } from 'lucide-react';

const features = [
  {
    icon: <MapPin className="w-7 h-7" />,
    title: 'Expertise locale',
    description:
      'Connaissance approfondie du marché malien et ouest-africain. Nous comprenons les dynamiques culturelles et économiques locales pour créer des contenus pertinents.',
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: 'Qualité professionnelle',
    description:
      'Des standards internationaux à des tarifs locaux. Chaque projet est traité avec le plus grand soin et un souci constant de l\'excellence.',
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: 'Équipe créative',
    description:
      'Une équipe pluridisciplinaire de talents passionnés — réalisateurs, designers, stratèges et techniciens — unis par la passion du métier.',
  },
  {
    icon: <Settings className="w-7 h-7" />,
    title: 'Sur-mesure',
    description:
      'Chaque projet est unique. Nous adaptons nos approches et nos solutions pour répondre précisément à vos besoins et objectifs.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-28 bg-surface dark:bg-[#0a0a0a]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-crimson/50 to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-crimson/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-4 block">
            Notre engagement
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Des atouts qui font de Sahel Studio le partenaire idéal pour vos projets de
            communication.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="relative group p-6 sm:p-8 rounded-lg bg-white dark:bg-[#141414] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg hover:border-crimson/20 transition-all duration-500"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-crimson/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="w-14 h-14 rounded-lg bg-crimson/10 flex items-center justify-center text-crimson mb-5 group-hover:bg-crimson group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-crimson group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
