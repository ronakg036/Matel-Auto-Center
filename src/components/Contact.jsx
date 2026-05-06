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
    <section id='contact' className='page-section py-20 bg-dark'>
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
            <div className='glass-panel rounded-3xl p-8 lg:p-10'>
              <div className='inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5'>
                Shop Visit
              </div>
              <h3 className='text-2xl md:text-3xl font-bold text-white mb-4'>Visit our shop</h3>
              <p className='text-slate-300 leading-relaxed mb-6'>
                Bring your bike details, and we will help you find the right part, check current stock,
                and compare brand options at the counter.
              </p>

              <div className='space-y-6'>
                <div className='flex gap-4'>
                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl ring-1 ring-white/10'>📞</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Phone</h4>
                    <p className='text-slate-300 text-lg mb-4'>{shopData.shop.phone}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCall}
                      className='px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-panel transition-colors'
                    >
                      📞 Call Now
                    </motion.button>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl ring-1 ring-white/10'>📍</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Shop Address</h4>
                    <p className='text-slate-300 mb-4'>{shopData.shop.address}</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleVisit}
                      className='px-6 py-3 bg-white/5 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors'
                    >
                      🗺️ Visit Shop
                    </motion.button>
                  </div>
                </div>

                <div className='flex gap-4'>
                  <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-3xl ring-1 ring-white/10'>🕐</div>
                  <div>
                    <h4 className='text-white font-bold mb-2'>Business Hours</h4>
                    <p className='text-slate-300 whitespace-pre-line text-sm'>{shopData.shop.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Shop guidance */}
          <motion.div variants={itemVariants} className='space-y-6'>
            <div className='glass-panel rounded-3xl p-6 lg:p-8'>
              <p className='text-slate-200 text-center leading-relaxed'>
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
