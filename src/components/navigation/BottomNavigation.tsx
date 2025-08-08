'use client'

import { useRouter, usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Home, 
  Users, 
  BookOpen, 
  User,
  Bell
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { notifications } from '@/lib/supabase'
import NotificationsPanel from '@/components/ui/NotificationsPanel'

export default function BottomNavigation() {
  const router = useRouter()
  const pathname = usePathname()
  const [unreadCount, setUnreadCount] = useState(0)
  const [showNotifications, setShowNotifications] = useState(false)

  // Carregar contagem de notificações não lidas
  useEffect(() => {
    const loadUnreadCount = async () => {
      const userId = '00000000-0000-0000-0000-000000000001' // Temporário
      const { count } = await notifications.getUnreadCount(userId)
      setUnreadCount(count)
    }

    loadUnreadCount()
    
    // Atualizar a cada 30 segundos
    const interval = setInterval(loadUnreadCount, 30000)
    return () => clearInterval(interval)
  }, [])

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      active: pathname === '/dashboard'
    },
    {
      name: 'Grupos',
      href: '/groups',
      icon: Users,
      active: pathname === '/groups'
    },
    {
      name: 'Diário',
      href: '/diary',
      icon: BookOpen,
      active: pathname === '/diary'
    },
    {
      name: 'Perfil',
      href: '/profile',
      icon: User,
      active: pathname === '/profile'
    }
  ]

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-white/20 z-40">
        <div className="flex items-center justify-around p-2">
          {navigationItems.map((item) => {
            const IconComponent = item.icon
            return (
              <motion.button
                key={item.name}
                onClick={() => router.push(item.href)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                  item.active 
                    ? 'text-sage-600 bg-sage-50' 
                    : 'text-soft-brown hover:text-deep-brown'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent className="w-6 h-6" />
                <span className="text-xs font-medium">{item.name}</span>
              </motion.button>
            )
          })}
          
          {/* Botão de Notificações */}
          <motion.button
            onClick={() => setShowNotifications(true)}
            className="flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors text-soft-brown hover:text-deep-brown relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              <Bell className="w-6 h-6" />
              {unreadCount > 0 && (
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {unreadCount > 9 ? '9+' : unreadCount}
                </motion.div>
              )}
            </div>
            <span className="text-xs font-medium">Notificações</span>
          </motion.button>
        </div>
      </div>

      {/* Painel de Notificações */}
      <NotificationsPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        userId="00000000-0000-0000-0000-000000000001"
      />
    </>
  )
} 