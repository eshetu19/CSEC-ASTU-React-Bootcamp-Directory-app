function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10  items-center justify-center rounded-xl bg-black text-lg font-bold text-white">
            B
          </div>

          <span className="text-lg font-bold tracking-tight px-2">
            Bootcamp<span className="text-indigo-500">Directory</span>
          </span>
        </a>
        <ul className="flex gap-6 justify-center items-center">
          <li className="text-green-400 rounded-3xl px-4 py-2"><a href="">Students</a></li>
          <li><a href="">Resources</a></li>
          <li><a href="">Sessions</a></li>
        </ul>
        
      </nav>
    </header>
  );
}

export default Header;