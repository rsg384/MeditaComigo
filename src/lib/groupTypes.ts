// Interfaces para gerenciamento de grupos

export interface Group {
  id: string
  name: string
  description?: string
  categoryId?: string
  inviteCode: string
  isPrivate: boolean
  maxMembers: number
  createdBy: string
  createdAt: string
  updatedAt: string
  scheduleDays?: number[] // Dias da semana para carregamento de conteúdo (0=Domingo, 1=Segunda, etc.)
  // Campos relacionados
  memberCount?: number
  category?: {
    id: string
    name: string
    description: string
  }
  currentUserRole?: 'admin' | 'moderator' | 'member' | null
}

export interface GroupMember {
  id: string
  groupId: string
  userId: string
  role: 'admin' | 'moderator' | 'member'
  joinedAt: string
  isActive: boolean
  // Campos relacionados
  user?: {
    id: string
    name: string
    email: string
    avatar?: string
  }
}

export interface GroupComment {
  id: string
  groupId: string
  userId: string
  content: string
  parentId?: string
  likesCount: number
  createdAt: string
  updatedAt: string
  // Campos relacionados
  user?: {
    id: string
    name: string
    avatar?: string
  }
  isLiked?: boolean
  replies?: GroupComment[]
}

export interface CommentLike {
  id: string
  commentId: string
  userId: string
  createdAt: string
}

export interface GroupSettings {
  id: string
  groupId: string
  allowNewMembers: boolean
  requireApproval: boolean
  allowComments: boolean
  allowLikes: boolean
  autoApproveComments: boolean
  createdAt: string
  updatedAt: string
}

// Tipos para criação/atualização
export type CreateGroupData = Omit<Group, 'id' | 'inviteCode' | 'createdAt' | 'updatedAt'>
export type UpdateGroupData = Partial<Omit<Group, 'id' | 'createdBy' | 'createdAt' | 'updatedAt'>>

export type CreateGroupMemberData = Omit<GroupMember, 'id' | 'joinedAt' | 'isActive'>
export type UpdateGroupMemberData = Partial<Omit<GroupMember, 'id' | 'groupId' | 'userId' | 'joinedAt'>>

export type CreateGroupCommentData = Omit<GroupComment, 'id' | 'likesCount' | 'createdAt' | 'updatedAt'>
export type UpdateGroupCommentData = Partial<Omit<GroupComment, 'id' | 'groupId' | 'userId' | 'createdAt' | 'updatedAt'>>

export type CreateGroupSettingsData = Omit<GroupSettings, 'id' | 'createdAt' | 'updatedAt'>
export type UpdateGroupSettingsData = Partial<Omit<GroupSettings, 'id' | 'groupId' | 'createdAt' | 'updatedAt'>>

// Enums
export enum GroupRole {
  ADMIN = 'admin',
  MODERATOR = 'moderator',
  MEMBER = 'member'
}

export enum GroupPrivacy {
  PUBLIC = false,
  PRIVATE = true
} 