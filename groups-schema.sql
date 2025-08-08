-- Esquema para gerenciamento de grupos, membros e comentários
-- Execute este script no SQL Editor do seu projeto Supabase

-- Tabela para grupos
CREATE TABLE IF NOT EXISTS groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category_id UUID REFERENCES admin_categories(id) ON DELETE SET NULL,
  invite_code VARCHAR(10) UNIQUE NOT NULL,
  is_private BOOLEAN DEFAULT false,
  max_members INTEGER DEFAULT 50,
  created_by UUID NOT NULL, -- ID do usuário que criou o grupo
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela para membros dos grupos
CREATE TABLE IF NOT EXISTS group_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL, -- ID do usuário
  role VARCHAR(20) DEFAULT 'member' CHECK (role IN ('admin', 'moderator', 'member')),
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true,
  UNIQUE(group_id, user_id)
);

-- Tabela para comentários/mensagens dos grupos
CREATE TABLE IF NOT EXISTS group_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL, -- ID do usuário que fez o comentário
  content TEXT NOT NULL,
  parent_id UUID REFERENCES group_comments(id) ON DELETE CASCADE, -- Para respostas
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela para curtidas dos comentários
CREATE TABLE IF NOT EXISTS comment_likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  comment_id UUID REFERENCES group_comments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL, -- ID do usuário que curtiu
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(comment_id, user_id)
);

-- Tabela para configurações dos grupos
CREATE TABLE IF NOT EXISTS group_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  allow_new_members BOOLEAN DEFAULT true,
  require_approval BOOLEAN DEFAULT false,
  allow_comments BOOLEAN DEFAULT true,
  allow_likes BOOLEAN DEFAULT true,
  auto_approve_comments BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(group_id)
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_groups_category ON groups(category_id);
CREATE INDEX IF NOT EXISTS idx_groups_created_by ON groups(created_by);
CREATE INDEX IF NOT EXISTS idx_groups_invite_code ON groups(invite_code);
CREATE INDEX IF NOT EXISTS idx_group_members_group ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_group_members_user ON group_members(user_id);
CREATE INDEX IF NOT EXISTS idx_group_members_role ON group_members(role);
CREATE INDEX IF NOT EXISTS idx_group_comments_group ON group_comments(group_id);
CREATE INDEX IF NOT EXISTS idx_group_comments_user ON group_comments(user_id);
CREATE INDEX IF NOT EXISTS idx_group_comments_parent ON group_comments(parent_id);
CREATE INDEX IF NOT EXISTS idx_group_comments_created ON group_comments(created_at);
CREATE INDEX IF NOT EXISTS idx_comment_likes_comment ON comment_likes(comment_id);
CREATE INDEX IF NOT EXISTS idx_comment_likes_user ON comment_likes(user_id);

-- Função para gerar código de convite único
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS VARCHAR(10) AS $$
DECLARE
  code VARCHAR(10);
  exists_code BOOLEAN;
BEGIN
  LOOP
    -- Gerar código aleatório de 6 caracteres
    code := upper(substring(md5(random()::text) from 1 for 6));
    
    -- Verificar se já existe
    SELECT EXISTS(SELECT 1 FROM groups WHERE invite_code = code) INTO exists_code;
    
    -- Se não existe, retornar o código
    IF NOT exists_code THEN
      RETURN code;
    END IF;
  END LOOP;
END;
$$ LANGUAGE plpgsql;

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_groups_updated_at 
  BEFORE UPDATE ON groups 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_group_comments_updated_at 
  BEFORE UPDATE ON group_comments 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_group_settings_updated_at 
  BEFORE UPDATE ON group_settings 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Função para atualizar contador de curtidas
CREATE OR REPLACE FUNCTION update_comment_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE group_comments 
    SET likes_count = likes_count + 1 
    WHERE id = NEW.comment_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE group_comments 
    SET likes_count = likes_count - 1 
    WHERE id = OLD.comment_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar contador de curtidas
CREATE TRIGGER update_likes_count
  AFTER INSERT OR DELETE ON comment_likes
  FOR EACH ROW EXECUTE FUNCTION update_comment_likes_count();

-- Políticas RLS (Row Level Security) - desabilitadas para desenvolvimento
-- ALTER TABLE groups DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE group_members DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE group_comments DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE comment_likes DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE group_settings DISABLE ROW LEVEL SECURITY;

-- Comentários para documentação
COMMENT ON TABLE groups IS 'Tabela para gerenciar grupos de meditação';
COMMENT ON TABLE group_members IS 'Tabela para gerenciar membros dos grupos';
COMMENT ON TABLE group_comments IS 'Tabela para gerenciar comentários/mensagens dos grupos';
COMMENT ON TABLE comment_likes IS 'Tabela para gerenciar curtidas dos comentários';
COMMENT ON TABLE group_settings IS 'Tabela para gerenciar configurações dos grupos';
COMMENT ON COLUMN groups.category_id IS 'Referência à categoria de conteúdo do grupo';
COMMENT ON COLUMN groups.invite_code IS 'Código único para convidar membros';
COMMENT ON COLUMN group_members.role IS 'Papel do membro: admin, moderator, member';
COMMENT ON COLUMN group_comments.parent_id IS 'Para respostas a comentários (threading)';
COMMENT ON COLUMN group_settings.require_approval IS 'Se novos membros precisam de aprovação'; 