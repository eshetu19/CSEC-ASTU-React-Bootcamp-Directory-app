function StudentCard({ student }) {
  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <img
          src={student.avatar}
          alt={`${student.name}'s avatar`}
          className="h-16 w-16 rounded-2xl object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-bold text-slate-900">
            {student.name}
          </h3>
          <p className="mt-1 break-all text-sm text-slate-500">
            {student.email}
          </p>
        </div>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
             Specialization
          </p>
          <p className="mt-1 font-medium text-slate-700">{student.course}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Student ID</span>
          <span className="rounded-lg bg-indigo-50 px-3 py-1 text-sm font-semibold text-green-400">
            {student.studentId}
          </span>
        </div>
      </div>
    </article>
  );
}

export default StudentCard;