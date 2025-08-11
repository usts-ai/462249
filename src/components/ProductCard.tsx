import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Image container */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* New badge */}
        {product.isNew && (
          <div className="absolute top-3 left-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            NOUVEAU
          </div>
        )}
        
        {/* Discount badge */}
        {product.discount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            -{product.discount}%
          </div>
        )}
        
        {/* Quick actions */}
        <div className="absolute -bottom-10 left-0 right-0 flex justify-center space-x-2 opacity-0 group-hover:opacity-100 group-hover:bottom-4 transition-all duration-300">
          <motion.button
            className="bg-white text-gray-800 p-3 rounded-full shadow-md hover:bg-gray-100"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiShoppingCart size={18} />
          </motion.button>
          <motion.button
            className="bg-white text-gray-800 p-3 rounded-full shadow-md hover:bg-gray-100"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiHeart size={18} />
          </motion.button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="mb-1 flex items-center">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i} 
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400' 
                    : i < product.rating 
                      ? 'text-yellow-400' 
                      : 'text-gray-300'
                }`}
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
        </div>
        
        <h3 className="font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center">
          <div>
            {product.discount ? (
              <div className="flex items-center">
                <span className="font-bold text-gray-900 mr-2">
                  {(product.price - (product.price * product.discount) / 100).toFixed(2)} €
                </span>
                <span className="text-sm text-gray-500 line-through">{product.price.toFixed(2)} €</span>
              </div>
            ) : (
              <span className="font-bold text-gray-900">{product.price.toFixed(2)} €</span>
            )}
          </div>
          
          <div className="flex space-x-1">
            {product.colors && product.colors.map((color, index) => (
              <div 
                key={index} 
                className="w-4 h-4 rounded-full border border-gray-300" 
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
