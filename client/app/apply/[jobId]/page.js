'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';

export default function ApplyPage() {
  const params = useParams();
  const jobId = params.jobId; // No "as string"

  const [form, setForm] = useState({
    name: '',
    email: '',
    resumeUrl: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`http://localhost:5000/apply/${jobId}`, form);
    alert('Application submitted!');
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 mb-60">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Apply for this Job
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="border border-gray-300 p-3 w-full mb-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          className="border border-gray-300 p-3 w-full mb-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="url"
          placeholder="Resume URL"
          className="border border-gray-300 p-3 w-full mb-6 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={form.resumeUrl}
          onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-lg w-full shadow-md hover:from-indigo-600 hover:to-purple-600 transition-all duration-200"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}
