# Configuração do Supabase para o Painel Administrativo

## 📋 Passos para Configurar

### 1. Acessar o Painel do Supabase
- Vá para [supabase.com](https://supabase.com)
- Faça login na sua conta
- Acesse o projeto: `ugbianrqmnnamczwvjhi`

### 2. Executar o Script SQL
- No painel do Supabase, vá para **SQL Editor**
- Clique em **New Query**
- Copie e cole o conteúdo do arquivo `supabase-schema.sql`
- Clique em **Run** para executar o script

### 3. Verificar as Tabelas Criadas
- Vá para **Table Editor**
- Você deve ver duas novas tabelas:
  - `admin_categories` - Para gerenciar categorias
  - `admin_content` - Para gerenciar conteúdo

### 4. Configurar Variáveis de Ambiente (Opcional)
Se quiser usar variáveis de ambiente em vez de hardcoded:

1. Crie um arquivo `.env.local` na raiz do projeto:
```env
NEXT_PUBLIC_SUPABASE_URL=https://ugbianrqmnnamczwvjhi.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnYmlhbnJxbW5uYW1jend2amhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1MzUxNDgsImV4cCI6MjA3MDExMTE0OH0.AO7zay7TQki4NWKMcb1v4IUomcSivTK0fNtIHPWtNfI
```

2. Atualize `src/lib/supabaseAdmin.ts` para usar as variáveis:
```typescript
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
```

## 🔧 Funcionalidades Implementadas

### ✅ Painel Administrativo
- **Criar Categorias**: Adicionar novas categorias de conteúdo
- **Editar Categorias**: Modificar informações das categorias
- **Deletar Categorias**: Remover categorias (cuidado: deleta todo o conteúdo)
- **Gerenciar Conteúdo**: Acessar conteúdo específico de cada categoria

### ✅ Gerenciamento de Conteúdo
- **Criar Conteúdo**: Adicionar novos itens de conteúdo
- **Editar Conteúdo**: Modificar texto, reflexão, pergunta
- **Publicar/Despublicar**: Controlar visibilidade do conteúdo
- **Deletar Conteúdo**: Remover itens específicos

### ✅ Tipos de Categoria
- **Diário**: 7 sessões fixas (dias da semana)
- **Sessões**: Quantidade personalizada de sessões

### ✅ Status de Categoria
- **Premium**: Conteúdo pago (R$ 9,90)
- **Ativa/Inativa**: Controlar disponibilidade

## 🚀 Como Usar

### 1. Acessar o Painel
- Faça login no app
- Vá para **Perfil** → **Painel Administrativo**

### 2. Inicializar Dados
- Na primeira vez, clique no botão **Inicializar Dados**
- Isso criará as categorias padrão

### 3. Gerenciar Categorias
- Clique em **Nova Categoria** para criar
- Use os ícones de editar/deletar em cada categoria
- Clique em **Gerenciar Conteúdo** para acessar o conteúdo

### 4. Gerenciar Conteúdo
- Dentro de uma categoria, clique em **Novo Conteúdo**
- Preencha todos os campos obrigatórios
- Use **Publicar** para tornar visível aos usuários

## 🔍 Estrutura do Banco

### Tabela: `admin_categories`
```sql
- id (UUID, Primary Key)
- name (VARCHAR) - Nome da categoria
- description (TEXT) - Descrição
- type (VARCHAR) - 'daily' ou 'session'
- sessions (INTEGER) - Número de sessões
- is_premium (BOOLEAN) - Se é premium
- is_active (BOOLEAN) - Se está ativa
- total_content (INTEGER) - Contador de conteúdo
- total_views (INTEGER) - Contador de visualizações
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Tabela: `admin_content`
```sql
- id (UUID, Primary Key)
- category_id (UUID, Foreign Key) - Referência à categoria
- session_number (INTEGER) - Número da sessão
- title (VARCHAR) - Título do conteúdo
- date (DATE) - Data do conteúdo
- text (TEXT) - Texto principal
- reflection (TEXT) - Reflexão
- question (TEXT) - Pergunta para reflexão
- is_published (BOOLEAN) - Se está publicado
- views (INTEGER) - Contador de visualizações
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## ⚠️ Importante

1. **Backup**: Sempre faça backup antes de deletar categorias
2. **Teste**: Teste em ambiente de desenvolvimento primeiro
3. **Segurança**: Configure RLS (Row Level Security) para produção
4. **Performance**: Os índices já estão criados para melhor performance

## 🐛 Solução de Problemas

### Erro: "Tabela não existe"
- Execute o script SQL novamente
- Verifique se está no projeto correto

### Erro: "Categoria não encontrada"
- Verifique se o ID da categoria está correto
- Recarregue a página

### Erro: "Erro ao salvar"
- Verifique a conexão com o Supabase
- Verifique se todos os campos obrigatórios estão preenchidos

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs no console do navegador
2. Verifique os logs no painel do Supabase
3. Teste a conexão com o Supabase 