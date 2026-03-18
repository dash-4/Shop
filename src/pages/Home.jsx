import Header from "../components/Header";
import { products } from '../data/products';

export default function Home() {
  const discountedProducts = products.filter(p => p.discount > 0);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Новинки весны
          </h1>
          <p className="text-lg mb-10">
            Скидки до 50% + бесплатная доставка
          </p>
          <button className="bg-white text-blue-700 px-8 py-3 rounded font-medium hover:bg-gray-100">
            Смотреть новинки →
          </button>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10 text-center">Хиты продаж</h2>

          <div className="relative">
            <div
              id="hits-carousel"
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 scrollbar-hide"
            >
              {products.slice(0, 10).map(product => (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200 rounded flex-shrink-0 w-64 sm:w-72 snap-start"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="aspect-[3/4] object-cover w-full rounded-t"
                  />
                  <div className="p-4">
                    <div className="text-base mb-2 line-clamp-2">
                      {product.title}
                    </div>
                    <div className="font-medium text-lg">
                      {product.price} ₽
                      {product.oldPrice && (
                        <span className="ml-2 text-sm text-gray-500 line-through">
                          {product.oldPrice} ₽
                        </span>
                      )}
                    </div>
                    {product.discount > 0 && (
                      <div className="text-sm text-red-600 mt-1">
                        -{product.discount}%
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById("hits-carousel")?.scrollBy({ left: -280, behavior: "smooth" })}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-300 p-2.5 rounded-full hover:bg-gray-50 hidden sm:block"
            >
              ←
            </button>
            <button
              onClick={() => document.getElementById("hits-carousel")?.scrollBy({ left: 280, behavior: "smooth" })}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-gray-300 p-2.5 rounded-full hover:bg-gray-50 hidden sm:block"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10 text-center">Товары со скидкой</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {discountedProducts.slice(0, 8).map(product => (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded relative"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="aspect-[3/4] object-cover w-full rounded-t"
                />
                {product.discount > 0 && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-medium px-2.5 py-1 rounded">
                    -{product.discount}%
                  </span>
                )}
                <div className="p-4">
                  <div className="mb-2 line-clamp-2">{product.title}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-lg text-red-700">{product.price} ₽</span>
                    {product.oldPrice && (
                      <span className="text-sm text-gray-500 line-through">{product.oldPrice} ₽</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10 text-center">Категории</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-5">
            {["Женщинам", "Мужчинам", "Детям", "Обувь", "Аксессуары", "Спорт"].map(cat => (
              <div key={cat} className="bg-white border border-gray-200 p-6 rounded text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full"></div>
                <div className="font-medium">{cat}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-12 text-center">Почему мы</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="font-medium text-lg mb-2">Доставка</h3>
              <p className="text-gray-600">Бесплатно от 3000 ₽</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">↩️</div>
              <h3 className="font-medium text-lg mb-2">Возврат</h3>
              <p className="text-gray-600">30 дней</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="font-medium text-lg mb-2">Гарантия</h3>
              <p className="text-gray-600">Оригинал</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h4 className="text-white font-medium mb-4">Контакты</h4>
            <p>8 800 123-45-67</p>
            <p>support@shop.ru</p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Мы в соцсетях</h4>
            <div className="flex gap-5 text-2xl">
              <a href="#" aria-label="VK">📱</a>
              <a href="#" aria-label="Instagram">📸</a>
              <a href="#" aria-label="Telegram">✈️</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Меню</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Каталог</a></li>
              <li><a href="#" className="hover:text-white">Акции</a></li>
              <li><a href="#" className="hover:text-white">Доставка</a></li>
              <li><a href="#" className="hover:text-white">О компании</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Подписка</h4>
            <form className="flex">
              <input
                type="email"
                placeholder="Ваш email"
                className="flex-1 px-4 py-3 bg-gray-700 border-none rounded-l text-white placeholder-gray-400 focus:outline-none"
              />
              <button className="bg-blue-600 px-6 rounded-r hover:bg-blue-700">
                →
              </button>
            </form>
          </div>

          <div className="col-span-full text-center mt-8 text-sm text-gray-400">
            © 2026 Магазин. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}