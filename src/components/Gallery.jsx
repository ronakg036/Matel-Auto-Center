import { motion } from 'framer-motion';
import { shopData } from '../data';
import { SectionTitle } from '../components';

const Gallery = () => {
  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          title="Our Shop Gallery"
          subtitle="A glimpse of our store, products, and workspace"
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">

          {shopData.shopImgs.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-xl group cursor-pointer"
            >
              <div className="relative">

                {/* Image */}
                <img
                  src={img.url}
                  alt={img.title}
                  loading='lazy'
                  decoding='async'
                  width='800'
                  height='640'
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">
                    {img.title}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Gallery;