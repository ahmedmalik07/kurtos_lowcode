'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const galleryItems = [
    {
      id: 1,
      title: 'Cinnamon Chimney Cakes',
      bgGradient: 'from-amber-400 to-orange-500'
    },
    {
      id: 2,
      title: 'Fresh Croissants',
      bgGradient: 'from-yellow-300 to-yellow-500'
    },
    {
      id: 3,
      title: 'Artisan Pastries',
      bgGradient: 'from-pink-300 to-red-400'
    },
    {
      id: 4,
      title: 'Chocolate Delights',
      bgGradient: 'from-amber-600 to-amber-800'
    },
    {
      id: 5,
      title: 'Coffee & Pastries',
      bgGradient: 'from-amber-700 to-amber-900'
    },
    {
      id: 6,
      title: 'Bakery Interior',
      bgGradient: 'from-orange-300 to-orange-500'
    }
  ]

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-secondary mb-4 relative inline-block">
            Our Gallery
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-2 left-0 h-1 gradient-primary rounded-full"
            />
          </h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(item.id)}
              whileHover={{ scale: 1.02 }}
            >
              {/* Image Placeholder */}
              <div className={`w-full h-full bg-gradient-to-br ${item.bgGradient} relative`}>
                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  whileHover={{ backgroundColor: 'rgba(244, 145, 104, 0.8)' }}
                >
                  <motion.i
                    className="fas fa-search-plus text-white text-3xl"
                    whileHover={{ scale: 1.2 }}
                  />
                </motion.div>
                
                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="text-white font-semibold text-lg">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.5 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-primary transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <i className="fas fa-times"></i>
              </motion.button>
              
              {/* Modal Image */}
              <div className={`w-full h-[80vh] bg-gradient-to-br ${
                galleryItems.find(item => item.id === selectedImage)?.bgGradient
              } rounded-2xl flex items-center justify-center`}>
                <div className="text-center text-white">
                  <i className="fas fa-image text-8xl mb-4 opacity-50"></i>
                  <p className="text-xl font-semibold">
                    {galleryItems.find(item => item.id === selectedImage)?.title}
                  </p>
                  <p className="text-sm opacity-75 mt-2">
                    High-quality image placeholder
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Gallery
