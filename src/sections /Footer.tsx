import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  service: [
    { name: 'Saving Plans', href: '#' },
    { name: 'Join Accounts', href: '#' },
    { name: 'Investment', href: '#' },
    { name: 'Mortgage', href: '#' },
  ],
  help: [
    { name: 'Customer Help', href: '#' },
    { name: 'Community', href: '#' },
    { name: 'FAQs', href: '#' },
    { name: 'Support', href: '#' },
  ],
  about: [
    { name: 'Contact Us', href: '#contact' },
    { name: 'Career', href: '#' },
    { name: 'Our Story', href: '#' },
    { name: 'Press', href: '#' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-burkina-footer relative overflow-hidden">
      {/* Main Footer Content */}
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <a href="#" className="inline-block mb-6">
                <span className="text-2xl font-bold">
                  <span className="text-white">NEST</span>
                  <span className="text-burkina-primary">QUEST</span>
                </span>
              </a>
              
              <p className="text-white/60 mb-6 max-w-sm">
                Your trusted partner in finding the perfect property. We make 
                real estate simple, transparent, and accessible for everyone.
              </p>

              {/* Email */}
              <a
                href="mailto:nestquest.Realestate7@com"
                className="inline-flex items-center gap-2 text-burkina-primary hover:text-burkina-accent transition-colors mb-6"
              >
                <Mail size={18} />
                <span>nestquest.Realestate7@com</span>
              </a>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-burkina-primary hover:text-white transition-all duration-300"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Service Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4">Service</h4>
            <ul className="space-y-3">
              {footerLinks.service.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-burkina-primary transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Help Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Help</h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-burkina-primary transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* About Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-4">About</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-burkina-primary transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} NestQuest. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/40 hover:text-white/60 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 transition-colors text-sm">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Big Background Text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <div className="text-[15vw] font-bold text-white/[0.03] leading-none text-center translate-y-1/3">
          NESTQUEST
        </div>
      </div>
    </footer>
  );
}
