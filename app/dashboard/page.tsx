import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { signout } from '../actions/auth' 

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    redirect('/login')
  }

  const { data: announcements } = await supabase
    .from('announcements')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Employee Dashboard</h1>
          <form action={signout}>
            <button className="bg-red-500 hover:bg-red-600 shadow text-white px-4 py-2 rounded">
              Logout
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">Profil Karyawan</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.id}</p>
        </div>

        <h2 className="text-2xl font-bold mb-4">Pengumuman</h2>
        <div className="grid gap-4">
          {announcements?.map((item) => (
            <div key={item.id} className="bg-white border p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-bold text-lg text-black-500">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.content}</p>
              <span className="text-xs text-gray-400 mt-4 block">
                {new Date(item.created_at).toLocaleDateString()}
              </span>
            </div>
          ))}

          {(!announcements || announcements.length === 0) && (
            <p className="text-gray-500">Belum ada pengumuman</p>
          )}
        </div>
      </div>
    </div>
  )
}