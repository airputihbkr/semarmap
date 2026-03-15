-- Supabase Schema for SEMAR-MAP

-- 1. users table
CREATE TABLE public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'public', -- public, umkm, premium_umkm, government, admin
  token_balance INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. categories table
CREATE TABLE public.categories (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

-- Insert sample categories
INSERT INTO public.categories (name) VALUES 
('UMKM'), 
('Culinary'), 
('Services'), 
('Crafts');

-- 3. businesses table
CREATE TABLE public.businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  name TEXT NOT NULL,
  category TEXT REFERENCES public.categories(name),
  description TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  address TEXT,
  photo_url TEXT,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. token_transactions table
CREATE TABLE public.token_transactions (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.users(id),
  amount INTEGER NOT NULL,
  type TEXT NOT NULL, -- deposit, spend
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. reviews table
CREATE TABLE public.reviews (
  id SERIAL PRIMARY KEY,
  business_id UUID REFERENCES public.businesses(id),
  user_id UUID REFERENCES public.users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Sample Businesses
INSERT INTO public.businesses (name, category, description, latitude, longitude, address, status) VALUES 
('Gudeg Bu Har', 'Culinary', 'Kuliner tradisional khas semarang', -6.9950, 110.4200, 'Jl. Mataram', 'approved'),
('Bandeng Presto Juwana', 'Culinary', 'Oleh-oleh bandeng duri lunak', -6.9745, 110.4255, 'Jl. Pandanaran', 'approved'),
('Kerajinan Batik Semarang', 'Crafts', 'Batik semarangan asli', -6.9800, 110.4100, 'Kampung Batik', 'approved'),
('Lumpia Gang Lombok', 'Culinary', 'Lumpia legendaris dari tahun 1800an', -6.9723, 110.4289, 'Gang Lombok', 'approved'),
('Toko Kopi Margorejo', 'UMKM', 'Kopi lokal bubuk khas', -7.0050, 110.4350, 'Margorejo', 'approved');
