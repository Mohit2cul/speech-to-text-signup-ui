export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to Speech-to-Text Auth UI</h1>
      <p className="text-lg text-gray-600 mb-8">Sign in or sign up to get started.</p>
      <div className="flex gap-4">
        <a href="/sign-in" className="px-6 py-2 font-semibold leading-8 bg-[#00B8DB] text-white rounded-xl hover:bg-[#0092B8] transition">Sign In</a>
        <a href="/sign-up" className="px-6 py-2 bg-gray-200 font-semibold leading-8 text-gray-800 rounded-xl hover:bg-gray-400 transition">Sign Up</a>
      </div>
    </main>
  );
}
