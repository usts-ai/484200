import React from 'react';
import { motion } from 'framer-motion';
import { professionals } from '../data/mockData';

const ProfessionalsSection: React.FC = () => {
  return (
    <section id="professionnels" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#98FF98]/30 text-[#333] text-sm font-semibold mb-4">
              Annuaire
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#333]">
              Nos professionnels{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]">
                certifiés
              </span>
            </h2>
            <p className="text-[#666] text-lg mt-3 max-w-xl">
              Des praticiens vérifiés, évalués par la communauté, prêts à vous accompagner.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start md:self-auto px-6 py-3 rounded-full font-semibold text-[#333] border-2 border-[#ADD8E6] hover:bg-[#ADD8E6]/10 transition-colors"
          >
            Voir tout l&apos;annuaire
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionals.map((pro, i) => (
            <motion.div
              key={pro.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-[#F5F5F5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={pro.image}
                  alt={pro.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#333]/60 to-transparent" />
                {pro.verified && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#98FF98] text-[#333] text-xs font-bold flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Vérifié
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#333]">{pro.name}</h3>
                <p className="text-[#ADD8E6] font-medium text-sm mb-2">{pro.specialty}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, j) => (
                        <svg
                          key={j}
                          className={`w-4 h-4 ${j < Math.floor(pro.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-[#666] ml-1">({pro.reviews})</span>
                  </div>
                  <span className="text-sm text-[#666]">{pro.location}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-[#333] opacity-0 group-hover:opacity-100 transition-opacity duration-300 sm:opacity-100"
                >
                  Prendre rendez-vous
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalsSection;
