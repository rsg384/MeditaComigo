// Script para testar o sistema de notificações
import { notifications } from './src/lib/supabase.js'

const testNotifications = async () => {
  try {
    console.log('🧪 Testando sistema de notificações...')
    
    const userId = '00000000-0000-0000-0000-000000000001'
    
    // 1. Enviar notificação de teste
    console.log('📤 Enviando notificação de teste...')
    const { data: notification, error } = await notifications.sendNotification(
      userId,
      'system',
      'Teste de Notificação',
      'Esta é uma notificação de teste do sistema.',
      undefined,
      'Sistema',
      { test: true, timestamp: new Date().toISOString() }
    )
    
    if (error) {
      console.error('❌ Erro ao enviar notificação:', error)
      return
    }
    
    console.log('✅ Notificação enviada:', notification)
    
    // 2. Buscar notificações do usuário
    console.log('📥 Buscando notificações...')
    const { data: notificationsList } = await notifications.getUserNotifications(userId)
    console.log('📋 Notificações encontradas:', notificationsList?.length || 0)
    
    // 3. Contar não lidas
    console.log('🔢 Contando não lidas...')
    const { count } = await notifications.getUnreadCount(userId)
    console.log('📊 Não lidas:', count)
    
    // 4. Marcar como lida
    if (notification) {
      console.log('✅ Marcando como lida...')
      await notifications.markAsRead(notification.id)
      console.log('✅ Notificação marcada como lida')
    }
    
    console.log('🎉 Teste de notificações concluído!')
    
  } catch (error) {
    console.error('❌ Erro no teste:', error)
  }
}

// Executar teste
testNotifications() 