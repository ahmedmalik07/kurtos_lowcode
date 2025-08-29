'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const features = [
    {
      icon: 'fas fa-leaf',
      title: 'Fresh Ingredients',
      description: 'Only the finest, freshest ingredients'
    },
    {
      icon: 'fas fa-clock',
      title: 'Daily Baked',
      description: 'Freshly baked every morning'
    },
    {
      icon: 'fas fa-heart',
      title: 'Made with Love',
      description: 'Crafted with passion and care'
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* About Text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-playfair text-4xl md:text-5xl font-bold text-secondary mb-6 relative"
            >
              About Kurtos
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: 60 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-2 left-0 h-1 gradient-primary rounded-full"
              />
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-text-light leading-relaxed mb-8"
            >
              Founded with passion for traditional baking, Kurtos brings you the authentic taste 
              of European chimney cakes and artisanal pastries. Each item is carefully crafted 
              using time-honored recipes and the finest ingredients, ensuring every bite is a 
              delightful experience that transports you to the heart of European bakeries.
            </motion.p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white">
                    <i className={feature.icon}></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-dark">{feature.title}</h3>
                    <p className="text-text-light text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* About Video */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center"
          >
            <motion.div
              className="w-80 h-96 rounded-3xl shadow-custom relative overflow-hidden bg-black"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {/* Video Player */}
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/assets/hero/kurtos-hero.mp4" type="video/mp4" />
                <source src="/assets/hero/kurtos-hero.webm" type="video/webm" />
                {/* Fallback content */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <div className="text-center text-white">
                    <i className="fas fa-bread-slice text-6xl mb-4"></i>
                    <p className="text-lg font-semibold">Our Story</p>
                    <p className="text-sm opacity-75">Where every swirl tells a tale</p>
                  </div>
                </div>
              </video>
              
              {/* Video Overlay */}
              <div className="absolute inset-0 bg-black/20 flex items-end p-6">
                <div className="text-white">
                  <h3 className="font-playfair text-xl font-bold mb-1">Our Craft</h3>
                  <p className="text-sm opacity-90">Traditional baking techniques</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <motion.div
                className="absolute top-4 right-4 w-16 h-16 bg-white/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
