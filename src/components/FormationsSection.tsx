import React from 'react';
import { motion } from 'framer-motion';
import { formations } from '../data/mockData';

const FormationsSection: React.FC = () => {
  return (
    <section id="formations" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-[0.03]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E6E6FA] text-[#333] text-sm font-semibold mb-4">
              E-learning
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#333]">
              Formations{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#98FF98] to-[#ADD8E6]">
                en ligne
              </span>
            </h2>
            <p className="text-[#666] text-lg mt-3 max-w-xl">
              Développez vos compétences avec des cours certifiants animés par nos experts.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {formations.map((formation, i) => (
            <motion.article
              key={formation.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-[#F5F5F5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={formation.image}
                  alt={formation.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold text-[#333]">
                  {formation.level}
                </div>
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#333]/70 backdrop-blur-sm text-xs font-medium text-white">
                  {formation.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#333] mb-2 group-hover:text-[#007BFF] transition-colors">
                  {formation.title}
                </h3>
                <p className="text-sm text-[#666] mb-4">
                  Par {formation.instructor}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-4 h-4 text-[#ADD8E6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                  <span className="text-sm text-[#666]">
                    {formation.students.toLocaleString('fr-FR')} étudiants
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#E6E6FA]">
                  <span className="text-2xl font-bold text-[#333]">
                    {formation.price.toFixed(0)} €
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] text-[#333]"
                  >
                    S&apos;inscrire
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FormationsSection;
