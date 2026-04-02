'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Service } from '@/lib/data';

export default function ServiceDetailPage({
  service,
  icon,
  relatedServices,
}: {
  service: Service;
  icon: React.ReactNode;
  relatedServices: Service[];
}) {
  return (
    <section className="relative min-h-screen bg-[#0a0a0a]">
      {/* Hero banner */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />

        {/* Back link */}
        <div className="absolute top-24 left-4 sm:left-8 z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10 hover:border-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Tous les services
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 lg:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-crimson rounded-lg flex items-center justify-center text-white">
                {icon}
              </div>
              <span className="text-crimson text-sm font-medium tracking-wider uppercase">
                Notre expertise
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight [text-shadow:0_2px_20px_rgba(0,0,0,0.8)]">
              {service.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8">
              {service.fullDesc}
            </p>

            <div className="border-t border-gray-800 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                Nos expertises
              </h2>
              <ul className="space-y-4">
                {service.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-2 h-2 bg-crimson rounded-full flex-shrink-0" />
                    <span className="text-gray-300 text-base">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <Link href={`/contact?service=${service.id}`}>
                <Button className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-white px-8 py-3 h-11 font-semibold rounded-lg shadow-md shadow-crimson/20">
                  Demander un devis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/tarification">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-gray-600 text-gray-300 hover:bg-white/5 hover:text-white px-8 py-3 h-11 rounded-lg"
                >
                  Voir les tarifs
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Sidebar — Related services */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-[#141414] rounded-lg border border-gray-800 p-6 sm:p-8 sticky top-28">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-6">
                Autres services
              </h3>
              <ul className="space-y-1">
                {relatedServices.map((related) => (
                  <li key={related.id}>
                    <Link
                      href={`/services/${related.id}`}
                      className="flex items-center justify-between py-3 px-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                    >
                      <span className="text-sm">{related.title}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-800">
                <Link href="/contact">
                  <Button className="w-full bg-crimson hover:bg-crimson-dark text-white rounded-lg h-10">
                    Devis gratuit
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
