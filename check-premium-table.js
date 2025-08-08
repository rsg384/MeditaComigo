// Script para verificar a tabela user_premium_access
import { supabase } from './src/lib/supabase.js'

const checkPremiumTable = async () => {
  try {
    console.log('🔍 Verificando tabela user_premium_access...')
    
    // Verificar se a tabela existe
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public')
      .eq('table_name', 'user_premium_access')
    
    if (tablesError) {
      console.error('❌ Erro ao verificar tabelas:', tablesError)
      return
    }
    
    if (tables && tables.length > 0) {
      console.log('✅ Tabela user_premium_access existe!')
      
      // Verificar dados na tabela
      const { data: entries, error: entriesError } = await supabase
        .from('user_premium_access')
        .select('*')
      
      if (entriesError) {
        console.error('❌ Erro ao buscar dados:', entriesError)
        return
      }
      
      console.log('📊 Entradas na tabela:', entries)
      console.log('📈 Total de entradas:', entries?.length || 0)
      
    } else {
      console.log('❌ Tabela user_premium_access não encontrada!')
    }
    
  } catch (error) {
    console.error('❌ Erro geral:', error)
  }
}

// Executar verificação
checkPremiumTable() 