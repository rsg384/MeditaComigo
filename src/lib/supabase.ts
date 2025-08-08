import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ugbianrqmnnamczwvjhi.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnYmlhbnJxbW5uYW1jend2amhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1MzUxNDgsImV4cCI6MjA3MDExMTE0OH0.AO7zay7TQki4NWKMcb1v4IUomcSivTK0fNtIHPWtNfI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos TypeScript para o banco de dados
export interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  invite_code: string
  bio?: string
  phone?: string
  location?: string
  created_at: string
  updated_at: string
  is_premium: boolean
  streak_days: number
  total_comments: number
  total_groups: number
  total_entries?: number
  badges_count?: number
  join_date?: string
}

export interface Group {
  id: string
  name: string
  subject_id: string
  creator_id: string
  created_at: string
  updated_at: string
  is_active: boolean
  member_count: number
}

export interface GroupMember {
  id: string
  group_id: string
  user_id: string
  joined_at: string
  is_admin: boolean
}

export interface Subject {
  id: string
  name: string
  description?: string
  access_type: 'free' | 'premium'
  created_at: string
  updated_at: string
}

export interface DailyContent {
  id: string
  subject_id: string
  date: string
  title: string
  text: string
  reflection: string
  question: string
  created_at: string
  updated_at: string
}

export interface Comment {
  id: string
  group_id: string
  user_id: string
  content: string
  created_at: string
  updated_at: string
  user?: Profile
}

export interface Diary {
  id: string
  subject_id: string
  user_id: string
  date: string
  content_json: any
  created_at: string
  updated_at: string
}

export interface Mission {
  id: string
  title: string
  description: string
  type: 'daily' | 'weekly' | 'monthly'
  criteria: number
  reward: string
  is_active: boolean
  created_at: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  criteria: string
  created_at: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  earned_at: string
  badge?: Badge
}

export interface DiaryEntry {
  id: string
  user_id: string
  title: string
  content: string
  mood: string
  tags: string[]
  group_name: string
  likes: number
  comments: number
  created_at: string
  updated_at: string
  date?: string // Para compatibilidade com dados existentes
  fullContent?: string // Para compatibilidade com dados existentes
}

// Funções utilitárias para o Supabase
export const auth = {
  signUp: async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    return { data, error }
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser()
    return { user, error }
  },
}

export const profiles = {
  getProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    return { data, error }
  },

  updateProfile: async (userId: string, updates: Partial<Profile>) => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    return { data, error }
  },

  getProfileByInviteCode: async (inviteCode: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('invite_code', inviteCode)
      .single()
    return { data, error }
  },
}

export const groups = {
  createGroup: async (name: string, subjectId: string, creatorId: string) => {
    const { data, error } = await supabase
      .from('groups')
      .insert({
        name,
        subject_id: subjectId,
        creator_id: creatorId,
      })
      .select()
      .single()
    return { data, error }
  },

  getGroupsByUser: async (userId: string) => {
    const { data, error } = await supabase
      .from('group_members')
      .select(`
        group_id,
        groups (*)
      `)
      .eq('user_id', userId)
    return { data, error }
  },

  joinGroup: async (groupId: string, userId: string) => {
    const { data, error } = await supabase
      .from('group_members')
      .insert({
        group_id: groupId,
        user_id: userId,
      })
      .select()
      .single()
    return { data, error }
  },
}

export const comments = {
  getComments: async (groupId: string, date: string) => {
    const { data, error } = await supabase
      .from('comments')
      .select(`
        *,
        profiles (*)
      `)
      .eq('group_id', groupId)
      .eq('date', date)
      .order('created_at', { ascending: true })
    return { data, error }
  },

  addComment: async (groupId: string, userId: string, content: string, date: string) => {
    const { data, error } = await supabase
      .from('comments')
      .insert({
        group_id: groupId,
        user_id: userId,
        content,
        date,
      })
      .select()
      .single()
    return { data, error }
  },
}

export const content = {
  getDailyContent: async (subjectId: string, date: string) => {
    const { data, error } = await supabase
      .from('daily_content')
      .select('*')
      .eq('subject_id', subjectId)
      .eq('date', date)
      .single()
    return { data, error }
  },

  getSubjects: async () => {
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .order('name')
    return { data, error }
  },
}

