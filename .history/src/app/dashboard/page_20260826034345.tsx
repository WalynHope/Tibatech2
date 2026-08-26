"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      // Fetch my appointments
      axios.get("https://tibahealth-api.onrender.com/api/appointments/my", {, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        setAppointments(res.data);
      }).catch(err => console.log(err));
    }
  }, []);

  if (!user) return <p className="p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">Welcome, {user.name} </h1>
            <p className="text-gray-500 mt-2">Role: {user.role} | Email: {user.email}</p>
          </div>
          <Link href="/doctors" className="bg-black text-white px-6 py-3 rounded-full font-bold">Book Appointment</Link>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow">
          <h2 className="font-bold text-xl mb-4">My Appointments ({appointments.length})</h2>
          
          {appointments.length === 0 ? (
            <p className="text-gray-500">No appointments yet. <Link href="/doctors" className="text-green-600 font-bold">Book one</Link></p>
          ) : (
            <div className="grid gap-4">
              {appointments.map((appt: any) => (
                <div key={appt._id} className="border p-4 rounded-xl flex justify-between">
                  <div>
                    <p className="font-bold">
                      {user.role === 'doctor' ? `Patient: ${appt.patient?.name}` : `Dr. ${appt.doctor?.name}`}
                    </p>
                    <p className="text-sm text-gray-500">Date: {appt.date} at {appt.time}</p>
                    <p className="text-sm text-gray-500">Reason: {appt.reason}</p>
                  </div>
                  <span className={`h-fit px-3 py-1 rounded-full text-xs font-bold ${appt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                    {appt.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="mt-8 bg-red-500 text-white px-6 py-2 rounded-full">Logout</button>
        </div>
      </div>
    </div>
  )
}