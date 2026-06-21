import supabase from '@/libs/supabase'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import SubmitButton from './SubmitButton'

export default function ArtistForm() {
  async function createArtist(formData) {
    'use server'
    const name = formData.get('name')
    const genre = formData.get('genre')
    const image = formData.get('image')

    if (!name || !name.trim()) {
      return { error: 'Name is required' }
    }

    const { data, error } = await supabase
      .from('artists')
      .insert({ name, genre, image })
      .select()
      .single()

    if (error) {
      return { error: error.message }
    }

    revalidatePath('/artists')
    redirect(`/artists/${data.id}`)
  }

  return (
    <form action={createArtist} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          id="name"
          required
          placeholder="e.g. Taylor Swift"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow"
        />
      </div>

      <div>
        <label htmlFor="genre" className="block text-sm font-medium text-slate-700 mb-1.5">
          Genre
        </label>
        <input
          type="text"
          name="genre"
          id="genre"
          placeholder="e.g. Pop, Rock, Jazz"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow"
        />
      </div>

      <div>
        <label htmlFor="image" className="block text-sm font-medium text-slate-700 mb-1.5">
          Image URL
        </label>
        <input
          type="url"
          name="image"
          id="image"
          placeholder="https://example.com/artist.jpg"
          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow"
        />
      </div>

      <div className="flex justify-end pt-2">
        <SubmitButton />
      </div>
    </form>
  )
}
