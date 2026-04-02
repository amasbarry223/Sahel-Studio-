'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          {/* WhatsApp CTA */}
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            href="https://wa.me/22383216673?text=Bonjour%20Sahel%20Studio%2C%20je%20souhaite%20avoir%20des%20informations%20sur%20vos%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="group w-12 h-12 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/25 transition-all duration-300 hover:-translate-y-0.5 relative"
            aria-label="Contacter sur WhatsApp"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-1.32.149-2.127.149-1.335 0-3.003-.045-4.704.099-3.402 1.858-5.72 4.566-2.565 3.402-3.202 7.237-1.567 11.612.593 3.041 1.525 5.642 2.789 7.395.793 1.089.86 2.698.348 4.047-.513 1.353-.862 2.043-2.648 2.127-2.747.085-.099-1.002.617-1.748.83-.747.212-1.265.302-1.395.083-.129-.218-.587-.249-1.222-.507-1.092-.477-3.099-1.435-5.952-3.297-2.86-2.086-4.813-4.436-5.745-5.308-1.246-.891-2.604-1.466-4.043-1.692-1.441-.228-2.266.137-2.534.554-.328.42-.298 1.293-.131 2.262.276.164 1.858 1.024 4.348 2.258 5.905 1.268 1.537 2.84 2.724 4.321 3.594 1.48.87 2.837 1.089 4.375.943 1.536-.146 3.49-1.299 5.355-3.325 1.865-2.028 2.993-4.67 3.58-7.693.589-3.024-.604-6.112-1.602-8.712-3.451C6.064 5.07 2.312 3.89.001 8.201c0 2.656.91 5.105 2.732 7.097 2.732 2.993 0 5.445-1.772 7.097-2.732 1.993-1.991 2.732-4.104 2.732-7.097 0-5.765-3.099-11.066-7.497-11.066zM2.777 21.233l-.674-.392C1.062 18.574 1.911 15.283 1.911 11.993c0-7.786 6.323-14.109 14.109-14.109 3.996 0 7.654 1.666 10.262 4.366l.392.674A1.265 1.265 0 0021.233 21.233z" />
            </svg>
            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg">
              WhatsApp
            </span>
          </motion.a>

          {/* Back to top */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-11 h-11 bg-crimson hover:bg-crimson-dark text-white rounded-full flex items-center justify-center shadow-lg shadow-crimson/25 transition-all duration-300 hover:-translate-y-0.5"
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
