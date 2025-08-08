# 🚀 Configuração do Sistema Premium

## 📋 **Passos para Implementar Acesso Premium Automático**

### 1. **Criar Tabela no Supabase**
Execute o SQL em `premium-access-schema.sql` no seu projeto Supabase:

```sql
-- Copie e cole o conteúdo do arquivo premium-access-schema.sql
-- no SQL Editor do Supabase
```

### 2. **Configurar Webhook da Kiwify**

#### **A. No Painel da Kiwify:**
1. Acesse o painel da Kiwify
2. Vá em **Configurações** > **Webhooks**
3. Adicione um novo webhook:
   - **URL**: `https://seu-dominio.com/api/webhooks/kiwify`
   - **Eventos**: `payment.succeeded`
   - **Método**: `POST`

#### **B. Deploy da Aplicação:**
Para que o webhook funcione, você precisa fazer deploy da aplicação:

```bash
# Build para produção
npm run build

# Deploy (exemplo com Vercel)
vercel --prod
```

### 3. **Testar o Sistema**

#### **A. Teste Manual:**
```javascript
// No console do navegador
fetch('/api/webhooks/kiwify', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    event: 'payment.succeeded',
    customer: { email: 'teste@email.com' },
    id: 'test-transaction-123'
  })
})
```

#### **B. Verificar Acesso Premium:**
```javascript
// Verificar se o usuário tem acesso premium
const { hasAccess } = await checkPremiumAccess('user-id')
console.log('Tem acesso premium:', hasAccess)
```

### 4. **Fluxo Completo**

1. **Usuário clica em "Assinar Premium"**
2. **Redireciona para Kiwify**
3. **Usuário faz pagamento**
4. **Kiwify envia webhook para `/api/webhooks/kiwify`**
5. **Sistema atualiza `user_premium_access`**
6. **Usuário tem acesso premium automaticamente**

### 5. **Monitoramento**

#### **A. Logs do Webhook:**
```bash
# Verificar logs do webhook
tail -f logs/webhook.log
```

#### **B. Verificar Status Premium:**
```sql
-- No Supabase SQL Editor
SELECT * FROM user_premium_access 
WHERE email = 'email@exemplo.com';
```

### 6. **Segurança**

#### **A. Validar Webhook:**
```typescript
// Adicionar validação de assinatura da Kiwify
const signature = request.headers.get('x-kiwify-signature')
if (!validateSignature(body, signature)) {
  return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
}
```

#### **B. Rate Limiting:**
```typescript
// Implementar rate limiting para webhooks
import { rateLimit } from '@/lib/rate-limit'
```

### 7. **Troubleshooting**

#### **Problema**: Webhook não está sendo chamado
**Solução**: 
- Verificar URL no painel da Kiwify
- Confirmar que a aplicação está online
- Verificar logs do servidor

#### **Problema**: Acesso premium não está sendo liberado
**Solução**:
- Verificar se a tabela `user_premium_access` foi criada
- Confirmar se o email está correto no webhook
- Verificar logs do webhook

#### **Problema**: Usuário não consegue acessar categorias premium
**Solução**:
- Verificar se `checkPremiumAccess` está funcionando
- Confirmar se o `user_id` está correto
- Verificar se `premium_until` não expirou

### 8. **Próximos Passos**

1. **Implementar autenticação real** (substituir `user_id` temporário)
2. **Adicionar validação de assinatura** da Kiwify
3. **Implementar renovação automática** de assinatura
4. **Adicionar notificações** quando premium expirar
5. **Criar dashboard** para gerenciar assinaturas

---

## 🎯 **Status Atual**

✅ **Implementado:**
- Funções de verificação premium
- Webhook da Kiwify
- Componente de status premium
- Tabela de controle de acesso

⏳ **Pendente:**
- Deploy da aplicação
- Configuração do webhook na Kiwify
- Testes em produção

---

**📞 Suporte**: Se precisar de ajuda, verifique os logs e teste cada etapa individualmente. 