/*
  # NFT Cases Database Schema

  1. New Tables
    - `cases`
      - `id` (uuid, primary key)
      - `name` (text) - Case name
      - `description` (text) - Case description
      - `image_url` (text) - Case image URL
      - `price` (numeric) - Case price in TON
      - `color` (text) - Theme color for the case
      - `created_at` (timestamptz)
    
    - `nft_items`
      - `id` (uuid, primary key)
      - `case_id` (uuid, foreign key) - Reference to cases table
      - `name` (text) - NFT name
      - `image_url` (text) - NFT image URL
      - `rarity` (text) - Rarity level (common, rare, epic, legendary)
      - `value` (numeric) - Estimated value
      - `drop_chance` (numeric) - Drop chance percentage
      - `created_at` (timestamptz)
    
    - `user_inventory`
      - `id` (uuid, primary key)
      - `user_id` (uuid) - User identifier
      - `nft_item_id` (uuid, foreign key) - Reference to nft_items table
      - `opened_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access to cases and nft_items
    - Add policies for authenticated users to manage their inventory
*/

-- Create cases table
CREATE TABLE IF NOT EXISTS cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  color text NOT NULL DEFAULT '#3b82f6',
  created_at timestamptz DEFAULT now()
);

-- Create nft_items table
CREATE TABLE IF NOT EXISTS nft_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  name text NOT NULL,
  image_url text NOT NULL,
  rarity text NOT NULL DEFAULT 'common',
  value numeric NOT NULL DEFAULT 0,
  drop_chance numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create user_inventory table
CREATE TABLE IF NOT EXISTS user_inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  nft_item_id uuid NOT NULL REFERENCES nft_items(id) ON DELETE CASCADE,
  opened_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE nft_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_inventory ENABLE ROW LEVEL SECURITY;

-- Policies for cases (public read)
CREATE POLICY "Anyone can view cases"
  ON cases FOR SELECT
  TO public
  USING (true);

-- Policies for nft_items (public read)
CREATE POLICY "Anyone can view NFT items"
  ON nft_items FOR SELECT
  TO public
  USING (true);

-- Policies for user_inventory (users can view their own inventory)
CREATE POLICY "Users can view own inventory"
  ON user_inventory FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add to own inventory"
  ON user_inventory FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Insert sample cases
INSERT INTO cases (name, description, image_url, price, color) VALUES
  ('Starter Pack', 'Базовий набір NFT для початківців', 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=400', 5, '#10b981'),
  ('Premium Box', 'Преміальний кейс з рідкісними NFT', 'https://images.pexels.com/photos/8369526/pexels-photo-8369526.jpeg?auto=compress&cs=tinysrgb&w=400', 15, '#8b5cf6'),
  ('Legendary Chest', 'Легендарний скриня з найрідкіснішими NFT', 'https://images.pexels.com/photos/6985003/pexels-photo-6985003.jpeg?auto=compress&cs=tinysrgb&w=400', 50, '#f59e0b')
ON CONFLICT DO NOTHING;

-- Insert sample NFT items for Starter Pack
DO $$
DECLARE
  starter_case_id uuid;
  premium_case_id uuid;
  legendary_case_id uuid;
BEGIN
  SELECT id INTO starter_case_id FROM cases WHERE name = 'Starter Pack' LIMIT 1;
  SELECT id INTO premium_case_id FROM cases WHERE name = 'Premium Box' LIMIT 1;
  SELECT id INTO legendary_case_id FROM cases WHERE name = 'Legendary Chest' LIMIT 1;

  IF starter_case_id IS NOT NULL THEN
    INSERT INTO nft_items (case_id, name, image_url, rarity, value, drop_chance) VALUES
      (starter_case_id, 'Blue Crystal', 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=200', 'common', 3, 40),
      (starter_case_id, 'Green Gem', 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=200', 'common', 4, 35),
      (starter_case_id, 'Purple Stone', 'https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 8, 20),
      (starter_case_id, 'Golden Shard', 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 12, 5)
    ON CONFLICT DO NOTHING;
  END IF;

  IF premium_case_id IS NOT NULL THEN
    INSERT INTO nft_items (case_id, name, image_url, rarity, value, drop_chance) VALUES
      (premium_case_id, 'Ruby Diamond', 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 15, 35),
      (premium_case_id, 'Sapphire Crown', 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 18, 30),
      (premium_case_id, 'Emerald Ring', 'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 30, 25),
      (premium_case_id, 'Diamond Star', 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=200', 'legendary', 60, 10)
    ON CONFLICT DO NOTHING;
  END IF;

  IF legendary_case_id IS NOT NULL THEN
    INSERT INTO nft_items (case_id, name, image_url, rarity, value, drop_chance) VALUES
      (legendary_case_id, 'Mystic Amulet', 'https://images.pexels.com/photos/11401427/pexels-photo-11401427.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 45, 40),
      (legendary_case_id, 'Dragon Scale', 'https://images.pexels.com/photos/6985002/pexels-photo-6985002.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 55, 30),
      (legendary_case_id, 'Phoenix Feather', 'https://images.pexels.com/photos/7567527/pexels-photo-7567527.jpeg?auto=compress&cs=tinysrgb&w=200', 'legendary', 100, 20),
      (legendary_case_id, 'Cosmic Orb', 'https://images.pexels.com/photos/220201/pexels-photo-220201.jpeg?auto=compress&cs=tinysrgb&w=200', 'legendary', 150, 10)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;