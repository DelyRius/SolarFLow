-- SQL shema za inicijalizaciju Supabase projekta
-- Pokrenite ovaj kod u SQL Editoru unutar vašeg Supabase dashboarda

-- 1. Tablica projekata
CREATE TABLE projects (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) NOT NULL,
    name TEXT NOT NULL,
    project_data JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Postavljanje RLS (Row Level Security) pravila za zaštitu podataka
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Dozvoli korisnicima da vide samo svoje projekte
CREATE POLICY "Korisnici mogu vidjeti samo svoje projekte" 
ON projects FOR SELECT 
USING (auth.uid() = user_id);

-- Dozvoli korisnicima da kreiraju projekte (ako su prijavljeni)
CREATE POLICY "Korisnici mogu kreirati projekte" 
ON projects FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Dozvoli korisnicima da azuriraju samo svoje projekte
CREATE POLICY "Korisnici mogu azurirati samo svoje projekte" 
ON projects FOR UPDATE 
USING (auth.uid() = user_id);

-- Dozvoli korisnicima brisanje svojih projekata
CREATE POLICY "Korisnici mogu brisati samo svoje projekte" 
ON projects FOR DELETE 
USING (auth.uid() = user_id);
