import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Import generated images
import neonLove from '@/assets/neon-love.jpg';
import neonOpen from '@/assets/neon-open.jpg';
import neonDream from '@/assets/neon-dream.jpg';
import neonCocktail from '@/assets/neon-cocktail.jpg';
import neonWelcome from '@/assets/neon-welcome.jpg';
import neonMusic from '@/assets/neon-music.jpg';

const recentWorks = [
  {
    id: 1,
    image: neonLove,
    title: 'Wedding Venue - Hyderabad',
    category: 'Event',
  },
  {
    id: 2,
    image: neonOpen,
    title: 'Cafe Dreamz - Bangalore',
    category: 'Commercial',
  },
  {
    id: 3,
    image: neonDream,
    title: 'Home Studio - Chennai',
    category: 'Residential',
  },
  {
    id: 4,
    image: neonCocktail,
    title: 'Rooftop Bar - Mumbai',
    category: 'Commercial',
  },
  {
    id: 5,
    image: neonWelcome,
    title: 'Birthday Celebration - Delhi',
    category: 'Event',
  },
  {
    id: 6,
    image: neonMusic,
    title: 'Gaming Lounge - Pune',
    category: 'Commercial',
  },
];

const RecentWorksPage = () => {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<typeof recentWorks[0] | null>(null);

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
              <span className="text-gradient-neon">{t('recentWorks.title')}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('recentWorks.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {recentWorks.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                className="break-inside-avoid"
              >
                <div
                  onClick={() => setSelectedImage(work)}
                  className="glass-card-hover cursor-pointer group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      style={{ 
                        height: index % 3 === 0 ? '400px' : index % 3 === 1 ? '300px' : '350px' 
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        {work.category}
                      </span>
                      <h3 className="text-lg font-semibold mt-1">{work.title}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-xl p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-6 right-6 p-3 glass-card rounded-full hover:bg-muted transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </motion.button>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-w-5xl max-h-[80vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-contain rounded-2xl neon-border-green"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent rounded-b-2xl">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl font-semibold mt-1">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
};

export default RecentWorksPage;
