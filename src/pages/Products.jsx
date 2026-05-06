import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { shopData } from '../data';
import { Footer, ProductCard, SectionTitle, Seo } from '../components';

const Products = () => {
  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedBikeModel, setSelectedBikeModel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const companies = Object.keys(shopData.bikeData || {});
  const companyBikeModels = selectedCompany ? shopData.bikeData?.[selectedCompany] || [] : [];
  const bikeModels = selectedCompany ? ['All', ...companyBikeModels] : [];

  const filteredProducts = useMemo(() => {
    const modelsToMatch =
      selectedCompany && selectedBikeModel === 'All'
        ? companyBikeModels
        : selectedBikeModel === 'All'
          ? []
          : [selectedBikeModel];

    return shopData.products.filter((product) => {
      const productModels = product.fitFor || [];
      const matchesCompany =
        !selectedCompany ||
        companyBikeModels.length === 0 ||
        productModels.some((model) => companyBikeModels.includes(model));

      const matchesBikeModel =
        modelsToMatch.length === 0 || productModels.some((model) => modelsToMatch.includes(model));
      const search = searchQuery.trim().toLowerCase();
      const matchesSearch =
        search.length === 0 ||
        product.name.toLowerCase().includes(search) ||
        product.company.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        (product.fitFor || []).some((model) => model.toLowerCase().includes(search));

      return matchesCompany && matchesBikeModel && matchesSearch;
    });
  }, [companyBikeModels, selectedCompany, selectedBikeModel, searchQuery]);

  const handleCompanyChange = (company) => {
    setSelectedCompany(company);
    setSelectedBikeModel('All');
  };

  return (
    <div className='min-h-screen bg-dark pt-24'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <Seo
          title='Product Catalog | Matel Auto Center'
          description='Browse bike parts by company and model at Matel Auto Center. Filter live to find matching parts for your 2-wheeler.'
          keywords='bike parts catalog, product catalog, Matel Auto Center, 2 wheeler parts, bike spare parts'
        />
        <SectionTitle
          title='Product Catalog'
          subtitle='First choose a bike company, then a model, and then see the matching parts'
          align='center'
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className='mt-12 glass-panel rounded-3xl p-6 md:p-8'
        >
          <div className='grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-4'>
            <input
              type='text'
              placeholder='Search product, company, category, or bike model...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-400 focus:border-primary/40 focus:outline-none transition-colors'
            />

            <div className='relative'>
              <select
                value={selectedCompany}
                onChange={(e) => handleCompanyChange(e.target.value)}
                className='w-full appearance-none px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:border-primary/40 focus:outline-none transition-colors'
              >
                <option value='' className='bg-dark-light'>
                  Select Bike Company
                </option>
                {companies.map((company) => (
                  <option key={company} value={company} className='bg-dark-light'>
                    {company}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className='mt-6'>
            <h3 className='text-sm font-semibold uppercase tracking-[0.22em] text-slate-400 mb-3'>
              Select Bike Model
            </h3>

            {!selectedCompany ? (
              <p className='text-slate-400 text-sm'>Choose a company first to see relevant bike models.</p>
            ) : (
              <div className='flex flex-wrap gap-3'>
                {bikeModels.map((bikeModel) => (
                  <motion.button
                    key={bikeModel}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedBikeModel(bikeModel)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                      selectedBikeModel === bikeModel
                        ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-panel border-transparent'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:text-white hover:border-primary/30'
                    }`}
                  >
                    {bikeModel === 'All' ? 'All Bike Models' : bikeModel}
                  </motion.button>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        <div className='mt-8 flex flex-wrap items-center justify-between gap-4'>
          <p className='text-slate-400'>
            Showing {filteredProducts.length} part{filteredProducts.length !== 1 ? 's' : ''}
            {selectedCompany ? ` for ${selectedCompany}` : ''}
          </p>
          <button
            type='button'
            onClick={() => {
              setSelectedCompany('');
              setSelectedBikeModel('All');
              setSearchQuery('');
            }}
            className='text-primary font-semibold hover:text-secondary transition-colors'
          >
            Reset Filters
          </button>
        </div>

        <div className='mt-10 mb-20'>
          {filteredProducts.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {filteredProducts.map((product) => (
                <motion.div key={product.id} variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className='glass-panel rounded-3xl p-10 text-center'>
              <div className='text-6xl mb-4'>🔍</div>
              <h3 className='text-2xl font-semibold text-white mb-2'>No Products Found</h3>
              <p className='text-slate-300 max-w-md mx-auto mb-6 leading-relaxed'>
                No parts match the selected company, bike model, or search text. Try another model or clear the search.
              </p>
              <button
                type='button'
                onClick={() => {
                  setSelectedCompany('');
                  setSelectedBikeModel('All');
                  setSearchQuery('');
                }}
                className='rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 font-semibold text-white shadow-panel'
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        <div className='glass-panel rounded-3xl p-6 mb-12 text-center'>
          <p className='text-slate-300 leading-relaxed'>
            💡 Search updates live as you type or remove text.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
