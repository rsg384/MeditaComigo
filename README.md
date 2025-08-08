# MeditaComigo 📱

Um aplicativo SaaS Web para meditação e reflexão espiritual em grupo, com design moderno inspirado em apps premium como Paired, SumOne, Headspace e Calm.

## 🎯 Visão Geral

O MeditaComigo conecta pessoas através de grupos privados para compartilhar reflexões diárias sobre conteúdo espiritual. O app oferece uma experiência mobile-first com gamificação sutil para estimular o engajamento e a viralidade.

## ✨ Funcionalidades Principais

### 🔐 Autenticação e Perfil
- Login/Cadastro via e-mail e senha
- Perfil personalizado com avatar
- Código de convite único para cada usuário
- Sistema de streaks e conquistas

### 📖 Conteúdo Espiritual
- Evangelho do dia com reflexões
- Perguntas estimuladoras para discussão
- Conteúdo premium para assinantes
- Sistema de favoritos

### 👥 Grupos e Comunidade
- Criação de grupos privados
- Convites por link/código
- Comentários em tempo real
- Notificações push

### 🎮 Gamificação
- Missões semanais
- Medalhas e selos espirituais
- Ranking semanal
- Reflexões bônus por compartilhamento

### 📱 PWA Mobile-First
- Design responsivo otimizado para mobile
- Instalação como app nativo
- Funcionalidades offline
- Animações suaves

## 🛠️ Stack Tecnológica

### Frontend
- **Next.js 14+** (App Router)
- **TypeScript**
- **TailwindCSS** + Design System personalizado
- **Framer Motion** (animações)
- **React Hook Form** + **Zod** (validação)
- **Sonner** (toasts)
- **Lucide React** (ícones)

### Backend & Database
- **Supabase** (Auth + Database + Real-time)
- **PostgreSQL** com Row Level Security
- **Storage** para upload de avatares

### Mobile & PWA
- **PWA** otimizado para mobile
- **Service Worker** para cache offline
- **Manifest** completo
- **Touch gestures** e haptic feedback

## 🎨 Design System

### Paleta de Cores Espiritual
```css
/* Cores primárias - Tons terrosos e serenos */
--sage: #87A96B;      /* Verde sage principal */
--sage-light: #A4C3A2; 
--sage-dark: #6B8E5A;

/* Cores secundárias */
--warm-beige: #F5F1E8;
--cream: #FFFEF7;
--soft-brown: #8B7355;
--deep-brown: #5D4E37;

/* Acentos */
--gold: #D4A574;
--soft-purple: #B8A9C9;
--gentle-blue: #A8C8D8;
```

### Componentes Base
- **Cards** com glassmorphism sutil
- **Botões** com estados hápticos
- **Inputs** com focus suave
- **Animações** microinterações

## 🚀 Instalação e Configuração

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn
- Conta no Supabase

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/meditacomigo.git
cd meditacomigo
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

### 4. Configure o Supabase
1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute os scripts SQL para criar as tabelas (veja `database/schema.sql`)
3. Configure as políticas RLS
4. Configure o Auth com providers desejados

### 5. Execute o projeto
```bash
npm run dev
```

O app estará disponível em `http://localhost:8080`

## 📊 Estrutura do Banco de Dados

### Tabelas Principais
- `profiles` - Perfis dos usuários
- `groups` - Grupos de meditação
- `group_members` - Membros dos grupos
- `subjects` - Assuntos de meditação
- `daily_content` - Conteúdo diário
- `comments` - Comentários
- `diary` - Diário de reflexões
- `missions` - Missões e desafios
- `badges` - Medalhas e selos

## 📱 Funcionalidades Mobile

### PWA Features
- Instalação como app nativo
- Funcionalidades offline
- Push notifications
- Haptic feedback
- Touch gestures

### Otimizações Mobile
- Lazy loading de imagens
- Virtual scrolling
- Debounce em searches
- Keyboard handling inteligente

## 🎮 Sistema de Gamificação

### Missões Semanais
- "Comente 7 dias seguidos"
- "Convide 3 novos amigos"
- "Participe de 5 grupos"

### Medalhas Espirituais
- **Discípulo Fiel** → 7 dias seguidos
- **Pescador de Homens** → 10 convites aceitos
- **Construtor de Comunidade** → 3 grupos ativos

### Recompensas
- Conteúdo extra desbloqueado
- Reflexões bônus
- Selos virtuais
- Versículos especiais

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento (porta 8080)
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run lint         # Linting
```

## 📁 Estrutura do Projeto

```
meditacomigo/
├── src/
│   ├── app/                 # App Router (Next.js 14)
│   │   ├── dashboard/       # Dashboard principal
│   │   ├── groups/          # Páginas de grupos
│   │   ├── auth/            # Autenticação
│   │   └── globals.css      # Estilos globais
│   ├── components/          # Componentes React
│   │   ├── auth/           # Componentes de auth
│   │   ├── onboarding/     # Onboarding
│   │   ├── groups/         # Componentes de grupos
│   │   └── ui/             # Componentes base
│   ├── lib/                # Utilitários
│   │   ├── supabase.ts     # Configuração Supabase
│   │   └── utils.ts        # Funções utilitárias
│   └── types/              # Tipos TypeScript
├── public/                 # Arquivos estáticos
│   ├── manifest.json       # PWA manifest
│   └── icons/             # Ícones PWA
├── database/              # Scripts SQL
└── docs/                  # Documentação
```

## 🎯 Roadmap

### Fase 1: MVP (Atual)
- ✅ Sistema de autenticação
- ✅ Dashboard principal
- ✅ Visualização de conteúdo
- ✅ Criação de grupos básica
- ✅ Sistema de comentários

### Fase 2: Polish & UX
- 🔄 Design system completo
- 🔄 Animações e microinterações
- 🔄 Otimizações mobile
- 🔄 Real-time updates
- 🔄 Sistema de notificações

### Fase 3: Advanced Features
- 📋 Upload de avatares
- 📋 Sistema de convites aprimorado
- 📋 Gamificação completa
- 📋 Compartilhamento social
- 📋 Analytics e métricas

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- Inspiração nos apps: Headspace, Paired, SumOne, Calm
- Comunidade Next.js e Supabase
- Designers e desenvolvedores da comunidade open source

## 📞 Suporte

Para dúvidas ou suporte:
- 📧 Email: suporte@meditacomigo.com
- 💬 Discord: [Link do servidor]
- 📱 Twitter: [@meditacomigo]

---

**MeditaComigo** - Medite junto, cresça em comunidade 🙏✨ 