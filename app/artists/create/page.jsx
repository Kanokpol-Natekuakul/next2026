import ArtistForm from '@/app/_components/ArtistForm'

export default function ArtistCreate() {
  return (
    <main className="flex-1 bg-slate-50">
      <div className="max-w-lg mx-auto py-12 px-4">
        <a
          href="/artists"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-8 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Artists
        </a>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">New Artist</h1>
            <p className="text-sm text-slate-500 mt-1">Add a new artist to your collection</p>
          </div>

          <ArtistForm />
        </div>
      </div>
    </main>
  )
}
