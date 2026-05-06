import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { shopData } from '../data';

const ProductDetail = () => {
  const { id } = useParams();
  const product = shopData.products.find(p => p.id === Number(id));

  const [index, setIndex] = useState(0);

  if (!product) return <p>Not found</p>;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 mt-20">

      <div className="max-w-4xl mx-auto">

        {/* Image Slider */}
        <div className="mb-6 flex flex-col items-center">
          <img
            src={product.images[index]}
            className="w-80 h-80 object-cover rounded"
          />

          <div className="flex gap-2 mt-2">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setIndex(i)}
                className={`w-20 h-20 object-cover cursor-pointer ${
                  index === i ? 'border-2 border-orange-500' : ''
                }`}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-gray-400">{product.company}</p>
        <p className="text-orange-400 text-2xl font-bold mb-4">
          ₹{product.price}
        </p>

        <p className="mb-4">{product.description}</p>

        {/* Fit For */}
        <div>
          <h3 className="font-semibold mb-2">Fits For:</h3>
          <div className="flex flex-wrap gap-2">
            {product.fitFor.map((b, i) => (
              <span key={i} className="bg-gray-800 px-3 py-1 rounded">
                {b}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;