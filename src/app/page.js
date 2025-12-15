"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
  };

  const addStudent = async () => {
    await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, course }),
    });
    setName("");
    setCourse("");
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Student Management</h1>

      <input
        className="border p-2 mr-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 mr-2"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2"
        onClick={addStudent}
      >
        Add
      </button>

      <ul className="mt-6">
        {students.map((s) => (
          <li key={s.id}>
            {s.name} - {s.course}
          </li>
        ))}
      </ul>
    </main>
  );
}
