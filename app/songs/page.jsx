import Link from 'next/link'
import { getAllSongs } from '@/libs/models/song'

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default async function Songs() {
  let songs = []
  const { data, error } = await getAllSongs()
  if (error) {
    console.error('Error fetching songs:', error)
  } else {
    songs = data
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Songs</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {songs.map((song) => (
          <Link
            key={song.id}
            href={`/songs/${song.id}`}
            className="group rounded-xl overflow-hidden hover:bg-[#272727] transition p-2"
          >
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#272727]">
              <img
                src={song.cover_image}
                alt={song.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
              <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-xs px-1.5 py-0.5 rounded font-medium">
                {formatDuration(song.duration_seconds)}
              </span>
            </div>
            <div className="mt-3">
              <h2 className="text-sm font-semibold line-clamp-2">{song.title}</h2>
              {song.albums && (
                <p className="text-xs text-[#aaa] mt-0.5">{song.albums.title}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
