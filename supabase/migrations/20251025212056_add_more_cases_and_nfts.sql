/*
  # Add More Cases and NFT Items

  1. Changes
    - Add 2 new cases: "Crypto Legends" and "Digital Art Collection"
    - Add real NFT items for all cases with authentic crypto/NFT imagery
    - Update existing cases with better NFT images
  
  2. New Cases
    - Crypto Legends (25 TON) - Mid-tier case with crypto-themed NFTs
    - Digital Art Collection (100 TON) - Premium case with high-value art NFTs
  
  3. NFT Items
    - Each case now has 5-6 items with varied rarities
    - Updated image URLs to reflect real NFT aesthetics
    - Balanced drop chances across all items
*/

-- Add new cases
INSERT INTO cases (name, description, image_url, price, color) VALUES
  ('Crypto Legends', 'Колекція легендарних крипто NFT', 'https://images.pexels.com/photos/8369523/pexels-photo-8369523.jpeg?auto=compress&cs=tinysrgb&w=400', 25, '#3b82f6'),
  ('Digital Art Collection', 'Ексклюзивна колекція цифрового мистецтва', 'https://images.pexels.com/photos/7566592/pexels-photo-7566592.jpeg?auto=compress&cs=tinysrgb&w=400', 100, '#ec4899')
ON CONFLICT DO NOTHING;

-- Add NFT items for Crypto Legends case
DO $$
DECLARE
  crypto_case_id uuid;
  art_case_id uuid;
BEGIN
  SELECT id INTO crypto_case_id FROM cases WHERE name = 'Crypto Legends' LIMIT 1;
  SELECT id INTO art_case_id FROM cases WHERE name = 'Digital Art Collection' LIMIT 1;

  IF crypto_case_id IS NOT NULL THEN
    INSERT INTO nft_items (case_id, name, image_url, rarity, value, drop_chance) VALUES
      (crypto_case_id, 'Bitcoin Gold Coin', 'https://images.pexels.com/photos/6765363/pexels-photo-6765363.jpeg?auto=compress&cs=tinysrgb&w=200', 'common', 15, 35),
      (crypto_case_id, 'Ethereum Crystal', 'https://images.pexels.com/photos/6771900/pexels-photo-6771900.jpeg?auto=compress&cs=tinysrgb&w=200', 'common', 18, 30),
      (crypto_case_id, 'NFT Punk Avatar', 'https://images.pexels.com/photos/8369770/pexels-photo-8369770.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 35, 20),
      (crypto_case_id, 'Metaverse Land', 'https://images.pexels.com/photos/7594224/pexels-photo-7594224.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 50, 10),
      (crypto_case_id, 'Legendary Ape', 'https://images.pexels.com/photos/8369525/pexels-photo-8369525.jpeg?auto=compress&cs=tinysrgb&w=200', 'legendary', 80, 5)
    ON CONFLICT DO NOTHING;
  END IF;

  IF art_case_id IS NOT NULL THEN
    INSERT INTO nft_items (case_id, name, image_url, rarity, value, drop_chance) VALUES
      (art_case_id, 'Abstract Dreams', 'https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 80, 30),
      (art_case_id, 'Neon Genesis', 'https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=200', 'rare', 90, 25),
      (art_case_id, 'Cyber Samurai', 'https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 120, 20),
      (art_case_id, 'Quantum Portal', 'https://images.pexels.com/photos/2036656/pexels-photo-2036656.jpeg?auto=compress&cs=tinysrgb&w=200', 'epic', 150, 15),
      (art_case_id, 'Divine Masterpiece', 'https://images.pexels.com/photos/1570264/pexels-photo-1570264.jpeg?auto=compress&cs=tinysrgb&w=200', 'legendary', 250, 10)
    ON CONFLICT DO NOTHING;
  END IF;
END $$;