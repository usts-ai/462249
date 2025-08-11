import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiYoutube, FiArrowUp } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  const socialLinks = [
    { icon: <FiFacebook size={20} />, href: '#' },
    { icon: <FiTwitter size={20} />, href: '#' },
    { icon: <FiInstagram size={20} />, href: '#' },
    { icon: <FiLinkedin size={20} />, href: '#' },
    { icon: <FiYoutube size={20} />, href: '#' }
  ];
  
  const footerLinks = [
    {
      title: 'À propos',
      links: [
        { name: 'Notre histoire', href: '#' },
        { name: 'Nos valeurs', href: '#' },
        { name: 'Équipe', href: '#' },
        { name: 'Carrières', href: '#' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'FAQ', href: '#' },
        { name: 'Livraison', href: '#' },
        { name: 'Retours', href: '#' },
        { name: 'Contact', href: '#' }
      ]
    },
    {
      title: 'Légal',
      links: [
        { name: 'Conditions d\'utilisation', href: '#' },
        { name: 'Politique de confidentialité', href: '#' },
        { name: 'Cookies', href: '#' },
        { name: 'Mentions légales', href: '#' }
      ]
    }
  ];
  
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 relative">
      {/* Back to top button */}
      <motion.button 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg"
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FiArrowUp size={20} />
      </motion.button>
      
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div>
            <motion.div 
              className="text-2xl font-bold mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              TechBoutique
            </motion.div>
            <p className="text-gray-400 mb-6">
              Votre destination privilégiée pour les dernières innovations technologiques et les produits électroniques haut de gamme.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item, index) => (
                <motion.a 
                  key={index} 
                  href={item.href}
                  className="bg-gray-800 hover:bg-red-500 text-white p-2 rounded-full transition-colors"
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Link columns */}
          {footerLinks.map((column, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.href} 
                      className="text-gray-400 hover:text-white hover:pl-2 transition-all"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        {/* Newsletter */}
        <motion.div 
          className="border-t border-gray-800 mt-12 pt-8 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h4 className="text-xl font-semibold mb-2">Restez informé</h4>
              <p className="text-gray-400">Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="px-4 py-3 w-full md:w-64 rounded-l-md focus:outline-none text-gray-900"
              />
              <motion.button 
                className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-r-md whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'inscrire
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm border-t border-gray-800 pt-8">
          <p>&copy; {new Date().getFullYear()} TechBoutique. Tous droits réservés.</p>
          <p className="mt-2">
            Conçu et développé avec passion pour offrir la meilleure expérience utilisateur.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
