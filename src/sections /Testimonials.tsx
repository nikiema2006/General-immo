import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Amadou K.',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    quote: 'Thanks to NestQuest, I found my dream home in no time. Their team was incredibly professional and understood exactly what I was looking for. The entire process was seamless.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima B.',
    role: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    quote: 'The best real estate experience I\'ve ever had. NestQuest made buying our family home so easy. Their attention to detail and customer service is unmatched.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Jean-Pierre O.',
    role: 'Investment Consultant',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    quote: 'As an investor, I need reliable partners. NestQuest has consistently delivered excellent properties and valuable market insights. Highly recommended for serious investors.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Mariam T.',
    role: 'Healthcare Professional',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    quote: 'From the first consultation to the final signing, NestQuest was there every step of the way. They truly care about their clients and it shows in their service.',
    rating: 5,
  },
];

export default function Testimonials() {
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
    <section className="w-full py-20 lg:py-32 bg-burkina-dark">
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
            See what our customers are{' '}
            <span className="text-burkina-primary">saying</span>
          </h2>
          <p className="text-lg text-white/70">
            More than 700 satisfied clients have trusted us with their real estate 
            journey and shared their experiences.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 lg:p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote size={32} className="text-burkina-primary/20" />
                </div>

                {/* Quote Text */}
                <p className="text-burkina-dark/80 leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-burkina-accent fill-burkina-accent"
                    />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-burkina-light"
                  />
                  <div>
                    <h4 className="font-bold text-burkina-dark">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-burkina-dark/60">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
