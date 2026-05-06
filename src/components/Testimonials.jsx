import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { shopData } from '../data';

export const Testimonials = () => {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id='testimonials' className='py-20 bg-dark-light'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='What Our Customers Say'
          subtitle='Real feedback from our satisfied customers'
        />

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {shopData.testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className='bg-dark rounded-lg p-8 border border-primary/10 hover:border-primary/50 transition-all duration-300'
            >
              {/* Stars */}
              <div className='flex gap-1 mb-4'>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className='text-yellow-400 text-xl'>
                    {i < Math.floor(testimonial.rating) ? '★' : '☆'}
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className='text-gray-300 mb-6 italic'>"{testimonial.text}"</p>

              {/* Author */}
              <div className='flex items-center gap-4'>
                <div className='text-4xl'>{testimonial.image}</div>
                <div>
                  <p className='text-white font-semibold'>{testimonial.name}</p>
                  <p className='text-primary text-sm'>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
