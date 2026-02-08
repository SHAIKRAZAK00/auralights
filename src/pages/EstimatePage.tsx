import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageCircle, Loader2, Sparkles, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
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
  { id: 'green', name: 'Neon Green', hsl: '120 100% 62%', hex: '#39FF14' },
  { id: 'orange', name: 'Neon Orange', hsl: '28 100% 50%', hex: '#FF6B00' },
  { id: 'red', name: 'Neon Red', hsl: '344 100% 60%', hex: '#FF3366' },
  { id: 'blue', name: 'Neon Blue', hsl: '200 100% 60%', hex: '#33BFFF' },
  { id: 'pink', name: 'Neon Pink', hsl: '320 100% 60%', hex: '#FF33CC' },
  { id: 'yellow', name: 'Neon Yellow', hsl: '50 100% 50%', hex: '#FFD700' },
  { id: 'purple', name: 'Neon Purple', hsl: '280 100% 60%', hex: '#9933FF' },
  { id: 'cyan', name: 'Neon Cyan', hsl: '180 100% 50%', hex: '#00FFFF' },
  { id: 'white', name: 'Warm White', hsl: '40 100% 95%', hex: '#FFF8E7' },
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
  const [generationError, setGenerationError] = useState<string | null>(null);

  const selectedColor = neonColors.find((c) => c.id === formData.color) || neonColors[0];

  // Calculate cost
  const calculation = useMemo(() => {
    const length = parseFloat(formData.length) || 0;
    const breadth = parseFloat(formData.breadth) || 0;
    const area = length * breadth;
    const cost = area * COST_PER_SQM;
    return { length, breadth, area, cost };
  }, [formData.length, formData.breadth]);

  // Generate neon preview using AI
  const generatePreview = useCallback(async () => {
    if (!formData.neonText.trim()) return;
    
    setIsGenerating(true);
    setGenerationError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-neon-image', {
        body: { 
          neonText: formData.neonText, 
          color: selectedColor.name 
        }
      });

      if (error) {
        console.error('Generation error:', error);
        setGenerationError('Failed to generate preview');
        toast.error('Failed to generate neon preview');
        return;
      }

      if (data?.imageUrl) {
        setPreviewUrl(data.imageUrl);
      } else if (data?.error) {
        setGenerationError(data.error);
        toast.error(data.error);
      }
    } catch (err) {
      console.error('Error calling generate function:', err);
      setGenerationError('Network error');
      toast.error('Failed to connect to image service');
    } finally {
      setIsGenerating(false);
    }
  }, [formData.neonText, selectedColor.name]);

  // Regenerate when text or color changes
  useEffect(() => {
    if (formData.neonText.trim() && formData.neonText.length >= 2) {
      const debounce = setTimeout(() => {
        generatePreview();
      }, 1500);
      return () => clearTimeout(debounce);
    }
  }, [formData.neonText, formData.color, generatePreview]);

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
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Sparkles size={20} className="text-primary" />
                    <h3 className="text-lg font-semibold">{t('estimate.preview')}</h3>
                  </div>
                  {formData.neonText && !isGenerating && (
                    <button
                      onClick={generatePreview}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <RefreshCw size={16} />
                      Regenerate
                    </button>
                  )}
                </div>

                <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] rounded-xl bg-black border border-border relative overflow-hidden">
                  {/* AI Generated Neon Preview */}
                  {formData.neonText ? (
                    <div className="relative w-full h-full flex flex-col">
                      {/* AI Generated Image */}
                      {previewUrl && !isGenerating && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex-1 flex items-center justify-center p-4"
                        >
                          <img
                            src={previewUrl}
                            alt={`Neon sign: ${formData.neonText}`}
                            className="max-w-full max-h-[350px] object-contain rounded-lg shadow-2xl"
                            style={{
                              boxShadow: `0 0 40px ${selectedColor.hex}40, 0 0 80px ${selectedColor.hex}20`
                            }}
                          />
                        </motion.div>
                      )}
                      
                      {/* Fallback Neon Text Display (while no image) */}
                      {!previewUrl && !isGenerating && (
                        <div className="flex-1 flex items-center justify-center p-8">
                          <motion.h2
                            key={formData.neonText + formData.color}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-3xl sm:text-4xl lg:text-5xl font-bold break-words max-w-full px-4 text-center"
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
                          </motion.h2>
                        </div>
                      )}

                      {/* Loading Overlay */}
                      {isGenerating && (
                        <div className="absolute inset-0 bg-black flex items-center justify-center z-20">
                          <div className="flex flex-col items-center gap-4">
                            <div className="relative">
                              <Loader2 size={40} className="animate-spin text-primary" />
                              <div 
                                className="absolute inset-0 blur-xl opacity-50"
                                style={{ backgroundColor: selectedColor.hex }}
                              />
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {t('estimate.generating')}
                            </p>
                            <p className="text-xs text-muted-foreground/60">
                              Creating your neon masterpiece...
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Error State */}
                      {generationError && !isGenerating && (
                        <div className="absolute bottom-4 left-4 right-4 glass-card p-3 rounded-lg text-center">
                          <p className="text-sm text-destructive">{generationError}</p>
                          <button
                            onClick={generatePreview}
                            className="text-xs text-primary hover:underline mt-1"
                          >
                            Try again
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground p-8">
                      <Sparkles size={48} className="mx-auto mb-4 opacity-30" />
                      <p>Enter your neon text to see AI-generated preview</p>
                      <p className="text-xs mt-2 text-muted-foreground/60">
                        Supports English, Telugu & Hindi text
                      </p>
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
