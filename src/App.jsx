import { useMemo, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

const students = [
  {
    id: 1,
    name: "Abebe Beso Bela",
    avatar: "./assets/image6.jpg",
    email: "abebe12@gmail.com",
    course: "Software Engineering",
    studentId: "Ugr/23256/39",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    avatar: "./assets/sara.jpg",
    email: "sara89@gmail.com",
    course: "Computer Science and Engineering",
    studentId: "Ugr/333333/35",
  },
  {
    id: 3,
    name: "Dawit Bekele",
    avatar: "./assets/image5.jpg",
    email: "dawit4343@gmail.com",
    course: "Electronics and Communication Engineering",
    studentId: "Ugr/455678/38",
  },
  {
    id: 4,
    name: "Hana Tesfaye",
    avatar: "./assets/image3.jpg",
    email: "hana4524@gmail.com",
    course: "Software Engineering",
    studentId: "Ugr/22145/40",
  },
  {
    id: 5,
    name: "Mekdes Alemu",
    avatar: "./assets/image2.jpg",
    email: "mekdes111@gmail.com",
    course: "Electrical Power and Control Engineering",
    studentId: "Ugr/43432/41",
  },
  {
    id: 6,
    name: "Yonas Girma",
    avatar: "./assets/image4.jpg",
    email: "yonas1212@gmail.com",
    course: "Computer Science and Engineering",
    studentId: "Ugr/22098/41",
  },
];

function App() {
  const [search, setSearch] = useState("");

  const filteredStudents = useMemo(() => {
    const serch = search.trim().toLowerCase();

    if (!serch) return students;

    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(serch) ||
        student.course.toLowerCase().includes(serch)
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-400">
            Student community
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            CSEC Bootcamp Directory
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Discover students, explore their specializations, and connect with
            your fellow bootcamp members.
          </p>
        </div>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
        />

        <div className="mb-5 mt-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Our Students</h2>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-black">
            {filteredStudents.length} students
          </span>
        </div>

        <StudentList students={filteredStudents} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
      &copy; 2026 CSEC Astu. Built with React.
      </footer>
    </div>
  );
}

export default App;