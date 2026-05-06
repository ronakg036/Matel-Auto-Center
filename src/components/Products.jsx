import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { shopData } from '../data';
import { ProductCard, SectionTitle } from './';
import { Link } from 'react-router-dom';

export const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBikeModel, setSelectedBikeModel] = useState('All');

  const categories = ['All', ...new Set(shopData.products.map((product) => product.category))];
  const bikeModels = [
    'All',
    ...new Set(shopData.products.flatMap((product) => product.bikeModels || [])),
  ];

  const filteredProducts = useMemo(() => {
    return shopData.products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesBikeModel =
        selectedBikeModel === 'All' || (product.bikeModels || []).includes(selectedBikeModel);

      return matchesCategory && matchesBikeModel;
    });
  }, [selectedCategory, selectedBikeModel]);

  return (
    <section id='products' className='page-section py-20 bg-dark'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='Featured Products'
          subtitle='Browse parts by category and bike model'
        />

        <div className='mt-12 glass-panel rounded-3xl p-6 md:p-8'>
          <div className='flex flex-wrap gap-3 justify-center mb-8'>
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 border ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-panel border-transparent'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:text-white hover:border-primary/30'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <div className='flex flex-wrap gap-3 justify-center'>
            {bikeModels.map((bikeModel) => (
              <motion.button
                key={bikeModel}
                onClick={() => setSelectedBikeModel(bikeModel)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 border ${
                  selectedBikeModel === bikeModel
                    ? 'bg-secondary text-white shadow-panel border-transparent'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:text-white hover:border-secondary/30'
                }`}
              >
                {bikeModel}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
