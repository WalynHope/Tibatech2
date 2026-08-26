"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("https://tibahealth-api.onrender.com/api/auth/register", formData);
      alert("Account created! Please login");
      router.push("/login");
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-gray-500 mb-6">Join TibaHealth today</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input required type="text" placeholder="Full Name" className="border p-3 rounded-lg" 
            value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input required type="email" placeholder="Email" className="border p-3 rounded-lg"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <input required type="password" placeholder="Password" className="border p-3 rounded-lg"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
          <select className="border p-3 rounded-lg" value={form.role} onChange={e => setForm({...form, role: e.target.value})}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>
          <button disabled={loading} className="bg-black text-white p-3 rounded-lg font-bold mt-2">
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>
        <p className="text-center mt-4 text-sm">Already have account? <Link href="/login" className="text-green-600 font-bold">Login</Link></p>
      </div>
    </div>
  )
}