import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Profil Personnalisé',
      description:
        'Créez un profil détaillé avec vos photos, préférences et centres d\'intérêt pour attirer les bonnes personnes.',
      icon: '👤',
      image: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=800&q=80',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Forum de Discussion',
      description:
        'Partagez vos expériences, posez des questions et échangez avec une communauté bienveillante sur des sujets variés.',
      icon: '💬',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Messagerie Privée',
      description:
        'Communiquez en toute sécurité avec vos matches via notre système de messagerie privée et sécurisée.',
      icon: '✉️',
      image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&q=80',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-32 bg-white relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Fonctionnalités
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour créer des connexions
            authentiques et durables
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden h-full transform transition-all duration-300 hover:shadow-2xl">
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <motion.div
                    className="absolute top-4 right-4 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="mt-6 text-pink-600 font-semibold flex items-center group-hover:text-rose-600 transition-colors"
                  >
                    En savoir plus
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
