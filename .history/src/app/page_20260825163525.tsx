import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Navbar simple */}
      <nav className="flex justify-between p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-green-600">TibaHealth 🩺</h1>
        <div className="flex gap-4">
          <Link href="/login" className="text-gray-600 pt-2">Login</Link>
          <Link href="/register" className="bg-green-600 text-white px-5 py-2 rounded-full">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center mt-20 p-10 text-center">
        <h2 className="text-6xl font-bold max-w-2xl leading-tight">
          Your Health, <span className="text-green-600">One Click Away</span>
        </h2>
        <p className="text-gray-500 mt-6 max-w-lg text-lg">
          Book appointments, manage medical records, and consult doctors from anywhere in Kenya.
        </p>

        <div className="flex gap-4 mt-10">
          <Link href="/register" className="bg-black text-white px-8 py-4 rounded-full text-lg">
            Join as Patient
          </Link>
          <Link href="/register" className="border-2 border-black px-8 py-4 rounded-full text-lg">
            Join as Doctor
          </Link>
        </div>

        {/* API Status */}
        <div className="mt-16 bg-white border p-4 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Server Status: <span id="status">Checking...</span></p>
        </div>
      </div>
    </main>
  );
}