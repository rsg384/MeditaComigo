'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Heart, 
  Star, 
  Crown, 
  Users, 
  Calendar,
  Clock,
  MessageCircle,
  HelpCircle,
  MessageSquare
} from 'lucide-react'
import HtmlContent from '@/components/ui/HtmlContent'

const categoryIcons = {
  evangelho: BookOpen,
  oracao: Heart,
  santos: Star,
  espiritualidade: Crown,
  familia: Users
}

const categoryColors = {
  evangelho: 'bg-sage-100 text-sage-700',
  oracao: 'bg-accent-gold/10 text-accent-gold',
  santos: 'bg-accent-purple/10 text-accent-purple',
  espiritualidade: 'bg-accent-orange/10 text-accent-orange',
  familia: 'bg-accent-teal/10 text-accent-teal'
}

const categoryIconColors = {
  evangelho: 'text-sage-600',
  oracao: 'text-accent-gold',
  santos: 'text-accent-purple',
  espiritualidade: 'text-accent-orange',
  familia: 'text-accent-teal'
}

// Mock de conteúdo baseado na categoria
const getContentByCategory = (category: string) => {
  const today = new Date().toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })

  const contents = {
    evangelho: {
      title: 'Evangelho do dia - Mateus 16,13-23.',
      date: today,
      imageUrl: undefined,
      text: 'Jesus disse aos seus discípulos: "Vinde a mim, todos vós que estais cansados e oprimidos, e eu vos aliviarei. Tomai sobre vós o meu jugo e aprendei de mim, que sou manso e humilde de coração, e encontrareis descanso para as vossas almas."',
      reflection: 'O convite de Jesus é sempre atual. Em meio às nossas preocupações e cansaços, Ele nos chama para encontrar descanso verdadeiro em Sua presença. Que possamos hoje responder a este convite com humildade e confiança.',
      question: 'Como posso hoje responder ao convite de Jesus para encontrar descanso em Sua presença?'
    },
    oracao: {
      title: 'Oração do Dia',
      date: today,
      imageUrl: undefined,
      text: 'Senhor, neste dia que começa, peço-Te que me guies em todos os meus passos. Que eu possa ser instrumento do Teu amor e da Tua paz para todos que encontrarei hoje.',
      reflection: 'A oração é nossa conexão direta com Deus. Através dela, podemos expressar nossos sentimentos mais profundos e receber a força necessária para enfrentar os desafios do dia.',
      question: 'Que sentimentos e necessidades você gostaria de apresentar a Deus hoje em oração?'
    },
    santos: {
      title: 'Santo do Dia',
      date: today,
      imageUrl: undefined,
      text: 'São Francisco de Assis, conhecido por sua simplicidade e amor pela criação, nos ensina que a verdadeira riqueza está em servir a Deus e ao próximo com humildade.',
      reflection: 'A vida dos santos nos mostra caminhos concretos de santidade. São Francisco nos ensina que a simplicidade e o amor são os pilares de uma vida verdadeiramente cristã.',
      question: 'Que virtude de São Francisco você gostaria de cultivar mais em sua vida?'
    },
    espiritualidade: {
      title: 'Exercício Espiritual',
      date: today,
      imageUrl: undefined,
      text: 'Dedique 10 minutos hoje para meditar sobre a presença de Deus em sua vida. Sente-se em silêncio e permita que Sua paz inunde seu coração.',
      reflection: 'A prática espiritual regular nos ajuda a manter o foco no que realmente importa. Através da meditação, podemos ouvir a voz de Deus em nosso interior.',
      question: 'Como você pode criar um momento de silêncio e reflexão em sua rotina diária?'
    },
    familia: {
      title: 'Meditação Familiar',
      date: today,
      imageUrl: undefined,
      text: 'Reúna a família hoje para uma breve oração. Agradeçam juntos pelas bênçãos do dia e peçam a Deus que abençoe cada membro da família.',
      reflection: 'A oração em família fortalece os laços e cria uma base espiritual sólida para todos. É um momento precioso de união e fé compartilhada.',
      question: 'Como você pode tornar a oração em família uma prática regular em sua casa?'
    }
  }

  return contents[category as keyof typeof contents] || contents.evangelho
}

interface GroupContentProps {
  category: string
  content?: {
    title: string
    date: string
    imageUrl?: string
    text: string
    reflection: string
    question: string
  }
}

export default function GroupContent({ category, content }: GroupContentProps) {
  // Se não houver conteúdo real, usar mock
  const contentData = content || getContentByCategory(category)
  const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || BookOpen
  const colorClass = categoryColors[category as keyof typeof categoryColors] || 'bg-sage-100 text-sage-700'
  const iconColorClass = categoryIconColors[category as keyof typeof categoryIconColors] || 'text-sage-600'

  return (
    <div className="space-y-4">
      {/* Header Card - Título e Data */}
      <motion.div
        className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-deep-brown">{contentData.title}</h2>
            <div className="flex items-center space-x-2 text-sm text-soft-brown mt-1">
              <Calendar className="w-4 h-4 text-sage-500" />
              <span>{contentData.date}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Imagem Card */}
      {contentData.imageUrl && (
        <motion.div
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <div className="flex items-center space-x-2 mb-3">
            <div className="w-6 h-6 bg-sage-100 rounded flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-sage-600" />
            </div>
            <h3 className="font-semibold text-deep-brown">Imagem</h3>
          </div>
          <div className="flex justify-center">
            <img 
              src={contentData.imageUrl} 
              alt="Imagem do conteúdo" 
              className="max-w-full h-48 object-cover rounded-lg shadow-sm"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          </div>
        </motion.div>
      )}

      {/* Texto Card */}
      <motion.div
        className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-sage-100 rounded flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-sage-600" />
          </div>
          <h3 className="font-semibold text-deep-brown">Texto</h3>
        </div>
        <HtmlContent content={contentData.text} className="text-soft-brown leading-relaxed" />
      </motion.div>

      {/* Reflexão Card */}
      <motion.div
        className="bg-cream rounded-lg p-4 shadow-sm border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-sage-100 rounded flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-sage-600" />
          </div>
          <h3 className="font-semibold text-deep-brown">Reflexão</h3>
        </div>
        <HtmlContent content={contentData.reflection} className="text-soft-brown leading-relaxed" />
      </motion.div>

      {/* Pergunta Card */}
      <motion.div
        className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-sage-100 rounded flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-sage-600" />
          </div>
          <h3 className="font-semibold text-deep-brown">Pergunta para Reflexão</h3>
        </div>
        <HtmlContent content={contentData.question} className="text-soft-brown leading-relaxed italic" />
      </motion.div>
    </div>
  )
} 