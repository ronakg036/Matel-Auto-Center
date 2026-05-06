import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from './SectionTitle';
import { ProductCard } from './ProductCard';
import { shopData } from '../data';

export const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBikeModel, setSelectedBikeModel] = useState('All');

  const categories = ['All', ...new Set(shopData.products.map((p) => p.category))];
  const bikeModels = ['All', ...new Set(shopData.products.flatMap((p) => p.bikeModels || []))];

  const filteredProducts = shopData.products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesBikeModel =
      selectedBikeModel === 'All' || (p.bikeModels || []).includes(selectedBikeModel);

    return matchesCategory && matchesBikeModel;
  });

  return (
    <section id='products' className='py-20 bg-dark'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <SectionTitle
          title='Featured Products'
          subtitle='Browse parts by category and bike model'
        />

        {/* Category Filter */}
        <div className='mt-12 flex flex-wrap gap-3 justify-center mb-12'>
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg shadow-primary/50'
                  : 'bg-dark-light text-gray-300 hover:text-primary border border-primary/20'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <div className='flex flex-wrap gap-3 justify-center mb-12'>
          {bikeModels.map((bikeModel) => (
            <motion.button
              key={bikeModel}
              onClick={() => setSelectedBikeModel(bikeModel)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedBikeModel === bikeModel
                  ? 'bg-secondary text-white shadow-lg shadow-secondary/50'
                  : 'bg-dark-light text-gray-300 hover:text-secondary border border-secondary/20'
              }`}
            >
              {bikeModel}
            </motion.button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
