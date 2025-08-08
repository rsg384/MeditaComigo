import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Bell, 
  X, 
  Users, 
  Heart, 
  MessageSquare, 
  Star,
  CheckCircle,
  Clock
} from 'lucide-react'
import { toast } from 'sonner'
import { notifications, UserNotification } from '@/lib/supabase'

interface NotificationsPanelProps {
  isOpen: boolean
  onClose: () => void
  userId: string
}

export default function NotificationsPanel({ isOpen, onClose, userId }: NotificationsPanelProps) {
  const [notificationsList, setNotificationsList] = useState<UserNotification[]>([])
  const [loading, setLoading] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (isOpen) {
      loadNotifications()
    }
  }, [isOpen, userId])

  const loadNotifications = async () => {
    try {
      setLoading(true)
      const { data, error } = await notifications.getUserNotifications(userId)
      
      if (error) {
        console.error('Erro ao carregar notificações:', error)
        toast.error('Erro ao carregar notificações')
        return
      }

      setNotificationsList(data || [])
      
      // Carregar contagem de não lidas
      const { count } = await notifications.getUnreadCount(userId)
      setUnreadCount(count)
    } catch (error) {
      console.error('Erro ao carregar notificações:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      const { error } = await notifications.markAsRead(notificationId)
      
      if (error) {
        console.error('Erro ao marcar como lida:', error)
        return
      }

      // Atualizar lista local
      setNotificationsList(prev => 
        prev.map(notif => 
          notif.id === notificationId 
            ? { ...notif, isRead: true }
            : notif
        )
      )
      
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Erro ao marcar como lida:', error)
    }
  }

  const handleMarkAllAsRead = async () => {
    try {
      const { error } = await notifications.markAllAsRead(userId)
      
      if (error) {
        console.error('Erro ao marcar todas como lidas:', error)
        return
      }

      setNotificationsList(prev => 
        prev.map(notif => ({ ...notif, isRead: true }))
      )
      setUnreadCount(0)
      toast.success('Todas as notificações marcadas como lidas')
    } catch (error) {
      console.error('Erro ao marcar todas como lidas:', error)
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'group_invite':
        return <Users className="w-5 h-5 text-blue-500" />
      case 'message':
        return <MessageSquare className="w-5 h-5 text-green-500" />
      case 'like':
        return <Heart className="w-5 h-5 text-red-500" />
      case 'comment':
        return <MessageSquare className="w-5 h-5 text-purple-500" />
      case 'system':
        return <Star className="w-5 h-5 text-yellow-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Agora'
    if (diffInMinutes < 60) return `${diffInMinutes}m atrás`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h atrás`
    return date.toLocaleDateString('pt-BR')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-sage-600" />
                <h3 className="font-semibold text-deep-brown">Notificações</h3>
                {unreadCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="text-xs text-sage-600 hover:text-sage-700"
                  >
                    Marcar todas como lidas
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[60vh]">
              {loading ? (
                <div className="p-8 text-center">
                  <div className="w-8 h-8 border-4 border-sage-300 border-t-sage-600 rounded-full animate-spin mx-auto"></div>
                  <p className="text-sm text-soft-brown mt-2">Carregando notificações...</p>
                </div>
              ) : notificationsList.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-sm text-soft-brown">Nenhuma notificação ainda</p>
                </div>
              ) : (
                <div className="p-4 space-y-3">
                  {notificationsList.map((notification) => (
                    <motion.div
                      key={notification.id}
                      className={`p-3 rounded-lg border transition-all cursor-pointer ${
                        notification.isRead 
                          ? 'bg-gray-50 border-gray-100' 
                          : 'bg-blue-50 border-blue-100'
                      }`}
                      onClick={() => handleMarkAsRead(notification.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getNotificationIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-deep-brown text-sm">
                              {notification.title}
                            </h4>
                            <div className="flex items-center space-x-1">
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              )}
                              <span className="text-xs text-soft-brown">
                                {formatTime(notification.createdAt)}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-soft-brown mt-1">
                            {notification.message}
                          </p>
                          {notification.fromUserName && (
                            <p className="text-xs text-sage-600 mt-1">
                              De: {notification.fromUserName}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 