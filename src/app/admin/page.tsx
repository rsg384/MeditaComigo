'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  Settings, 
  Plus, 
  BookOpen, 
  Calendar, 
  Users,
  ArrowLeft,
  Edit,
  Trash2,
  Eye,
  Lock,
  Globe,
  Crown,
  Star,
  Heart,
  MessageCircle,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  X,
  Save,
  RotateCcw,
  Database
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import { AdminCategory } from '@/lib/adminStorage'
import { adminSupabase } from '@/lib/supabaseAdmin'

const mockStats = {
  totalCategories: 4,
  activeCategories: 3,
  premiumCategories: 3,
  totalContent: 32,
  totalViews: 3110,
  totalUsers: 156
}

export default function AdminPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewCategory, setShowNewCategory] = useState(false)
  const [showEditCategory, setShowEditCategory] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<AdminCategory | null>(null)
  const [newCategoryForm, setNewCategoryForm] = useState({
    name: '',
    description: '',
    type: 'session' as 'session' | 'daily',
    sessions: 1,
    isPremium: false,
    isActive: true
  })
  const [editCategoryForm, setEditCategoryForm] = useState({
    name: '',
    description: '',
    type: 'session' as 'session' | 'daily',
    sessions: 1,
    isPremium: false,
    isActive: true
  })

  // Carregar categorias do Supabase
  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    setLoading(true)
    try {
      const categoriesData = await adminSupabase.getCategories()
      setCategories(categoriesData)
    } catch (error) {
      console.error('Erro ao carregar categorias:', error)
      toast.error('Erro ao carregar categorias')
    } finally {
      setLoading(false)
    }
  }

  const handleNewCategory = () => {
    setNewCategoryForm({
      name: '',
      description: '',
      type: 'session',
      sessions: 1,
      isPremium: false,
      isActive: true
    })
    setShowNewCategory(true)
  }

  const handleSaveNewCategory = async () => {
    if (!newCategoryForm.name.trim() || !newCategoryForm.description.trim()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    try {
      const newCategory = {
        name: newCategoryForm.name,
        description: newCategoryForm.description,
        type: newCategoryForm.type,
        sessions: newCategoryForm.sessions,
        isPremium: newCategoryForm.isPremium,
        isActive: newCategoryForm.isActive,
        createdAt: new Date().toISOString().split('T')[0],
        totalContent: 0,
        totalViews: 0
      }

      const savedCategory = await adminSupabase.saveCategory(newCategory)
      
      if (savedCategory) {
        setCategories(prev => [savedCategory, ...prev])
        setShowNewCategory(false)
        toast.success('Categoria criada com sucesso!')
      } else {
        toast.error('Erro ao criar categoria')
      }
    } catch (error) {
      console.error('Erro ao criar categoria:', error)
      toast.error('Erro ao criar categoria')
    }
  }

  const handleEditCategory = (category: AdminCategory) => {
    setSelectedCategory(category)
    setEditCategoryForm({
      name: category.name,
      description: category.description,
      type: category.type,
      sessions: category.sessions,
      isPremium: category.isPremium,
      isActive: category.isActive
    })
    setShowEditCategory(true)
  }

  const handleSaveEditCategory = async () => {
    if (!editCategoryForm.name.trim() || !editCategoryForm.description.trim()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    if (!selectedCategory) return

    try {
      const updatedCategory = await adminSupabase.updateCategory(selectedCategory.id, editCategoryForm)
      
      if (updatedCategory) {
        setCategories(prev => prev.map(cat => 
          cat.id === selectedCategory.id ? updatedCategory : cat
        ))
        setShowEditCategory(false)
        setSelectedCategory(null)
        toast.success('Categoria atualizada com sucesso!')
      } else {
        toast.error('Erro ao atualizar categoria')
      }
    } catch (error) {
      console.error('Erro ao atualizar categoria:', error)
      toast.error('Erro ao atualizar categoria')
    }
  }

  const handleDeleteCategory = (category: AdminCategory) => {
    setSelectedCategory(category)
    setShowDeleteModal(true)
  }

  const confirmDeleteCategory = async () => {
    if (!selectedCategory) return

    try {
      const success = await adminSupabase.deleteCategory(selectedCategory.id)
      
      if (success) {
        setCategories(prev => prev.filter(cat => cat.id !== selectedCategory.id))
        setShowDeleteModal(false)
        setSelectedCategory(null)
        toast.success('Categoria deletada com sucesso!')
      } else {
        toast.error('Erro ao deletar categoria')
      }
    } catch (error) {
      console.error('Erro ao deletar categoria:', error)
      toast.error('Erro ao deletar categoria')
    }
  }

  const handleManageContent = (category: AdminCategory) => {
    console.log('Navegando para categoria:', category.id)
    router.push(`/admin/categories/${category.id}`)
  }

  const handleResetData = async () => {
    try {
      await adminSupabase.initializeDefaultData()
      await loadCategories()
      toast.success('Dados resetados para o estado inicial!')
    } catch (error) {
      console.error('Erro ao resetar dados:', error)
      toast.error('Erro ao resetar dados')
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'daily': return 'Diário'
      case 'session': return 'Sessões'
      default: return 'Sessões'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'daily': return <Calendar className="w-4 h-4" />
      case 'session': return <BookOpen className="w-4 h-4" />
      default: return <BookOpen className="w-4 h-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sage-600 mx-auto mb-4"></div>
          <p className="text-deep-brown">Carregando categorias...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-white/20 p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => router.back()}
              className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-deep-brown">Painel Administrativo</h1>
              <p className="text-sm text-soft-brown">Gerenciar categorias e conteúdo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-xs text-sage-600">
              <Database className="w-3 h-3" />
              <span>Supabase</span>
            </div>
            <button
              onClick={handleResetData}
              className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
              title="Resetar dados"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={handleNewCategory}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Nova Categoria</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {/* Stats Overview */}
        <motion.div
          className="card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-lg font-semibold text-deep-brown mb-4">Visão Geral</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <BookOpen className="w-6 h-6 text-sage-600" />
              </div>
              <p className="text-2xl font-bold text-deep-brown">{categories.length}</p>
              <p className="text-xs text-soft-brown">Categorias</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-gold/10 rounded-full flex items-center justify-center mx-auto mb-2">
                <FileText className="w-6 h-6 text-accent-gold" />
              </div>
              <p className="text-2xl font-bold text-deep-brown">{mockStats.totalContent}</p>
              <p className="text-xs text-soft-brown">Conteúdos</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-soft-brown">Categorias ativas</span>
              <span className="font-semibold text-deep-brown">{categories.filter(c => c.isActive).length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-soft-brown">Categorias premium</span>
              <span className="font-semibold text-deep-brown">{categories.filter(c => c.isPremium).length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-soft-brown">Total de visualizações</span>
              <span className="font-semibold text-deep-brown">{categories.reduce((sum, cat) => sum + cat.totalViews, 0)}</span>
            </div>
          </div>
        </motion.div>

        {/* Categories List */}
        <div>
          <h2 className="text-lg font-semibold text-deep-brown mb-4">Categorias</h2>
          
          {categories.length === 0 ? (
            <motion.div
              className="card p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BookOpen className="w-12 h-12 text-sage-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-deep-brown mb-2">Nenhuma categoria ainda</h3>
              <p className="text-soft-brown mb-4">
                Comece criando sua primeira categoria ou inicialize os dados padrão.
              </p>
              <div className="flex space-x-3 justify-center">
                <button
                  onClick={handleNewCategory}
                  className="btn-primary"
                >
                  Criar Primeira Categoria
                </button>
                <button
                  onClick={handleResetData}
                  className="btn-secondary"
                >
                  Inicializar Dados
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  className="card p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        category.isPremium ? 'bg-accent-gold/10' : 'bg-sage-100'
                      }`}>
                        {category.isPremium ? (
                          <Crown className="w-5 h-5 text-accent-gold" />
                        ) : (
                          <BookOpen className="w-5 h-5 text-sage-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-deep-brown">{category.name}</h3>
                        <p className="text-sm text-soft-brown">{category.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {category.isActive ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          Ativa
                        </span>
                      ) : (
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                          Inativa
                        </span>
                      )}
                      {category.isPremium && (
                        <span className="text-xs bg-accent-gold/10 text-accent-gold px-2 py-1 rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        {getTypeIcon(category.type)}
                        <span className="text-xs text-soft-brown">{getTypeLabel(category.type)}</span>
                      </div>
                      <p className="text-lg font-bold text-deep-brown">{category.sessions}</p>
                      <p className="text-xs text-soft-brown">Sessões</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <FileText className="w-4 h-4 text-sage-500" />
                        <span className="text-xs text-soft-brown">Conteúdo</span>
                      </div>
                      <p className="text-lg font-bold text-deep-brown">{category.totalContent}</p>
                      <p className="text-xs text-soft-brown">Adicionados</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        <Eye className="w-4 h-4 text-sage-500" />
                        <span className="text-xs text-soft-brown">Visualizações</span>
                      </div>
                      <p className="text-lg font-bold text-deep-brown">{category.totalViews}</p>
                      <p className="text-xs text-soft-brown">Total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleManageContent(category)}
                        className="btn-primary text-sm"
                      >
                        Gerenciar Conteúdo
                      </button>
                      <button
                        onClick={() => handleEditCategory(category)}
                        className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                        title="Editar categoria"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => handleDeleteCategory(category)}
                      className="p-2 text-red-500 hover:text-red-600 transition-colors"
                      title="Deletar categoria"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* New Category Modal */}
      {showNewCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-deep-brown">Nova Categoria</h3>
                <button
                  onClick={() => setShowNewCategory(false)}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Nome da Categoria</label>
                  <input
                    type="text"
                    value={newCategoryForm.name}
                    onChange={(e) => setNewCategoryForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Ex: Evangelho do Dia"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Descrição</label>
                  <textarea
                    value={newCategoryForm.description}
                    onChange={(e) => setNewCategoryForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Descreva o propósito desta categoria..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Tipo</label>
                  <select
                    value={newCategoryForm.type}
                    onChange={(e) => setNewCategoryForm(prev => ({ 
                      ...prev, 
                      type: e.target.value as 'session' | 'daily',
                      sessions: e.target.value === 'daily' ? 7 : prev.sessions
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                  >
                    <option value="session">Sessões (Quantidade personalizada)</option>
                    <option value="daily">Diário (7 dias da semana)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">
                    {newCategoryForm.type === 'daily' ? 'Dias da semana' : 'Quantidade de sessões'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={newCategoryForm.type === 'daily' ? 7 : 50}
                    value={newCategoryForm.sessions}
                    onChange={(e) => setNewCategoryForm(prev => ({ ...prev, sessions: parseInt(e.target.value) }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-deep-brown">Categoria Premium</h4>
                      <p className="text-xs text-soft-brown">Custo adicional para os usuários</p>
                    </div>
                    <button
                      onClick={() => setNewCategoryForm(prev => ({ ...prev, isPremium: !prev.isPremium }))}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        newCategoryForm.isPremium ? 'bg-accent-gold' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        newCategoryForm.isPremium ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-deep-brown">Categoria Ativa</h4>
                      <p className="text-xs text-soft-brown">Disponível para os usuários</p>
                    </div>
                    <button
                      onClick={() => setNewCategoryForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        newCategoryForm.isActive ? 'bg-sage-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        newCategoryForm.isActive ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowNewCategory(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveNewCategory}
                    className="flex-1 btn-primary"
                  >
                    Criar Categoria
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Category Modal */}
      {showEditCategory && selectedCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-deep-brown">Editar Categoria</h3>
                <button
                  onClick={() => setShowEditCategory(false)}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Nome da Categoria</label>
                  <input
                    type="text"
                    value={editCategoryForm.name}
                    onChange={(e) => setEditCategoryForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Ex: Evangelho do Dia"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Descrição</label>
                  <textarea
                    value={editCategoryForm.description}
                    onChange={(e) => setEditCategoryForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Descreva o propósito desta categoria..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Tipo</label>
                  <select
                    value={editCategoryForm.type}
                    onChange={(e) => setEditCategoryForm(prev => ({ 
                      ...prev, 
                      type: e.target.value as 'session' | 'daily',
                      sessions: e.target.value === 'daily' ? 7 : prev.sessions
                    }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                  >
                    <option value="session">Sessões (Quantidade personalizada)</option>
                    <option value="daily">Diário (7 dias da semana)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">
                    {editCategoryForm.type === 'daily' ? 'Dias da semana' : 'Quantidade de sessões'}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={editCategoryForm.type === 'daily' ? 7 : 50}
                    value={editCategoryForm.sessions}
                    onChange={(e) => setEditCategoryForm(prev => ({ ...prev, sessions: parseInt(e.target.value) }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-deep-brown">Categoria Premium</h4>
                      <p className="text-xs text-soft-brown">Custo adicional para os usuários</p>
                    </div>
                    <button
                      onClick={() => setEditCategoryForm(prev => ({ ...prev, isPremium: !prev.isPremium }))}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        editCategoryForm.isPremium ? 'bg-accent-gold' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        editCategoryForm.isPremium ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-deep-brown">Categoria Ativa</h4>
                      <p className="text-xs text-soft-brown">Disponível para os usuários</p>
                    </div>
                    <button
                      onClick={() => setEditCategoryForm(prev => ({ ...prev, isActive: !prev.isActive }))}
                      className={`w-12 h-6 rounded-full transition-colors ${
                        editCategoryForm.isActive ? 'bg-sage-500' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        editCategoryForm.isActive ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => setShowEditCategory(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveEditCategory}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Salvar Alterações</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Category Modal */}
      {showDeleteModal && selectedCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-md w-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-deep-brown">Deletar Categoria</h3>
                  <p className="text-sm text-soft-brown">Esta ação não pode ser desfeita</p>
                </div>
              </div>

              <p className="text-soft-brown mb-6">
                Tem certeza que deseja deletar a categoria "{selectedCategory.name}"? 
                Todos os conteúdos associados serão perdidos permanentemente.
              </p>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDeleteCategory}
                  className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Deletar Categoria
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="flex-shrink-0">
        <BottomNavigation />
      </div>
    </div>
  )
} 