import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';

export const About = () => {
  const features = [
    {
      icon: '👨‍💼',
      title: 'Experienced Shop Owner',
      description: '20+ years of hands-on experience in 2-wheeler parts',
    },
    {
      icon: '📦',
      title: 'Wide Range of Parts',
      description: 'Parts for common bikes and popular brand models',
    },
    {
      icon: '✅',
      title: 'Genuine & Reliable',
      description: 'Sourced from trusted manufacturers and distributors',
    },
    {
      icon: '💬',
      title: 'Helpful Guidance',
      description: 'Clear advice based on your bike and budget',
    },
    {
      icon: '💵',
      title: 'Affordable Pricing',
      description: 'Fair prices with practical options for local customers',
    },
    {
      icon: '🤝',
      title: 'Trusted by Local Customers',
      description: 'Known locally for honest service and reliable support',
    },
  ];

  return (
    <section id='about' className='page-section py-20 bg-dark-light/70'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='About MATEL'
          subtitle='A local 2-wheeler parts shop built on experience, trust, and practical knowledge'
        />

        <div className='mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch'>
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='glass-panel rounded-3xl p-8 lg:p-10'
          >
            <div className='inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5'>
              Trusted Local Shop
            </div>
            <h3 className='text-3xl md:text-4xl font-bold text-white mb-5 leading-tight'>
              Reliable parts advice, backed by 20+ years of experience
            </h3>
            <p className='text-slate-300 mb-4 leading-relaxed text-base'>
              With over 20 years of experience in the 2-wheeler auto parts industry, Matel Auto Center has built
              a strong reputation for dependable service and product knowledge. We help customers find
              the right parts with honest guidance and practical expertise.
            </p>
            <p className='text-slate-300 mb-8 leading-relaxed text-base'>
              We work with trusted manufacturers and distributors to keep quality parts available at the
              shop. Whether you need a specific component or a little guidance on what suits your bike
              best, we are always ready to help.
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
              {['Experienced & Reliable', 'Genuine Products', 'Expert Guidance', 'Fair Pricing'].map(
                (item, index) => (
                  <div key={index} className='flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-slate-200'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary'>✓</span>
                    <span className='font-medium'>{item}</span>
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* Right Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='grid grid-cols-1 sm:grid-cols-2 gap-5'
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className='glass-panel rounded-3xl p-6 transition-all duration-300 hover:border-primary/40'
              >
                <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-2xl ring-1 ring-white/10'>
                  {feature.icon}
                </div>
                <h4 className='text-lg font-bold text-white mb-2'>{feature.title}</h4>
                <p className='text-slate-300 text-sm leading-relaxed'>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
