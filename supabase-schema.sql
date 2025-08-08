-- Script para criar as tabelas do painel administrativo no Supabase
-- Execute este script no SQL Editor do seu projeto Supabase

-- Tabela para categorias administrativas
CREATE TABLE IF NOT EXISTS admin_categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL CHECK (type IN ('daily', 'session')),
  sessions INTEGER NOT NULL DEFAULT 1,
  is_premium BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  total_content INTEGER DEFAULT 0,
  total_views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela para conteúdo administrativo
CREATE TABLE IF NOT EXISTS admin_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES admin_categories(id) ON DELETE CASCADE,
  session_number INTEGER NOT NULL,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  text TEXT NOT NULL,
  reflection TEXT NOT NULL,
  question TEXT NOT NULL,
  is_published BOOLEAN DEFAULT false,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_admin_categories_type ON admin_categories(type);
CREATE INDEX IF NOT EXISTS idx_admin_categories_active ON admin_categories(is_active);
CREATE INDEX IF NOT EXISTS idx_admin_content_category ON admin_content(category_id);
CREATE INDEX IF NOT EXISTS idx_admin_content_published ON admin_content(is_published);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_admin_categories_updated_at 
  BEFORE UPDATE ON admin_categories 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_content_updated_at 
  BEFORE UPDATE ON admin_content 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Políticas RLS (Row Level Security) - desabilitadas para desenvolvimento
-- ALTER TABLE admin_categories DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE admin_content DISABLE ROW LEVEL SECURITY;

-- Comentários para documentação
COMMENT ON TABLE admin_categories IS 'Tabela para gerenciar categorias de conteúdo do painel administrativo';
COMMENT ON TABLE admin_content IS 'Tabela para gerenciar conteúdo específico de cada categoria';
COMMENT ON COLUMN admin_categories.type IS 'Tipo da categoria: daily (diário) ou session (sessões)';
COMMENT ON COLUMN admin_categories.sessions IS 'Número de sessões/dias para esta categoria';
COMMENT ON COLUMN admin_categories.is_premium IS 'Se a categoria é premium (pago)';
COMMENT ON COLUMN admin_categories.is_active IS 'Se a categoria está ativa e disponível';
COMMENT ON COLUMN admin_content.session_number IS 'Número da sessão dentro da categoria';
COMMENT ON COLUMN admin_content.is_published IS 'Se o conteúdo está publicado e visível'; 