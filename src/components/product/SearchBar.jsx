import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { products } from '../../data/mockData'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return []
    return products.filter((product) => [product.name, product.category, product.brand].some((value) => value.toLowerCase().includes(normalized))).slice(0, 4)
  }, [query])

  return (
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-4">
      <div className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 transition focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-500/20">
        <Search size={18} className="shrink-0 text-stone-400" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 min-w-0 flex-1 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400" placeholder="Search products" aria-label="Search products" />
        {query && (
          <button type="button" onClick={() => setQuery('')} className="inline-flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-stone-900" aria-label="Clear product search">
            <X size={16} />
          </button>
        )}
      </div>
      {query && (
        <div className="mt-3 rounded-[1.5rem] border border-stone-100 bg-stone-50/80 p-2">
          {results.length > 0 ? results.map((product) => (
            <Link key={product.id} to={`/products/${product.id}`} className="block rounded-2xl px-4 py-3 text-sm transition hover:bg-white">
              <span className="block font-semibold text-stone-950">{product.name}</span>
              <span className="mt-1 block text-xs text-stone-500">{product.brand} / {product.category}</span>
            </Link>
          )) : (
            <p className="px-4 py-5 text-center text-sm text-stone-500">No matching products yet.</p>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar
