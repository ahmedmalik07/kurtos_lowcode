'use client'

import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Our Specialties',
      links: [
        { name: 'Chimney Cakes', href: '#menu' },
        { name: 'Fresh Pastries', href: '#menu' },
        { name: 'Artisan Coffee', href: '#menu' },
        { name: 'Custom Orders', href: '#contact' }
      ]
    }
  ]

  const socialLinks = [
    { icon: 'fab fa-facebook', href: 'https://www.facebook.com/kurtospakistan/?ref=_xav_ig_profile_page_web#', label: 'Facebook' },
    { icon: 'fab fa-instagram', href: 'https://www.instagram.com/kurtos_pakistan?igsh=aXd0ejVhZWs2dHZq', label: 'Instagram' },
    { icon: 'fab fa-threads', href: 'https://www.threads.com/@kurtos_pakistan', label: 'Threads' },
    { icon: 'fab fa-whatsapp', href: 'https://wa.me/923193608483', label: 'WhatsApp' }
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const visitSocialProfile = (link: string) => {
    window.open(link, '_blank')
  }

  return (
    <footer className="bg-text-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <span className="font-playfair text-3xl font-bold text-primary">
                Kurtos
              </span>
            </div>
            
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Delicious chimney cakes and pastries made with love and tradition. 
              Experience the authentic taste of European bakery delights in the heart of Islamabad.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.button
                  key={social.label}
                  onClick={() => visitSocialProfile(social.href)}
                  className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <i className={social.icon}></i>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <h3 className="text-primary font-semibold text-lg mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <motion.button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-primary transition-colors duration-300"
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-700 pt-8 mb-8"
        >
          <div className="text-center">
            <h3 className="text-xl font-semibold text-primary mb-2">
              Stay Updated with Our Latest Offers
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter for exclusive deals and new product announcements
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:border-primary focus:outline-none transition-colors duration-300"
              />
              <motion.button
                className="gradient-primary text-white px-6 py-3 rounded-lg font-semibold whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('showNotification', {
                    detail: { message: 'Newsletter subscription coming soon!', type: 'info' }
                  }))
                }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-gray-400 text-center md:text-left">
            <p>&copy; {currentYear} Kurtos. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-6 text-gray-400 text-sm">
            <motion.button
              className="hover:text-primary transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Privacy Policy
            </motion.button>
            <motion.button
              className="hover:text-primary transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Terms of Service
            </motion.button>
            <motion.button
              className="hover:text-primary transition-colors duration-300"
              whileHover={{ y: -1 }}
            >
              Cookie Policy
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
