-- Tabela para controlar acesso premium dos usuários
CREATE TABLE IF NOT EXISTS user_premium_access (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  email TEXT NOT NULL,
  is_premium BOOLEAN DEFAULT false,
  premium_until TIMESTAMP WITH TIME ZONE,
  kiwify_transaction_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_user_premium_access_user_id ON user_premium_access(user_id);
CREATE INDEX IF NOT EXISTS idx_user_premium_access_email ON user_premium_access(email);
CREATE INDEX IF NOT EXISTS idx_user_premium_access_is_premium ON user_premium_access(is_premium);
CREATE INDEX IF NOT EXISTS idx_user_premium_access_premium_until ON user_premium_access(premium_until);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_user_premium_access_updated_at
  BEFORE UPDATE ON user_premium_access
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Políticas RLS (Row Level Security) - desabilitadas para desenvolvimento
-- ALTER TABLE user_premium_access ENABLE ROW LEVEL SECURITY;

-- Política para usuários verem apenas seus próprios dados
-- CREATE POLICY "Users can view own premium access" ON user_premium_access
--   FOR SELECT USING (auth.uid() = user_id);

-- Política para usuários atualizarem seus próprios dados
-- CREATE POLICY "Users can update own premium access" ON user_premium_access
--   FOR UPDATE USING (auth.uid() = user_id);

-- Política para inserção de dados premium
-- CREATE POLICY "System can insert premium access" ON user_premium_access
--   FOR INSERT WITH CHECK (true);

-- Comentários
COMMENT ON TABLE user_premium_access IS 'Controle de acesso premium dos usuários';
COMMENT ON COLUMN user_premium_access.user_id IS 'ID do usuário';
COMMENT ON COLUMN user_premium_access.email IS 'Email do usuário';
COMMENT ON COLUMN user_premium_access.is_premium IS 'Se o usuário tem acesso premium';
COMMENT ON COLUMN user_premium_access.premium_until IS 'Data até quando o acesso premium é válido';
COMMENT ON COLUMN user_premium_access.kiwify_transaction_id IS 'ID da transação na Kiwify'; 