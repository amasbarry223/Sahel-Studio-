'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PortfolioItem } from '@/lib/data';

export default function PortfolioDetailPage({
  item,
  prevItem,
  nextItem,
}: {
  item: PortfolioItem;
  prevItem: PortfolioItem | null;
  nextItem: PortfolioItem | null;
}) {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a]">
      {/* Hero image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0a0a0a]" />

        {/* Back link */}
        <div className="absolute top-24 left-4 sm:left-8 z-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10 hover:border-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-crimson/20 text-crimson text-xs font-semibold mb-3 border border-crimson/30">
              {item.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              {item.title}
            </h1>
            {(item.client || item.year) && (
              <p className="text-gray-300 text-sm sm:text-base mt-3">
                {item.client}{item.client && item.year && ' · '}{item.year}
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            {item.description}
          </p>
        </motion.div>

        {/* Large image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-xl overflow-hidden mb-12 border border-gray-800"
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 900px) 100vw, 900px"
            className="object-cover"
          />
        </motion.div>

        {/* CTA */}
        <div className="text-center mb-12">
          <p className="text-gray-400 mb-6">
            Vous aimez ce projet ? Discutons du vôtre.
          </p>
          <Link href="/contact">
            <Button className="bg-crimson hover:bg-crimson-dark text-white px-8 py-3 h-11 font-semibold rounded-lg shadow-md shadow-crimson/20">
              Demander un devis
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Prev / Next */}
        {(prevItem || nextItem) && (
          <div className="flex items-center justify-between gap-4 pt-8 border-t border-gray-800">
            {prevItem ? (
              <Link
                href={`/portfolio/${prevItem.id}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <div className="hidden sm:block">
                  <div className="text-xs text-gray-600">Précédent</div>
                  <div className="text-sm font-medium">{prevItem.title}</div>
                </div>
              </Link>
            ) : <div />}
            {nextItem ? (
              <Link
                href={`/portfolio/${nextItem.id}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="hidden sm:block text-right">
                  <div className="text-xs text-gray-600">Suivant</div>
                  <div className="text-sm font-medium">{nextItem.title}</div>
                </div>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : <div />}
          </div>
        )}
      </div>
    </section>
  );
}
