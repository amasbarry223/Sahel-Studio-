'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Amadou Diallo',
    role: 'Directeur Communication',
    company: 'Banque Nationale du Mali',
    text: 'Sahel Studio a su capturer l\'essence de notre institution avec un film institutionnel d\'une qualité remarquable. Leur approche créative et leur professionnalisme sont exemplaires.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatoumata Traoré',
    role: 'Directrice Générale',
    company: 'Mali Digital Solutions',
    text: 'Notre identité visuelle a été entièrement repensée par l\'équipe de Sahel Studio. Le résultat dépasse nos attentes et notre image de marque est maintenant forte et cohérente.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ibrahim Keita',
    role: 'Responsable Marketing',
    company: 'Sahel Agro Industries',
    text: 'Grâce à leur stratégie digitale, notre visibilité en ligne a triplé en 6 mois. Une équipe réactive, créative et toujours à l\'écoute de nos besoins.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Mariam Coulibaly',
    role: 'Coordinatrice',
    company: 'Festival sur le Niger',
    text: 'La captation de notre festival a été impeccable. Les images sont magnifiques et le montage raconte parfaitement l\'histoire de cet événement unique.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Oumar Sidibé',
    role: 'Secrétaire Général',
    company: 'Chambre de Commerce de Bamako',
    text: 'Un partenaire de confiance pour toutes nos productions audiovisuelles. Sahel Studio comprend les enjeux de la communication institutionnelle.',
    rating: 5,
  },
];

const clientLogos = [
  'BNM', 'Orange Mali', 'Malitel', 'BCEAO', 'UNICEF Mali',
  'USAID', 'Banque Mondiale', 'Sahel Agro', 'Mali Digital', 'Festival Niger',
];

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.div
      key={testimonial.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="relative group bg-white dark:bg-[#141414] rounded-lg border border-gray-100 dark:border-gray-800 hover:border-crimson/20 p-6 sm:p-8 transition-all duration-500 shadow-sm hover:shadow-md"
    >
      {/* Quote icon */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 text-crimson/10 dark:text-crimson/10">
        <Quote className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-crimson fill-crimson" />
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
        <div className="w-10 h-10 rounded-full bg-crimson/10 flex items-center justify-center text-crimson font-bold text-sm">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-gray-900 dark:text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-gray-400 dark:text-gray-500 text-xs">
            {testimonial.role} — {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28 bg-white dark:bg-[#0a0a0a] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-crimson/50 to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-crimson/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-crimson/3 rounded-full blur-3xl pointer-events-none" />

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
            Témoignages
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            La satisfaction de nos clients est notre plus grande fierté. Découvrez leurs retours
            d&apos;expérience.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Second row (2 cards centered) */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mt-5 sm:mt-6 max-w-4xl mx-auto">
          {testimonials.slice(3, 5).map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index + 3} />
          ))}
        </div>

        {/* Client Logos Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-24 pt-12 border-t border-gray-100 dark:border-gray-800"
        >
          <p className="text-center text-gray-400 dark:text-gray-500 text-xs uppercase tracking-widest mb-8">
            Ils nous font confiance
          </p>
          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

            {/* Marquee */}
            <div className="flex animate-marquee whitespace-nowrap">
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 mx-6 sm:mx-10 px-6 sm:px-10 py-4 bg-white dark:bg-[#141414] rounded-full border border-gray-200 dark:border-gray-700 shadow-sm"
                >
                  <span className="text-gray-500 dark:text-gray-400 text-sm font-medium tracking-wider whitespace-nowrap">
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
