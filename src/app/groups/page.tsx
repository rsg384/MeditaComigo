'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Users, 
  Plus, 
  UserPlus, 
  Settings, 
  MessageCircle, 
  Calendar,
  ArrowLeft,
  Search,
  Filter,
  MoreVertical,
  Crown,
  Lock,
  Globe
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import CreateGroupModal from '@/components/groups/CreateGroupModal'
import JoinGroupModal from '@/components/groups/JoinGroupModal'
import GroupSettingsModal from '@/components/groups/GroupSettingsModal'
import { groupSupabase } from '@/lib/supabaseGroups'
import { Group } from '@/lib/groupTypes'

export default function GroupsPage() {
  const router = useRouter()
  const [groups, setGroups] = useState<Group[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateGroup, setShowCreateGroup] = useState(false)
  const [showJoinGroup, setShowJoinGroup] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  // Carregar grupos do Supabase
  useEffect(() => {
    loadGroups()
  }, [])

  const loadGroups = async () => {
    try {
      setLoading(true)
      const groupsData = await groupSupabase.getGroups('00000000-0000-0000-0000-000000000001') // UUID válido para teste
      setGroups(groupsData)
    } catch (error) {
      console.error('Erro ao carregar grupos:', error)
      toast.error('Erro ao carregar grupos')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateGroup = async (newGroup: Group) => {
    setGroups(prev => [newGroup, ...prev])
    await loadGroups() // Recarregar para ter dados atualizados
  }

  const handleJoinGroup = async (joinedGroup: Group) => {
    setGroups(prev => [joinedGroup, ...prev])
    await loadGroups() // Recarregar para ter dados atualizados
  }

  const handleGroupUpdated = async (updatedGroup: Group) => {
    setGroups(prev => prev.map(g => g.id === updatedGroup.id ? updatedGroup : g))
    await loadGroups() // Recarregar para ter dados atualizados
  }

  const handleGroupDeleted = async (groupId: string) => {
    setGroups(prev => prev.filter(g => g.id !== groupId))
    await loadGroups() // Recarregar para ter dados atualizados
  }

  const handleOpenSettings = (group: Group) => {
    setSelectedGroup(group)
    setShowSettings(true)
  }

  const handleLeaveGroup = async (groupId: string) => {
    try {
      await groupSupabase.removeMember(groupId, '00000000-0000-0000-0000-000000000001') // UUID válido para teste
      setGroups(groups.filter(g => g.id !== groupId))
      toast.success('Você saiu do grupo')
    } catch (error) {
      console.error('Erro ao sair do grupo:', error)
      toast.error('Erro ao sair do grupo')
    }
  }

  const handleViewConversations = (group: Group) => {
    router.push(`/groups/${group.id}`)
  }

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description?.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filter === 'all') return matchesSearch
    if (filter === 'admin') return matchesSearch && group.currentUserRole === 'admin'
    if (filter === 'member') return matchesSearch && (group.currentUserRole === 'member' || group.currentUserRole === 'admin')
    
    return matchesSearch
  })

  // Estatísticas dos grupos
  const groupStats = {
    total: groups.length,
    admin: groups.filter(g => g.currentUserRole === 'admin').length,
    member: groups.filter(g => g.currentUserRole === 'member' || g.currentUserRole === 'admin').length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream flex flex-col">
        <div className="flex-shrink-0">
          {/* Header */}
          <div className="bg-white shadow-sm border-b border-gray-100 p-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-deep-brown">Grupos</h1>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <button className="p-2 text-soft-brown hover:text-deep-brown transition-colors">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BottomNavigation />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream flex flex-col">
      <div className="flex-shrink-0">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-bold text-deep-brown">Grupos</h1>
              {filter !== 'all' && (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  filter === 'admin' 
                    ? 'bg-accent-gold/10 text-accent-gold' 
                    : 'bg-sage-100 text-sage-600'
                }`}>
                  {filter === 'admin' ? 'Administrador' : 'Membro'}
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setSearchTerm('')}
                className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setFilter(filter === 'all' ? 'admin' : filter === 'admin' ? 'member' : 'all')}
                className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchTerm && (
            <div className="mt-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar grupos..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-soft-brown" />
              </div>
            </div>
          )}

          {/* Filter Tabs */}
          <div className="mt-3 flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === 'all' 
                  ? 'bg-accent-gold text-white shadow-md' 
                  : 'bg-gray-100 text-soft-brown hover:bg-gray-200 hover:shadow-sm'
              }`}
            >
              Todos ({groupStats.total})
            </button>
            <button
              onClick={() => setFilter('admin')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
                filter === 'admin' 
                  ? 'bg-accent-gold text-white shadow-md' 
                  : 'bg-gray-100 text-soft-brown hover:bg-gray-200 hover:shadow-sm'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>Administrados ({groupStats.admin})</span>
            </button>
            <button
              onClick={() => setFilter('member')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center space-x-1 ${
                filter === 'member' 
                  ? 'bg-accent-gold text-white shadow-md' 
                  : 'bg-gray-100 text-soft-brown hover:bg-gray-200 hover:shadow-sm'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Membro ({groupStats.member})</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={() => setShowCreateGroup(true)}
            className="flex-1 bg-accent-gold text-white rounded-xl p-4 flex items-center justify-center space-x-2 hover:bg-accent-gold/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Criar Grupo</span>
          </button>
          <button
            onClick={() => setShowJoinGroup(true)}
            className="flex-1 bg-white border border-accent-gold text-accent-gold rounded-xl p-4 flex items-center justify-center space-x-2 hover:bg-accent-gold/5 transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            <span className="font-medium">Entrar</span>
          </button>
        </div>

        {/* Groups List */}
        {filteredGroups.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-soft-brown mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-deep-brown mb-2">
              {groups.length === 0 ? 'Nenhum grupo ainda' : 'Nenhum grupo encontrado'}
            </h3>
            <p className="text-soft-brown mb-6">
              {groups.length === 0 
                ? 'Crie seu primeiro grupo ou entre em um grupo existente para começar.'
                : filter === 'admin' 
                  ? 'Você não administra nenhum grupo ainda. Crie um grupo para ser administrador.'
                  : filter === 'member'
                    ? 'Você não é membro de nenhum grupo ainda. Entre em um grupo existente.'
                    : 'Tente ajustar os filtros ou a busca.'
              }
            </p>
            {groups.length === 0 ? (
              <button
                onClick={() => setShowCreateGroup(true)}
                className="btn-primary"
              >
                Criar Primeiro Grupo
              </button>
            ) : filter === 'admin' ? (
              <button
                onClick={() => setShowCreateGroup(true)}
                className="btn-primary"
              >
                Criar Grupo
              </button>
            ) : (
              <button
                onClick={() => setShowJoinGroup(true)}
                className="btn-primary"
              >
                Entrar em um Grupo
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredGroups.map((group) => (
              <motion.div
                key={group.id}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleViewConversations(group)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-sage-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-deep-brown truncate">{group.name}</h3>
                        {group.isPrivate ? (
                          <Lock className="w-4 h-4 text-soft-brown" />
                        ) : (
                          <Globe className="w-4 h-4 text-soft-brown" />
                        )}
                        {group.currentUserRole === 'admin' && (
                          <Crown className="w-4 h-4 text-accent-gold" />
                        )}
                      </div>
                      <p className="text-sm text-soft-brown truncate">
                        {group.description || 'Sem descrição'}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-soft-brown">
                        <span>{group.memberCount || 0} membros</span>
                        <span>•</span>
                        <span>{group.category?.name || 'Sem categoria'}</span>
                        <span>•</span>
                        <span className={`font-medium ${
                          group.currentUserRole === 'admin' 
                            ? 'text-accent-gold' 
                            : group.currentUserRole === 'member'
                              ? 'text-sage-600'
                              : 'text-soft-brown'
                        }`}>
                          {group.currentUserRole === 'admin' 
                            ? 'Administrador' 
                            : group.currentUserRole === 'member'
                              ? 'Membro'
                              : 'Não membro'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenSettings(group)
                      }}
                      className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleViewConversations(group)
                      }}
                      className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateGroupModal
        isOpen={showCreateGroup}
        onClose={() => setShowCreateGroup(false)}
        onGroupCreated={handleCreateGroup}
      />

      <JoinGroupModal
        isOpen={showJoinGroup}
        onClose={() => setShowJoinGroup(false)}
        onGroupJoined={handleJoinGroup}
      />

      {selectedGroup && (
        <GroupSettingsModal
          isOpen={showSettings}
          onClose={() => setShowSettings(false)}
          group={selectedGroup}
          onGroupUpdated={handleGroupUpdated}
          onGroupDeleted={handleGroupDeleted}
          onLeaveGroup={handleLeaveGroup}
        />
      )}

      <BottomNavigation />
    </div>
  )
} 