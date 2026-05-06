import { motion } from 'framer-motion';
import { Button } from './Button';
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id='home'
      className='relative min-h-screen flex items-center justify-center overflow-hidden pt-20'
    >
      {/* Animated Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-dark via-dark-light to-dark'>
        <div className='absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse'></div>
        <div className='absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse' style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial='hidden'
        animate='visible'
        className='relative z-10 text-center px-4 max-w-4xl mx-auto pb-10'
      >
        <motion.div variants={itemVariants} className='mb-6'>
          <span className='text-4xl md:text-4xl font-bold text-white mb-6 leading-tight'>Matel Auto Center</span>
          <p className='text-primary font-semibold text-lg'>Premium Auto Parts & Accessories</p>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className='text-5xl md:text-7xl font-bold text-white mb-6 leading-tight'
        >
          Your{' '}
          <span className='bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
            Perfect Ride
          </span>{' '}
          Starts Here
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className='text-gray-300 text-xl md:text-2xl mb-8 max-w-2xl mx-auto'
        >
          Trusted 2-wheeler auto parts for local riders who want genuine products, fair prices, and practical guidance from an experienced shop.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className='flex flex-col sm:flex-row gap-4 justify-center items-center'
        >
          <Link to='/products'>
            <Button size='lg'>
              Browse Parts
            </Button>
          </Link>
          
        <HashLink smooth to="/#contact">
            <Button variant="outline">Visit Shop</Button>
        </HashLink>
        
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className='mt-16 grid grid-cols-3 gap-8 text-center'
        >
          <div>
            <p className='text-3xl md:text-4xl font-bold text-primary'>20+</p>
            <p className='text-gray-400'>Years Experience</p>
          </div>
          <div>
            <p className='text-3xl md:text-4xl font-bold text-secondary'>50+</p>
            <p className='text-gray-400'>Bike Brands</p>
          </div>
          <div>
            <p className='text-3xl md:text-4xl font-bold text-primary'>Local</p>
            <p className='text-gray-400'>Shop Support</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className='absolute bottom-0 left-1/2 transform -translate-x-1/2'
      >
        <p className='text-gray-400 text-sm mb-2'>Scroll to explore</p>
        <div className='text-primary text-2xl'>↓</div>
      </motion.div>
    </section>
  );
};
