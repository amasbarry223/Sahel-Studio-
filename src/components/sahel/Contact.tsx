'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Instagram, Facebook, Linkedin, Youtube } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const MapSection = dynamic(() => import('./MapSection'), { ssr: false, loading: () => (
  <div className="mt-12 sm:mt-16 h-[420px] rounded-xl bg-[#141414] border border-gray-800 animate-pulse" />
) });

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    label: 'Adresse',
    value: 'Hamdallaye ACI 2000, Bamako, Mali',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: 'Téléphone',
    value: '+223 83 21 66 73',
    href: 'tel:+22383216673',
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: 'Email',
    value: 'equipe@sahelstudio.com',
    href: 'mailto:equipe@sahelstudio.com',
  },
];

const socialLinks = [
  { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
  { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
  { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
  { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube' },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.nom || !formData.email || !formData.message) {
      toast({
        title: 'Erreur',
        description: 'Veuillez remplir tous les champs obligatoires.',
        variant: 'destructive',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({
        title: 'Erreur',
        description: 'Veuillez entrer une adresse email valide.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      toast({
        title: 'Message envoyé !',
        description: 'Merci pour votre message. Nous vous répondrons dans les plus brefs délais.',
      });
      setFormData({ nom: '', email: '', telephone: '', service: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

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
            Parlez-nous
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Contact
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Prêt à donner vie à votre projet ? Contactez-nous pour discuter de vos besoins.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-gray-700 dark:text-gray-300 text-sm">
                    Nom <span className="text-crimson">*</span>
                  </Label>
                  <Input
                    id="nom"
                    placeholder="Votre nom complet"
                    value={formData.nom}
                    onChange={(e) => handleChange('nom', e.target.value)}
                    className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-crimson focus:ring-crimson/20 h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 dark:text-gray-300 text-sm">
                    Email <span className="text-crimson">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-crimson focus:ring-crimson/20 h-11"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="telephone" className="text-gray-700 dark:text-gray-300 text-sm">
                    Téléphone
                  </Label>
                  <Input
                    id="telephone"
                    placeholder="+223 XX XX XX XX"
                    value={formData.telephone}
                    onChange={(e) => handleChange('telephone', e.target.value)}
                    className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-crimson focus:ring-crimson/20 h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service" className="text-gray-700 dark:text-gray-300 text-sm">
                    Service souhaité
                  </Label>
                  <Select value={formData.service} onValueChange={(v) => handleChange('service', v)}>
                    <SelectTrigger className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white focus:border-crimson focus:ring-crimson/20 h-11">
                      <SelectValue placeholder="Sélectionnez un service" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700">
                      <SelectItem value="audiovisuel" className="text-gray-900 dark:text-white focus:bg-crimson/10 focus:text-gray-900 dark:focus:text-white">
                        Production Audiovisuelle
                      </SelectItem>
                      <SelectItem value="branding" className="text-gray-900 dark:text-white focus:bg-crimson/10 focus:text-gray-900 dark:focus:text-white">
                        Identité Visuelle & Branding
                      </SelectItem>
                      <SelectItem value="conseil" className="text-gray-900 dark:text-white focus:bg-crimson/10 focus:text-gray-900 dark:focus:text-white">
                        Conseil en Communication
                      </SelectItem>
                      <SelectItem value="digital" className="text-gray-900 dark:text-white focus:bg-crimson/10 focus:text-gray-900 dark:focus:text-white">
                        Communication Digitale
                      </SelectItem>
                      <SelectItem value="contenu" className="text-gray-900 dark:text-white focus:bg-crimson/10 focus:text-gray-900 dark:focus:text-white">
                        Création de Contenu
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700 dark:text-gray-300 text-sm">
                  Message <span className="text-crimson">*</span>
                </Label>
                <Textarea
                  id="message"
                  placeholder="Décrivez votre projet..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className="bg-white dark:bg-[#141414] border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-crimson focus:ring-crimson/20 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-crimson hover:bg-crimson-dark text-white px-8 py-3 h-11 font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-crimson/25"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Envoi en cours...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Envoyer le message
                  </span>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-surface dark:bg-[#141414] rounded-lg border border-gray-100 dark:border-gray-800 p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Informations de contact
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-crimson/10 rounded-lg flex items-center justify-center text-crimson flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-gray-700 dark:text-white hover:text-crimson transition-colors text-sm sm:text-base"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-700 dark:text-white text-sm sm:text-base">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
                <p className="text-gray-400 dark:text-gray-500 text-xs uppercase tracking-wider mb-4">
                  Suivez-nous
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 bg-gray-100 dark:bg-white/10 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-crimson hover:bg-crimson hover:text-white transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16"
        >
          <MapSection />
        </motion.div>
      </div>
    </section>
  );
}
