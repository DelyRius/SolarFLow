-- Skripta za inicijalizaciju baze na Supabase-u
-- Možete je kopirati i zalijepiti u SQL Editor u Supabase Dashboardu

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  project_data JSONB NOT NULL
);

-- Uključujemo Row Level Security (Sigurnost na razini retka)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Pravila da svaki logirani korisnik može vidjeti / mijenjati samo svoje projekte
CREATE POLICY "Users can only view their own projects" 
ON public.projects FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own projects" 
ON public.projects FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects" 
ON public.projects FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects" 
ON public.projects FOR DELETE 
USING (auth.uid() = user_id);
