import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,88,12,0.16),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.14),transparent_28%),linear-gradient(180deg,rgba(11,18,32,0.98),rgba(17,24,39,0.94))]'>
        <div className='absolute top-16 left-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl'></div>
        <div className='absolute bottom-10 right-10 h-96 w-96 rounded-full bg-secondary/10 blur-3xl'></div>
        <div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:42px_42px] opacity-20' />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial='hidden'
        animate='visible'
        className='relative z-10 text-center px-4 max-w-5xl mx-auto pb-10'
      >
        <motion.div variants={itemVariants} className='mb-6 flex justify-center'>
          <div className='glass-panel inline-flex items-center gap-3 rounded-full px-5 py-3'>
            <span className='flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-panel'>⚙️</span>
            <div className='text-left'>
              <p className='text-xs uppercase tracking-[0.28em] text-slate-400'>2-Wheeler Auto Parts Shop</p>
              <p className='text-lg font-bold text-white'>Matel Auto Center</p>
            </div>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className='text-5xl md:text-7xl font-black text-white mb-6 leading-tight'
        >
          Your{' '}
          <span className='bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
            Perfect Ride
          </span>{' '}
          Starts Here
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className='text-slate-300 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed'
        >
          Trusted 2-wheeler auto parts for local riders who want genuine products, fair prices, and practical guidance from an experienced shop.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className='flex flex-col sm:flex-row gap-4 justify-center items-center'
        >
          <Link
            to='/products'
            className='inline-flex items-center justify-center rounded-lg px-8 py-4 text-lg font-semibold text-white bg-primary shadow-panel transition-all duration-300 hover:bg-orange-700 hover:shadow-glow transform hover:-translate-y-0.5 active:scale-95'
          >
            Browse Parts
          </Link>

          <Link
            to='/contact'
            className='inline-flex items-center justify-center rounded-lg border-2 border-primary px-8 py-4 text-lg font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white'
          >
            Visit Shop
          </Link>

        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className='mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center'
        >
          <div className='glass-panel rounded-3xl p-6'>
            <p className='text-3xl md:text-4xl font-bold text-primary'>20+</p>
            <p className='text-slate-300 mt-1'>Years Experience</p>
          </div>
          <div className='glass-panel rounded-3xl p-6'>
            <p className='text-3xl md:text-4xl font-bold text-secondary'>50+</p>
            <p className='text-slate-300 mt-1'>Bike Models Covered</p>
          </div>
          <div className='glass-panel rounded-3xl p-6'>
            <p className='text-3xl md:text-4xl font-bold text-primary'>Local</p>
            <p className='text-slate-300 mt-1'>Shop Support</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className='absolute bottom-0 left-1/2 transform -translate-x-1/2'
      >
        <p className='text-slate-400 text-sm mb-2'>Scroll to explore</p>
        <div className='text-primary text-2xl'>↓</div>
      </motion.div>
    </section>
  );
};
