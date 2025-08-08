import { createClient } from '@supabase/supabase-js'
import { AdminCategory, AdminContent } from './adminStorage'

// Configuração do Supabase
const supabaseUrl = 'https://ugbianrqmnnamczwvjhi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnYmlhbnJxbW5uYW1jend2amhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1MzUxNDgsImV4cCI6MjA3MDExMTE0OH0.AO7zay7TQki4NWKMcb1v4IUomcSivTK0fNtIHPWtNfI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Funções de mapeamento entre camelCase e snake_case
const mapCategoryToDb = (category: Omit<AdminCategory, 'id'>) => ({
  name: category.name,
  description: category.description,
  type: category.type,
  sessions: category.sessions,
  is_premium: category.isPremium,
  is_active: category.isActive,
  total_content: category.totalContent,
  total_views: category.totalViews
})

const mapCategoryFromDb = (dbCategory: any): AdminCategory => ({
  id: dbCategory.id,
  name: dbCategory.name,
  description: dbCategory.description,
  type: dbCategory.type,
  sessions: dbCategory.sessions,
  isPremium: dbCategory.is_premium,
  isActive: dbCategory.is_active,
  createdAt: dbCategory.created_at,
  totalContent: dbCategory.total_content,
  totalViews: dbCategory.total_views
})

const mapContentToDb = (content: Omit<AdminContent, 'id'>) => ({
  session_number: content.sessionNumber,
  title: content.title,
  date: content.date,
  image_url: content.imageUrl,
  text: content.text,
  reflection: content.reflection,
  question: content.question,
  is_published: content.isPublished,
  views: content.views,
  liturgical_year: content.liturgicalYear
})

const mapContentFromDb = (dbContent: any): AdminContent => ({
  id: dbContent.id,
  sessionNumber: dbContent.session_number,
  title: dbContent.title,
  date: dbContent.date,
  imageUrl: dbContent.image_url,
  text: dbContent.text,
  reflection: dbContent.reflection,
  question: dbContent.question,
  isPublished: dbContent.is_published,
  views: dbContent.views,
  liturgicalYear: dbContent.liturgical_year
})

