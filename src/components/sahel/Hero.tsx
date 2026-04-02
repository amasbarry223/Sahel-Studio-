'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronDown, Play, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Slide {
  image: string;
  badge: string;
  title: React.ReactNode;
  description: string;
  cta1: { label: string; href: string };
  cta2: { label: string; href: string };
}

const slides: Slide[] = [
  {
    image: '/images/hero-bg.jpg',
    badge: 'Les pros de la prod audiovisuelle',
    title: (
      <>
        Donner vie à{' '}
        <span className="text-crimson relative inline-block">
          vos histoires
          <svg className="absolute -bottom-2 left-0 w-full h-3 text-crimson/30" viewBox="0 0 200 12" fill="none">
            <path d="M2 8C50 2 150 2 198 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
      </>
    ),
    description: 'Production audiovisuelle, identité visuelle et communication digitale à Bamako',
    cta1: { label: 'Nos Services', href: '/services' },
    cta2: { label: 'Nous Contacter', href: '/contact' },
  },
  {
    image: '/images/about-vision.jpg',
    badge: 'Créativité sans limites',
    title: (
      <>
        Des images qui{' '}
        <span className="text-crimson relative inline-block">
          marquent les esprits
        </span>
      </>
    ),
    description: 'Films institutionnels, documentaires, publicités et captations d\'événements de qualité internationale',
    cta1: { label: 'Voir le portfolio', href: '/portfolio' },
    cta2: { label: 'Demande de devis', href: '/contact' },
  },
  {
    image: '/images/hero-slide-3.jpg',
    badge: 'Votre image, notre métier',
    title: (
      <>
        L&apos;excellence créative au{' '}
        <span className="text-crimson relative inline-block">
          cœur du Sahel
        </span>
      </>
    ),
    description: 'De la stratégie de marque à la production digitale, un accompagnement sur-mesure pour chaque projet',
    cta1: { label: 'Nos tarifs', href: '/tarification' },
    cta2: { label: 'En savoir plus', href: '/a-propos' },
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const slide = slides[current];

  return (
    <section
      className="relative h-screen min-h-[700px] max-h-[1100px] flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 z-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          {/* Accent tint */}
          <div className="absolute inset-0 bg-gradient-to-r from-crimson/10 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-crimson/30 bg-crimson/10 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-crimson animate-pulse" />
              <span className="text-crimson text-xs sm:text-sm font-medium tracking-wide">
                {slide.badge}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            >
              {slide.title}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              {slide.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href={slide.cta1.href}>
                <Button
                  size="lg"
                  className="bg-crimson hover:bg-crimson-dark text-white px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-crimson/25"
                >
                  {slide.cta1.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href={slide.cta2.href}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300"
                >
                  <Play className="mr-2 h-4 w-4" />
                  {slide.cta2.label}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-crimson hover:border-crimson hover:text-white transition-all duration-300 group shadow-sm"
        aria-label="Slide précédent"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:bg-crimson hover:border-crimson hover:text-white transition-all duration-300 group shadow-sm"
        aria-label="Slide suivant"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="relative flex items-center justify-center"
            aria-label={`Aller au slide ${i + 1}`}
          >
            <span
              className={cn(
                'block rounded-full transition-all duration-500',
                i === current
                  ? 'w-8 h-2.5 bg-crimson'
                  : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'
              )}
            />
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-14 sm:bottom-18 left-1/2 -translate-x-1/2 z-20 w-32 sm:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          key={current}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 6, ease: 'linear' }}
          className="h-full bg-crimson rounded-full"
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <ChevronDown className="h-5 w-5 text-white/30 animate-scroll-indicator" />
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
    </section>
  );
}
