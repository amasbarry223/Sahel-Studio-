'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Linkedin, Youtube, ArrowUp } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/tarification', label: 'Tarification' },
  { href: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { href: '/services', label: 'Production Audiovisuelle' },
  { href: '/services', label: 'Identité Visuelle' },
  { href: '/services', label: 'Communication Digitale' },
  { href: '/services', label: 'Conseil en Communication' },
  { href: '/services', label: 'Création de Contenu' },
];

const socialLinks = [
  { icon: <Facebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
  { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
  { icon: <Linkedin className="w-4 h-4" />, href: '#', label: 'LinkedIn' },
  { icon: <Youtube className="w-4 h-4" />, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gray-50 dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-gray-800">
      {/* Back to top */}
      <div className="flex justify-center -mt-5">
        <button
          onClick={scrollToTop}
          className="w-10 h-10 bg-crimson hover:bg-crimson-dark text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg shadow-crimson/20 hover:-translate-y-1"
          aria-label="Retour en haut"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/images/logo-white.png"
                  alt="Sahel Studio"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-900 dark:text-white font-bold text-lg tracking-wider leading-tight">
                  SAHEL
                </span>
                <span className="text-crimson text-[10px] tracking-[0.3em] font-medium leading-tight">
                  STUDIO
                </span>
              </div>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-xs">
              Les pros de la prod audiovisuelle à Bamako. Donner vie à vos histoires avec passion
              et professionnalisme.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-100 dark:bg-white/10 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-crimson hover:bg-crimson hover:text-white transition-all duration-300 shadow-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-500 dark:text-gray-400 hover:text-crimson text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-500 dark:text-gray-400 hover:text-crimson text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <p className="text-gray-500 dark:text-gray-400">
                Hamdallaye ACI 2000
                <br />
                Bamako, Mali
              </p>
              <a
                href="tel:+22383216673"
                className="block text-gray-500 dark:text-gray-400 hover:text-crimson transition-colors"
              >
                +223 83 21 66 73
              </a>
              <a
                href="mailto:equipe@sahelstudio.com"
                className="block text-gray-500 dark:text-gray-400 hover:text-crimson transition-colors"
              >
                equipe@sahelstudio.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 dark:text-gray-500 text-sm">
            © 2026 Sahel Studio. Tous droits réservés.
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-xs">
            Conçu avec passion à Bamako, Mali
          </p>
        </div>
      </div>
    </footer>
  );
}