export const diary = {
  getEntries: async (userId: string) => {
    const { data, error } = await supabase
      .from('diary_entries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    return { data, error }
  },

  createEntry: async (entry: {
    user_id: string
    title: string
    content: string
    mood: string
    tags: string[]
    group: string
  }) => {
    const { data, error } = await supabase
      .from('diary_entries')
      .insert({
        user_id: entry.user_id,
        title: entry.title,
        content: entry.content,
        mood: entry.mood,
        tags: entry.tags,
        group_name: entry.group,
        likes: 0,
        comments: 0
      })
      .select()
      .single()
    return { data, error }
  },

  updateEntry: async (entryId: string, updates: Partial<DiaryEntry>) => {
    const { data, error } = await supabase
      .from('diary_entries')
      .update(updates)
      .eq('id', entryId)
      .select()
      .single()
    return { data, error }
  },

  deleteEntry: async (entryId: string) => {
    const { error } = await supabase
      .from('diary_entries')
      .delete()
      .eq('id', entryId)
    return { error }
  },

  likeEntry: async (entryId: string) => {
    // Primeiro, buscar a entrada atual para obter o número de likes
    const { data: currentEntry, error: fetchError } = await supabase
      .from('diary_entries')
      .select('likes')
      .eq('id', entryId)
      .single()
    
    if (fetchError) {
      return { data: null, error: fetchError }
    }
    
    // Incrementar likes
    const { data, error } = await supabase
      .from('diary_entries')
      .update({ likes: (currentEntry.likes || 0) + 1 })
      .eq('id', entryId)
      .select()
      .single()
    return { data, error }
  }
} 

// Função para verificar acesso premium
export const checkPremiumAccess = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('user_premium_access')
      .select('*')
      .eq('user_id', userId)
      .eq('is_premium', true)
      .gte('premium_until', new Date().toISOString())
      .single()
      
    return { hasAccess: !!data, error }
  } catch (error) {
    console.error('Erro ao verificar acesso premium:', error)
    return { hasAccess: false, error }
  }
}

// Função para atualizar status premium
export const updatePremiumStatus = async (email: string, isPremium: boolean, transactionId?: string) => {
  try {
    const { data, error } = await supabase
      .from('user_premium_access')
      .upsert({
        email,
        is_premium: isPremium,
        premium_until: isPremium ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() : null, // 30 dias
        kiwify_transaction_id: transactionId,
        updated_at: new Date().toISOString()
      })
      
    return { data, error }
  } catch (error) {
    console.error('Erro ao atualizar status premium:', error)
    return { data: null, error }
  }
} 

// Interface para notificações
export interface UserNotification {
  id: string
  userId: string
  fromUserId?: string
  fromUserName?: string
  type: 'group_invite' | 'message' | 'like' | 'comment' | 'system'
  title: string
  message: string
  data?: any
  isRead: boolean
  createdAt: string
  updatedAt: string
}

// Funções para notificações
export const notifications = {
  // Enviar notificação
  async sendNotification(
    userId: string,
    type: UserNotification['type'],
    title: string,
    message: string,
    fromUserId?: string,
    fromUserName?: string,
    data?: any
  ) {
    try {
      const { data: notification, error } = await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          from_user_id: fromUserId,
          from_user_name: fromUserName,
          type,
          title,
          message,
          data: data ? JSON.stringify(data) : null
        })
        .select()
        .single()

      if (error) {
        console.error('Erro ao enviar notificação:', error)
        return { data: null, error }
      }

      return { data: notification, error: null }
    } catch (error) {
      console.error('Erro ao enviar notificação:', error)
      return { data: null, error }
    }
  },

  // Buscar notificações do usuário
  async getUserNotifications(userId: string, limit = 50) {
    try {
      const { data, error } = await supabase
        .from('user_notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) {
        console.error('Erro ao buscar notificações:', error)
        return { data: null, error }
      }

      return { data, error: null }
    } catch (error) {
      console.error('Erro ao buscar notificações:', error)
      return { data: null, error }
    }
  },

  // Marcar notificação como lida
  async markAsRead(notificationId: string) {
    try {
      const { data, error } = await supabase
        .from('user_notifications')
        .update({ is_read: true })
        .eq('id', notificationId)
        .select()
        .single()

      if (error) {
        console.error('Erro ao marcar notificação como lida:', error)
        return { data: null, error }
      }

      return { data, error: null }
    } catch (error) {
      console.error('Erro ao marcar notificação como lida:', error)
      return { data: null, error }
    }
  },

  // Marcar todas as notificações como lidas
  async markAllAsRead(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_notifications')
        .update({ is_read: true })
        .eq('user_id', userId)
        .eq('is_read', false)

      if (error) {
        console.error('Erro ao marcar todas como lidas:', error)
        return { data: null, error }
      }

      return { data, error: null }
    } catch (error) {
      console.error('Erro ao marcar todas como lidas:', error)
      return { data: null, error }
    }
  },

  // Contar notificações não lidas
  async getUnreadCount(userId: string) {
    try {
      const { count, error } = await supabase
        .from('user_notifications')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('is_read', false)

      if (error) {
        console.error('Erro ao contar notificações não lidas:', error)
        return { count: 0, error }
      }

      return { count: count || 0, error: null }
    } catch (error) {
      console.error('Erro ao contar notificações não lidas:', error)
      return { count: 0, error }
    }
  }
} 