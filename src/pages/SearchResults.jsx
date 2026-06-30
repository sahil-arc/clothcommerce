import { Link, useSearchParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader'
import ProductCard from '../components/product/ProductCard'
import { popularSearches, products } from '../data/mockData'

const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')?.trim() || ''
  const normalized = query.toLowerCase()
  const matchedProducts = normalized
    ? products.filter((product) => [product.name, product.category, product.brand, product.description].some((value) => value.toLowerCase().includes(normalized)))
    : products

  return (
    <div className="space-y-8 sm:space-y-10">
      <PageHeader title={query ? `Search: ${query}` : 'Search results'} breadcrumb="Home / Search" subtitle="Find the right piece quickly with refined search suggestions and curated filters." />
      <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-5 shadow-soft sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-700">Popular searches</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {popularSearches.map((term) => (
            <Link key={term} to={`/search?q=${encodeURIComponent(term)}`} className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-600 transition hover:border-teal-500 hover:text-stone-900">
              {term}
            </Link>
          ))}
        </div>
      </div>

      {matchedProducts.length > 0 ? (
        <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {matchedProducts.map((product) => (
            <ProductCard key={product.id} title={product.name} price={`$${product.price}`} />
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-stone-300 bg-white/86 p-8 text-center shadow-soft sm:p-10">
          <p className="text-lg font-semibold text-stone-900">No products matched your search.</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-500">Try a broader product name, category, or one of the popular searches above.</p>
        </div>
      )}
    </div>
  )
}

export default SearchResults
