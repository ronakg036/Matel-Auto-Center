import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
  const bikeModels = product.bikeModels || [];
  const firstImage = product.images?.[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
      className='glass-panel rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-panel'
    >
      <div className='bg-gradient-to-br from-primary/15 via-white/5 to-secondary/15 h-48 flex items-center justify-center text-6xl'>
        {firstImage ? (
          <img
            src={firstImage}
            alt={product.name}
            loading='lazy'
            decoding='async'
            className='max-h-full max-w-full object-contain'
          />
        ) : (
          <div className='text-7xl'>{product.image || '🛠️'}</div>
        )}
      </div>

      <div className='p-6'>
        <p className='text-primary text-sm font-semibold mb-2'>{product.category}</p>
        <h3 className='text-xl font-bold text-white mb-2 line-clamp-2'>{product.name}</h3>
        <p className='text-slate-300 text-sm mb-4 line-clamp-2'>{product.description.substring(0, 50)}...</p>

        {bikeModels.length > 0 && (
          <div className='mb-4'>
            <p className='text-xs uppercase tracking-wide text-slate-400 mb-1'>Bike Models</p>
            <p className='text-sm text-slate-300'>{bikeModels.join(', ')}</p>
          </div>
        )}

        <div className='flex items-center justify-between mb-4'>
          <div>
            <p className='text-primary text-2xl font-bold'>₹{product.price}</p>
          </div>
        </div>

        <Link
          to={`/product/${product.id}`}
          className='inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-orange-700 hover:shadow-glow'
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};
