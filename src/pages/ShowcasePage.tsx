import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NeonCard from '@/components/NeonCard';

// Import generated images
import neonLove from '@/assets/neon-love.jpg';
import neonOpen from '@/assets/neon-open.jpg';
import neonDream from '@/assets/neon-dream.jpg';
import neonCocktail from '@/assets/neon-cocktail.jpg';
import neonWelcome from '@/assets/neon-welcome.jpg';
import neonMusic from '@/assets/neon-music.jpg';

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
    title: 'Dream Custom',
    description: 'Personalized neon messages',
    color: 'orange' as const,
  },
  {
    id: 4,
    image: neonCocktail,
    title: 'Bar Signs',
    description: 'Vibrant signs for bars and restaurants',
    color: 'red' as const,
  },
  {
    id: 5,
    image: neonWelcome,
    title: 'Welcome Signs',
    description: 'Warm welcome messages for homes',
    color: 'orange' as const,
  },
  {
    id: 6,
    image: neonMusic,
    title: 'Music Theme',
    description: 'Perfect for studios and music venues',
    color: 'green' as const,
  },
  {
    id: 7,
    image: neonDream,
    title: 'Cafe Signs',
    description: 'Cozy atmosphere for coffee shops',
    color: 'orange' as const,
  },
  {
    id: 8,
    image: neonLove,
    title: 'Party Neon',
    description: 'Exciting signs for celebrations',
    color: 'red' as const,
  },
  {
    id: 9,
    image: neonOpen,
    title: 'Quote Signs',
    description: 'Inspirational messages that glow',
    color: 'green' as const,
  },
];

const ShowcasePage = () => {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial-mixed opacity-50" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">
              <span className="text-gradient-neon">{t('showcase.title')}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('showcase.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {showcaseItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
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
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ShowcasePage;
