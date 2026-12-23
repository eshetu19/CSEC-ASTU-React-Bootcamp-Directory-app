import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <h3 className="text-lg font-semibold text-slate-800">
          No students found
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Try searching with a different name or course.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;