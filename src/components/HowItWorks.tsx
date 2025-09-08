import React from 'react';
import { motion } from 'framer-motion';
import { howItWorks } from '../data/equipments';

const HowItWorks: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 20
      }
    }
  };

  // Connection line animation
  const drawLineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { 
          type: "spring", 
          duration: 1.5,
          bounce: 0,
          delay: 0.2 + (i * 0.2) 
        },
        opacity: { 
          duration: 0.3,
          delay: 0.2 + (i * 0.2)
        }
      }
    })
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50" id="how-it-works">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Comment <span className="text-blue-600">ça marche</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Notre processus simple et efficace vous permet de trouver et louer le matériel
            dont vous avez besoin en quelques étapes faciles.
          </p>
        </motion.div>

        <motion.div 
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {howItWorks.map((step, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center text-center"
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Step number circle with icon */}
                <motion.div 
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 text-white flex items-center justify-center mb-6 shadow-lg text-3xl"
                  whileHover={{ 
                    rotate: [0, 10, -10, 10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {step.icon}
                </motion.div>
                
                {/* Step title */}
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {step.title}
                </h3>
                
                {/* Step description */}
                <p className="text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          {/* Connection lines (only visible on desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full transform -translate-y-1/2 z-0">
            <svg className="w-full" height="20" viewBox="0 0 1000 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* First connection line */}
              <motion.path
                d="M120 10 H290"
                stroke="#3B82F6"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="6 6"
                custom={0}
                variants={drawLineVariants}
              />
              
              {/* Second connection line */}
              <motion.path
                d="M370 10 H540"
                stroke="#3B82F6"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="6 6"
                custom={1}
                variants={drawLineVariants}
              />
              
              {/* Third connection line */}
              <motion.path
                d="M620 10 H790"
                stroke="#3B82F6"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="6 6"
                custom={2}
                variants={drawLineVariants}
              />
            </svg>
          </div>
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-gradient-to-r from-blue-600 to-teal-400 hover:from-blue-700 hover:to-teal-500 text-white font-semibold py-4 px-8 rounded-lg shadow-lg transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.5)" }}
            whileTap={{ scale: 0.98 }}
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
