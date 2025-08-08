'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter, useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Eye,
  Calendar,
  BookOpen,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  X,
  Save,
  Crown,
  Star,
  Database
} from 'lucide-react'
import { toast } from 'sonner'
import BottomNavigation from '@/components/navigation/BottomNavigation'
import { AdminCategory, AdminContent } from '@/lib/adminStorage'
import { adminSupabase } from '@/lib/supabaseAdmin'
import RichTextEditor from '@/components/ui/RichTextEditor'

const weekDays = [
  'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 
  'Quinta-feira', 'Sexta-feira', 'Sábado'
]

export default function CategoryContentPage() {
  const router = useRouter()
  const params = useParams()
  const categoryId = params.id as string
  
  const [category, setCategory] = useState<AdminCategory | null>(null)
  const [content, setContent] = useState<AdminContent[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewContent, setShowNewContent] = useState(false)
  const [showEditContent, setShowEditContent] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedContent, setSelectedContent] = useState<AdminContent | null>(null)
  const [newContentForm, setNewContentForm] = useState({
    sessionNumber: 1,
    title: '',
    date: '',
    imageUrl: '',
    text: '',
    reflection: '',
    question: '',
    isPublished: false
  })

  useEffect(() => {
    if (categoryId) {
      loadCategoryData()
    }
  }, [categoryId])

  const loadCategoryData = async () => {
    setLoading(true)
    try {
      // Buscar categoria e conteúdo do Supabase
      const categories = await adminSupabase.getCategories()
      const categoryData = categories.find(cat => cat.id === categoryId)
      
      if (!categoryData) {
        toast.error('Categoria não encontrada')
        router.push('/admin')
        return
      }

      setCategory(categoryData)
      
      // Buscar conteúdo da categoria
      const contentData = await adminSupabase.getContent(categoryId)
      setContent(contentData)
      
      console.log('Categoria carregada:', categoryData)
      console.log('Conteúdo carregado:', contentData)
    } catch (error) {
      console.error('Erro ao carregar dados da categoria:', error)
      toast.error('Erro ao carregar dados da categoria')
      router.push('/admin')
    } finally {
      setLoading(false)
    }
  }

  // Função para comprimir imagem
  const compressImage = (file: File, maxWidth: number = 800, quality: number = 0.7): Promise<string> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const img = new Image()
      
      img.onload = () => {
        try {
          // Calcular novas dimensões mantendo proporção
          let { width, height } = img
          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }
          
          canvas.width = width
          canvas.height = height
          
          // Desenhar imagem redimensionada
          ctx?.drawImage(img, 0, 0, width, height)
          
          // Converter para base64 com qualidade reduzida
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality)
          
          console.log('📸 Imagem comprimida:', {
            originalSize: file.size,
            compressedSize: compressedDataUrl.length,
            dimensions: `${width}x${height}`,
            quality
          })
          
          resolve(compressedDataUrl)
        } catch (error) {
          reject(error)
        }
      }
      
      img.onerror = () => {
        reject(new Error('Erro ao carregar imagem'))
      }
      
      img.src = URL.createObjectURL(file)
    })
  }

  // Função para verificar e truncar dados se necessário
  const prepareContentForSave = (content: any) => {
    const maxImageSize = 500000 // 500KB para Supabase
    
    console.log('🔍 Verificando tamanho dos dados:', {
      imageUrlLength: content.imageUrl?.length || 0,
      maxSize: maxImageSize,
      willTruncate: content.imageUrl && content.imageUrl.length > maxImageSize
    })
    
    if (content.imageUrl && content.imageUrl.length > maxImageSize) {
      console.warn('⚠️ Imagem muito grande, removendo para evitar erro no Supabase')
      toast.warning('Imagem removida automaticamente para evitar erro de salvamento')
      return { ...content, imageUrl: '' }
    }
    
    return content
  }

  const handleNewContent = () => {
    const nextSessionNumber = content.length + 1
    setNewContentForm({
      sessionNumber: nextSessionNumber,
      title: '',
      date: '',
      imageUrl: '',
      text: '',
      reflection: '',
      question: '',
      isPublished: false
    })
    setShowNewContent(true)
  }

  const handleSaveNewContent = async () => {
    if (!newContentForm.title.trim() || !newContentForm.text.trim() || 
        !newContentForm.reflection.trim() || !newContentForm.question.trim()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    if (!category) return

    try {
      console.log('💾 Iniciando salvamento de novo conteúdo...')
      
      const contentToSave = prepareContentForSave({
        categoryId: category.id,
        sessionNumber: newContentForm.sessionNumber,
        title: newContentForm.title,
        date: newContentForm.date || new Date().toISOString().split('T')[0],
        imageUrl: newContentForm.imageUrl,
        text: newContentForm.text,
        reflection: newContentForm.reflection,
        question: newContentForm.question,
        isPublished: newContentForm.isPublished,
        views: 0
      })

      console.log('📤 Dados preparados para salvamento:', {
        categoryId: contentToSave.categoryId,
        title: contentToSave.title,
        hasImage: !!contentToSave.imageUrl,
        imageSize: contentToSave.imageUrl?.length || 0
      })

      const savedContent = await adminSupabase.saveContent(contentToSave)
      
      if (savedContent) {
        console.log('✅ Conteúdo salvo com sucesso:', savedContent.id)
        setContent(prev => [...prev, savedContent])
        setShowNewContent(false)
        toast.success('Conteúdo criado com sucesso!')
      } else {
        console.error('❌ Erro ao salvar conteúdo: resposta nula')
        toast.error('Erro ao criar conteúdo')
      }
    } catch (error) {
      console.error('💥 Erro ao criar conteúdo:', error)
      toast.error('Erro ao criar conteúdo')
    }
  }

  const handleEditContent = (contentItem: AdminContent) => {
    setSelectedContent(contentItem)
    setNewContentForm({
      sessionNumber: contentItem.sessionNumber,
      title: contentItem.title,
      date: contentItem.date,
      imageUrl: contentItem.imageUrl || '',
      text: contentItem.text,
      reflection: contentItem.reflection,
      question: contentItem.question,
      isPublished: contentItem.isPublished
    })
    setShowEditContent(true)
  }

  const handleSaveEditContent = async () => {
    if (!newContentForm.title.trim() || !newContentForm.text.trim() || 
        !newContentForm.reflection.trim() || !newContentForm.question.trim()) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    if (!selectedContent) return

    try {
      console.log('💾 Iniciando atualização de conteúdo...')
      
      const contentToUpdate = prepareContentForSave(newContentForm)
      
      console.log('📤 Dados preparados para atualização:', {
        id: selectedContent.id,
        title: contentToUpdate.title,
        hasImage: !!contentToUpdate.imageUrl,
        imageSize: contentToUpdate.imageUrl?.length || 0
      })
      
      const updatedContent = await adminSupabase.updateContent(selectedContent.id, contentToUpdate)
      
      if (updatedContent) {
        console.log('✅ Conteúdo atualizado com sucesso:', updatedContent.id)
        setContent(prev => prev.map(item => 
          item.id === selectedContent.id ? updatedContent : item
        ))
        setShowEditContent(false)
        setSelectedContent(null)
        toast.success('Conteúdo atualizado com sucesso!')
      } else {
        console.error('❌ Erro ao atualizar conteúdo: resposta nula')
        toast.error('Erro ao atualizar conteúdo')
      }
    } catch (error) {
      console.error('💥 Erro ao atualizar conteúdo:', error)
      toast.error('Erro ao atualizar conteúdo')
    }
  }

  const handleDeleteContent = (contentItem: AdminContent) => {
    setSelectedContent(contentItem)
    setShowDeleteModal(true)
  }

  const confirmDeleteContent = async () => {
    if (!selectedContent) return

    try {
      const success = await adminSupabase.deleteContent(selectedContent.id)
      
      if (success) {
        setContent(prev => prev.filter(item => item.id !== selectedContent.id))
        setShowDeleteModal(false)
        setSelectedContent(null)
        toast.success('Conteúdo deletado com sucesso!')
      } else {
        toast.error('Erro ao deletar conteúdo')
      }
    } catch (error) {
      console.error('Erro ao deletar conteúdo:', error)
      toast.error('Erro ao deletar conteúdo')
    }
  }

  const handleTogglePublish = async (contentId: string) => {
    try {
      const contentItem = content.find(item => item.id === contentId)
      if (!contentItem) return

      const updatedContent = await adminSupabase.updateContent(contentId, {
        isPublished: !contentItem.isPublished
      })
      
      if (updatedContent) {
        setContent(prev => prev.map(item => 
          item.id === contentId ? updatedContent : item
        ))
        toast.success('Status de publicação atualizado!')
      } else {
        toast.error('Erro ao atualizar status')
      }
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
      toast.error('Erro ao atualizar status')
    }
  }

  const getSessionLabel = (sessionNumber: number) => {
    if (category?.type === 'daily') {
      return weekDays[sessionNumber - 1] || `Sessão ${sessionNumber}`
    }
    return `Sessão ${sessionNumber}`
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'daily': return <Calendar className="w-4 h-4" />
      case 'session': return <BookOpen className="w-4 h-4" />
      default: return <BookOpen className="w-4 h-4" />
    }
  }

  // Se ainda está carregando, mostrar loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sage-600 mx-auto mb-4"></div>
          <p className="text-deep-brown">Carregando categoria...</p>
        </div>
      </div>
    )
  }

  // Se a categoria não foi encontrada
  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-deep-brown mb-2">Categoria não encontrada</h3>
          <p className="text-soft-brown mb-4">
            A categoria que você está procurando não existe.
          </p>
          <button
            onClick={() => router.push('/admin')}
            className="btn-primary"
          >
            Voltar ao Painel
          </button>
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
              <h1 className="text-lg font-semibold text-deep-brown">{category.name}</h1>
              <p className="text-sm text-soft-brown">Gerenciar conteúdo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-xs text-sage-600">
              <Database className="w-3 h-3" />
              <span>Supabase</span>
            </div>
            <button
              onClick={handleNewContent}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Conteúdo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {/* Category Info */}
        <motion.div
          className="card p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              category.isPremium ? 'bg-accent-gold/10' : 'bg-sage-100'
            }`}>
              {category.isPremium ? (
                <Crown className="w-6 h-6 text-accent-gold" />
              ) : (
                getTypeIcon(category.type)
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-deep-brown">{category.name}</h2>
              <p className="text-soft-brown">{category.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                {getTypeIcon(category.type)}
                <span className="text-xs text-soft-brown">
                  {category.type === 'daily' ? 'Dias' : 'Sessões'}
                </span>
              </div>
              <p className="text-2xl font-bold text-deep-brown">{category.sessions}</p>
              <p className="text-xs text-soft-brown">Total</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <FileText className="w-4 h-4 text-sage-500" />
                <span className="text-xs text-soft-brown">Conteúdo</span>
              </div>
              <p className="text-2xl font-bold text-deep-brown">{content.length}</p>
              <p className="text-xs text-soft-brown">Adicionados</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Eye className="w-4 h-4 text-sage-500" />
                <span className="text-xs text-soft-brown">Visualizações</span>
              </div>
              <p className="text-2xl font-bold text-deep-brown">{category.totalViews}</p>
              <p className="text-xs text-soft-brown">Total</p>
            </div>
          </div>
        </motion.div>

        {/* Content List */}
        <div>
          <h2 className="text-lg font-semibold text-deep-brown mb-4">Conteúdo</h2>
          
          {content.length === 0 ? (
            <motion.div
              className="card p-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <FileText className="w-12 h-12 text-sage-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-deep-brown mb-2">Nenhum conteúdo ainda</h3>
              <p className="text-soft-brown mb-4">
                Comece adicionando o primeiro conteúdo para esta categoria.
              </p>
              <button
                onClick={handleNewContent}
                className="btn-primary"
              >
                Adicionar Primeiro Conteúdo
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {content.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="card p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-sage-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-sage-600">{item.sessionNumber}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-deep-brown">{item.title}</h3>
                        <p className="text-sm text-soft-brown">{getSessionLabel(item.sessionNumber)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {item.isPublished ? (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          Publicado
                        </span>
                      ) : (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                          Rascunho
                        </span>
                      )}
                      <span className="text-xs bg-sage-100 text-sage-700 px-2 py-1 rounded-full">
                        {item.views} visualizações
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-soft-brown line-clamp-2">{item.text}</p>
                    <p className="text-sm text-soft-brown line-clamp-1">
                      <strong>Reflexão:</strong> {item.reflection}
                    </p>
                    <p className="text-sm text-soft-brown line-clamp-1">
                      <strong>Pergunta:</strong> {item.question}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleTogglePublish(item.id)}
                        className={`px-3 py-1 rounded text-xs transition-colors ${
                          item.isPublished
                            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {item.isPublished ? 'Despublicar' : 'Publicar'}
                      </button>
                      <button
                        onClick={() => handleEditContent(item)}
                        className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                        title="Editar conteúdo"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => handleDeleteContent(item)}
                      className="p-2 text-red-500 hover:text-red-600 transition-colors"
                      title="Deletar conteúdo"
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

      {/* New/Edit Content Modal */}
      {(showNewContent || showEditContent) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-deep-brown">
                  {showNewContent ? 'Novo Conteúdo' : 'Editar Conteúdo'}
                </h3>
                <button
                  onClick={() => {
                    setShowNewContent(false)
                    setShowEditContent(false)
                  }}
                  className="p-2 text-soft-brown hover:text-deep-brown transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">
                      Número da Sessão
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={category?.sessions || 50}
                      value={newContentForm.sessionNumber}
                      onChange={(e) => setNewContentForm(prev => ({ ...prev, sessionNumber: parseInt(e.target.value) }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-deep-brown mb-1">Data</label>
                    <input
                      type="date"
                      value={newContentForm.date}
                      onChange={(e) => setNewContentForm(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Título</label>
                  <input
                    type="text"
                    value={newContentForm.title}
                    onChange={(e) => setNewContentForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                    placeholder="Título do conteúdo..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Imagem (Opcional)</label>
                  
                  {/* Opção 1: URL da Imagem */}
                  <div className="mb-3">
                    <label className="block text-xs text-soft-brown mb-1">URL da Imagem</label>
                    <input
                      type="url"
                      value={newContentForm.imageUrl}
                      onChange={(e) => setNewContentForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent"
                      placeholder="https://exemplo.com/imagem.jpg"
                    />
                  </div>

                  {/* Opção 2: Upload de Arquivo */}
                  <div className="mb-3">
                    <label className="block text-xs text-soft-brown mb-1">Ou fazer upload de arquivo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          try {
                            // Verificar tamanho do arquivo (máximo 10MB antes da compressão)
                            if (file.size > 10 * 1024 * 1024) {
                              toast.error('Arquivo muito grande. Tamanho máximo: 10MB')
                              return
                            }

                            // Verificar tipo do arquivo
                            if (!file.type.startsWith('image/')) {
                              toast.error('Por favor, selecione apenas arquivos de imagem')
                              return
                            }

                            toast.loading('Comprimindo imagem...')

                            // Comprimir imagem
                            const compressedImage = await compressImage(file, 800, 0.7)
                            
                            setNewContentForm(prev => ({ ...prev, imageUrl: compressedImage }))
                            toast.success('Imagem carregada e comprimida com sucesso!')
                          } catch (error) {
                            console.error('Erro ao processar imagem:', error)
                            toast.error('Erro ao processar imagem. Tente novamente.')
                          }
                        }
                      }}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sage-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-sage-50 file:text-sage-700 hover:file:bg-sage-100"
                    />
                    <p className="text-xs text-soft-brown mt-1">
                      Formatos aceitos: JPG, PNG, GIF. Tamanho máximo: 10MB (será comprimido automaticamente)
                    </p>
                  </div>

                  {/* Preview da Imagem */}
                  {newContentForm.imageUrl && (
                    <div className="mt-3">
                      <label className="block text-xs text-soft-brown mb-2">Preview da Imagem</label>
                      <div className="relative inline-block">
                        <img 
                          src={newContentForm.imageUrl} 
                          alt="Preview" 
                          className="max-w-full h-32 object-cover rounded-lg border"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setNewContentForm(prev => ({ ...prev, imageUrl: '' }))}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                          title="Remover imagem"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Texto Principal</label>
                  <RichTextEditor
                    value={newContentForm.text}
                    onChange={(value) => setNewContentForm(prev => ({ ...prev, text: value }))}
                    placeholder="Texto principal do conteúdo..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Reflexão</label>
                  <RichTextEditor
                    value={newContentForm.reflection}
                    onChange={(value) => setNewContentForm(prev => ({ ...prev, reflection: value }))}
                    placeholder="Reflexão sobre o texto..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-deep-brown mb-1">Pergunta para Reflexão</label>
                  <RichTextEditor
                    value={newContentForm.question}
                    onChange={(value) => setNewContentForm(prev => ({ ...prev, question: value }))}
                    placeholder="Pergunta para guiar a reflexão..."
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-deep-brown">Publicar Imediatamente</h4>
                    <p className="text-xs text-soft-brown">Tornar disponível para os usuários</p>
                  </div>
                  <button
                    onClick={() => setNewContentForm(prev => ({ ...prev, isPublished: !prev.isPublished }))}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      newContentForm.isPublished ? 'bg-sage-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      newContentForm.isPublished ? 'translate-x-6' : 'translate-x-1'
                    }`} />
                  </button>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setShowNewContent(false)
                      setShowEditContent(false)
                    }}
                    className="flex-1 btn-secondary"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={showNewContent ? handleSaveNewContent : handleSaveEditContent}
                    className="flex-1 btn-primary"
                  >
                    {showNewContent ? 'Criar Conteúdo' : 'Salvar Alterações'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Content Modal */}
      {showDeleteModal && selectedContent && (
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
                  <h3 className="text-lg font-semibold text-deep-brown">Deletar Conteúdo</h3>
                  <p className="text-sm text-soft-brown">Esta ação não pode ser desfeita</p>
                </div>
              </div>

              <p className="text-soft-brown mb-6">
                Tem certeza que deseja deletar "{selectedContent.title}"? 
                Este conteúdo será perdido permanentemente.
              </p>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDeleteContent}
                  className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Deletar Conteúdo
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