// Funções para gerenciar dados do admin no Supabase
export const adminSupabase = {
  // Categorias
  getCategories: async (): Promise<AdminCategory[]> => {
    try {
      const { data, error } = await supabase
        .from('admin_categories')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Erro ao buscar categorias:', error)
        return []
      }

      return (data || []).map(mapCategoryFromDb)
    } catch (error) {
      console.error('Erro ao buscar categorias:', error)
      return []
    }
  },

  saveCategory: async (category: Omit<AdminCategory, 'id'>): Promise<AdminCategory | null> => {
    try {
      const dbCategory = mapCategoryToDb(category)
      const { data, error } = await supabase
        .from('admin_categories')
        .insert(dbCategory)
        .select()
        .single()

      if (error) {
        console.error('Erro ao salvar categoria:', error)
        return null
      }

      return mapCategoryFromDb(data)
    } catch (error) {
      console.error('Erro ao salvar categoria:', error)
      return null
    }
  },

  updateCategory: async (id: string, updates: Partial<AdminCategory>): Promise<AdminCategory | null> => {
    try {
      const dbUpdates = mapCategoryToDb(updates as Omit<AdminCategory, 'id'>)
      const { data, error } = await supabase
        .from('admin_categories')
        .update(dbUpdates)
        .eq('id', id)
        .select()
        .single()

      if (error) {
        console.error('Erro ao atualizar categoria:', error)
        return null
      }

      return mapCategoryFromDb(data)
    } catch (error) {
      console.error('Erro ao atualizar categoria:', error)
      return null
    }
  },

  deleteCategory: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('admin_categories')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Erro ao deletar categoria:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Erro ao deletar categoria:', error)
      return false
    }
  },

  // Conteúdo por categoria
  getContent: async (categoryId: string): Promise<AdminContent[]> => {
    try {
      const { data, error } = await supabase
        .from('admin_content')
        .select('*')
        .eq('category_id', categoryId)
        .order('session_number', { ascending: true })

      if (error) {
        console.error('Erro ao buscar conteúdo:', error)
        return []
      }

      return (data || []).map(mapContentFromDb)
    } catch (error) {
      console.error('Erro ao buscar conteúdo:', error)
      return []
    }
  },

  saveContent: async (content: Omit<AdminContent, 'id'> & { categoryId: string }): Promise<AdminContent | null> => {
    try {
      console.log('🔧 saveContent iniciado com dados:', {
        categoryId: content.categoryId,
        title: content.title,
        hasImage: !!content.imageUrl,
        imageSize: content.imageUrl?.length || 0
      })
      
      const dbContent = mapContentToDb(content)
      
      console.log('🔄 Dados mapeados para DB:', {
        category_id: dbContent.category_id,
        title: dbContent.title,
        hasImage: !!dbContent.image_url,
        imageSize: dbContent.image_url?.length || 0
      })
      
      const { data, error } = await supabase
        .from('admin_content')
        .insert({
          ...dbContent,
          category_id: content.categoryId
        })
        .select()
        .single()

      console.log('📊 Resposta do Supabase - data:', data)
      console.log('📊 Resposta do Supabase - error:', error)

      if (error) {
        console.error('❌ Erro ao salvar conteúdo:', error)
        return null
      }

      const mappedContent = mapContentFromDb(data)
      console.log('🔄 Conteúdo mapeado de volta:', mappedContent)
      
      return mappedContent
    } catch (error) {
      console.error('💥 Erro geral ao salvar conteúdo:', error)
      return null
    }
  },

  updateContent: async (id: string, updates: Partial<AdminContent>): Promise<AdminContent | null> => {
    try {
      console.log('🔧 updateContent iniciado com dados:', {
        id,
        title: updates.title,
        hasImage: !!updates.imageUrl,
        imageSize: updates.imageUrl?.length || 0
      })
      
      const dbUpdates = mapContentToDb(updates as Omit<AdminContent, 'id'>)
      
      console.log('🔄 Dados mapeados para DB:', {
        title: dbUpdates.title,
        hasImage: !!dbUpdates.image_url,
        imageSize: dbUpdates.image_url?.length || 0
      })
      
      const { data, error } = await supabase
        .from('admin_content')
        .update(dbUpdates)
        .eq('id', id)
        .select()
        .single()

      console.log('📊 Resposta do Supabase - data:', data)
      console.log('📊 Resposta do Supabase - error:', error)

      if (error) {
        console.error('❌ Erro ao atualizar conteúdo:', error)
        return null
      }

      const mappedContent = mapContentFromDb(data)
      console.log('🔄 Conteúdo mapeado de volta:', mappedContent)
      
      return mappedContent
    } catch (error) {
      console.error('💥 Erro geral ao atualizar conteúdo:', error)
      return null
    }
  },

  deleteContent: async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('admin_content')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Erro ao deletar conteúdo:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Erro ao deletar conteúdo:', error)
      return false
    }
  },

  // Função para calcular o ano litúrgico baseado na data
  getLiturgicalYear: (date: Date): 'A' | 'B' | 'C' => {
    const year = date.getFullYear()
    // Ano A: 2024, 2027, 2030, etc.
    // Ano B: 2025, 2028, 2031, etc.
    // Ano C: 2026, 2029, 2032, etc.
    const cycle = (year - 2024) % 3
    return cycle === 0 ? 'A' : cycle === 1 ? 'B' : 'C'
  },

  // Função para calcular a sessão baseada no dia da semana
  getSessionNumber: (date: Date): number => {
    const dayOfWeek = date.getDay() // 0 = Domingo, 1 = Segunda, etc.
    // Domingo = Sessão 1, Segunda = Sessão 2, etc.
    return dayOfWeek === 0 ? 7 : dayOfWeek // Domingo = 7, Segunda = 1, etc.
  },

  // Buscar conteúdo do Evangelho do Dia para a data atual
  getTodayGospelContent: async (): Promise<AdminContent | null> => {
    try {
      const today = new Date()
      const todayString = today.toISOString().split('T')[0] // YYYY-MM-DD
      
      console.log('📅 Buscando Evangelho do dia para a data:', todayString)
      
      // Primeiro, buscar a categoria "Evangelho do dia"
      const { data: categories, error: categoryError } = await supabase
        .from('admin_categories')
        .select('id')
        .eq('name', 'Evangelho do dia')
        .eq('is_active', true)
        .single()

      if (categoryError || !categories) {
        console.error('Erro ao buscar categoria Evangelho do dia:', categoryError)
        return null
      }

      // Buscar conteúdo baseado na DATA ATUAL
      const { data: content, error: contentError } = await supabase
        .from('admin_content')
        .select('*')
        .eq('category_id', categories.id)
        .eq('date', todayString)
        .eq('is_published', true)
        .limit(1)

      if (contentError) {
        console.error('Erro ao buscar conteúdo do Evangelho do dia:', contentError)
        return null
      }

      if (content && content.length > 0) {
        console.log('✅ Evangelho do dia encontrado:', content[0].title)
        return mapContentFromDb(content[0])
      }

      console.log('⚠️ Nenhum conteúdo encontrado para a data:', todayString)
      return null
    } catch (error) {
      console.error('Erro ao buscar conteúdo do Evangelho do dia:', error)
      return null
    }
  },

  // Buscar conteúdo por categoria
  getContentByCategory: async (categoryId: string): Promise<AdminContent[]> => {
    try {
      const { data, error } = await supabase
        .from('admin_content')
        .select('*')
        .eq('category_id', categoryId)
        .eq('is_published', true)
        .order('session_number', { ascending: true })

      if (error) {
        console.error('Erro ao buscar conteúdo por categoria:', error)
        return []
      }

      return (data || []).map(mapContentFromDb)
    } catch (error) {
      console.error('Erro ao buscar conteúdo por categoria:', error)
      return []
    }
  },

  // Buscar conteúdo atual por categoria (com lógica baseada na data para Evangelho do dia)
  getCurrentContentByCategory: async (categoryId: string, categoryName?: string): Promise<AdminContent | null> => {
    try {
      // Se for "Evangelho do dia", buscar conteúdo da data atual
      if (categoryName === 'Evangelho do dia') {
        const today = new Date()
        const todayString = today.toISOString().split('T')[0] // YYYY-MM-DD
        
        console.log('📅 Buscando conteúdo atual para Evangelho do dia na data:', todayString)

        const { data, error } = await supabase
          .from('admin_content')
          .select('*')
          .eq('category_id', categoryId)
          .eq('date', todayString)
          .eq('is_published', true)
          .limit(1)

        if (error) {
          console.error('Erro ao buscar conteúdo atual:', error)
          return null
        }

        if (data && data.length > 0) {
          console.log('✅ Conteúdo atual encontrado:', data[0].title)
          return mapContentFromDb(data[0])
        }

        console.log('⚠️ Nenhum conteúdo atual encontrado para a data:', todayString)
        return null
      }

      // Para outras categorias, buscar o primeiro conteúdo publicado
      const { data, error } = await supabase
        .from('admin_content')
        .select('*')
        .eq('category_id', categoryId)
        .eq('is_published', true)
        .order('session_number', { ascending: true })
        .limit(1)

      if (error) {
        console.error('Erro ao buscar conteúdo por categoria:', error)
        return null
      }

      return data && data.length > 0 ? mapContentFromDb(data[0]) : null
    } catch (error) {
      console.error('Erro ao buscar conteúdo atual por categoria:', error)
      return null
    }
  },

  // Inicializar dados padrão
  initializeDefaultData: async (): Promise<void> => {
    try {
      // Verificar se já existem categorias
      const { data: existingCategories } = await supabase
        .from('admin_categories')
        .select('id')
        .limit(1)

      if (existingCategories && existingCategories.length > 0) {
        console.log('Dados já inicializados')
        return
      }

      // Dados padrão para categorias
      const defaultCategories = [
        {
          name: 'Evangelho do Dia',
          description: 'Reflexões diárias sobre o Evangelho',
          type: 'daily',
          sessions: 7,
          isPremium: false,
          isActive: true,
          totalContent: 0,
          totalViews: 0
        },
        {
          name: 'Oração e Meditação',
          description: 'Guias de oração e técnicas de meditação',
          type: 'session',
          sessions: 12,
          isPremium: true,
          isActive: true,
          totalContent: 0,
          totalViews: 0
        },
        {
          name: 'Estudo Bíblico',
          description: 'Estudos profundos da Bíblia',
          type: 'session',
          sessions: 8,
          isPremium: true,
          isActive: true,
          totalContent: 0,
          totalViews: 0
        },
        {
          name: 'Vida Cristã',
          description: 'Aplicação prática dos princípios cristãos',
          type: 'session',
          sessions: 10,
          isPremium: true,
          isActive: false,
          totalContent: 0,
          totalViews: 0
        }
      ]

      // Inserir categorias padrão
      for (const category of defaultCategories) {
        await adminSupabase.saveCategory(category)
      }

      console.log('Dados padrão inicializados com sucesso')
    } catch (error) {
      console.error('Erro ao inicializar dados padrão:', error)
    }
  }
} 