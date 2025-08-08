// Script para testar o webhook da Kiwify
const testWebhook = async () => {
  try {
    console.log('🧪 Testando webhook da Kiwify...')
    
    const response = await fetch('http://localhost:8080/api/webhooks/kiwify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event: 'payment.succeeded',
        customer: {
          email: 'teste@email.com'
        },
        id: 'test-transaction-123',
        status: 'paid'
      })
    })
    
    const result = await response.json()
    console.log('📊 Resultado do teste:', result)
    
    if (response.ok) {
      console.log('✅ Webhook funcionando!')
    } else {
      console.log('❌ Erro no webhook:', result)
    }
  } catch (error) {
    console.error('❌ Erro ao testar webhook:', error)
  }
}

// Executar teste
testWebhook() 