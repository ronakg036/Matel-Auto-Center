import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { shopData } from '../data';
import { Seo } from '../components';

const ProductDetail = () => {
  const { id } = useParams();
  const product = shopData.products.find((p) => p.id === Number(id));
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const fittingModels = useMemo(() => product?.fitFor || [], [product]);

  if (!product) return <p>Not found</p>;

  const productImages = product.images || [];

  return (
    <div className='min-h-screen bg-dark pt-28 pb-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-5xl mx-auto'>
        <Seo
          title={`${product.name} | Matel Auto Center`}
          description={`${product.name} by ${product.company}. Check fitment details, product images, and matching bike models at Matel Auto Center.`}
          keywords={`${product.name}, ${product.company}, bike parts, Matel Auto Center`}
        />
        <div className='glass-panel rounded-3xl p-6 md:p-10'>
          <div className='flex flex-col lg:flex-row gap-8 lg:items-center'>
            <div className='flex-shrink-0 w-full lg:w-[22rem]'>
              <div className='flex h-72 w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary/15 via-white/5 to-secondary/15 ring-1 ring-white/10'>
                {productImages[selectedImageIndex] ? (
                  <img
                    src={productImages[selectedImageIndex]}
                    alt={product.name}
                    loading='eager'
                    decoding='async'
                    className='h-full w-full object-cover'
                  />
                ) : (
                  <div className='text-8xl'>{product.image}</div>
                )}
              </div>

              {productImages.length > 1 && (
                <div className='mt-4 flex gap-3 overflow-x-auto pb-1'>
                  {productImages.map((image, index) => (
                    <button
                      key={image}
                      type='button'
                      onClick={() => setSelectedImageIndex(index)}
                      className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border transition-all ${
                        selectedImageIndex === index
                          ? 'border-primary shadow-panel'
                          : 'border-white/10 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        loading='lazy'
                        decoding='async'
                        className='h-full w-full object-cover'
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className='flex-1'>
              <div className='inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4'>
                Product Details
              </div>
              <h1 className='text-4xl md:text-5xl font-black text-white mb-3'>
                {product.name}
              </h1>
              <p className='text-slate-300 text-lg mb-5'>{product.company}</p>
              <p className='text-3xl font-bold text-secondary mb-6'>₹{product.price}</p>

              <p className='text-slate-300 leading-relaxed mb-6'>
                {product.description}
              </p>

              <div className='flex flex-wrap gap-2 mb-8'>
                {fittingModels.map((bikeModel) => (
                  <span
                    key={bikeModel}
                    className='rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300'
                  >
                    {bikeModel}
                  </span>
                ))}
              </div>

              <div className='flex flex-wrap gap-3'>
                <Link
                  to='/products'
                  className='rounded-full bg-white/5 border border-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10'
                >
                  Back to Catalog
                </Link>
                <Link
                  to='/contact'
                  className='rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 font-semibold text-white shadow-panel'
                >
                  Check at Shop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;