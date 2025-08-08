-- Verificar se a coluna image_url existe na tabela admin_content
SELECT column_name, data_type, is_nullable, character_maximum_length
FROM information_schema.columns 
WHERE table_name = 'admin_content' AND column_name = 'image_url';

-- Se não existir, adicionar a coluna
ALTER TABLE admin_content ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Verificar novamente após adicionar
SELECT column_name, data_type, is_nullable, character_maximum_length
FROM information_schema.columns 
WHERE table_name = 'admin_content' AND column_name = 'image_url'; 