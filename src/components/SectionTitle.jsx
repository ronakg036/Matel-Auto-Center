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
      <div className={`mb-4 ${align === 'center' ? 'flex justify-center' : ''}`}>
        <span className='inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary/90'>
          MATEL AUTO CENTER
        </span>
      </div>
      <h2 className='section-accent text-4xl md:text-5xl font-bold text-white mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent'>
        {title}
      </h2>
      {subtitle && (
        <p className='text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed'>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
