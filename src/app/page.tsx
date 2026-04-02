'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Hero from '@/components/sahel/Hero';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Film, Users, Clock, Award } from 'lucide-react';
import WhyChooseUs from '@/components/sahel/WhyChooseUs';
import Process from '@/components/sahel/Process';
import Portfolio from '@/components/sahel/Portfolio';
import Testimonials from '@/components/sahel/Testimonials';

const Preloader = dynamic(() => import('@/components/sahel/Preloader'), { ssr: false });

const stats = [
  { icon: <Film className="w-6 h-6" />, target: 200, suffix: '+', label: 'Projets réalisés' },
  { icon: <Users className="w-6 h-6" />, target: 50, suffix: '+', label: 'Clients satisfaits' },
  { icon: <Clock className="w-6 h-6" />, target: 8, suffix: '+', label: "Années d'expérience" },
  { icon: <Award className="w-6 h-6" />, target: 15, suffix: '+', label: 'Experts créatifs' },
];

function AnimatedStat({ icon, target, suffix, label }: { icon: React.ReactNode; target: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <div ref={ref} className="p-5 rounded-xl bg-surface border border-gray-800 text-center shadow-sm hover:shadow-md hover:border-crimson/20 transition-all duration-300">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-crimson/10 text-crimson mb-3">
        {icon}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
        {count}<span className="text-crimson">{suffix}</span>
      </div>
      <p className="text-gray-400 text-xs sm:text-sm">{label}</p>
    </div>
  );
}

const services = [
  { title: 'Production Audiovisuelle', desc: 'Films institutionnels, documentaires, motion design et animations.', image: '/images/service-audiovisuel.jpg' },
  { title: 'Identité Visuelle & Branding', desc: 'Logos, chartes graphiques et stratégie de marque.', image: '/images/service-branding.jpg' },
  { title: 'Communication Digitale', desc: 'Réseaux sociaux, campagnes publicitaires et sites web.', image: '/images/service-digital.jpg' },
];

export default function Home() {
  return (
    <>
      <Preloader />
      <div className="page-reveal">
        <Hero />

        {/* Brief About */}
        <section className="relative py-20 sm:py-28 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-4 block">
                  À propos
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Une équipe passionnée au service de{' '}
                  <span className="text-crimson">votre vision</span>
                </h2>
                <p className="text-gray-400 leading-relaxed mb-8 text-base sm:text-lg">
                  Basée à Bamako, Sahel Studio est une agence de production audiovisuelle et de
                  communication qui donne vie à vos projets les plus ambitieux. Depuis plus de 8 ans,
                  nous accompagnons entreprises, institutions et organisations.
                </p>
                <Link href="/a-propos">
                  <Button variant="outline" className="border-crimson/40 text-crimson hover:bg-crimson hover:text-white rounded-lg">
                    En savoir plus
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, i) => (
                    <AnimatedStat key={i} icon={stat.icon} target={stat.target} suffix={stat.suffix} label={stat.label} />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="relative py-20 sm:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-crimson text-sm font-semibold tracking-widest uppercase mb-3 block">
                Nos expertises
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                Nos Services
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-base">
                Des solutions créatives complètes pour donner vie à vos projets.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative rounded-xl overflow-hidden bg-[#141414] border border-gray-800 shadow-sm hover:shadow-xl hover:border-crimson/20 transition-all duration-500"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${service.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/services">
                <Button className="bg-crimson hover:bg-crimson-dark text-white rounded-lg shadow-sm shadow-crimson/20">
                  Voir tous nos services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <Process />
        <Portfolio />
        <Testimonials />

        {/* Trusted By */}
        <section className="relative py-12 sm:py-16 bg-surface border-y border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-500 text-xs uppercase tracking-[0.2em] mb-8">
              Ils nous font confiance
            </p>
            <div className="relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
              <div className="flex animate-marquee">
                {['BNM', 'Orange Mali', 'Malitel', 'BCEAO', 'UNICEF', 'USAID', 'Banque Mondiale', 'Sahel Agro', 'Mali Digital', 'Festival Niger', 'ICRISAT', 'ONASA'].map((name, i) => (
                  <div key={i} className="flex-shrink-0 mx-5 sm:mx-8 px-6 sm:px-10 py-2.5 rounded-full border border-gray-700 bg-[#141414] shadow-sm">
                    <span className="text-gray-400 text-sm font-semibold tracking-wider whitespace-nowrap">{name}</span>
                  </div>
                ))}
                {['BNM', 'Orange Mali', 'Malitel', 'BCEAO', 'UNICEF', 'USAID', 'Banque Mondiale', 'Sahel Agro', 'Mali Digital', 'Festival Niger', 'ICRISAT', 'ONASA'].map((name, i) => (
                  <div key={`dup-${i}`} className="flex-shrink-0 mx-5 sm:mx-8 px-6 sm:px-10 py-2.5 rounded-full border border-gray-700 bg-[#141414] shadow-sm">
                    <span className="text-gray-400 text-sm font-semibold tracking-wider whitespace-nowrap">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative py-20 sm:py-28 bg-gradient-to-br from-crimson/5 to-transparent overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-crimson/10 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Prêt à donner vie à votre <span className="text-crimson">prochain projet</span> ?
              </h2>
              <p className="text-gray-400 text-base sm:text-lg mb-10 max-w-2xl mx-auto">
                Contactez-nous dès maintenant pour discuter de vos besoins et obtenir un devis personnalisé.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-crimson hover:bg-crimson-dark text-white px-10 py-6 text-base rounded-lg shadow-md shadow-crimson/20">
                    Demander un devis gratuit
                  </Button>
                </Link>
                <Link href="/tarification">
                  <Button variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-white/5 px-10 py-6 text-base rounded-lg">
                    Voir nos tarifs
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
