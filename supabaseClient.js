// Importa a função de criação do client Supabase via CDN
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// Cria o client com a URL e a chave fornecidas
export const supabase = createClient(
  'https://hkmvngszqguuyzpjikvj.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrbXZuZ3N6cWd1dXl6cGppa3ZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMTE3NDksImV4cCI6MjA4NzY4Nzc0OX0.8DfnP4bhk0e8EihjAGXM9yll_pnrfIWyZp0hjNQbCJI'
)
    