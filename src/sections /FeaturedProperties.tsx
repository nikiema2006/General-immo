import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, MapPin } from 'lucide-react';

const properties = [
  {
    id: 1,
    title: 'Efficient Wardrobe Arrangements',
    description: 'Spacious master bedroom with custom built-in wardrobes and elegant finishes.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    rating: 4.9,
    location: 'Ouaga 2000',
    price: '450 000 000 FCFA',
  },
  {
    id: 2,
    title: 'Modern Kitchen Design',
    description: 'State-of-the-art kitchen with premium appliances and quartz countertops.',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
    rating: 4.8,
    location: 'Zone du Bois',
    price: '320 000 000 FCFA',
  },
  {
    id: 3,
    title: 'Luxury Living Room',
    description: 'Elegant living space with high ceilings and panoramic city views.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    rating: 4.9,
    location: 'Koulouba',
    price: '580 000 000 FCFA',
  },
  {
    id: 4,
    title: 'Private Garden Villa',
    description: 'Beautiful villa with landscaped garden and private swimming pool.',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
    rating: 5.0,
    location: 'Patte d\'Oie',
    price: '750 000 000 FCFA',
  },
  {
    id: 5,
    title: 'Contemporary Apartment',
    description: 'Modern apartment in the heart of the city with all amenities.',
    image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
    rating: 4.7,
    location: 'Cissin',
    price: '180 000 000 FCFA',
  },
  {
    id: 6,
    title: 'Penthouse Suite',
    description: 'Exclusive penthouse with rooftop terrace and stunning views.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
    rating: 4.9,
    location: 'Ouaga 2000',
    price: '920 000 000 FCFA',
  },
];

export default function FeaturedProperties() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0]?.clientWidth || 0;
      const gap = 24;
      carouselRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const newIndex = Math.max(0, currentIndex - 1);
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const maxIndex = Math.max(0, properties.length - 4);
    const newIndex = Math.min(maxIndex, currentIndex + 1);
    setCurrentIndex(newIndex);
    scrollToIndex(newIndex);
  };

  return (
    <section id="properties" className="w-full py-20 lg:py-32 bg-burkina-light">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-burkina-dark mb-4">
              Featured{' '}
              <span className="text-burkina-primary">Properties</span>
            </h2>
            <p className="text-lg text-burkina-dark/70">
              Discover the epitome of luxury living with our handpicked selection 
              of exceptional properties.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                currentIndex === 0
                  ? 'border-burkina-dark/20 text-burkina-dark/20 cursor-not-allowed'
                  : 'border-burkina-dark text-burkina-dark hover:bg-burkina-dark hover:text-white'
              }`}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= properties.length - 4}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                currentIndex >= properties.length - 4
                  ? 'border-burkina-dark/20 text-burkina-dark/20 cursor-not-allowed'
                  : 'border-burkina-dark text-burkina-dark hover:bg-burkina-dark hover:text-white'
              }`}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <motion.div
            ref={carouselRef}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="group bg-white rounded-2xl overflow-hidden border border-burkina-dark/5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
                  {/* Image */}
                  <div className="relative h-48 lg:h-56 overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star size={14} className="text-burkina-accent fill-burkina-accent" />
                      <span className="text-xs font-semibold text-burkina-dark">
                        {property.rating}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-1 text-burkina-dark/50 text-xs mb-2">
                      <MapPin size={12} />
                      <span>{property.location}</span>
                    </div>
                    <h3 className="font-bold text-burkina-dark mb-2 group-hover:text-burkina-primary transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-sm text-burkina-dark/60 line-clamp-2 mb-4">
                      {property.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-burkina-primary font-bold">
                        {property.price}
                      </span>
                      <button className="text-xs font-medium text-burkina-dark/60 hover:text-burkina-primary transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
