import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { shopData } from '../data';
import { Hero, Categories, About, Services, Testimonials, Contact, Footer, SectionTitle, Seo } from '../components';
import Gallery from '../components/Gallery';

const Home = () => {
  // Get featured products (first 4 unique products)
  const uniqueProductNames = [];
  const featuredProducts = [];
  
  shopData.products.forEach(product => {
    if (!uniqueProductNames.includes(product.name) && featuredProducts.length < 4) {
      uniqueProductNames.push(product.name);
      featuredProducts.push(product);
    }
  });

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
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-dark">
      <Seo
        title='Matel Auto Center | 2-Wheeler Auto Parts in Shapar, Gujarat'
        description='Matel Auto Center is a trusted 2-wheeler auto parts shop in Shapar, Gujarat, offering genuine products, fair prices, and practical guidance.'
        keywords='2 wheeler parts, bike spare parts, auto parts shop, Matel Auto Center, Shapar Gujarat, Hero parts, Honda parts'
      />
      <Hero />


      {/* Featured Products Section */}
      <section id="featured" className="page-section py-20 px-4 sm:px-6 lg:px-8 bg-dark">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="Featured Products"
            subtitle="A few parts people usually ask for at the shop"
            align="center"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:border-primary/40">
                  {/* Product Image/Icon */}
                  <div className="text-5xl mb-4">{product.image}</div>
                  
                  {/* Product Name */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  
                  {/* Category */}
                  <p className="text-sm text-primary mb-3">{product.category}</p>
                  
                  {/* Description */}
                  <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                    {product.description.substring(0, 50)}...
                  </p>
                  
                  {/* Company Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-secondary bg-secondary/10 px-2 py-1 rounded-full border border-secondary/20">
                      {product.company}
                    </span>
                    <span className="text-lg font-bold text-secondary">
                      ₹{product.price}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Explore Products Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <Link
              to="/products"
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full transition-all duration-300 shadow-panel hover:shadow-glow transform hover:-translate-y-0.5 active:scale-95"
            >
              Browse Full Catalog →
            </Link>
          </motion.div>
        </div>
      </section>

      <Gallery />

      <About />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
