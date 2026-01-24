import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NeonCard from './NeonCard';

// Import generated images
import neonLove from '@/assets/neon-love.jpg';
import neonOpen from '@/assets/neon-open.jpg';
import neonDream from '@/assets/neon-dream.jpg';

const showcaseItems = [
  {
    id: 1,
    image: neonLove,
    title: 'Love Neon',
    description: 'Romantic neon signs for weddings & events',
    color: 'red' as const,
  },
  {
    id: 2,
    image: neonOpen,
    title: 'Open Signs',
    description: 'Eye-catching business signage',
    color: 'green' as const,
  },
  {
    id: 3,
    image: neonDream,
    title: 'Custom Text',
    description: 'Personalized neon messages',
    color: 'orange' as const,
  },
];

const ShowcaseSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-radial-mixed opacity-50" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-gradient-neon">{t('showcase.title')}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('showcase.subtitle')}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <NeonCard
                image={item.image}
                title={item.title}
                description={item.description}
                color={item.color}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/showcase"
            className="btn-neon-outline inline-flex items-center gap-2"
          >
            {t('showcase.viewAll')}
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
