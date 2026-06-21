import supabase from '../supabase'

export async function getAllSongs() {
  const { data, error } = await supabase
    .from('songs')
    .select('*, albums(*)')
    .order('id')
  return { data, error }
}

export async function getSongById(id) {
  const { data, error } = await supabase
    .from('songs')
    .select('*, albums(*)')
    .eq('id', id)
    .single()
  return { data, error }
}

export async function getRelatedSongs(albumId, excludeSongId) {
  const { data, error } = await supabase
    .from('songs')
    .select('id, title, cover_image, duration_seconds, track_number')
    .eq('album_id', albumId)
    .neq('id', excludeSongId)
    .order('track_number')
    .limit(10)
  return { data, error }
}

export async function getSongDetail(id) {
  const { data: song, error } = await getSongById(id)
  if (error || !song) return { data: null, error }

  const album = song.albums
  let artist = null
  if (album) {
    const { data: artistData } = await supabase
      .from('artists')
      .select('id, name, image')
      .eq('id', album.artist_id)
      .single()
    artist = artistData
  }

  const { data: relatedSongs } = await getRelatedSongs(song.album_id, song.id)

  return { data: { ...song, artist, relatedSongs }, error: null }
}
