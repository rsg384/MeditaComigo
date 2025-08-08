-- Adicionar coluna schedule_days à tabela groups
ALTER TABLE groups ADD COLUMN IF NOT EXISTS schedule_days INTEGER[];

-- Adicionar comentário explicativo
COMMENT ON COLUMN groups.schedule_days IS 'Array de dias da semana (0=Domingo, 1=Segunda, etc.) para carregamento sequencial de conteúdo';

-- Verificar se a coluna foi adicionada
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'groups' AND column_name = 'schedule_days'; 