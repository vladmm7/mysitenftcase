import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Case = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  price: number;
  color: string;
  created_at: string;
};

export type NFTItem = {
  id: string;
  case_id: string;
  name: string;
  image_url: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  value: number;
  drop_chance: number;
  created_at: string;
};
