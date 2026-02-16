import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Buy', href: '#services' },
  { name: 'Rent', href: '#properties' },
  { name: 'Sell', href: '#services' },
  { name: 'About', href: '#advisors' },
  { name: 'Service', href: '#services' },
  { name: 'Home Loans', href: '#loans' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-xl lg:text-2xl font-bold tracking-tight">
              <span className={isScrolled ? 'text-burkina-dark' : 'text-white'}>NEST</span>
              <span className="text-burkina-primary">QUEST</span>
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-burkina-primary relative group ${
                  isScrolled ? 'text-burkina-dark' : 'text-white/90'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-burkina-primary transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="ghost"
              className={`text-sm font-medium ${
                isScrolled ? 'text-burkina-dark hover:text-burkina-primary' : 'text-white hover:text-white/80'
              }`}
            >
              Log In
            </Button>
            <Button
              className="bg-burkina-primary hover:bg-burkina-primary/90 text-white text-sm font-medium px-6 rounded-lg transition-all duration-200 hover:brightness-110 hover:scale-[1.02]"
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-burkina-dark' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t shadow-lg"
          >
            <nav className="flex flex-col px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-burkina-dark hover:text-burkina-primary py-2 px-4 rounded-lg hover:bg-burkina-light transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t flex flex-col space-y-2">
                <Button
                  variant="outline"
                  className="w-full border-burkina-primary text-burkina-primary hover:bg-burkina-primary hover:text-white"
                >
                  Log In
                </Button>
                <Button className="w-full bg-burkina-primary hover:bg-burkina-primary/90 text-white">
                  Sign Up
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
