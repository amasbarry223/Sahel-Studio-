'use client';

import { motion } from 'framer-motion';
import { Lightbulb, MessageSquare, Film, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: <MessageSquare className="w-6 h-6" />,
    title: 'Découverte & Brief',
    description:
      'Nous commençons par une rencontre approfondie pour comprendre vos objectifs, votre vision et les messages clés que vous souhaitez transmettre.',
  },
  {
    number: '02',
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Conception Créative',
    description:
      'Notre équipe élabore des concepts créatifs sur-mesure. Storyboards, moodboards et propositions visuelles sont développés pour votre validation.',
  },
  {
    number: '03',
    icon: <Film className="w-6 h-6" />,
    title: 'Production & Réalisation',
    description:
      'Tournage, design, développement — nous passons à l\'action avec des équipements professionnels et une équipe expérimentée.',
  },
  {
    number: '04',
    icon: <Rocket className="w-6 h-6" />,
    title: 'Livraison & Suivi',
    description:
      'Après une post-production minutieuse, nous livrons les fichiers finaux et assurons un suivi pour garantir votre entière satisfaction.',
  },
];

export default function Process() {
  return (
    <section className="relative py-20 sm:py-28 bg-surface dark:bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-crimson/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-4 block">
            Notre méthode
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Comment nous travaillons
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Un processus structuré et collaboratif pour transformer vos idées en réalisations
            exceptionnelles.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-gray-200 via-crimson/20 to-gray-200 dark:from-gray-800 dark:via-crimson/30 dark:to-gray-800" />
            {/* Animated progress */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute top-0 left-0 right-0 h-full bg-gradient-to-r from-crimson/0 via-crimson/60 to-crimson/0 origin-left"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group"
              >
                {/* Step number & icon */}
                <div className="relative z-10 mb-6">
                  <div className="relative inline-flex">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-gray-800 group-hover:border-crimson/50 flex items-center justify-center text-crimson transition-all duration-500 group-hover:bg-crimson group-hover:text-white group-hover:shadow-lg group-hover:shadow-crimson/25">
                      {step.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-gray-800 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-400 dark:text-gray-500">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-crimson transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>

                {/* Mobile connecting line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex items-center justify-end mt-4 pr-7">
                    <div className="w-[2px] h-8 bg-gradient-to-b from-crimson/30 to-crimson/0" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
