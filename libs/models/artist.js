import supabase from '../supabase'

export async function getAllArtists() {
  const { data, error } = await supabase
    .from('artists')
    .select('*')
    .order('id')
  return { data, error }
}

export async function getArtistById(id) {
  const { data, error } = await supabase
    .from('artists')
    .select('*')
    .eq('id', id)
    .single()
  return { data, error }
}

export async function deleteArtistById(id) {
  const { error } = await supabase
    .from('artists')
    .delete()
    .eq('id', id)
  return { error }
}
