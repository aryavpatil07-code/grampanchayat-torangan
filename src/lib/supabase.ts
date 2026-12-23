import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * Supabase client — only created when both env vars are set.
 * When they are missing the app runs exactly like the old demo
 * (browser-only localStorage), so nothing breaks before setup.
 */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: true } }) : null;

export const isCloud = supabase !== null;

export interface Profile {
  id: string;
  name: string;
  village: string;
  role: string;
}

export async function fetchProfile(): Promise<Profile | null> {
  if (!supabase) return null;
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id,name,village,role")
    .eq("id", u.user.id)
    .maybeSingle();
  if (error) throw error;
  return (data as Profile) ?? null;
}

/** Keep a copy of every imported Excel/CSV in Storage + log it. Never blocks the import. */
export async function archiveUpload(file: File, village: string, section: string, rowCount: number) {
  if (!supabase) return;
  try {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const ext = file.name.includes(".") ? file.name.slice(file.name.lastIndexOf(".")) : "";
    // Storage keys must be ASCII, so the folder is the hex of the village name
    // (matches public.my_village_hex() in schema.sql). Original name goes in the table.
    const path = `${toHex(village)}/${stamp}${ext.replace(/[^.\w]/g, "")}`;
    const up = await supabase.storage.from("uploads").upload(path, file, { upsert: false });
    if (up.error) throw up.error;
    await supabase.from("uploads").insert({
      village,
      section,
      file_name: file.name,
      storage_path: path,
      row_count: rowCount,
    });
  } catch (e) {
    console.warn("[archiveUpload] original file not archived:", e);
  }
}

function toHex(s: string) {
  return Array.from(new TextEncoder().encode(s), (b) => b.toString(16).padStart(2, "0")).join("");
}
