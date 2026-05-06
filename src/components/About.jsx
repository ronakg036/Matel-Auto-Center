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
    <section id='about' className='py-20 bg-dark-light'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='About MATEL'
          subtitle='A local 2-wheeler parts shop built on experience, trust, and practical knowledge'
        />

        <div className='mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className='text-3xl font-bold text-white mb-4'>
              Reliable parts advice, backed by 20+ years of experience
            </h3>
            <p className='text-gray-300 mb-4 leading-relaxed'>
              With over 20 years of experience in the 2-wheeler auto parts industry, MATEL has built
              a strong reputation for dependable service and product knowledge. We help customers find
              the right parts with honest guidance and practical expertise.
            </p>
            <p className='text-gray-300 mb-6 leading-relaxed'>
              We work with trusted manufacturers and distributors to keep quality parts available at the
              shop. Whether you need a specific component or a little guidance on what suits your bike
              best, we are always ready to help.
            </p>
            <ul className='space-y-3'>
              {['Experienced & Reliable', 'Genuine Products', 'Expert Guidance', 'Fair Pricing'].map(
                (item, index) => (
                  <li key={index} className='flex items-center gap-3 text-gray-300'>
                    <span className='text-primary text-xl'>✓</span>
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Right Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='grid grid-cols-1 sm:grid-cols-2 gap-6'
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className='bg-dark rounded-lg p-6 border border-primary/10 hover:border-primary/50 transition-all duration-300'
              >
                <div className='text-4xl mb-3'>{feature.icon}</div>
                <h4 className='text-lg font-bold text-white mb-2'>{feature.title}</h4>
                <p className='text-gray-400 text-sm'>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
