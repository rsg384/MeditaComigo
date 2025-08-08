import { createClient } from '@supabase/supabase-js'
import { 
  Group, 
  GroupMember, 
  GroupComment, 
  CommentLike, 
  GroupSettings,
  CreateGroupData,
  UpdateGroupData,
  CreateGroupMemberData,
  CreateGroupCommentData,
  CreateGroupSettingsData
} from './groupTypes'

const supabaseUrl = 'https://ugbianrqmnnamczwvjhi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnYmlhbnJxbW5uYW1jend2amhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1MzUxNDgsImV4cCI6MjA3MDExMTE0OH0.AO7zay7TQki4NWKMcb1v4IUomcSivTK0fNtIHPWtNfI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Funções de mapeamento entre camelCase e snake_case
const mapGroupToDb = (group: CreateGroupData) => ({
  name: group.name,
  description: group.description,
  category_id: group.categoryId,
  is_private: group.isPrivate,
  max_members: group.maxMembers,
  created_by: group.createdBy,
  schedule_days: group.scheduleDays
})

const mapGroupFromDb = (dbGroup: any): Group => ({
  id: dbGroup.id,
  name: dbGroup.name,
  description: dbGroup.description,
  categoryId: dbGroup.category_id,
  inviteCode: dbGroup.invite_code,
  isPrivate: dbGroup.is_private,
  maxMembers: dbGroup.max_members,
  createdBy: dbGroup.created_by,
  createdAt: dbGroup.created_at,
  updatedAt: dbGroup.updated_at,
  scheduleDays: dbGroup.schedule_days,
  memberCount: dbGroup.member_count,
  category: dbGroup.category,
  currentUserRole: dbGroup.currentUserRole || 'member'
})

const mapGroupMemberToDb = (member: CreateGroupMemberData) => ({
  group_id: member.groupId,
  user_id: member.userId,
  role: member.role
})

const mapGroupMemberFromDb = (dbMember: any): GroupMember => ({
  id: dbMember.id,
  groupId: dbMember.group_id,
  userId: dbMember.user_id,
  role: dbMember.role,
  isActive: dbMember.is_active,
  joinedAt: dbMember.joined_at,
  user: {
    id: dbMember.user_id,
    name: `Usuário ${dbMember.user_id.slice(0, 8)}`, // Nome temporário
    email: `usuario@temp.com`, // Email temporário
    avatar: undefined
  }
})

const mapGroupCommentToDb = (comment: CreateGroupCommentData) => ({
  group_id: comment.groupId,
  user_id: comment.userId,
  content: comment.content,
  parent_id: comment.parentId
})

const mapGroupCommentFromDb = (dbComment: any): GroupComment => ({
  id: dbComment.id,
  groupId: dbComment.group_id,
  userId: dbComment.user_id,
  content: dbComment.content,
  parentId: dbComment.parent_id,
  likesCount: dbComment.likes_count || 0,
  createdAt: dbComment.created_at,
  updatedAt: dbComment.updated_at,
  user: {
    id: dbComment.user_id,
    name: `Usuário ${dbComment.user_id.slice(0, 8)}`, // Nome temporário
    avatar: undefined
  },
  isLiked: dbComment.is_liked || false,
  replies: dbComment.replies || []
})

const mapGroupSettingsToDb = (settings: CreateGroupSettingsData) => ({
  group_id: settings.groupId,
  allow_new_members: settings.allowNewMembers,
  require_approval: settings.requireApproval,
  allow_comments: settings.allowComments,
  allow_likes: settings.allowLikes,
  auto_approve_comments: settings.autoApproveComments
})

const mapGroupSettingsFromDb = (dbSettings: any): GroupSettings => ({
  id: dbSettings.id,
  groupId: dbSettings.group_id,
  allowNewMembers: dbSettings.allow_new_members,
  requireApproval: dbSettings.require_approval,
  allowComments: dbSettings.allow_comments,
  allowLikes: dbSettings.allow_likes,
  autoApproveComments: dbSettings.auto_approve_comments,
  createdAt: dbSettings.created_at,
  updatedAt: dbSettings.updated_at
})

