import { motion } from 'framer-motion';
import { Building2, Landmark, Home, Castle } from 'lucide-react';

const partners = [
  { name: 'Immo Burkina', icon: Building2 },
  { name: 'Faso Habitat', icon: Home },
  { name: 'Ouaga Premium', icon: Landmark },
  { name: 'Sahel Properties', icon: Castle },
];

export default function TrustedPartner() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <section className="w-full py-20 lg:py-28 bg-burkina-dark">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center max-w-4xl mx-auto space-y-8"
        >
          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
          >
            Trusted Partner in{' '}
            <span className="text-burkina-primary">Exceptional</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-white/70 leading-relaxed max-w-2xl mx-auto"
          >
            Your Trusted Ally in Property Investment: With extensive expertise and deep 
            market insights, we guide you in making informed real estate decisions that 
            perfectly align with your investment goals.
          </motion.p>

          {/* Partner Logos */}
          <motion.div
            variants={itemVariants}
            className="pt-8"
          >
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
              {partners.map((partner, index) => {
                const Icon = partner.icon;
                return (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, opacity: 1 }}
                    className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                  >
                    <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <Icon size={32} className="text-white/70" />
                    </div>
                    <span className="text-sm text-white/50 font-medium">{partner.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            variants={itemVariants}
            className="pt-8"
          >
            <div className="w-24 h-1 bg-gradient-to-r from-burkina-primary to-burkina-accent rounded-full mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
