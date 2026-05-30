import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/mockData';

const ProductsSection: React.FC = () => {
  return (
    <section id="boutique" className="py-20 md:py-28 bg-gradient-to-b from-[#E6E6FA]/30 to-[#F5F5F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#333] text-sm font-semibold mb-4 shadow-sm">
            Boutique bien-être
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#333]">
            Produits{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]">
              naturels
            </span>{' '}
            sélectionnés
          </h2>
          <p className="text-[#666] text-lg mt-3 max-w-2xl mx-auto">
            Des articles bio, éthiques et approuvés par nos experts en santé holistique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden bg-[#F5F5F5]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#98FF98] text-[#333] text-xs font-bold">
                    {product.badge}
                  </span>
                )}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-[#333]/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-[#333]">
                    Voir le produit
                  </span>
                </motion.div>
              </div>
              <div className="p-5">
                <span className="text-xs font-medium text-[#ADD8E6] uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="text-base font-bold text-[#333] mt-1 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#333]">
                    {product.price.toFixed(2).replace('.', ',')} €
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] flex items-center justify-center text-[#333]"
                    aria-label="Ajouter au panier"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 15px 30px rgba(152,255,152,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-[#333] shadow-lg"
          >
            Découvrir toute la boutique
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
