import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/showcase', label: t('nav.showcase') },
    { path: '/recent-works', label: t('nav.recentWorks') },
    { path: '/estimate', label: t('nav.getEstimate') },
  ];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hello! I am interested in your neon lighting services.');
    window.open(`https://wa.me/917337233885?text=${message}`, '_blank');
  };

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 gradient-radial-green opacity-20 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 gradient-radial-orange opacity-20 blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold neon-text-green mb-4"
            >
              Auralights
            </motion.h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              {t('footer.tagline')}
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="btn-neon inline-flex items-center gap-2 text-sm px-6 py-3"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <span>+91 7337233885</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <span>hello@auralights.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin size={18} className="text-primary mt-1" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h5 className="text-sm font-medium mb-3">{t('footer.followUs')}</h5>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/auralightz03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass-card rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <Instagram size={20} className="text-primary" />
                </a>
                <a
                  href="#"
                  className="p-2 glass-card rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <Facebook size={20} className="text-primary" />
                </a>
                <a
                  href="#"
                  className="p-2 glass-card rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <Twitter size={20} className="text-primary" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
