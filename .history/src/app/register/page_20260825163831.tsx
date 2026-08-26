export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-gray-500 mb-6">Join TibaHealth today</p>
        
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Full Name" className="border p-3 rounded-lg" />
          <input type="email" placeholder="Email" className="border p-3 rounded-lg" />
          <input type="password" placeholder="Password" className="border p-3 rounded-lg" />
          <select className="border p-3 rounded-lg">
            <option>Patient</option>
            <option>Doctor</option>
          </select>
          <button className="bg-black text-white p-3 rounded-lg font-bold mt-2">Create Account</button>
        </form>
      </div>
    </div>
  )
}