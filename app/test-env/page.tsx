export default function TestEnvPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const hasAnonKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Environment Variables Test</h1>
      <div className="bg-gray-100 p-4 rounded">
        <p><strong>Supabase URL:</strong> {supabaseUrl || '❌ Not set'}</p>
        <p><strong>Anon Key Exists:</strong> {hasAnonKey ? '✅ Yes' : '❌ No'}</p>
      </div>
    </div>
  )
}
