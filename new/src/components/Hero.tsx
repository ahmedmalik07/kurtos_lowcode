'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const Hero = () => {
  const [videoModalOpen, setVideoModalOpen] = useState(false)

  const scrollToMenu = () => {
    const element = document.querySelector('#menu')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const pastryItems = [
    {
      name: 'Chimney Cake',
      className: 'float-1 top-[10%] left-[20%]',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop&crop=center'
    },
    {
      name: 'French Croissant',
      className: 'float-2 top-[40%] right-[10%]',
      image: 'https://images.unsplash.com/photo-1555507036-ab794f575c7f?w=400&h=400&fit=crop&crop=center'
    },
    {
      name: 'Danish Pastry',
      className: 'float-3 bottom-[15%] left-[10%]',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400&h=400&fit=crop&crop=center'
    }
  ]

  return (
    <section id="home" className="min-h-screen gradient-secondary flex items-center relative overflow-hidden pt-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute w-48 h-48 bg-primary/10 rounded-full top-[10%] right-[5%]"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-32 h-32 bg-secondary/10 rounded-full bottom-[20%] left-[0%]"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-24 h-24 bg-primary/10 rounded-full top-[60%] right-[15%]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-secondary font-medium block mb-2"
            >
              Discover Our
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl font-black text-secondary leading-tight mb-6"
            >
              Delicious Pastries!
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-text-light mb-2 max-w-lg leading-relaxed"
            >
              Where every swirl tells a tale
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-base text-text-light mb-8 max-w-lg leading-relaxed"
            >
              Experience the authentic taste of traditional chimney cakes and artisanal pastries, 
              freshly baked with love and the finest ingredients.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={scrollToMenu}
                className="gradient-primary text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 shadow-custom hover:shadow-custom-hover transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-utensils"></i>
                Order Now
              </motion.button>
              
              <motion.button
                onClick={() => setVideoModalOpen(true)}
                className="border-2 border-secondary text-secondary px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-secondary hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-play"></i>
                Watch Video
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Hero Image/Pastry Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-96 lg:h-[500px]"
          >
            {pastryItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                className={`absolute ${item.className}`}
              >
                <motion.div
                  className="bg-white p-6 rounded-2xl shadow-custom cursor-pointer"
                  whileHover={{ scale: 1.1, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div 
                    className="w-20 h-20 rounded-full mx-auto mb-4 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  ></div>
                  <h3 className="text-sm font-semibold text-text-dark text-center">
                    {item.name}
                  </h3>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              onClick={() => setVideoModalOpen(false)}
              className="absolute -top-12 right-0 text-white text-2xl hover:text-primary transition-colors duration-300 z-10"
              whileHover={{ scale: 1.1 }}
            >
              <i className="fas fa-times"></i>
            </motion.button>
            
            {/* Video Player */}
            <div className="relative w-full h-[80vh] bg-black rounded-2xl overflow-hidden">
              <video
                className="w-full h-full object-cover"
                controls
                autoPlay
                muted
                loop
              >
                <source src="/assets/hero/kurtos-hero.mp4" type="video/mp4" />
                <source src="/assets/hero/kurtos-hero.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
              
              {/* Fallback if video doesn't load */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-secondary text-white">
                <div className="text-center">
                  <i className="fas fa-play-circle text-8xl mb-4 opacity-75"></i>
                  <h3 className="text-2xl font-playfair font-bold mb-2">Kurtos Experience</h3>
                  <p className="text-lg opacity-90">Where every swirl tells a tale</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}

export default Hero