// Funções para gerenciar grupos
export const groupSupabase = {
  // Grupos
  createGroup: async (groupData: CreateGroupData): Promise<Group | null> => {
    try {
      const dbGroup = mapGroupToDb(groupData)
      
      // Gerar código de convite único
      const { data: inviteCode } = await supabase.rpc('generate_invite_code')
      
      const { data, error } = await supabase
        .from('groups')
        .insert({
          ...dbGroup,
          invite_code: inviteCode
        })
        .select('*')
        .single()

      if (error) {
        console.error('Erro ao criar grupo:', error)
        return null
      }

      // Buscar categoria separadamente
      if (data.category_id) {
        const { data: categoryData } = await supabase
          .from('admin_categories')
          .select('id, name, description')
          .eq('id', data.category_id)
          .single()
        
        data.category = categoryData
      }

      // Contar membros
      const { count: memberCount } = await supabase
        .from('group_members')
        .select('*', { count: 'exact', head: true })
        .eq('group_id', data.id)

      data.member_count = memberCount || 0

      return mapGroupFromDb(data)
    } catch (error) {
      console.error('Erro ao criar grupo:', error)
      return null
    }
  },

  getGroups: async (userId?: string): Promise<Group[]> => {
    try {
      let groups: any[] = []

      if (userId) {
        // Buscar todos os grupos onde o usuário é membro
        const { data: memberGroups, error: memberError } = await supabase
          .from('group_members')
          .select(`
            group_id,
            role,
            groups (*)
          `)
          .eq('user_id', userId)
          .eq('is_active', true)

        if (memberError) {
          console.error('Erro ao buscar grupos do usuário:', memberError)
          return []
        }

        // Extrair os grupos dos dados de membros
        const memberGroupsList = (memberGroups || []).map(member => ({
          ...member.groups,
          currentUserRole: member.role
        }))

        // Buscar também grupos públicos que o usuário não é membro
        const { data: publicGroups, error: publicError } = await supabase
          .from('groups')
          .select('*')
          .eq('is_private', false)
          .order('created_at', { ascending: false })

        if (publicError) {
          console.error('Erro ao buscar grupos públicos:', publicError)
        } else {
          // Filtrar grupos públicos que o usuário não é membro
          const userMemberGroupIds = memberGroupsList.map((g: any) => g.id)
          const publicGroupsNotMember = (publicGroups || []).filter((group: any) => 
            !userMemberGroupIds.includes(group.id)
          ).map((group: any) => ({
            ...group,
            currentUserRole: null // Usuário não é membro
          }))

          // Combinar grupos de membro com grupos públicos
          groups = [...memberGroupsList, ...publicGroupsNotMember]
        }
      } else {
        // Se não há userId, buscar todos os grupos (para admin)
        const { data, error } = await supabase
          .from('groups')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Erro ao buscar grupos:', error)
          return []
        }

        groups = data || []
      }

      // Buscar categorias e contadores de membros para cada grupo
      const groupsWithDetails = await Promise.all(
        groups.map(async (group) => {
          // Buscar categoria
          if (group.category_id) {
            const { data: categoryData } = await supabase
              .from('admin_categories')
              .select('id, name, description')
              .eq('id', group.category_id)
              .single()
            
            group.category = categoryData
          }

          // Contar membros
          const { count: memberCount } = await supabase
            .from('group_members')
            .select('*', { count: 'exact', head: true })
            .eq('group_id', group.id)
            .eq('is_active', true)

          group.member_count = memberCount || 0

          return mapGroupFromDb(group)
        })
      )

      return groupsWithDetails
    } catch (error) {
      console.error('Erro ao buscar grupos:', error)
      return []
    }
  },

  getGroupById: async (groupId: string, userId?: string): Promise<Group | null> => {
    try {
      const { data, error } = await supabase
        .from('groups')
        .select('*')
        .eq('id', groupId)
        .single()

      if (error) {
        console.error('Erro ao buscar grupo:', error)
        return null
      }

      // Buscar categoria
      if (data.category_id) {
        const { data: categoryData } = await supabase
          .from('admin_categories')
          .select('id, name, description')
          .eq('id', data.category_id)
          .single()
        
        data.category = categoryData
      }

      // Contar membros
      const { count: memberCount } = await supabase
        .from('group_members')
        .select('*', { count: 'exact', head: true })
        .eq('group_id', data.id)

      data.member_count = memberCount || 0

      const group = mapGroupFromDb(data)

      // Se userId fornecido, buscar papel do usuário no grupo
      if (userId) {
        const { data: memberData } = await supabase
          .from('group_members')
          .select('role')
          .eq('group_id', groupId)
          .eq('user_id', userId)
          .single()

        group.currentUserRole = memberData?.role || null
      }

      return group
    } catch (error) {
      console.error('Erro ao buscar grupo:', error)
      return null
    }
  },

  updateGroup: async (groupId: string, updates: UpdateGroupData): Promise<Group | null> => {
    try {
      const dbUpdates = mapGroupToDb(updates as CreateGroupData)
      const { data, error } = await supabase
        .from('groups')
        .update(dbUpdates)
        .eq('id', groupId)
        .select('*')
        .single()

      if (error) {
        console.error('Erro ao atualizar grupo:', error)
        return null
      }

      // Buscar categoria
      if (data.category_id) {
        const { data: categoryData } = await supabase
          .from('admin_categories')
          .select('id, name, description')
          .eq('id', data.category_id)
          .single()
        
        data.category = categoryData
      }

      // Contar membros
      const { count: memberCount } = await supabase
        .from('group_members')
        .select('*', { count: 'exact', head: true })
        .eq('group_id', data.id)

      data.member_count = memberCount || 0

      return mapGroupFromDb(data)
    } catch (error) {
      console.error('Erro ao atualizar grupo:', error)
      return null
    }
  },

  deleteGroup: async (groupId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('groups')
        .delete()
        .eq('id', groupId)

      if (error) {
        console.error('Erro ao deletar grupo:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Erro ao deletar grupo:', error)
      return false
    }
  },

  // Membros
  addMember: async (memberData: CreateGroupMemberData): Promise<GroupMember | null> => {
    try {
      const dbMember = mapGroupMemberToDb(memberData)
      
      const { data, error } = await supabase
        .from('group_members')
        .insert(dbMember)
        .select('*')
        .single()

      if (error) {
        console.error('Erro ao adicionar membro:', error)
        return null
      }

      return mapGroupMemberFromDb(data)
    } catch (error) {
      console.error('Erro ao adicionar membro:', error)
      return null
    }
  },

  getGroupMembers: async (groupId: string): Promise<GroupMember[]> => {
    try {
      const { data, error } = await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', groupId)
        .eq('is_active', true)
        .order('joined_at', { ascending: true })

      if (error) {
        console.error('Erro ao buscar membros:', error)
        return []
      }

      return (data || []).map(mapGroupMemberFromDb)
    } catch (error) {
      console.error('Erro ao buscar membros:', error)
      return []
    }
  },

  updateMemberRole: async (groupId: string, userId: string, role: string): Promise<GroupMember | null> => {
    try {
      const { data, error } = await supabase
        .from('group_members')
        .update({ role })
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .select('*')
        .single()

      if (error) {
        console.error('Erro ao atualizar papel do membro:', error)
        return null
      }

      return mapGroupMemberFromDb(data)
    } catch (error) {
      console.error('Erro ao atualizar papel do membro:', error)
      return null
    }
  },

  removeMember: async (groupId: string, userId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('group_members')
        .delete()
        .eq('group_id', groupId)
        .eq('user_id', userId)

      if (error) {
        console.error('Erro ao remover membro:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Erro ao remover membro:', error)
      return false
    }
  },

  // Comentários
  addComment: async (commentData: CreateGroupCommentData): Promise<GroupComment | null> => {
    try {
      console.log('🔧 addComment iniciado com dados:', commentData)
      
      const dbComment = mapGroupCommentToDb(commentData)
      console.log('🔄 Dados mapeados para DB:', dbComment)
      
      const { data, error } = await supabase
        .from('group_comments')
        .insert(dbComment)
        .select('*')
        .single()

      console.log('📊 Resposta do Supabase - data:', data)
      console.log('📊 Resposta do Supabase - error:', error)

      if (error) {
        console.error('❌ Erro ao adicionar comentário:', error)
        return null
      }

      const mappedComment = mapGroupCommentFromDb(data)
      console.log('🔄 Comentário mapeado de volta:', mappedComment)
      
      return mappedComment
    } catch (error) {
      console.error('💥 Erro geral ao adicionar comentário:', error)
      return null
    }
  },

  getGroupComments: async (groupId: string, userId?: string): Promise<GroupComment[]> => {
    try {
      let query = supabase
        .from('group_comments')
        .select('*')
        .eq('group_id', groupId)
        .is('parent_id', null) // Apenas comentários principais
        .order('created_at', { ascending: false })

      const { data, error } = await query

      if (error) {
        console.error('Erro ao buscar comentários:', error)
        return []
      }

      const comments = (data || []).map(mapGroupCommentFromDb)

      // Se userId fornecido, verificar curtidas
      if (userId) {
        for (const comment of comments) {
          const { data: likeData } = await supabase
            .from('comment_likes')
            .select('id')
            .eq('comment_id', comment.id)
            .eq('user_id', userId)
            .single()

          comment.isLiked = !!likeData
        }
      }

      return comments
    } catch (error) {
      console.error('Erro ao buscar comentários:', error)
      return []
    }
  },

  // Curtidas
  toggleCommentLike: async (commentId: string, userId: string): Promise<boolean> => {
    try {
      // Verificar se já curtiu
      const { data: existingLike } = await supabase
        .from('comment_likes')
        .select('id')
        .eq('comment_id', commentId)
        .eq('user_id', userId)
        .single()

      if (existingLike) {
        // Remover curtida
        const { error } = await supabase
          .from('comment_likes')
          .delete()
          .eq('comment_id', commentId)
          .eq('user_id', userId)

        if (error) {
          console.error('Erro ao remover curtida:', error)
          return false
        }
      } else {
        // Adicionar curtida
        const { error } = await supabase
          .from('comment_likes')
          .insert({
            comment_id: commentId,
            user_id: userId
          })

        if (error) {
          console.error('Erro ao adicionar curtida:', error)
          return false
        }
      }

      return true
    } catch (error) {
      console.error('Erro ao alternar curtida:', error)
      return false
    }
  },

  // Configurações
  getGroupSettings: async (groupId: string): Promise<GroupSettings | null> => {
    try {
      const { data, error } = await supabase
        .from('group_settings')
        .select('*')
        .eq('group_id', groupId)
        .single()

      if (error) {
        console.error('Erro ao buscar configurações:', error)
        return null
      }

      return mapGroupSettingsFromDb(data)
    } catch (error) {
      console.error('Erro ao buscar configurações:', error)
      return null
    }
  },

  updateGroupSettings: async (groupId: string, settings: Partial<GroupSettings>): Promise<GroupSettings | null> => {
    try {
      const dbSettings = mapGroupSettingsToDb(settings as CreateGroupSettingsData)
      const { data, error } = await supabase
        .from('group_settings')
        .update(dbSettings)
        .eq('group_id', groupId)
        .select('*')
        .single()

      if (error) {
        console.error('Erro ao atualizar configurações:', error)
        return null
      }

      return mapGroupSettingsFromDb(data)
    } catch (error) {
      console.error('Erro ao atualizar configurações:', error)
      return null
    }
  },

  // Utilitários
  joinGroupByInviteCode: async (inviteCode: string, userId: string): Promise<Group | null> => {
    try {
      // Buscar grupo pelo código de convite
      const { data: group, error: groupError } = await supabase
        .from('groups')
        .select('*')
        .eq('invite_code', inviteCode)
        .single()

      if (groupError || !group) {
        console.error('Grupo não encontrado')
        return null
      }

      // Verificar se já é membro
      const { data: existingMember } = await supabase
        .from('group_members')
        .select('id')
        .eq('group_id', group.id)
        .eq('user_id', userId)
        .single()

      if (existingMember) {
        console.error('Usuário já é membro do grupo')
        return null
      }

      // Adicionar como membro
      await groupSupabase.addMember({
        groupId: group.id,
        userId,
        role: 'member'
      })

      return mapGroupFromDb(group)
    } catch (error) {
      console.error('Erro ao entrar no grupo:', error)
      return null
    }
  }
} 