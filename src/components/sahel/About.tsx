'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Users, Clock, Film } from 'lucide-react';

interface CounterProps {
  target: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

function AnimatedCounter({ target, suffix, label, icon }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center p-4 sm:p-6"
    >
      <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-crimson/10 text-crimson mb-4">
        {icon}
      </div>
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
        {count}
        <span className="text-crimson">{suffix}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">{label}</p>
    </motion.div>
  );
}

export default function About() {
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
            Qui sommes-nous
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            À propos
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Découvrez l&apos;histoire, les valeurs et l&apos;expertise de Sahel Studio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/hero-slide-2.jpg')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-crimson/15 dark:border-crimson/20 rounded-lg -z-10" />
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-crimson/10 rounded-lg -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Une équipe passionnée au service de{' '}
              <span className="text-crimson">votre vision</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Basée à Bamako, au cœur de l&apos;Afrique de l&apos;Ouest, Sahel Studio est une agence de
              production audiovisuelle et de communication qui donne vie à vos projets les plus
              ambitieux. Depuis plus de 8 ans, nous accompagnons entreprises, institutions et
              organisations dans la création de contenus qui marquent les esprits.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              Notre équipe pluridisciplinaire combine expertise créative, technologie de pointe et
              connaissance approfondie du marché local pour offrir des solutions sur-mesure qui
              dépassent les attentes.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-crimson rounded-full" />
              <span className="text-gray-400 dark:text-gray-500 text-sm italic">
                &ldquo;Chaque projet est une nouvelle histoire à raconter.&rdquo;
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mt-16 sm:mt-24 pt-16 sm:pt-24 border-t border-gray-100 dark:border-gray-800">
          <AnimatedCounter target={200} suffix="+" label="Projets réalisés" icon={<Film className="w-6 h-6 sm:w-7 sm:h-7" />} />
          <AnimatedCounter target={50} suffix="+" label="Clients satisfaits" icon={<Users className="w-6 h-6 sm:w-7 sm:h-7" />} />
          <AnimatedCounter target={8} suffix="+" label="Années d'expérience" icon={<Clock className="w-6 h-6 sm:w-7 sm:h-7" />} />
          <AnimatedCounter target={15} suffix="+" label="Experts créatifs" icon={<Award className="w-6 h-6 sm:w-7 sm:h-7" />} />
        </div>
      </div>
    </section>
  );
}
