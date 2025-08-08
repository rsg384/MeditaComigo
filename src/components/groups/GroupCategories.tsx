'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Heart, 
  Star, 
  Crown, 
  Users, 
  Lock,
  AlertCircle,
  Check,
  ExternalLink
} from 'lucide-react'
import { toast } from 'sonner'

const categoryData = {
  evangelho: {
    name: 'Evangelho do Dia',
    description: 'Reflexões diárias sobre o evangelho',
    icon: BookOpen,
    color: 'bg-sage-100 text-sage-700',
    iconColor: 'text-sage-600',
    isFree: true
  },
  oracao: {
    name: 'Orações Guiadas',
    description: 'Orações específicas para diferentes situações',
    icon: Heart,
    color: 'bg-accent-gold/10 text-accent-gold',
    iconColor: 'text-accent-gold',
    isFree: false
  },
  santos: {
    name: 'Vidas dos Santos',
    description: 'Histórias e ensinamentos dos santos',
    icon: Star,
    color: 'bg-accent-purple/10 text-accent-purple',
    iconColor: 'text-accent-purple',
    isFree: false
  },
  espiritualidade: {
    name: 'Espiritualidade Prática',
    description: 'Exercícios e práticas espirituais',
    icon: Crown,
    color: 'bg-accent-orange/10 text-accent-orange',
    iconColor: 'text-accent-orange',
    isFree: false
  },
  familia: {
    name: 'Meditação Familiar',
    description: 'Atividades para toda a família',
    icon: Users,
    color: 'bg-accent-teal/10 text-accent-teal',
    iconColor: 'text-accent-teal',
    isFree: false
  }
}

interface GroupCategoriesProps {
  category: string
  isAdmin?: boolean
  onCategoryClick?: (categoryId: string) => void
}

export default function GroupCategories({ 
  category, 
  isAdmin = false, 
  onCategoryClick 
}: GroupCategoriesProps) {
  const getCategoryInfo = (categoryId: string) => {
    return categoryData[categoryId as keyof typeof categoryData] || categoryData.evangelho
  }

  const categoryInfo = getCategoryInfo(category)
  const IconComponent = categoryInfo.icon

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-deep-brown">Categoria do Grupo</h3>
        {isAdmin && (
          <button className="text-xs bg-sage-100 text-sage-700 px-3 py-1 rounded-full hover:bg-sage-200 transition-colors">
            Editar
          </button>
        )}
      </div>

      <div className="space-y-2">
        <motion.div
          className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
            onCategoryClick 
              ? 'border-gray-200 hover:border-sage-300 hover:bg-sage-50' 
              : 'border-gray-100 bg-gray-50'
          }`}
          onClick={() => onCategoryClick?.(category)}
          whileHover={onCategoryClick ? { scale: 1.02 } : {}}
          whileTap={onCategoryClick ? { scale: 0.98 } : {}}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${categoryInfo.color}`}>
                <IconComponent className={`w-4 h-4 ${categoryInfo.iconColor}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-medium text-deep-brown text-sm">{categoryInfo.name}</h4>
                  {categoryInfo.isFree ? (
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                      Gratuito
                    </span>
                  ) : (
                    <span className="bg-accent-purple text-white text-xs px-2 py-1 rounded-full">
                      Premium
                    </span>
                  )}
                </div>
                <p className="text-xs text-soft-brown">{categoryInfo.description}</p>
              </div>
            </div>
            
            {onCategoryClick && (
              <Check className="w-4 h-4 text-sage-600" />
            )}
          </div>
        </motion.div>
      </div>

      {!categoryInfo.isFree && (
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="w-3 h-3 text-blue-600" />
            <span className="text-xs font-medium text-deep-brown">Informação Premium</span>
          </div>
          <p className="text-xs text-soft-brown mb-3">
            Categorias Premium requerem assinatura de R$ 9,90/mês para acesso completo.
          </p>
          <button
            onClick={() => {
              window.open('https://pay.kiwify.com.br/cY85DFX', '_blank')
              toast.success('Redirecionando para assinatura premium...')
            }}
            className="w-full flex items-center justify-center space-x-2 bg-accent-gold text-white text-xs px-3 py-2 rounded-lg hover:bg-accent-gold/90 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Assinar Premium</span>
          </button>
        </div>
      )}
    </div>
  )
} 