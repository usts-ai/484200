import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#F5F5F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=600&fit=crop"
              alt="Communauté bien-être"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#333]/90 via-[#333]/70 to-[#98FF98]/40" />
          </div>

          <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 md:px-16 md:py-24 text-center md:text-left">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-1.5 rounded-full bg-[#98FF98]/30 text-white text-sm font-semibold mb-4"
              >
                Rejoignez-nous
              </motion.span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                Prêt à transformer votre{' '}
                <span className="text-[#98FF98]">bien-être</span> ?
              </h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                Inscrivez-vous gratuitement et accédez à notre réseau de professionnels,
                notre boutique bio et nos formations certifiantes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(152,255,152,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full font-semibold text-[#333] bg-gradient-to-r from-[#98FF98] to-[#ADD8E6] shadow-xl"
                >
                  Créer mon compte gratuit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full font-semibold text-white border-2 border-white/40 hover:bg-white/10 transition-colors"
                >
                  Je suis professionnel
                </motion.button>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full border border-[#98FF98]/20 hidden md:block"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full border border-[#ADD8E6]/20 hidden md:block"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
