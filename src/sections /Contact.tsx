import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Avenue Kwame Nkrumah, Ouagadougou, Burkina Faso',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+226 25 30 00 00',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@nestquest.bf',
  },
];

const mapLocations = [
  { id: 1, name: 'Ouaga 2000', x: 60, y: 40 },
  { id: 2, name: 'Zone du Bois', x: 45, y: 55 },
  { id: 3, name: 'Koulouba', x: 35, y: 30 },
  { id: 4, name: 'Cissin', x: 70, y: 60 },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="w-full py-20 lg:py-32 bg-burkina-light">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-burkina-dark mb-4">
                Let's Get In{' '}
                <span className="text-burkina-primary">Touch</span>
              </h2>
              <p className="text-lg text-burkina-dark/70">
                Ready to find your dream home, make a smart investment, or need 
                real estate advice? We're here to help.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-burkina-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-burkina-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-burkina-dark/60">{info.label}</p>
                      <p className="font-medium text-burkina-dark">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-burkina-dark">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                    className="bg-white border-burkina-dark/10 focus:border-burkina-primary focus:ring-burkina-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-burkina-dark">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                    className="bg-white border-burkina-dark/10 focus:border-burkina-primary focus:ring-burkina-primary/20"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-burkina-dark">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="bg-white border-burkina-dark/10 focus:border-burkina-primary focus:ring-burkina-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-burkina-dark">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+226 XX XX XX XX"
                    className="bg-white border-burkina-dark/10 focus:border-burkina-primary focus:ring-burkina-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-burkina-dark">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your real estate needs..."
                  required
                  rows={5}
                  className="bg-white border-burkina-dark/10 focus:border-burkina-primary focus:ring-burkina-primary/20 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-burkina-primary hover:bg-burkina-primary/90 text-white py-6 rounded-xl font-medium transition-all duration-200 hover:brightness-110 hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Submit Form
              </Button>
            </form>
          </motion.div>

          {/* Right Column - Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-full min-h-[500px] lg:min-h-[700px] rounded-3xl overflow-hidden bg-burkina-dark shadow-xl">
              {/* Stylized Map Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-burkina-dark via-burkina-dark/95 to-burkina-primary/20">
                {/* Grid Pattern */}
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                  }}
                />
                
                {/* Decorative Circles */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-burkina-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-burkina-secondary/10 rounded-full blur-2xl" />
              </div>

              {/* Map Pins */}
              {mapLocations.map((location, index) => (
                <motion.div
                  key={location.id}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="absolute"
                  style={{ left: `${location.x}%`, top: `${location.y}%` }}
                >
                  <div className="relative group cursor-pointer">
                    {/* Pulse Animation */}
                    <div className="absolute inset-0 bg-burkina-primary rounded-full animate-ping opacity-30" />
                    
                    {/* Pin */}
                    <div className="relative w-10 h-10 bg-burkina-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Home size={18} className="text-white" />
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      <div className="bg-white px-3 py-1.5 rounded-lg shadow-lg text-sm font-medium text-burkina-dark">
                        {location.name}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Floating Property Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-6 left-6 right-6"
              >
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center gap-4">
                    <img
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=80"
                      alt="Featured property"
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-burkina-dark truncate">
                        Luxury Villa - Ouaga 2000
                      </h4>
                      <p className="text-sm text-burkina-dark/60">
                        5 beds • 4 baths • 450 m²
                      </p>
                      <p className="text-burkina-primary font-bold mt-1">
                        650 000 000 FCFA
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Map Title */}
              <div className="absolute top-6 left-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                  <p className="text-sm font-medium text-burkina-dark">
                    Our Locations in Ouagadougou
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
