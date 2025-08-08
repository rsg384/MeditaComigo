# 🏗️ Configuração do Sistema de Grupos

## 📋 **O que você precisa fazer:**

### 1. **Execute o SQL no Supabase**
Copie e cole o conteúdo do arquivo `groups-schema.sql` no SQL Editor do seu projeto Supabase.

### 2. **Estrutura das Tabelas Criadas:**

#### 📊 **Tabela `groups`**
- **id**: UUID único do grupo
- **name**: Nome do grupo
- **description**: Descrição do grupo
- **category_id**: Referência à categoria de conteúdo (ex: "Evangelho do dia")
- **invite_code**: Código único para convidar membros
- **is_private**: Se o grupo é privado
- **max_members**: Limite de membros
- **created_by**: ID do usuário que criou
- **created_at/updated_at**: Timestamps

#### 👥 **Tabela `group_members`**
- **group_id**: Referência ao grupo
- **user_id**: ID do usuário
- **role**: 'admin', 'moderator', 'member'
- **joined_at**: Data de entrada
- **is_active**: Se o membro está ativo

#### 💬 **Tabela `group_comments`**
- **group_id**: Referência ao grupo
- **user_id**: ID do usuário que comentou
- **content**: Conteúdo do comentário
- **parent_id**: Para respostas (threading)
- **likes_count**: Contador de curtidas
- **created_at/updated_at**: Timestamps

#### ❤️ **Tabela `comment_likes`**
- **comment_id**: Referência ao comentário
- **user_id**: ID do usuário que curtiu
- **created_at**: Data da curtida

#### ⚙️ **Tabela `group_settings`**
- **group_id**: Referência ao grupo
- **allow_new_members**: Se permite novos membros
- **require_approval**: Se precisa aprovação
- **allow_comments**: Se permite comentários
- **allow_likes**: Se permite curtidas
- **auto_approve_comments**: Se aprova comentários automaticamente

### 3. **Funcionalidades Implementadas:**

#### ✅ **Criar Grupo**
- Escolher categoria de conteúdo
- Definir nome e descrição
- Configurar privacidade
- Gerar código de convite único

#### ✅ **Gerenciar Membros**
- Adicionar/remover membros
- Alterar papéis (admin, moderador, membro)
- Ver lista de membros
- Controle de entrada por código de convite

#### ✅ **Sistema de Comentários**
- Comentar em grupos
- Curtir comentários
- Ver histórico de comentários
- Contador de curtidas automático

#### ✅ **Configurações de Grupo**
- Permitir/bloquear novos membros
- Aprovação manual de membros
- Permitir/bloquear comentários
- Permitir/bloquear curtidas

#### ✅ **Carregamento de Conteúdo**
- Cada grupo carrega o conteúdo da sua categoria
- Exibe título, data, texto, reflexão e pergunta
- Conteúdo vem do painel administrativo

### 4. **Como Usar:**

#### 🎯 **Para Criar um Grupo:**
```typescript
const newGroup = await groupSupabase.createGroup({
  name: "Grupo de Meditação",
  description: "Grupo para meditar juntos",
  categoryId: "7ebeab9a-10d0-4a2a-8bbd-39562d8bc7a3", // ID da categoria
  isPrivate: false,
  maxMembers: 50,
  createdBy: "user-id"
})
```

#### 🎯 **Para Entrar em um Grupo:**
```typescript
const group = await groupSupabase.joinGroupByInviteCode("ABC123", "user-id")
```

#### 🎯 **Para Comentar:**
```typescript
const comment = await groupSupabase.addComment({
  groupId: "group-id",
  userId: "user-id",
  content: "Ótima reflexão!"
})
```

#### 🎯 **Para Curtir:**
```typescript
await groupSupabase.toggleCommentLike("comment-id", "user-id")
```

### 5. **Integração com Frontend:**

Os arquivos criados (`groupTypes.ts` e `supabaseGroups.ts`) já estão prontos para usar no seu frontend. Eles incluem:

- ✅ **Interfaces TypeScript** completas
- ✅ **Mapeamento automático** camelCase ↔ snake_case
- ✅ **Funções CRUD** para todas as operações
- ✅ **Tratamento de erros** robusto
- ✅ **Relacionamentos** entre tabelas

### 6. **Próximos Passos:**

1. **Execute o SQL** no Supabase
2. **Teste as funções** no frontend
3. **Integre com os componentes** existentes
4. **Configure as permissões** RLS se necessário

### 7. **Benefícios:**

- 🚀 **Sistema completo** de grupos
- 🔒 **Controle de acesso** por papéis
- 💬 **Sistema de comentários** com curtidas
- ⚙️ **Configurações flexíveis** por grupo
- 📱 **Integração total** com o app existente
- 🎯 **Carregamento automático** de conteúdo da categoria

**Agora você tem um sistema completo de grupos integrado ao seu app de meditação!** 🎉 