import "server-only";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY!;

export const supabase = createClient(
  supabaseUrl,
  supabaseSecretKey
);

//Se fichier nous permet de nous connecter a Supabase en allant chercher sa clé secret et l'url de supabase(ils sont dans des dossiers ignorés donc sans accès)
