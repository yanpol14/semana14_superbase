// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Usa tu URL y la clave pública anon (puedes obtenerla desde tu panel de Supabase)
const supabaseUrl = "https://ceefnmhjelkobdtrefje.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNlZWZubWhqZWxrb2JkdHJlZmplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NjI4MzQsImV4cCI6MjA3OTAzODgzNH0.ghRNacaYlxUkX2gtcyoJBFLhje-yqNOIonHOvpy5634"

export const supabase = createClient(supabaseUrl, supabaseKey)