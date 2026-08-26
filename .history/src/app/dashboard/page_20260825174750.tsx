"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) return <p className="p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-4xl font-bold">Welcome, {user.name} 🎉</h1>
        <p className="text-gray-500 mt-2">Role: {user.role} | Email: {user.email}</p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-green-50 p-6 rounded-xl">
            <h3 className="font-bold">My Appointments</h3>
            <p className="text-sm text-gray-500">No appointments yet</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl">
            <h3 className="font-bold">Medical Records</h3>
            <p className="text-sm text-gray-500">Coming in Day 6</p>
          </div>
        </div>
        <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="mt-8 bg-red-500 text-white px-6 py-2 rounded-full">Logout</button>
      </div>
    </div>
  )
}