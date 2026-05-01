import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type Artisan = {
  id: string;
  full_name: string;
  phone: string;
  job_type: string;
  wilaya: string;
  commune: string;
  lat: number;
  lng: number;
  rating: number;
  total_jobs: number;
  years_exp: number;
  is_available: boolean;
  is_verified: boolean;
  bio?: string;
};

export type Request = {
  id: string;
  citizen_id: string;
  artisan_id?: string;
  job_type: string;
  description: string;
  status: string;
  urgency: string;
  wilaya?: string;
  commune?: string;
  ai_summary?: string;
  ai_advice?: string;
  created_at: string;
};

export type Review = {
  id: string;
  artisan_id: string;
  rating: number;
  comment: string;
  created_at: string;
};
