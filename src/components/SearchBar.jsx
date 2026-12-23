import { Search } from "lucide-react";

function SearchBar({ search, onSearchChange }) {
  return (
    <div className="max-w-2xl">
      <label
        htmlFor="student-search"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Search students
      </label>

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 shadow-sm transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
        <Search
  className="h-5 w-5 shrink-0 text-slate-400"
  aria-hidden="true"
/>

        <input
          id="student-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by student name ..."
          className="w-full bg-transparent py-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>
    </div>
  );
}

export default SearchBar;