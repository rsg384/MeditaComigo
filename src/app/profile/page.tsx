'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut,
  Camera,
  Edit,
  ArrowLeft,
  Heart,
  Users,
  Award,
  Share,
  Download,
  Moon,
  Sun,
  X,
  Save,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  Globe,
  Users2,
  CheckCircle,
  AlertCircle,
  Crown,
  ExternalLink,
  Settings2
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import PremiumStatus from '@/components/ui/PremiumStatus'
import { supabase, profiles, auth } from '@/lib/supabase'

// Interface para o usuário
interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string | null
  streak: number
  totalGroups: number
  totalEntries: number
  badges: number
  joinDate: string
  inviteCode: string
  bio: string
  phone: string
  location: string
  isPremium: boolean
}

// Dados mockados como fallback
const mockUser: UserProfile = {
  id: '00000000-0000-0000-0000-000000000001',
  name: 'Maria Silva',
  email: 'maria@email.com',
  avatar: null,
  streak: 7,
  totalGroups: 3,
  totalEntries: 24,
  badges: 5,
  joinDate: '2024-01-01',
  inviteCode: 'MC123456',
  bio: 'Apaixonada por meditação e crescimento espiritual. Buscando sempre me conectar mais com Deus através da oração e reflexão diária.',
  phone: '+55 (11) 99999-9999',
  location: 'São Paulo, SP',
  isPremium: false
}

const mockSettings = {
  notifications: true,
  darkMode: false,
  autoBackup: true,
  privacy: 'friends',
  emailNotifications: true,
  pushNotifications: true,
  soundAlerts: false
}

