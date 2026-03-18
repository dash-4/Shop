import { useState } from 'react';
import Header from '../components/Header';

export default function Product() {
  const product = {
    title: "Платье летнее хлопковое",           
    article: "123456",                           
    price: 4990,                                   
    oldPrice: 6990,                                
    discount: 29,                                  
    image: "https://placehold.co/800x800?text=Платье",
    description: "Лёгкое хлопковое платье свободного кроя. Идеально для лета. Материал приятный к телу, не мнётся.",
    material: "Хлопок 95%, эластан 5%",           
    season: "Весна / Лето",                       
  };

  const colors = ['#000000', '#ffffff', '#3b82f6', '#ef4444', '#10b981'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleQuantity = (change) => {
    const newQty = quantity + change;
    if (newQty >= 1) setQuantity(newQty);
  };

  const addToCart = () => {
    alert(`Добавлено в корзину: ${product.title} — ${quantity} шт.`);
  };

  const buyOneClick = () => {
    alert(`Покупка в 1 клик: ${product.title} — ${quantity} шт.`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          <div>
            <div className="bg-white rounded-xl shadow aspect-square mb-4 overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-5 gap-3">
              {Array(5).fill(0).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-xl border-2 cursor-pointer transition ${
                    i === 0 ? 'border-blue-600 scale-105 shadow' : 'border-gray-200 hover:border-blue-400'
                  }`}
                >
                  <div className="w-full h-full bg-gray-200"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">

            <div>
              <h1 className="text-3xl lg:text-4xl font-bold">{product.title}</h1>
              <p className="text-gray-500 mt-2">Артикул: {product.article}</p>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-4xl lg:text-5xl font-bold">{product.price} ₽</span>
              {product.oldPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through">{product.oldPrice} ₽</span>
                  <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm">
                    -{product.discount}%
                  </span>
                </>
              )}
            </div>

            <div className="space-y-6">
              {/* Цвет */}
              <div>
                <div className="font-medium mb-2">Цвет</div>
                <div className="flex gap-3 flex-wrap">
                  {colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 rounded-full border-2 transition ${
                        selectedColor === i ? 'border-blue-600 scale-110' : 'border-gray-300 hover:border-blue-400'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="font-medium mb-2">Размер</div>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-5 py-2 border rounded hover:border-blue-600 transition ${
                        selectedSize === s ? 'border-blue-600 bg-blue-50' : ''
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-medium mb-2">Количество</div>
                <div className="inline-flex border rounded overflow-hidden">
                  <button onClick={() => handleQuantity(-1)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200">-</button>
                  <div className="w-16 text-center py-2 border-x font-medium">{quantity}</div>
                  <button onClick={() => handleQuantity(1)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200">+</button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={addToCart}
                className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition"
              >
                В корзину
              </button>
              <button
                onClick={buyOneClick}
                className="flex-1 border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-bold hover:bg-blue-50 transition"
              >
                Купить в 1 клик
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-4 border rounded-xl transition text-2xl ${
                  isFavorite ? 'text-red-500 bg-red-50' : 'hover:bg-gray-100'
                }`}
              >
                {isFavorite ? '♥' : '♡'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center text-sm pt-6 border-t">
              <div>
                <div className="text-4xl mb-2">🚚</div>
                Бесплатно от 3000 ₽
              </div>
              <div>
                <div className="text-4xl mb-2">↩️</div>
                Возврат 30 дней
              </div>
              <div>
                <div className="text-4xl mb-2">✓</div>
                Гарантия 1 год
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Описание</h2>
          <p className="text-gray-700 mb-8">{product.description}</p>

          <h3 className="text-xl font-bold mb-4">Характеристики</h3>
          <div className="space-y-3">
            <div className="flex justify-between border-b pb-2">
              <span className="font-medium">Материал</span>
              <span>{product.material}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-medium">Сезон</span>
              <span>{product.season}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-medium">Артикул</span>
              <span>{product.article}</span>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Отзывы (4.8 ★)</h2>
          <div className="space-y-6">
            <div className="border-b pb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium">Анна</span>
                <span className="text-yellow-500">★★★★★</span>
              </div>
              <p className="text-gray-700">Отличное качество, размер подошёл!</p>
            </div>
            <div className="border-b pb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium">Мария</span>
                <span className="text-yellow-500">★★★★☆</span>
              </div>
              <p className="text-gray-700">Быстрая доставка, ткань приятная.</p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">Похожие товары</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow hover:shadow-xl transition">
                <div className="aspect-[3/4] bg-gray-200 rounded-t-xl"></div>
                <div className="p-4">
                  <div className="font-medium mb-1">Похожий товар {i+1}</div>
                  <div className="font-bold">3 290 ₽</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}