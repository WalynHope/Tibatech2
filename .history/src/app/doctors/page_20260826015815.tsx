"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Doctors() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [form, setForm] = useState({ doctor: "", date: "", time: "", reason: "" });
  const router = useRouter();

  useEffect(() => {
    axios.get("http://localhost:5000/api/doctors").then(res => setDoctors(res.data));
  }, []);

  const book = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/appointments", form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Appointment booked!");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6">Available Doctors</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 grid gap-4">
          {doctors.map((doc: any) => (
            <div key={doc._id} onClick={() => setForm({...form, doctor: doc._id})} className={`bg-white p-6 rounded-xl border-2 cursor-pointer ${form.doctor === doc._id? 'border-green-500' : 'border-transparent'}`}>
              <h3 className="font-bold text-lg">{doc.name}</h3>
              <p className="text-gray-500">{doc.email} • Doctor</p>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl h-fit sticky top-8">
          <h3 className="font-bold mb-4">Book Appointment</h3>
          <div className="flex flex-col gap-3">
            <input type="date" className="border p-2 rounded" onChange={e => setForm({...form, date: e.target.value})} />
            <input type="time" className="border p-2 rounded" onChange={e => setForm({...form, time: e.target.value})} />
            <textarea placeholder="Reason for visit" className="border p-2 rounded" onChange={e => setForm({...form, reason: e.target.value})}></textarea>
            <button onClick={book} className="bg-black text-white p-3 rounded-lg font-bold">Confirm Booking</button>
          </div>
        </div>
      </div>
    </div>
  )
}