import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <motion.div
              className={`text-2xl font-bold ${scrolled ? 'text-black' : 'text-white'}`}
              whileHover={{ scale: 1.05 }}
            >
              TechBoutique
            </motion.div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {['Accueil', 'Produits', 'Nouveautés', 'Promos', 'À propos'].map((item, index) => (
              <motion.div
                key={index}
                className={`relative ${scrolled ? 'text-gray-800' : 'text-white'} hover:text-red-500`}
                whileHover={{ scale: 1.1 }}
              >
                <Link to="/" className="font-medium">
                  {item}
                </Link>
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-500"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </nav>
          
          {/* Right Icons */}
          <div className="flex items-center space-x-5">
            <motion.div 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              <FiSearch size={20} />
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              <FiUser size={20} />
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer ${scrolled ? 'text-gray-800' : 'text-white'} hidden sm:block`}
            >
              <FiHeart size={20} />
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer relative ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              <FiShoppingCart size={20} />
              {cartCount > 0 && (
                <motion.div 
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  {cartCount}
                </motion.div>
              )}
            </motion.div>
            
            {/* Mobile Menu Button */}
            <motion.button
              className={`md:hidden ${scrolled ? 'text-gray-800' : 'text-white'}`}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(true)}
            >
              <FiMenu size={24} />
            </motion.button>
          </div>
        </div>
      </motion.header>
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white z-50 shadow-xl flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="text-xl font-bold">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)}>
                  <FiX size={24} />
                </button>
              </div>
              <div className="flex flex-col p-5 space-y-5">
                {['Accueil', 'Produits', 'Nouveautés', 'Promos', 'À propos'].map((item, index) => (
                  <Link 
                    to="/" 
                    key={index}
                    className="text-lg font-medium hover:text-red-500 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
                <div className="border-t pt-5 mt-5">
                  <div className="flex space-x-4">
                    <Link to="/" className="flex items-center space-x-2 text-gray-600">
                      <FiUser size={18} />
                      <span>Mon compte</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
