export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">
      <button
        type="button"
        aria-label="메뉴"
        className="text-2xl text-slate-700"
      >
        ☰
      </button>

      <h1 className="text-lg font-bold text-slate-900">Memo App</h1>

      <button
        type="button"
        aria-label="검색"
        className="text-xl text-slate-700"
      >
        🔍
      </button>
    </header>
  );
}