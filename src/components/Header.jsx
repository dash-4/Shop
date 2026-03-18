export default function Header() {
  return (
    <header className="sticky top-0 z-999 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-2xl font-bold">
          <a href="/">Магазин</a>
          </div>
        <nav className="hidden md:flex gap-6">
          <a href="/product">
            Карточка
          </a>
          <a href="#">
            Акции
          </a>
          <a href="#">
            Новинки
          </a>
        </nav>
        <div className="flex items-center gap-5">
          <div className="relative hidden sm:block w-60">
            <input
              type="search"
              placeholder="Поиск..."
              className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
            <button>♡</button>
            <button>🛒</button>
            <button>👤</button>
        </div>
      </div>
    </header>
  );
}
