import { supabase } from "@/lib/supabase"

export async function getInstructors() {
  const { data, error } = await supabase
    .from("instructors")
    .select("id, name, slug, location, experience, bio")

  if (error) throw error
  return data ?? []
}

export async function getKiteCenters() {
  const { data, error } = await supabase
    .from("kite_centers")
    .select("id, name, slug, location, has_accommodation, languages, instructor_count")

  if (error) throw error
  return data ?? []
}