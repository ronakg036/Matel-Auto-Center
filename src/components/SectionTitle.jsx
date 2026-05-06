import { motion } from 'framer-motion';

export const SectionTitle = ({ title, subtitle, align = 'center' }) => {
  const alignClass = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={alignClass[align]}
    >
      <h2 className='text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
        {title}
      </h2>
      {subtitle && (
        <p className='text-gray-300 text-lg md:text-xl max-w-2xl mx-auto'>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
