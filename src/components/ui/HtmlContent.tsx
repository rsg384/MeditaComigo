'use client'

import { motion } from 'framer-motion'

interface HtmlContentProps {
  content: string
  className?: string
}

export default function HtmlContent({ content, className = "" }: HtmlContentProps) {
  return (
    <motion.div
      className={`prose prose-sm max-w-none ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
} 