import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { shopData } from '../data';

export const Categories = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id='categories' className='page-section py-20 bg-dark-light/70'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='Our Categories'
          subtitle='Explore our wide range of premium auto parts and accessories'
        />

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {shopData.categories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className='group glass-panel rounded-3xl p-8 border border-white/8 transition-all duration-300 cursor-pointer'
            >
                <div className='mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-4xl ring-1 ring-white/10'>
                  {category.icon}
                </div>
                <h3 className='text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors'>
                {category.name}
              </h3>
                <p className='text-slate-300 leading-relaxed'>{category.description}</p>

                <div className='mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity'>
                <span>Explore</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
