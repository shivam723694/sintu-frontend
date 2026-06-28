import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../api';
import ProductCard from './ProductCard';
import { useCart } from '../CartContext';

const CATS = [
  { id: 'all',    label: 'All Pieces' },
  { id: 'clocks', label: 'Wall Clocks' },
  { id: 'lamps',  label: 'Lamps & Lanterns' },
  { id: 'string', label: 'String Lights' },
];

export default function Shop({ activeCategory, onCategoryChange, onQuickView, onAddedToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dispatch } = useCart();

  useEffect(() => {
    setLoading(true);
    fetchProducts(activeCategory)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const handleAdd = (id) => {
    dispatch({ type: 'ADD', id });
    onAddedToCart();
  };

  return (
    <section id="shop" className="max-w-[1240px] mx-auto px-6 pt-[70px] pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-[12.5px] tracking-[.24em] uppercase text-ember font-semibold mb-3">The collection</p>
          <h2 className="font-serif font-semibold text-clamp-h2 leading-[1.05]">Every piece, lit and ready</h2>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {CATS.map(c => (
            <button
              key={c.id}
              onClick={() => onCategoryChange(c.id)}
              className={`px-[18px] py-2.5 rounded-full font-sans font-semibold text-[13.5px] tracking-[.02em] transition-colors cursor-pointer border ${
                activeCategory === c.id
                  ? 'bg-bark-500 text-wood-50 border-bark-500'
                  : 'bg-transparent text-bark-200 border-bark-500/20 hover:border-bark-500/50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))' }}>
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="bg-wood-50 rounded-xl h-[420px] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))' }}>
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={() => handleAdd(p.id)}
              onQuickView={() => onQuickView(p)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
