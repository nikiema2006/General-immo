import { motion } from 'framer-motion';
import { Star, TrendingUp, Wallet, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Star,
    title: 'Top-rated loan officers help',
    description: 'Our experienced loan officers provide personalized guidance throughout your home buying journey, ensuring you make informed decisions.',
    color: 'bg-burkina-primary',
  },
  {
    icon: TrendingUp,
    title: 'Competitive rates',
    description: 'Access some of the most competitive interest rates in the market, helping you save money over the life of your loan.',
    color: 'bg-burkina-secondary',
  },
  {
    icon: Wallet,
    title: 'Low down payment options',
    description: 'Flexible down payment options make homeownership more accessible, with programs requiring as little as 5% down.',
    color: 'bg-burkina-accent',
  },
];

export default function HomeLoans() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
    },
  };

  return (
    <section id="loans" className="w-full py-20 lg:py-32 bg-burkina-dark">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why NestQuest{' '}
            <span className="text-burkina-primary">Home Loans?</span>
          </h2>
          <p className="text-lg text-white/70">
            Getting a home is a journey. Our loan officers are here to help you 
            stay on budget and on schedule.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 h-full hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className="text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-burkina-primary hover:text-burkina-accent transition-colors font-medium text-lg group"
          >
            See all loans offering
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
