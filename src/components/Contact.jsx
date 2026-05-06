import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { shopData } from '../data';

export const Contact = () => {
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

  const handleCall = () => {
    window.location.href = `tel:${shopData.shop.phone}`;
  };

  const handleVisit = () => {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent("Matel Auto Center Shapar")}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <section id='contact' className='py-20 bg-dark'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='Contact Us'
          subtitle='Call us or visit the shop for stock checks, price information, and part guidance'
        />

        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
          className='mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12'
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className='space-y-8'>
            <div className='bg-dark-light border border-primary/20 rounded-lg p-8'>
              <h3 className='text-2xl font-bold text-white mb-4'>Visit our shop</h3>
              <p className='text-gray-300 leading-relaxed mb-6'>
                Bring your bike details, and we will help you find the right part, check current stock,
                and compare brand options at the counter.
              </p>

              <div className='space-y-6'>
                <div className='flex gap-4'>
                  <div className='text-4xl'>📞</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Phone</h4>
                    <p className='text-gray-300 text-lg mb-4'>{shopData.shop.phone}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCall}
                      className='px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors'
                    >
                      📞 Call Now
                    </motion.button>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='text-4xl'>📍</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Shop Address</h4>
                    <p className='text-gray-300 mb-4'>{shopData.shop.address}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleVisit}
                      className='px-6 py-2 bg-secondary text-white font-semibold rounded-lg hover:bg-yellow-600 transition-colors'
                    >
                      🗺️ Visit Shop
                    </motion.button>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='text-4xl'>🕐</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Business Hours</h4>
                    <p className='text-gray-300 whitespace-pre-line text-sm'>{shopData.shop.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Shop guidance */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <div className='bg-primary/10 border border-primary/20 rounded-lg p-6'>
              <p className='text-gray-200 text-center leading-relaxed'>
                💡 <span className='font-semibold text-primary'>Prices can vary by bike model and brand</span>. Call
                ahead if you want to confirm stock before visiting the shop.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
