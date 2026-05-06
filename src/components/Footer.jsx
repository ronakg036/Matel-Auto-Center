import { motion } from 'framer-motion';
import { shopData } from '../data';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'Products', href: '#products' },
      { name: 'Services', href: '#services' },
      { name: 'Contact', href: '#contact' },
    ],
    'Shop Info': [
      { name: shopData.shop.phone, href: `tel:${shopData.shop.phone}` },
      { name: 'Visit Shop', href: '#contact' },
      { name: 'Business Hours', href: '#contact' },
    ],
  };

  return (
    <footer className='bg-dark-light/70 border-t border-white/10'>
      {/* Main Footer */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'
        >
          {/* Brand Info */}
          <div className='glass-panel rounded-3xl p-6'>
            <h3 className='text-2xl font-bold text-white mb-4'>⚙️ MATEL</h3>
            <p className='text-slate-300 text-sm leading-relaxed'>
              {shopData.shop.description}
            </p>
            <div className='mt-4 flex gap-3'>
              {['f', 'i', 't', 'l'].map((icon, index) => (
                <motion.a
                  key={index}
                  href='#'
                  whileHover={{ scale: 1.2 }}
                  className='w-10 h-10 rounded-full flex items-center justify-center text-primary bg-white/5 border border-white/8 hover:bg-primary hover:text-white transition-all'
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className='glass-panel rounded-3xl p-6'>
              <h4 className='text-white font-semibold mb-4'>{section}</h4>
              <ul className='space-y-2'>
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className='text-slate-300 hover:text-primary transition-colors text-sm'
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className='border-t border-white/10 bg-dark/90'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className='flex flex-col md:flex-row justify-between items-center gap-4'
          >
            <p className='text-slate-400 text-sm'>
              © {currentYear} {shopData.shop.name}. All rights reserved.
            </p>
            <div className='flex gap-6'>
              <a href='#' className='text-slate-400 hover:text-primary text-sm transition-colors'>
                Privacy Policy
              </a>
              <a href='#' className='text-slate-400 hover:text-primary text-sm transition-colors'>
                Terms of Service
              </a>
              <a href='#' className='text-slate-400 hover:text-primary text-sm transition-colors'>
                Cookies
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
