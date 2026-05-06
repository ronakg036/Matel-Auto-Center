import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { shopData } from '../data';

export const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id='services' className='page-section py-20 bg-dark'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='What We Offer'
          subtitle='Simple shop services for customers who want the right part without the guesswork'
        />

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {shopData.services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className='glass-panel rounded-3xl p-8 border border-white/8 transition-all duration-300'
            >
              <motion.div
                  className='mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl ring-1 ring-white/10'
                  whileHover={{ rotate: 8, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 200 }}
              >
                {service.icon}
              </motion.div>
                <h3 className='text-xl font-bold text-white mb-3'>{service.name}</h3>
                <p className='text-slate-300 leading-relaxed'>{service.description}</p>
              <motion.div
                  className='mt-5 inline-flex items-center gap-2 text-primary font-semibold cursor-pointer'
                whileHover={{ x: 5 }}
              >
                Ask in Shop →
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
