import { useState, useMemo } from 'react';
import { shopData } from '../data';
import { Link } from 'react-router-dom';

const Products = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedModel, setSelectedModel] = useState('All');

  const bikeCompanies = Object.keys(shopData.bikeData);

  // ✅ Models based on company
  const bikeModels = selectedCompany
    ? ['All', ...shopData.bikeData[selectedCompany]]
    : [];

  // ✅ Filter logic
  const filteredProducts = useMemo(() => {
    return shopData.products.filter((p) => {
      if (selectedModel === 'All') return true;
      return p.fitFor.includes(selectedModel);
    });
  }, [selectedModel]);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 mt-20">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Product Catalog
      </h1>

      {/* 🔥 Row 1: Bike Company */}
      <div className="mb-6">
        <h3 className="mb-2 text-gray-400">Bike Company</h3>
        <div className="flex flex-wrap gap-2">
          {bikeCompanies.map((c) => (
            <button
              key={c}
              onClick={() => {
                setSelectedCompany(c);
                setSelectedModel('All'); // reset model
              }}
              className={`px-4 py-2 rounded ${
                selectedCompany === c
                  ? 'bg-orange-500'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* 🔥 Row 2: Bike Models */}
      {selectedCompany && (
        <div className="mb-8">
          <h3 className="mb-2 text-gray-400">Bike Model</h3>
          <div className="flex flex-wrap gap-2">
            {bikeModels.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedModel(m)}
                className={`px-4 py-2 rounded ${
                  selectedModel === m
                    ? 'bg-blue-500'
                    : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 🔥 Products */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
            <Link to={`/product/${p.id}`}>
          <div
            key={p.id}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <img
              src={p.images[0]}
              className="w-full h-40 object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold text-lg">{p.name}</h2>

              <p className="text-sm text-gray-400">
                {p.company}
              </p>

              <p className="text-orange-400 font-bold text-lg">
                ₹{p.price}
              </p>

              <p className="text-gray-300 text-sm mt-2">
                {p.description.substring(0, 50)}...
              </p>

              {/* Fit For */}
              <div className="mt-3">
                <p className="text-xs text-gray-400">Fits:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {p.fitFor.map((b, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-800 px-2 py-1 rounded"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;