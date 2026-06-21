import Link from 'next/link'
import { getArtistById, deleteArtistById } from '@/libs/models/artist'
import { notFound, redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import DeleteButton from '@/app/_components/DeleteButton'

export default async function ArtistDetail({ params }) {
  const { id } = await params
  const { data: artist, error } = await getArtistById(id)

  if (error || !artist) {
    notFound()
  }

  async function deleteArtist() {
    'use server'
    const { error } = await deleteArtistById(id)
    if (error) return { error: error.message }
    revalidatePath('/artists')
    redirect('/artists')
  }

  return (
    <main className="flex-1 bg-slate-50">
      <div className="max-w-2xl mx-auto py-12 px-4">
        <Link
          href="/artists"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-8 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Artists
        </Link>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="aspect-[16/9] overflow-hidden bg-slate-100">
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">{artist.name}</h1>
                {artist.genre && (
                  <span className="inline-block mt-2 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                    {artist.genre}
                  </span>
                )}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">ID</label>
                <p className="text-sm text-slate-900 mt-0.5 font-mono">{artist.id}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Name</label>
                <p className="text-lg font-semibold text-slate-900 mt-0.5">{artist.name}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">Genre</label>
                <p className="text-lg text-slate-900 mt-0.5">{artist.genre || '—'}</p>
              </div>
            </div>

            <form action={deleteArtist} className="mt-8 pt-6 border-t border-slate-100">
              <DeleteButton />
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
