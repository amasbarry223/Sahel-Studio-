'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { portfolioItems } from '@/lib/data';

const categories = ['Tous', 'Production Audiovisuelle', 'Identité Visuelle', 'Communication Digitale', 'Création de Contenu'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredItems = activeCategory === 'Tous'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-crimson" />
            <span className="text-crimson text-sm font-semibold tracking-widest uppercase">
              Portfolio
            </span>
            <div className="w-8 h-[1px] bg-crimson" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Nos <span className="text-crimson">réalisations</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Découvrez nos projets les plus récents pour nos clients au Mali et en Afrique de l'Ouest.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-crimson text-white shadow-md shadow-crimson/20'
                  : 'text-gray-400 bg-[#141414] border border-gray-800 hover:text-white hover:border-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link href={`/portfolio/${item.id}`} className="group block">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#141414] border border-gray-800 group-hover:border-crimson/30 transition-all duration-300">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-12 h-12 rounded-full bg-crimson flex items-center justify-center shadow-lg shadow-crimson/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    {/* Category badge always visible */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-medium border border-white/10">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 px-1">
                    <h3 className="text-white font-semibold text-base sm:text-lg group-hover:text-crimson transition-colors duration-300 mb-1 truncate">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      {item.client && <span>{item.client}</span>}
                      {item.client && item.year && <span className="text-gray-700">·</span>}
                      {item.year && <span>{item.year}</span>}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
