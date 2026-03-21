-- 1. Create products table
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_uk TEXT NOT NULL,
  description TEXT NOT NULL,
  description_uk TEXT NOT NULL,
  price INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'UAH',
  image TEXT NOT NULL DEFAULT '',
  images TEXT[] DEFAULT '{}',
  sizes TEXT[] NOT NULL DEFAULT '{}',
  category TEXT NOT NULL CHECK (category IN ('woman', 'man', 'child', 'unisex')),
  type TEXT NOT NULL DEFAULT 'vyshyvanka',
  region TEXT,
  material TEXT,
  in_stock BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Enable Row Level Security (read-only for anonymous users)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone"
  ON products
  FOR SELECT
  USING (true);

-- 3. Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Product images are publicly accessible"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'products');

CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'products');

-- 4. Seed data from products.json
INSERT INTO products (id, slug, name, name_uk, description, description_uk, price, currency, image, images, sizes, category, type, region, material, in_stock)
VALUES
  ('vysh-001', 'poltavska-bila', 'Poltava White', 'Полтавська біла',
   'Classic white embroidered shirt with black and red geometric motifs from Poltava region.',
   'Класична біла вишиванка з чорно-червоними геометричними мотивами Полтавщини.',
   1890, 'UAH', '/products/poltava.jpg', ARRAY['/products/poltava.jpg', '/products/poltava-2.jpg'],
   ARRAY['XS', 'S', 'M', 'L', 'XL'], 'woman', 'vyshyvanka', 'Poltava', '100% льон', true),

  ('vysh-002', 'chervona-kalyna', 'Red Viburnum', 'Червона калина',
   'Bold red embroidery on natural linen. Viburnum and oak motifs.',
   'Яскрава червона вишивка на натуральному льоні. Мотиви калини та дуба.',
   2190, 'UAH', '/products/chervona.jpg', ARRAY['/products/chervona.jpg'],
   ARRAY['S', 'M', 'L', 'XL'], 'woman', 'vyshyvanka', 'Central Ukraine', '100% льон', true),

  ('vysh-003', 'chornomorska', 'Black Sea', 'Чорноморська',
   'Navy blue shirt with white and gold embroidery. Coastal region style.',
   'Темно-синя сорочка з біло-золотою вишивкою. Стиль приморських регіонів.',
   2490, 'UAH', '/products/chornomorska.jpg', ARRAY['/products/chornomorska.jpg'],
   ARRAY['M', 'L', 'XL', 'XXL'], 'man', 'vyshyvanka', 'South', 'бавовна з льоном', true),

  ('vysh-004', 'hutsul-mountain', 'Hutsul Mountain', 'Гуцульська гірська',
   'Rich multicolor embroidery inspired by Hutsul tradition. Wool and linen.',
   'Багатокольорова вишивка в гуцульських традиціях. Вовна та льон.',
   3290, 'UAH', '/products/hutsul.jpg', ARRAY['/products/hutsul.jpg'],
   ARRAY['S', 'M', 'L'], 'unisex', 'vyshyvanka', 'Carpathians', 'льон, вовна', true),

  ('vysh-005', 'dityacha-rizdviana', 'Children''s Festive', 'Дитяча святкова',
   'Soft cotton embroidered shirt for kids. Safe and comfortable.',
   'Мʼяка бавовняна вишиванка для дітей. Безпечна та зручна.',
   990, 'UAH', '/products/child.jpg', ARRAY['/products/child.jpg'],
   ARRAY['2-3', '4-5', '6-7', '8-10'], 'child', 'vyshyvanka', NULL, '100% бавовна', true),

  ('vysh-006', 'minimal-black', 'Minimal Black', 'Мінімал чорна',
   'Modern take on vyshyvanka. Black linen with subtle white stitch.',
   'Сучасна інтерпретація вишиванки. Чорний льон з ніжною білою вишивкою.',
   2790, 'UAH', '/products/minimal.jpg', ARRAY['/products/minimal.jpg'],
   ARRAY['XS', 'S', 'M', 'L', 'XL'], 'unisex', 'vyshyvanka', NULL, '100% льон', true);
