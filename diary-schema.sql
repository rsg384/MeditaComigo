-- Tabela para entradas do diário de reflexões
CREATE TABLE IF NOT EXISTS diary_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  mood TEXT NOT NULL DEFAULT 'peaceful',
  tags TEXT[] DEFAULT '{}',
  group_name TEXT DEFAULT 'Pessoal',
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_diary_entries_user_id ON diary_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_diary_entries_created_at ON diary_entries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_diary_entries_mood ON diary_entries(mood);

-- Função para incrementar likes
CREATE OR REPLACE FUNCTION increment()
RETURNS INTEGER AS $$
BEGIN
  RETURN COALESCE(likes, 0) + 1;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_diary_entries_updated_at
  BEFORE UPDATE ON diary_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Políticas RLS (Row Level Security) - desabilitadas para desenvolvimento
-- ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;

-- Política para usuários verem apenas suas próprias entradas
-- CREATE POLICY "Users can view own diary entries" ON diary_entries
--   FOR SELECT USING (auth.uid() = user_id);

-- Política para usuários criarem suas próprias entradas
-- CREATE POLICY "Users can create own diary entries" ON diary_entries
--   FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Política para usuários editarem suas próprias entradas
-- CREATE POLICY "Users can update own diary entries" ON diary_entries
--   FOR UPDATE USING (auth.uid() = user_id);

-- Política para usuários deletarem suas próprias entradas
-- CREATE POLICY "Users can delete own diary entries" ON diary_entries
--   FOR DELETE USING (auth.uid() = user_id); 