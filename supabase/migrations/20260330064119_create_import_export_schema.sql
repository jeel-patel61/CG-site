/*
  # Import/Export Business Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `description` (text) - Product description
      - `category` (text) - Product category
      - `origin_country` (text) - Country of origin
      - `hs_code` (text) - Harmonized System code for customs
      - `image_url` (text) - Product image URL
      - `price_range` (text) - Price range display
      - `min_order_quantity` (text) - Minimum order quantity
      - `created_at` (timestamp)
    
    - `certificates`
      - `id` (uuid, primary key)
      - `name` (text) - Certificate name
      - `issuing_authority` (text) - Who issued the certificate
      - `certificate_number` (text) - Certificate identification number
      - `issue_date` (date) - When issued
      - `expiry_date` (date) - When it expires (nullable)
      - `document_url` (text) - URL to certificate document
      - `created_at` (timestamp)
    
    - `product_certificates`
      - `id` (uuid, primary key)
      - `product_id` (uuid, foreign key to products)
      - `certificate_id` (uuid, foreign key to certificates)
      - `created_at` (timestamp)
    
    - `company_info`
      - `id` (uuid, primary key)
      - `company_name` (text)
      - `tagline` (text)
      - `description` (text)
      - `established_year` (integer)
      - `countries_exported` (integer)
      - `total_clients` (integer)
      - `email` (text)
      - `phone` (text)
      - `address` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (this is a public-facing business website)
*/

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  origin_country text NOT NULL,
  hs_code text,
  image_url text,
  price_range text,
  min_order_quantity text,
  created_at timestamptz DEFAULT now()
);

-- Create certificates table
CREATE TABLE IF NOT EXISTS certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  issuing_authority text NOT NULL,
  certificate_number text,
  issue_date date NOT NULL,
  expiry_date date,
  document_url text,
  created_at timestamptz DEFAULT now()
);

-- Create product_certificates junction table
CREATE TABLE IF NOT EXISTS product_certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  certificate_id uuid NOT NULL REFERENCES certificates(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(product_id, certificate_id)
);

-- Create company_info table
CREATE TABLE IF NOT EXISTS company_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  tagline text,
  description text,
  established_year integer,
  countries_exported integer DEFAULT 0,
  total_clients integer DEFAULT 0,
  email text,
  phone text,
  address text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_info ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (business website is public)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view certificates"
  ON certificates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view product certificates"
  ON product_certificates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can view company info"
  ON company_info FOR SELECT
  TO anon
  USING (true);

-- Insert sample company data
INSERT INTO company_info (company_name, tagline, description, established_year, countries_exported, total_clients, email, phone, address)
VALUES (
  'Global Trade Solutions',
  'Your Trusted Partner in International Trade',
  'We specialize in facilitating seamless import and export operations across continents. With certifications and compliance at every step, we ensure quality products reach global markets efficiently.',
  2015,
  45,
  500,
  'contact@globaltradesolutions.com',
  '+1 (555) 123-4567',
  '123 Trade Center, New York, NY 10001, USA'
) ON CONFLICT DO NOTHING;

-- Insert sample certificates
INSERT INTO certificates (name, issuing_authority, certificate_number, issue_date, expiry_date)
VALUES 
  ('ISO 9001:2015', 'International Organization for Standardization', 'ISO-9001-2024-001', '2024-01-15', '2027-01-15'),
  ('FDA Approval', 'US Food and Drug Administration', 'FDA-2024-XYZ-789', '2024-03-20', NULL),
  ('CE Marking', 'European Conformity', 'CE-2024-EU-456', '2024-02-10', '2029-02-10'),
  ('Organic Certification', 'USDA Organic Program', 'USDA-ORG-2024-123', '2024-01-01', '2025-12-31'),
  ('Halal Certification', 'Islamic Food and Nutrition Council', 'IFANCA-2024-567', '2024-04-01', '2025-03-31')
ON CONFLICT DO NOTHING;

-- Insert sample products
INSERT INTO products (name, description, category, origin_country, hs_code, image_url, price_range, min_order_quantity)
VALUES 
  ('Premium Coffee Beans', 'Single-origin Arabica coffee beans from high-altitude farms. Rich flavor profile with notes of chocolate and caramel.', 'Agricultural Products', 'Colombia', '0901.21', 'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg', '$15-25 per kg', '100 kg'),
  ('Organic Cotton Textiles', 'GOTS certified organic cotton fabric, perfect for sustainable fashion and home textiles.', 'Textiles', 'India', '5208.21', 'https://images.pexels.com/photos/3738382/pexels-photo-3738382.jpeg', '$8-12 per meter', '500 meters'),
  ('Electronic Components', 'High-quality semiconductor components for industrial and consumer electronics.', 'Electronics', 'Taiwan', '8542.31', 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg', '$0.50-5 per unit', '1000 units'),
  ('Medical Supplies', 'FDA-approved medical consumables including gloves, masks, and protective equipment.', 'Healthcare', 'Germany', '9018.90', 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg', '$200-500 per carton', '50 cartons'),
  ('Spices & Herbs', 'Premium quality dried spices and herbs, organically grown and carefully processed.', 'Food Products', 'India', '0910.91', 'https://images.pexels.com/photos/531446/pexels-photo-531446.jpeg', '$10-20 per kg', '50 kg'),
  ('Industrial Machinery Parts', 'Precision-engineered machine parts with CE certification for European markets.', 'Machinery', 'Japan', '8483.40', 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg', '$100-500 per unit', '10 units')
ON CONFLICT DO NOTHING;

-- Link products with certificates
INSERT INTO product_certificates (product_id, certificate_id)
SELECT p.id, c.id FROM products p, certificates c
WHERE 
  (p.name = 'Premium Coffee Beans' AND c.name IN ('Organic Certification', 'FDA Approval'))
  OR (p.name = 'Organic Cotton Textiles' AND c.name = 'Organic Certification')
  OR (p.name = 'Electronic Components' AND c.name IN ('ISO 9001:2015', 'CE Marking'))
  OR (p.name = 'Medical Supplies' AND c.name IN ('FDA Approval', 'ISO 9001:2015', 'CE Marking'))
  OR (p.name = 'Spices & Herbs' AND c.name IN ('Organic Certification', 'Halal Certification', 'FDA Approval'))
  OR (p.name = 'Industrial Machinery Parts' AND c.name IN ('ISO 9001:2015', 'CE Marking'))
ON CONFLICT DO NOTHING;