const mockPrivacyOptions = [
  { value: 'public', label: 'Público', description: 'Qualquer pessoa pode ver seu perfil' },
  { value: 'friends', label: 'Amigos', description: 'Apenas amigos podem ver seu perfil' },
  { value: 'private', label: 'Privado', description: 'Apenas você pode ver seu perfil' }
]

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile>(mockUser)
  const [settings, setSettings] = useState(mockSettings)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showPrivacyModal, setShowPrivacyModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    bio: user.bio,
    phone: user.phone,
    location: user.location
  })

  // Carregar dados do usuário
  useEffect(() => {
    console.log('🔄 Iniciando carregamento do perfil...')
    loadUserProfile()
  }, [])

  const loadUserProfile = async () => {
    try {
      setLoading(true)
      
      // Para teste, usar o ID fixo que criamos
      const testUserId = '00000000-0000-0000-0000-000000000001'
      
      console.log('🔍 Carregando perfil do usuário:', testUserId)
      
      // Buscar perfil do usuário diretamente
      const { data: profileData, error: profileError } = await profiles.getProfile(testUserId)
      
      console.log('📊 Dados do perfil:', profileData)
      console.log('❌ Erro do perfil:', profileError)
      
      if (profileError) {
        console.error('Erro ao carregar perfil:', profileError)
        // Usar dados mockados como fallback
        setUser({
          ...mockUser,
          id: testUserId,
          email: 'teste@meditacomigo.com',
          name: 'Usuário Teste Atualizado'
        })
      } else if (profileData) {
        console.log('✅ Perfil encontrado, convertendo dados...')
        // Converter dados do Supabase para o formato da interface
        const userProfile: UserProfile = {
          id: profileData.id,
          name: profileData.full_name || 'Usuário',
          email: profileData.email,
          avatar: profileData.avatar_url,
          streak: profileData.streak_days || 0,
          totalGroups: profileData.total_groups || 0,
          totalEntries: profileData.total_entries || 0,
          badges: profileData.badges_count || 0,
          joinDate: profileData.join_date || profileData.created_at?.split('T')[0] || '2024-01-01',
          inviteCode: profileData.invite_code || 'MC123456',
          bio: profileData.bio || 'Apaixonada por meditação e crescimento espiritual.',
          phone: profileData.phone || '+55 (11) 99999-9999',
          location: profileData.location || 'São Paulo, SP',
          isPremium: profileData.is_premium || false
        }
        
        console.log('👤 Perfil convertido:', userProfile)
        setUser(userProfile)
        setEditForm({
          name: userProfile.name,
          email: userProfile.email,
          bio: userProfile.bio,
          phone: userProfile.phone,
          location: userProfile.location
        })
      } else {
        console.log('⚠️ Nenhum perfil encontrado, usando dados mockados')
        setUser(mockUser)
      }
    } catch (error) {
      console.error('Erro ao carregar perfil do usuário:', error)
      toast.error('Erro ao carregar dados do perfil')
    } finally {
      setLoading(false)
    }
  }

  const handleEditProfile = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      bio: user.bio,
      phone: user.phone,
      location: user.location
    })
    setShowEditProfile(true)
  }

  const handleSaveProfile = async () => {
    try {
      // Atualizar perfil no Supabase
      const { data: updatedProfile, error } = await profiles.updateProfile(user.id, {
        full_name: editForm.name,
        email: editForm.email
      })

      if (error) {
        console.error('Erro ao atualizar perfil:', error)
        toast.error('Erro ao salvar alterações')
        return
      }

      // Atualizar estado local
      setUser(prev => ({
        ...prev,
        name: editForm.name,
        email: editForm.email,
        bio: editForm.bio,
        phone: editForm.phone,
        location: editForm.location
      }))

      setShowEditProfile(false)
      toast.success('Perfil atualizado com sucesso!')
    } catch (error) {
      console.error('Erro ao salvar perfil:', error)
      toast.error('Erro ao salvar alterações')
    }
  }

  const handleChangeAvatar = () => {
    // Implementar upload de avatar
    toast.info('Funcionalidade de avatar em desenvolvimento')
  }

  const handleToggleSetting = (setting: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  const handleInviteFriend = () => {
    if (navigator.share) {
      navigator.share({
        title: 'MeditaComigo',
        text: `Junte-se a mim no MeditaComigo! Use meu código de convite: ${user.inviteCode}`,
        url: 'https://meditacomigo.com'
      })
    } else {
      // Fallback para copiar código
      navigator.clipboard.writeText(user.inviteCode)
      toast.success('Código de convite copiado!')
    }
  }

  const handleExportData = () => {
    const data = {
      user: user,
      settings: settings,
      exportDate: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `meditacomigo-data-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    toast.success('Dados exportados com sucesso!')
  }

  const handleLogout = async () => {
    try {
      const { error } = await auth.signOut()
      if (error) {
        console.error('Erro ao fazer logout:', error)
        toast.error('Erro ao fazer logout')
      } else {
        toast.success('Logout realizado com sucesso!')
        router.push('/')
      }
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
      toast.error('Erro ao fazer logout')
    }
  }

  const handleDeleteAccount = () => {
    setShowDeleteModal(true)
  }

  const confirmDeleteAccount = () => {
    // Implementar exclusão de conta
    toast.info('Funcionalidade de exclusão de conta em desenvolvimento')
    setShowDeleteModal(false)
  }

  const handleAdminPanel = () => {
    router.push('/admin')
  }

  const handlePrivacyChange = (privacy: string) => {
    setSettings(prev => ({ ...prev, privacy }))
    setShowPrivacyModal(false)
    toast.success('Configurações de privacidade atualizadas!')
  }

  const getPrivacyIcon = (privacy: string) => {
    switch (privacy) {
      case 'public': return <Globe className="w-4 h-4" />
      case 'friends': return <Users2 className="w-4 h-4" />
      case 'private': return <Lock className="w-4 h-4" />
      default: return <Globe className="w-4 h-4" />
    }
  }

  const getPrivacyLabel = (privacy: string) => {
    switch (privacy) {
      case 'public': return 'Público'
      case 'friends': return 'Amigos'
      case 'private': return 'Privado'
      default: return 'Público'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream">
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-accent-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-soft-brown">Carregando perfil...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 to-cream flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-deep-brown">Perfil</h1>
          <button
            onClick={handleEditProfile}
            className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
          >
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 shadow-sm"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-gold to-accent-purple rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </div>
              <button
                onClick={handleChangeAvatar}
                className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent-gold rounded-full flex items-center justify-center text-white text-xs"
              >
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-deep-brown">{user.name}</h2>
              <p className="text-soft-brown">{user.email}</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-sm text-accent-gold font-medium">
                  {user.streak} dias seguidos
                </span>
                <Heart className="w-4 h-4 text-red-400" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-deep-brown">{user.totalGroups}</div>
              <div className="text-sm text-soft-brown">Grupos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-deep-brown">{user.totalEntries}</div>
              <div className="text-sm text-soft-brown">Entradas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-deep-brown">{user.badges}</div>
              <div className="text-sm text-soft-brown">Conquistas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-deep-brown">{user.inviteCode}</div>
              <div className="text-sm text-soft-brown">Código</div>
            </div>
          </div>

          {user.bio && (
            <div className="mb-4">
              <h3 className="font-semibold text-deep-brown mb-2">Sobre</h3>
              <p className="text-soft-brown text-sm leading-relaxed">{user.bio}</p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3">
            {user.phone && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-sage-600" />
                </div>
                <span className="text-soft-brown text-sm">{user.phone}</span>
              </div>
            )}
            {user.location && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-sage-600" />
                </div>
                <span className="text-soft-brown text-sm">{user.location}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Premium Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-6 shadow-sm"
        >
          <PremiumStatus userId={user.id} />
        </motion.div>

        {/* Settings Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-sm"
        >
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-deep-brown flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Configurações
            </h3>
          </div>

          <div className="divide-y divide-gray-100">
            {/* Notifications */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bell className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-deep-brown">Notificações</div>
                  <div className="text-sm text-soft-brown">Receber alertas e lembretes</div>
                </div>
              </div>
              <button
                onClick={() => handleToggleSetting('notifications')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.notifications ? 'bg-accent-gold' : 'bg-gray-300'
                }`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.notifications ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>

            {/* Privacy */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <div className="font-medium text-deep-brown">Privacidade</div>
                  <div className="text-sm text-soft-brown flex items-center space-x-1">
                    {getPrivacyIcon(settings.privacy)}
                    <span>{getPrivacyLabel(settings.privacy)}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowPrivacyModal(true)}
                className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Dark Mode */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  {settings.darkMode ? (
                    <Moon className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Sun className="w-4 h-4 text-gray-600" />
                  )}
                </div>
                <div>
                  <div className="font-medium text-deep-brown">Modo Escuro</div>
                  <div className="text-sm text-soft-brown">Alternar tema da aplicação</div>
                </div>
              </div>
              <button
                onClick={() => handleToggleSetting('darkMode')}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.darkMode ? 'bg-accent-gold' : 'bg-gray-300'
                }`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.darkMode ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Actions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg shadow-sm"
        >
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-deep-brown flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Ações
            </h3>
          </div>

                     <div className="divide-y divide-gray-100">
             <button
               onClick={handleAdminPanel}
               className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
             >
               <div className="flex items-center space-x-3">
                 <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                   <Settings2 className="w-4 h-4 text-purple-600" />
                 </div>
                 <div>
                   <div className="font-medium text-deep-brown">Painel Administrativo</div>
                   <div className="text-sm text-soft-brown">Gerenciar categorias e conteúdo</div>
                 </div>
               </div>
               <Settings2 className="w-4 h-4 text-soft-brown" />
             </button>

             <button
               onClick={handleInviteFriend}
               className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
             >
               <div className="flex items-center space-x-3">
                 <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                   <Users className="w-4 h-4 text-green-600" />
                 </div>
                 <div>
                   <div className="font-medium text-deep-brown">Convidar Amigo</div>
                   <div className="text-sm text-soft-brown">Compartilhar código de convite</div>
                 </div>
               </div>
               <Share className="w-4 h-4 text-soft-brown" />
             </button>

            <button
              onClick={handleExportData}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Download className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium text-deep-brown">Exportar Dados</div>
                  <div className="text-sm text-soft-brown">Baixar seus dados pessoais</div>
                </div>
              </div>
              <Download className="w-4 h-4 text-soft-brown" />
            </button>

            <button
              onClick={handleLogout}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <LogOut className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <div className="font-medium text-deep-brown">Sair</div>
                  <div className="text-sm text-soft-brown">Fazer logout da aplicação</div>
                </div>
              </div>
              <LogOut className="w-4 h-4 text-soft-brown" />
            </button>

            <button
              onClick={handleDeleteAccount}
              className="w-full p-4 flex items-center justify-between hover:bg-red-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </div>
                <div>
                  <div className="font-medium text-red-600">Excluir Conta</div>
                  <div className="text-sm text-soft-brown">Remover conta permanentemente</div>
                </div>
              </div>
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-deep-brown">Editar Perfil</h3>
              <button
                onClick={() => setShowEditProfile(false)}
                className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-deep-brown mb-1">Nome</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-deep-brown mb-1">Email</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-deep-brown mb-1">Bio</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-deep-brown mb-1">Telefone</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-deep-brown mb-1">Localização</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowEditProfile(false)}
                className="flex-1 p-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveProfile}
                className="flex-1 p-3 bg-accent-gold text-white rounded-lg hover:bg-accent-gold/90 transition-colors"
              >
                Salvar
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-deep-brown">Configurações de Privacidade</h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {mockPrivacyOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handlePrivacyChange(option.value)}
                  className={`w-full p-4 text-left rounded-lg border transition-colors ${
                    settings.privacy === option.value
                      ? 'border-accent-gold bg-accent-gold/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {getPrivacyIcon(option.value)}
                    <div>
                      <div className="font-medium text-deep-brown">{option.label}</div>
                      <div className="text-sm text-soft-brown">{option.description}</div>
                    </div>
                    {settings.privacy === option.value && (
                      <CheckCircle className="w-5 h-5 text-accent-gold ml-auto" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-deep-brown mb-2">Excluir Conta</h3>
              <p className="text-soft-brown mb-6">
                Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita e todos os seus dados serão perdidos permanentemente.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 p-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDeleteAccount}
                  className="flex-1 p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Excluir
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
} 