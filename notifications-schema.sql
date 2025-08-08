-- Tabela para notificações entre usuários
CREATE TABLE IF NOT EXISTS user_notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  from_user_id UUID,
  from_user_name TEXT,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_user_notifications_user_id ON user_notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_user_notifications_is_read ON user_notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_user_notifications_created_at ON user_notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_notifications_type ON user_notifications(type);

-- Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_user_notifications_updated_at
  BEFORE UPDATE ON user_notifications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Comentários
COMMENT ON TABLE user_notifications IS 'Sistema de notificações entre usuários';
COMMENT ON COLUMN user_notifications.user_id IS 'ID do usuário que recebe a notificação';
COMMENT ON COLUMN user_notifications.from_user_id IS 'ID do usuário que envia a notificação';
COMMENT ON COLUMN user_notifications.from_user_name IS 'Nome do usuário que envia a notificação';
COMMENT ON COLUMN user_notifications.type IS 'Tipo da notificação (group_invite, message, like, etc)';
COMMENT ON COLUMN user_notifications.title IS 'Título da notificação';
COMMENT ON COLUMN user_notifications.message IS 'Mensagem da notificação';
COMMENT ON COLUMN user_notifications.data IS 'Dados adicionais em JSON';
COMMENT ON COLUMN user_notifications.is_read IS 'Se a notificação foi lida'; 