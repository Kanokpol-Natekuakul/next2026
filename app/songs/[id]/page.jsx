import Link from 'next/link'
import { getSongDetail } from '@/libs/models/song'
import { notFound } from 'next/navigation'

function getYoutubeEmbedUrl(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default async function SongDetail({ params }) {
  const { id } = await params
  const { data: song, error } = await getSongDetail(id)

  if (error || !song) {
    notFound()
  }

  const { artist, relatedSongs, albums: album } = song
  const embedUrl = song.youtube_url ? getYoutubeEmbedUrl(song.youtube_url) : null

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <Link
        href="/songs"
        className="inline-flex items-center text-[#aaa] hover:text-white gap-1 px-6 pt-4 text-sm transition"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
        </svg>
        Back
      </Link>

      <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-[1400px] mx-auto">
        <div className="flex-1 min-w-0">
          {embedUrl && (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black shadow-2xl">
              <iframe
                src={embedUrl}
                title={song.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          )}

          <div className="mt-4">
            <h1 className="text-xl font-bold">{song.title}</h1>

            <div className="flex items-center gap-3 mt-3">
              {artist?.image ? (
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#717171] flex items-center justify-center text-sm font-semibold shrink-0">
                  {artist?.name?.charAt(0)?.toUpperCase() || '?'}
                </div>
              )}
              {artist && (
                <Link
                  href={`/artists/${artist.id}`}
                  className="text-sm font-medium text-[#aaa] hover:text-white transition"
                >
                  {artist.name}
                </Link>
              )}
            </div>
          </div>

          <div className="mt-4 bg-[#272727] rounded-xl p-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {album && (
                <div>
                  <span className="text-[#aaa]">Album</span>
                  <p className="text-white">{album.title}</p>
                </div>
              )}
              <div>
                <span className="text-[#aaa]">Track</span>
                <p className="text-white">#{song.track_number}</p>
              </div>
              <div>
                <span className="text-[#aaa]">Duration</span>
                <p className="text-white">{formatDuration(song.duration_seconds)}</p>
              </div>
            </div>
          </div>
        </div>

        {relatedSongs && relatedSongs.length > 0 && (
          <div className="w-full lg:w-[400px] shrink-0">
            <h3 className="text-base font-semibold mb-3">Related Songs</h3>
            <div className="space-y-2">
              {relatedSongs.map((rs) => (
                <Link
                  key={rs.id}
                  href={`/songs/${rs.id}`}
                  className="flex gap-2 rounded-lg hover:bg-[#272727] transition p-2"
                >
                  <div className="relative w-40 aspect-video shrink-0 rounded-lg overflow-hidden bg-[#272727]">
                    <img
                      src={rs.cover_image}
                      alt={rs.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 bg-black/80 text-[11px] px-1 rounded font-medium">
                      {formatDuration(rs.duration_seconds)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-tight line-clamp-2">
                      {rs.title}
                    </p>
                    <p className="text-xs text-[#aaa] mt-1">#{rs.track_number}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
