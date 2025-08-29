'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NotificationData {
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
}

const Notification = () => {
  const [notifications, setNotifications] = useState<(NotificationData & { id: number })[]>([])

  useEffect(() => {
    const handleNotification = (event: CustomEvent<NotificationData>) => {
      const newNotification = {
        ...event.detail,
        id: Date.now()
      }
      
      setNotifications(prev => [...prev, newNotification])
      
      // Auto remove after 3 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id))
      }, 3000)
    }

    window.addEventListener('showNotification', handleNotification as EventListener)
    
    return () => {
      window.removeEventListener('showNotification', handleNotification as EventListener)
    }
  }, [])

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return 'fa-check-circle'
      case 'error': return 'fa-exclamation-circle'
      case 'warning': return 'fa-exclamation-triangle'
      default: return 'fa-info-circle'
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-500'
      case 'error': return 'text-red-500'
      case 'warning': return 'text-yellow-500'
      default: return 'text-blue-500'
    }
  }

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'success': return 'border-green-500'
      case 'error': return 'border-red-500'
      case 'warning': return 'border-yellow-500'
      default: return 'border-blue-500'
    }
  }

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 300, scale: 0.3 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`bg-white rounded-lg shadow-custom border-l-4 ${getBorderColor(notification.type)} p-4 min-w-[300px] max-w-[400px]`}
          >
            <div className="flex items-center gap-3">
              <i className={`fas ${getNotificationIcon(notification.type)} ${getNotificationColor(notification.type)} text-lg`}></i>
              <span className="text-text-dark font-medium flex-1">
                {notification.message}
              </span>
              <motion.button
                onClick={() => removeNotification(notification.id)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="fas fa-times"></i>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default Notification
