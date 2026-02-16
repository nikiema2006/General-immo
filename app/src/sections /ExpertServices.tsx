import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Home, Building, Store, Warehouse, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const filters = [
  { name: 'Commercial', icon: Building },
  { name: 'Property', icon: Home },
  { name: 'House', icon: Warehouse },
  { name: 'Store', icon: Store },
  { name: 'Apartments', icon: Building2 },
];

const services = [
  {
    id: 1,
    title: 'Buy a home',
    description: 'Find your perfect home from our extensive collection of premium properties. Our experts guide you through every step of the buying process.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    category: 'House',
    size: 'large',
  },
  {
    id: 2,
    title: 'Selling a home',
    description: 'Get the best value for your property with our strategic marketing and extensive network of potential buyers.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    category: 'Property',
    size: 'medium',
  },
  {
    id: 3,
    title: 'Rent a home',
    description: 'Discover rental properties that match your lifestyle and budget.',
    image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
    category: 'Apartments',
    size: 'list',
  },
  {
    id: 4,
    title: 'Commercial Spaces',
    description: 'Premium commercial properties for your business needs.',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    category: 'Commercial',
    size: 'wide',
  },
];

const rentalListings = [
  { title: 'Modern Apartment', location: 'Ouaga 2000', price: '350 000 FCFA/mois' },
  { title: 'Family Villa', location: 'Zone du Bois', price: '750 000 FCFA/mois' },
  { title: 'Studio Downtown', location: 'Cissin', price: '150 000 FCFA/mois' },
];

export default function ExpertServices() {
  const [activeFilter, setActiveFilter] = useState('Property');

  return (
    <section id="services" className="w-full py-20 lg:py-32 bg-burkina-light">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-burkina-dark mb-6">
            Expert Services for{' '}
            <span className="text-burkina-primary">Buyers, Sellers</span>, and Investors
          </h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.name}
                onClick={() => setActiveFilter(filter.name)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === filter.name
                    ? 'bg-burkina-primary text-white shadow-lg'
                    : 'bg-white text-burkina-dark hover:bg-burkina-primary/10 border border-burkina-dark/10'
                }`}
              >
                <Icon size={16} />
                {filter.name}
              </button>
            );
          })}
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Large Card - Buy a home */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:row-span-2"
          >
            <div className="group relative h-full min-h-[400px] lg:min-h-[600px] rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
              <img
                src={services[0].image}
                alt={services[0].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burkina-dark/90 via-burkina-dark/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <span className="inline-block px-3 py-1 bg-burkina-primary text-white text-xs font-medium rounded-full mb-4">
                  {services[0].category}
                </span>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                  {services[0].title}
                </h3>
                <p className="text-white/80 text-sm lg:text-base mb-6 line-clamp-3">
                  {services[0].description}
                </p>
                <Button
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white hover:text-burkina-dark bg-transparent"
                >
                  View Details
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Medium Card - Selling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="group relative h-[280px] lg:h-[320px] rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
              <img
                src={services[1].image}
                alt={services[1].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burkina-dark/90 via-burkina-dark/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-burkina-secondary text-white text-xs font-medium rounded-full mb-3">
                  {services[1].category}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {services[1].title}
                </h3>
                <p className="text-white/70 text-sm line-clamp-2">
                  {services[1].description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* List Card - Rent */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full">
              <h3 className="text-xl font-bold text-burkina-dark mb-4">
                {services[2].title}
              </h3>
              <div className="space-y-4">
                {rentalListings.map((listing, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-burkina-light transition-colors cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-burkina-primary/10 flex items-center justify-center flex-shrink-0">
                      <Home size={20} className="text-burkina-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-burkina-dark text-sm group-hover:text-burkina-primary transition-colors">
                        {listing.title}
                      </h4>
                      <p className="text-xs text-burkina-dark/60">{listing.location}</p>
                    </div>
                    <span className="text-xs font-medium text-burkina-primary whitespace-nowrap">
                      {listing.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Wide Card - Commercial */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="group relative h-[250px] lg:h-[280px] rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
              <img
                src={services[3].image}
                alt={services[3].title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-burkina-dark/90 via-burkina-dark/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 flex items-end justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-burkina-accent text-white text-xs font-medium rounded-full mb-3">
                    {services[3].category}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                    {services[3].title}
                  </h3>
                  <p className="text-white/70 text-sm max-w-md">
                    {services[3].description}
                  </p>
                </div>
                <Button
                  className="hidden sm:flex bg-burkina-primary hover:bg-burkina-primary/90 text-white"
                >
                  Explore
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
