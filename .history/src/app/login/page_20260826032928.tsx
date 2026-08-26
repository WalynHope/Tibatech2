"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://https://tibahealth-api.onrender.com/api/auth/login", form);
      // Save token and user
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful!");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-6">Login to TibaHealth</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input required type="email" placeholder="Email" className="border p-3 rounded-lg"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input required type="password" placeholder="Password" className="border p-3 rounded-lg"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          <button disabled={loading} className="bg-green-600 text-white p-3 rounded-lg font-bold mt-2">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="text-center mt-4 text-sm">No account? <Link href="/register" className="text-green-600 font-bold">Register</Link></p>
      </div>
    </div>
  )
}