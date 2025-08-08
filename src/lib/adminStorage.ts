// Sistema de armazenamento local para dados do admin
// Isso será substituído pelo Supabase quando configurado

export interface AdminCategory {
  id: string
  name: string
  description: string
  type: 'daily' | 'session'
  sessions: number
  isPremium: boolean
  isActive: boolean
  createdAt: string
  totalContent: number
  totalViews: number
}

export interface AdminContent {
  id: string
  sessionNumber: number
  title: string
  date: string
  imageUrl?: string // URL da imagem do conteúdo
  text: string
  reflection: string
  question: string
  isPublished: boolean
  views: number
  liturgicalYear?: 'A' | 'B' | 'C' // Ano litúrgico
}

// Dados iniciais mockados
const initialCategories: AdminCategory[] = [
  {
    id: '1',
    name: 'Evangelho do Dia',
    description: 'Reflexões diárias sobre o Evangelho',
    type: 'daily',
    sessions: 7,
    isPremium: false,
    isActive: true,
    createdAt: '2024-01-01',
    totalContent: 7,
    totalViews: 1250
  },
  {
    id: '2',
    name: 'Oração e Meditação',
    description: 'Guias de oração e técnicas de meditação',
    type: 'session',
    sessions: 12,
    isPremium: true,
    isActive: true,
    createdAt: '2024-01-05',
    totalContent: 12,
    totalViews: 890
  },
  {
    id: '3',
    name: 'Estudo Bíblico',
    description: 'Estudos profundos da Bíblia',
    type: 'session',
    sessions: 8,
    isPremium: true,
    isActive: true,
    createdAt: '2024-01-10',
    totalContent: 8,
    totalViews: 650
  },
  {
    id: '4',
    name: 'Vida Cristã',
    description: 'Aplicação prática dos princípios cristãos',
    type: 'session',
    sessions: 10,
    isPremium: true,
    isActive: false,
    createdAt: '2024-01-15',
    totalContent: 5,
    totalViews: 320
  }
]

const initialContent: Record<string, AdminContent[]> = {
  '1': [
    {
      id: '1',
      sessionNumber: 1,
      title: 'Domingo - Mateus 5:1-12',
      date: '2024-01-15',
      text: 'As bem-aventuranças nos mostram o caminho da felicidade verdadeira. Jesus nos ensina que a verdadeira alegria não vem das riquezas materiais, mas da comunhão com Deus.',
      reflection: 'Como posso aplicar as bem-aventuranças em minha vida diária? Que mudanças preciso fazer para seguir este caminho de felicidade?',
      question: 'Qual bem-aventurança mais me desafia e por quê?',
      isPublished: true,
      views: 45
    },
    {
      id: '2',
      sessionNumber: 2,
      title: 'Segunda-feira - Mateus 5:13-16',
      date: '2024-01-16',
      text: 'Jesus nos chama para ser sal da terra e luz do mundo. Como cristãos, temos a responsabilidade de influenciar positivamente o mundo ao nosso redor.',
      reflection: 'De que forma posso ser sal e luz na minha família, trabalho e comunidade? Como posso demonstrar o amor de Cristo através das minhas ações?',
      question: 'Que diferença estou fazendo no mundo como sal e luz?',
      isPublished: true,
      views: 38
    }
  ],
  '2': [
    {
      id: '1',
      sessionNumber: 1,
      title: 'Introdução à Oração',
      date: '2024-01-15',
      text: 'A oração é a comunicação direta com Deus. É através dela que fortalecemos nossa relação com o Pai e encontramos paz interior.',
      reflection: 'Como posso melhorar minha vida de oração? Que momentos do dia posso dedicar exclusivamente à comunicação com Deus?',
      question: 'Qual é o maior obstáculo na minha vida de oração?',
      isPublished: true,
      views: 67
    },
    {
      id: '2',
      sessionNumber: 2,
      title: 'Técnicas de Meditação Cristã',
      date: '2024-01-16',
      text: 'A meditação cristã é diferente da meditação oriental. Focamos na Palavra de Deus e na presença do Espírito Santo.',
      reflection: 'Como posso incorporar a meditação cristã em minha rotina diária? Que benefícios espirituais posso esperar?',
      question: 'Que passos práticos posso dar para começar a meditar na Palavra?',
      isPublished: true,
      views: 52
    }
  ],
  '3': [
    {
      id: '1',
      sessionNumber: 1,
      title: 'Gênesis - A Criação',
      date: '2024-01-15',
      text: 'No princípio, Deus criou os céus e a terra. Este estudo nos leva a refletir sobre o poder criador de Deus e nosso papel como mordomos da criação.',
      reflection: 'Como posso ser um melhor mordomo da criação de Deus? Que responsabilidades tenho para com o meio ambiente?',
      question: 'Como a compreensão da criação afeta minha visão de mundo?',
      isPublished: true,
      views: 89
    },
    {
      id: '2',
      sessionNumber: 2,
      title: 'Êxodo - A Libertação',
      date: '2024-01-16',
      text: 'A história do Êxodo mostra como Deus liberta seu povo da escravidão. É uma metáfora poderosa para nossa libertação do pecado.',
      reflection: 'Que "escravidões" preciso ser libertado em minha vida? Como posso cooperar com Deus neste processo?',
      question: 'Que lições do Êxodo posso aplicar em minha jornada espiritual?',
      isPublished: false,
      views: 0
    }
  ],
  '4': [
    {
      id: '1',
      sessionNumber: 1,
      title: 'Virtudes Cristãs',
      date: '2024-01-15',
      text: 'As virtudes cristãs são frutos do Espírito Santo em nossa vida. Amor, alegria, paz, paciência, benignidade, bondade, fidelidade, mansidão e domínio próprio.',
      reflection: 'Quais virtudes preciso desenvolver mais? Como posso cultivar estas qualidades em minha vida diária?',
      question: 'Que virtude cristã mais me desafia e por quê?',
      isPublished: true,
      views: 34
    }
  ]
}

// Funções para gerenciar dados no localStorage
export const adminStorage = {
  // Categorias
  getCategories: (): AdminCategory[] => {
    if (typeof window === 'undefined') return initialCategories
    
    const stored = localStorage.getItem('admin_categories')
    if (!stored) {
      localStorage.setItem('admin_categories', JSON.stringify(initialCategories))
      return initialCategories
    }
    
    try {
      return JSON.parse(stored)
    } catch {
      return initialCategories
    }
  },

  saveCategories: (categories: AdminCategory[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem('admin_categories', JSON.stringify(categories))
  },

  // Conteúdo por categoria
  getContent: (categoryId: string): AdminContent[] => {
    if (typeof window === 'undefined') return initialContent[categoryId] || []
    
    const stored = localStorage.getItem(`admin_content_${categoryId}`)
    if (!stored) {
      const initial = initialContent[categoryId] || []
      localStorage.setItem(`admin_content_${categoryId}`, JSON.stringify(initial))
      return initial
    }
    
    try {
      return JSON.parse(stored)
    } catch {
      return initialContent[categoryId] || []
    }
  },

  saveContent: (categoryId: string, content: AdminContent[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(`admin_content_${categoryId}`, JSON.stringify(content))
  },

  // Reset para dados iniciais
  resetToInitial: (): void => {
    if (typeof window === 'undefined') return
    localStorage.removeItem('admin_categories')
    Object.keys(initialContent).forEach(categoryId => {
      localStorage.removeItem(`admin_content_${categoryId}`)
    })
  }
} 