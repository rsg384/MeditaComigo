import { NextRequest, NextResponse } from 'next/server'
import { updatePremiumStatus } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('🔔 Webhook Kiwify recebido!')
    console.log('📦 Body completo:', JSON.stringify(body, null, 2))
    console.log('📧 Headers:', Object.fromEntries(request.headers.entries()))
    
    // Verificar diferentes formatos possíveis da Kiwify
    const event = body.event || body.type || body.status
    const customerEmail = body.customer?.email || body.email || body.customer_email
    const transactionId = body.id || body.transaction_id || body.payment_id
    
    console.log('🎯 Evento detectado:', event)
    console.log('📧 Email do cliente:', customerEmail)
    console.log('🆔 ID da transação:', transactionId)
    
    // Verificar se é um evento de pagamento confirmado
    if (event === 'payment.succeeded' || event === 'paid' || body.status === 'paid') {
      console.log('✅ Pagamento confirmado!')
      
      if (customerEmail) {
        console.log('🔄 Atualizando status premium para:', customerEmail)
        
        // Atualizar status premium do usuário
        const { data, error } = await updatePremiumStatus(
          customerEmail, 
          true, 
          transactionId
        )
        
        if (error) {
          console.error('❌ Erro ao atualizar status premium:', error)
          return NextResponse.json({ error: 'Erro ao processar pagamento' }, { status: 500 })
        }
        
        console.log('✅ Acesso premium liberado para:', customerEmail)
        console.log('📊 Dados atualizados:', data)
        return NextResponse.json({ success: true, message: 'Acesso premium liberado' })
      } else {
        console.log('❌ Email do cliente não encontrado no webhook')
        return NextResponse.json({ error: 'Email não encontrado' }, { status: 400 })
      }
    } else {
      console.log('ℹ️ Evento não é de pagamento confirmado:', event)
    }
    
    return NextResponse.json({ success: true, message: 'Webhook processado' })
  } catch (error) {
    console.error('❌ Erro no webhook Kiwify:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
} 