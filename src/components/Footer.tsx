import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'À propos',
      links: [
        { name: 'Notre équipe', href: '#' },
        { name: 'Comment ça marche', href: '#' },
        { name: 'Devenir partenaire', href: '#' },
        { name: 'Responsabilité sociale', href: '#' },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { name: 'Guide d\'utilisation', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'FAQ', href: '#' },
        { name: 'Assistance', href: '#' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { name: 'Conditions d\'utilisation', href: '#' },
        { name: 'Politique de confidentialité', href: '#' },
        { name: 'Cookies', href: '#' },
        { name: 'Mentions légales', href: '#' },
      ],
    },
    {
      title: 'Suivez-nous',
      links: [
        { name: 'Facebook', href: '#', icon: 'facebook' },
        { name: 'Twitter', href: '#', icon: 'twitter' },
        { name: 'Instagram', href: '#', icon: 'instagram' },
        { name: 'LinkedIn', href: '#', icon: 'linkedin' },
      ],
    },
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const socialIcons = {
    facebook: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" />
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.054 10.054 0 01-3.127 1.184 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
      </svg>
    ),
    instagram: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913a5.885 5.885 0 001.384 2.126A5.868 5.868 0 004.14 23.37c.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558a5.898 5.898 0 002.126-1.384 5.86 5.86 0 001.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913a5.89 5.89 0 00-1.384-2.126A5.847 5.847 0 0019.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.81 3.81 0 01-.899 1.382 3.744 3.744 0 01-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421a3.716 3.716 0 01-1.379-.899 3.644 3.644 0 01-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 01-2.88 0 1.44 1.44 0 012.88 0z"/>
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  };

  return (
    <motion.footer 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
      className="bg-gradient-to-r from-blue-900 to-blue-800 text-white pt-16 pb-8"
      id="contact"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-teal-200">
              EquipLoc
            </h2>
            <p className="text-blue-100 mb-6 max-w-md">
              Nous connectons les propriétaires d'équipements et de matériel avec ceux qui en ont besoin.
              Notre plateforme facilite la location sécurisée et efficace de matériel professionnel.
            </p>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-blue-200">
                Abonnez-vous à notre newsletter
              </h3>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email"
                  placeholder="Votre email"
                  className="py-3 px-4 rounded-lg bg-blue-800 text-white border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-grow"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="py-3 px-6 bg-gradient-to-r from-blue-600 to-teal-400 text-white font-medium rounded-lg"
                >
                  S'abonner
                </motion.button>
              </div>
            </div>
          </motion.div>

          {footerSections.map((section, idx) => (
            <motion.div 
              variants={itemVariants}
              key={idx}
              className="flex flex-col space-y-3"
            >
              <h3 className="text-lg font-semibold mb-2 text-blue-200">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <motion.a
                      href={link.href}
                      className="text-blue-100 hover:text-white flex items-center gap-2 group"
                      whileHover={{ x: 5 }}
                    >
                      {link.icon && (
                        <span className="text-blue-300 group-hover:text-teal-300 transition-colors">
                          {socialIcons[link.icon as keyof typeof socialIcons]}
                        </span>
                      )}
                      <span>{link.name}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="border-t border-blue-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-blue-300 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} EquipLoc. Tous droits réservés.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-blue-300 hover:text-white text-sm">
              Conditions générales
            </a>
            <span className="text-blue-600">•</span>
            <a href="#" className="text-blue-300 hover:text-white text-sm">
              Politique de confidentialité
            </a>
            <span className="text-blue-600">•</span>
            <a href="#" className="text-blue-300 hover:text-white text-sm">
              Cookies
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
