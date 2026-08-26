"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Doctors() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [form, setForm] = useState({ doctor: "", date: "", time: "", reason: "" });
  const router = useRouter();

  useEffect(() => {
    axios.get("https://tibahealth-api.onrender.com/api/doctors")
  }, []);

  const book = async () => {
    if(!form.doctor || !form.date || !form.time || !form.reason){
      alert("Please select a doctor and fill date, time, and reason");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post("https://tibahealth-api.onrender.com/api/appointments", form, {
      {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Appointment booked!");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-2">Available Doctors</h1>
      <p className="text-gray-500 mb-6">Click a card to select doctor</p>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 grid gap-4">
          {doctors.map((doc: any) => (
            <div key={doc._id} onClick={() => setForm({...form, doctor: doc._id})} className={`bg-white p-6 rounded-xl border-2 cursor-pointer ${form.doctor === doc._id? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
              <h3 className="font-bold text-lg">{doc.name}</h3>
              <p className="text-gray-500 text-sm">{doc.email}</p>
              {form.doctor === doc._id && <p className="text-green-600 font-bold mt-2 text-sm">✓ Selected</p>}
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl h-fit sticky top-8 border">
          <h3 className="font-bold mb-4">Book Appointment</h3>
          <div className="flex flex-col gap-3">
            <label className="text-sm font-bold">Date</label>
            <input type="date" className="border p-3 rounded-lg" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
            
            <label className="text-sm font-bold">Time</label>
            <input type="time" className="border p-3 rounded-lg" value={form.time} onChange={e => setForm({...form, time: e.target.value})} />
            
            <label className="text-sm font-bold">Reason</label>
            <textarea placeholder="Reason for visit" className="border p-3 rounded-lg" rows={3} value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}></textarea>
            
            <button onClick={book} className="bg-black text-white p-3 rounded-lg font-bold mt-2 disabled:bg-gray-400" disabled={!form.doctor}>
              {form.doctor ? "Confirm Booking" : "Select a doctor first"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}