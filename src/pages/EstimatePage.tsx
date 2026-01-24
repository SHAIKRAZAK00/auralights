import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageCircle, Loader2, Sparkles, Check } from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface FormData {
  name: string;
  phone: string;
  neonText: string;
  color: string;
  length: string;
  breadth: string;
}

const COST_PER_SQM = 500;
const ADMIN_PHONE = '917337233885';

const neonColors = [
  { id: 'green', hsl: '120 100% 62%', hex: '#39FF14' },
  { id: 'orange', hsl: '28 100% 50%', hex: '#FF6B00' },
  { id: 'red', hsl: '344 100% 60%', hex: '#FF3366' },
  { id: 'blue', hsl: '200 100% 60%', hex: '#33BFFF' },
  { id: 'pink', hsl: '320 100% 60%', hex: '#FF33CC' },
  { id: 'yellow', hsl: '50 100% 50%', hex: '#FFD700' },
  { id: 'white', hsl: '0 0% 100%', hex: '#FFFFFF' },
];

const EstimatePage = () => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    neonText: '',
    color: 'green',
    length: '',
    breadth: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const selectedColor = neonColors.find((c) => c.id === formData.color) || neonColors[0];

  // Calculate cost
  const calculation = useMemo(() => {
    const length = parseFloat(formData.length) || 0;
    const breadth = parseFloat(formData.breadth) || 0;
    const area = length * breadth;
    const cost = area * COST_PER_SQM;
    return { length, breadth, area, cost };
  }, [formData.length, formData.breadth]);

  // Generate neon preview (simulated since we need Cloud for AI)
  const generatePreview = async () => {
    if (!formData.neonText.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    // Use a placeholder neon-style image
    setPreviewUrl(`https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop`);
    setIsGenerating(false);
  };

  // Regenerate when text or color changes
  useEffect(() => {
    if (formData.neonText.trim()) {
      const debounce = setTimeout(() => {
        generatePreview();
      }, 1000);
      return () => clearTimeout(debounce);
    }
  }, [formData.neonText, formData.color, i18n.language]);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = t('estimate.validation.nameRequired');
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('estimate.validation.phoneRequired');
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = t('estimate.validation.phoneInvalid');
    }
    if (!formData.neonText.trim()) {
      newErrors.neonText = t('estimate.validation.textRequired');
    }
    if (!formData.length) {
      newErrors.length = t('estimate.validation.lengthRequired');
    }
    if (!formData.breadth) {
      newErrors.breadth = t('estimate.validation.breadthRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsAppRequest = () => {
    if (!validateForm()) {
      toast.error('Please fill all required fields');
      return;
    }

    const colorName = t(`estimate.colors.${formData.color}`);
    
    // Admin message
    const adminMessage = encodeURIComponent(
      `New Neon Light Estimate Request\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Neon Text: ${formData.neonText}\n` +
      `Color: ${colorName}\n` +
      `Length: ${formData.length} m\n` +
      `Breadth: ${formData.breadth} m\n` +
      `Area: ${calculation.area.toFixed(2)} sq.m\n` +
      `Estimated Cost: ₹${calculation.cost.toLocaleString('en-IN')}`
    );

    // Open admin WhatsApp
    window.open(`https://wa.me/${ADMIN_PHONE}?text=${adminMessage}`, '_blank');

    toast.success('Estimate request sent! Check WhatsApp.');
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial-mixed opacity-50" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-4">
              <span className="text-gradient-neon">{t('estimate.title')}</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('estimate.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="glass-card p-8 lg:p-10">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('estimate.form.name')}
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                        errors.name ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('estimate.form.phone')} *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                        errors.phone ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="9876543210"
                    />
                    {errors.phone && (
                      <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Neon Text */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {t('estimate.form.neonText')}
                    </label>
                    <input
                      type="text"
                      value={formData.neonText}
                      onChange={(e) => handleInputChange('neonText', e.target.value)}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                        errors.neonText ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="Your Text Here"
                    />
                    {errors.neonText && (
                      <p className="text-destructive text-sm mt-1">{errors.neonText}</p>
                    )}
                  </div>

                  {/* Color Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      {t('estimate.form.color')}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {neonColors.map((color) => (
                        <button
                          key={color.id}
                          onClick={() => handleInputChange('color', color.id)}
                          className={`relative w-12 h-12 rounded-full transition-transform hover:scale-110 ${
                            formData.color === color.id ? 'ring-2 ring-offset-2 ring-offset-background ring-primary' : ''
                          }`}
                          style={{
                            backgroundColor: color.hex,
                            boxShadow: formData.color === color.id 
                              ? `0 0 30px ${color.hex}, 0 0 60px ${color.hex}80` 
                              : `0 0 20px ${color.hex}80`,
                          }}
                          title={t(`estimate.colors.${color.id}`)}
                        >
                          {formData.color === color.id && (
                            <Check
                              size={20}
                              className="absolute inset-0 m-auto"
                              style={{ color: color.id === 'white' || color.id === 'yellow' ? '#000' : '#fff' }}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {t(`estimate.colors.${formData.color}`)}
                    </p>
                  </div>

                  {/* Dimensions */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {t('estimate.form.length')}
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={formData.length}
                        onChange={(e) => handleInputChange('length', e.target.value)}
                        className={`w-full px-4 py-3 bg-muted/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                          errors.length ? 'border-destructive' : 'border-border'
                        }`}
                        placeholder="1.0"
                      />
                      {errors.length && (
                        <p className="text-destructive text-sm mt-1">{errors.length}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {t('estimate.form.breadth')}
                      </label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={formData.breadth}
                        onChange={(e) => handleInputChange('breadth', e.target.value)}
                        className={`w-full px-4 py-3 bg-muted/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                          errors.breadth ? 'border-destructive' : 'border-border'
                        }`}
                        placeholder="0.5"
                      />
                      {errors.breadth && (
                        <p className="text-destructive text-sm mt-1">{errors.breadth}</p>
                      )}
                    </div>
                  </div>

                  {/* Cost Breakdown */}
                  {(calculation.length > 0 || calculation.breadth > 0) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="glass-card p-6 rounded-xl"
                    >
                      <h4 className="text-sm font-medium text-muted-foreground mb-4">
                        Cost Breakdown
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('estimate.calculation.area')}</span>
                          <span>{calculation.area.toFixed(2)} sq.m</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">{t('estimate.calculation.rate')}</span>
                          <span>₹{COST_PER_SQM}</span>
                        </div>
                        <div className="border-t border-border pt-2 mt-2">
                          <div className="flex justify-between text-lg font-semibold">
                            <span className="text-gradient-neon">{t('estimate.calculation.estimated')}</span>
                            <motion.span
                              key={calculation.cost}
                              initial={{ scale: 1.2, color: 'hsl(var(--primary))' }}
                              animate={{ scale: 1, color: 'hsl(var(--foreground))' }}
                              className="neon-text-green"
                            >
                              ₹{calculation.cost.toLocaleString('en-IN')}
                            </motion.span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <button
                    onClick={handleWhatsAppRequest}
                    className="w-full btn-neon flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    {t('estimate.requestEstimate')}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Preview Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="glass-card p-8 lg:p-10 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold">{t('estimate.preview')}</h3>
                </div>

                <div className="flex-1 flex items-center justify-center min-h-[400px] rounded-xl bg-muted/30 border border-border relative overflow-hidden">
                  {/* Neon Text Preview */}
                  {formData.neonText ? (
                    <div className="relative w-full h-full flex items-center justify-center p-8">
                      {/* Background Image */}
                      {previewUrl && (
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-30"
                          style={{ backgroundImage: `url(${previewUrl})` }}
                        />
                      )}
                      
                      {/* Neon Text Display */}
                      <motion.div
                        key={formData.neonText + formData.color}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative z-10 text-center"
                      >
                        <h2
                          className="text-3xl sm:text-4xl lg:text-5xl font-bold break-words max-w-full px-4"
                          style={{
                            color: selectedColor.hex,
                            textShadow: `
                              0 0 10px ${selectedColor.hex},
                              0 0 20px ${selectedColor.hex},
                              0 0 40px ${selectedColor.hex},
                              0 0 80px ${selectedColor.hex}
                            `,
                          }}
                        >
                          {formData.neonText}
                        </h2>
                      </motion.div>

                      {/* Loading Overlay */}
                      {isGenerating && (
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-20">
                          <div className="flex flex-col items-center gap-3">
                            <Loader2 size={32} className="animate-spin text-primary" />
                            <p className="text-sm text-muted-foreground">
                              {t('estimate.generating')}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <Sparkles size={48} className="mx-auto mb-4 opacity-30" />
                      <p>Enter your neon text to see preview</p>
                    </div>
                  )}
                </div>

                {/* Color indicator */}
                {formData.neonText && (
                  <div className="mt-6 flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        backgroundColor: selectedColor.hex,
                        boxShadow: `0 0 10px ${selectedColor.hex}`,
                      }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {t(`estimate.colors.${formData.color}`)}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default EstimatePage;
