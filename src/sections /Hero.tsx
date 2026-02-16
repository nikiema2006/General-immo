import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, DollarSign, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const locations = [
  'Ouaga 2000',
  'Zone du Bois',
  'Cissin',
  'Koulouba',
  'Patte d\'Oie',
  'Gounghin',
];

const propertyTypes = [
  'Maison',
  'Appartement',
  'Terrain',
  'Villa',
  'Bureau',
  'Commerce',
];

const priceRanges = [
  '0 - 50 000 000 FCFA',
  '50 000 000 - 100 000 000 FCFA',
  '100 000 000 - 200 000 000 FCFA',
  '200 000 000+ FCFA',
];

const tags = ['ARCHITECTURE', 'HOUSE', 'COMMERCIAL'];

export default function Hero() {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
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
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')`,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-burkina-dark/95 via-burkina-dark/70 to-burkina-dark/40" />

      {/* Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6 lg:space-y-8"
            >
              {/* Badge */}
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm">
                  <Home size={16} className="text-burkina-primary" />
                  Welcome to a world where luxury meets lifestyle
                </span>
              </motion.div>

              {/* Title */}
              <motion.div variants={itemVariants} className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                  We Build{' '}
                  <span className="text-burkina-primary italic font-serif">Community</span>
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-lg lg:text-xl text-white/80 max-w-xl"
              >
                Our handpicked properties offer more than just a place to live. 
                Discover homes that inspire and elevate your everyday life.
              </motion.p>

              {/* Search Bar */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-xl p-4 lg:p-6 mt-8"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Location Dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-burkina-dark mb-2">
                      Location
                    </label>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === 'location' ? null : 'location')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-burkina-light rounded-lg text-left hover:bg-burkina-light/80 transition-colors"
                    >
                      <span className="flex items-center gap-2 text-burkina-dark">
                        <MapPin size={18} className="text-burkina-primary" />
                        {selectedLocation || 'Select Location'}
                      </span>
                      <ChevronDown size={16} className="text-burkina-dark/50" />
                    </button>
                    {openDropdown === 'location' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border z-50 max-h-48 overflow-auto"
                      >
                        {locations.map((loc) => (
                          <button
                            key={loc}
                            onClick={() => {
                              setSelectedLocation(loc);
                              setOpenDropdown(null);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-burkina-light transition-colors text-burkina-dark"
                          >
                            {loc}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Property Type Dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-burkina-dark mb-2">
                      Property Type
                    </label>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === 'type' ? null : 'type')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-burkina-light rounded-lg text-left hover:bg-burkina-light/80 transition-colors"
                    >
                      <span className="flex items-center gap-2 text-burkina-dark">
                        <Home size={18} className="text-burkina-primary" />
                        {selectedType || 'Select Type'}
                      </span>
                      <ChevronDown size={16} className="text-burkina-dark/50" />
                    </button>
                    {openDropdown === 'type' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border z-50 max-h-48 overflow-auto"
                      >
                        {propertyTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => {
                              setSelectedType(type);
                              setOpenDropdown(null);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-burkina-light transition-colors text-burkina-dark"
                          >
                            {type}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Price Range Dropdown */}
                  <div className="relative">
                    <label className="block text-xs font-medium text-burkina-dark mb-2">
                      Price Range
                    </label>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                      className="w-full flex items-center justify-between px-4 py-3 bg-burkina-light rounded-lg text-left hover:bg-burkina-light/80 transition-colors"
                    >
                      <span className="flex items-center gap-2 text-burkina-dark">
                        <DollarSign size={18} className="text-burkina-primary" />
                        {selectedPrice || 'Select Price'}
                      </span>
                      <ChevronDown size={16} className="text-burkina-dark/50" />
                    </button>
                    {openDropdown === 'price' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border z-50 max-h-48 overflow-auto"
                      >
                        {priceRanges.map((price) => (
                          <button
                            key={price}
                            onClick={() => {
                              setSelectedPrice(price);
                              setOpenDropdown(null);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-burkina-light transition-colors text-burkina-dark"
                          >
                            {price}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>

                  {/* Search Button */}
                  <div className="flex items-end">
                    <Button
                      className="w-full bg-burkina-primary hover:bg-burkina-primary/90 text-white py-6 rounded-lg font-medium transition-all duration-200 hover:brightness-110 hover:scale-[1.02] flex items-center justify-center gap-2"
                    >
                      <Search size={20} />
                      Search
                    </Button>
                  </div>
                </div>
              </motion.div>

              {/* Tags */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-3"
              >
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full border border-white/30 text-white/80 text-xs font-medium tracking-wider hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hidden lg:flex justify-end"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 max-w-sm">
                <h3 className="text-xl font-semibold text-white mb-3">
                  Find a home that suits your budget
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  Explore our curated selection of properties tailored to your financial goals and lifestyle preferences.
                </p>
                <button className="inline-flex items-center gap-2 text-burkina-primary hover:text-burkina-accent transition-colors font-medium">
                  Explore Now
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
