import { motion } from 'framer-motion';
import { useState } from 'react';

interface NeonCardProps {
  image: string;
  title: string;
  description?: string;
  color?: 'green' | 'orange' | 'red';
  onClick?: () => void;
}

const colorClasses = {
  green: 'neon-border-green',
  orange: 'neon-border-orange',
  red: 'neon-text-red',
};

const glowStyles = {
  green: 'hsla(120, 100%, 62%, 0.3)',
  orange: 'hsla(28, 100%, 50%, 0.3)',
  red: 'hsla(344, 100%, 60%, 0.3)',
};

const NeonCard = ({ image, title, description, color = 'green', onClick }: NeonCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="glass-card-hover cursor-pointer group"
    >
      <div className="relative overflow-hidden rounded-t-2xl aspect-[4/3]">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          animate={{
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.5 }}
        />
        {/* Glow overlay on hover */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, ${glowStyles[color]} 0%, transparent 70%)`,
          }}
        />
        {/* Border glow */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 border-2 rounded-t-2xl pointer-events-none"
          style={{
            borderColor: color === 'green' ? 'hsl(var(--neon-green))' : color === 'orange' ? 'hsl(var(--neon-orange))' : 'hsl(var(--neon-red))',
            boxShadow: `0 0 20px ${glowStyles[color]}, inset 0 0 20px ${glowStyles[color]}`,
          }}
        />
      </div>
      <div className="p-6">
        <h3 className={`text-lg font-semibold mb-2 group-hover:${color === 'green' ? 'neon-text-green' : color === 'orange' ? 'neon-text-orange' : 'neon-text-red'} transition-all duration-300`}>
          {title}
        </h3>
        {description && (
          <p className="text-muted-foreground text-sm">{description}</p>
        )}
      </div>
    </motion.div>
  );
};

export default NeonCard;
