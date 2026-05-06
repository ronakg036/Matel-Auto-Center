import { motion } from 'framer-motion';
import { Button } from './Button';

export const ProductCard = ({ product }) => {
  const bikeModels = product.bikeModels || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      className='bg-dark-light rounded-lg overflow-hidden shadow-xl hover:shadow-glow transition-all duration-300'
    >
      <div className='bg-gradient-to-br from-primary/20 to-secondary/20 h-48 flex items-center justify-center text-6xl'>
        {product.image}
      </div>

      <div className='p-6'>
        <p className='text-primary text-sm font-semibold mb-2'>{product.category}</p>
        <h3 className='text-xl font-bold text-white mb-2 line-clamp-2'>{product.name}</h3>
        <p className='text-gray-300 text-sm mb-4 line-clamp-2'>{product.description.substring(0, 50)}...</p>

        {bikeModels.length > 0 && (
          <div className='mb-4'>
            <p className='text-xs uppercase tracking-wide text-gray-400 mb-1'>Bike Models</p>
            <p className='text-sm text-gray-300'>{bikeModels.join(', ')}</p>
          </div>
        )}

        <div className='flex items-center justify-between mb-4'>
          <div>
            <p className='text-primary text-2xl font-bold'>₹{product.price}</p>
          </div>
        </div>

        <Button variant='primary' size='md' className='w-full'>
          Check Availability
        </Button>
      </div>
    </motion.div>
  );
};
