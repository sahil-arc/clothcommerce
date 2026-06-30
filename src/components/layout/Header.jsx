import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import { categories, collections, popularSearches, products } from '../../data/mockData'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', hasMegaMenu: true },
  { label: 'Collections', href: '/collections' },
  { label: 'Brands', href: '/brands' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const accountItems = [
  { label: 'Profile', href: '/profile' },
  { label: 'Orders', href: '/orders' },
  { label: 'Saved cards', href: '/saved-cards' },
  { label: 'Notifications', href: '/notifications' },
]

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isUserOpen, setIsUserOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const inputRef = useRef(null)
  const searchPanelRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  const suggestions = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    const productMatches = products
      .filter((product) => {
        if (!normalized) return true
        return [product.name, product.category, product.brand, product.description]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(normalized))
      })
      .slice(0, 4)
      .map((product) => ({
        label: product.name,
        detail: `${product.brand} / ${product.category}`,
        href: `/products/${product.id}`,
      }))

    const searchMatches = popularSearches
      .filter((term) => !normalized || term.toLowerCase().includes(normalized))
      .slice(0, 3)
      .map((term) => ({
        label: term,
        detail: 'Popular search',
        href: `/search?q=${encodeURIComponent(term)}`,
      }))

    return [...productMatches, ...searchMatches]
  }, [query])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
    setIsSearchOpen(false)
    setIsUserOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isSearchOpen) return undefined
    inputRef.current?.focus()
    const handleClick = (event) => {
      if (searchPanelRef.current && !searchPanelRef.current.contains(event.target)) {
        setIsSearchOpen(false)
      }
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsSearchOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isSearchOpen])

  useEffect(() => {
    if (!query.trim()) {
      setIsLoading(false)
      return undefined
    }
    setIsLoading(true)
    const timer = window.setTimeout(() => setIsLoading(false), 180)
    return () => window.clearTimeout(timer)
  }, [query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, isSearchOpen])

  const submitSearch = (targetQuery = query) => {
    const value = targetQuery.trim()
    if (!value) return
    navigate(`/search?q=${encodeURIComponent(value)}`)
    setIsSearchOpen(false)
    setQuery('')
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      if (suggestions[activeIndex]) {
        navigate(suggestions[activeIndex].href)
        setIsSearchOpen(false)
        setQuery('')
      } else {
        submitSearch()
      }
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, Math.max(suggestions.length - 1, 0)))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    }
  }

  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${isScrolled ? 'border-stone-200 bg-white/88 shadow-[0_18px_55px_rgba(15,23,42,0.1)] backdrop-blur-xl' : 'border-white/50 bg-white/74 backdrop-blur-md'}`}>
      <div className="mx-auto flex min-h-[76px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:px-12">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-xl font-extrabold tracking-tight text-stone-950 sm:text-2xl">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-stone-950 text-white shadow-sm">
            <ShoppingBag size={20} strokeWidth={2.2} />
          </span>
          Cloth Commerce
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <div key={item.href} className="group relative">
              <NavLink
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) => `inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ${isActive ? 'bg-stone-950 text-white shadow-sm' : 'text-stone-600 hover:bg-white hover:text-stone-950'}`}
              >
                {item.label}
                {item.hasMegaMenu && <ChevronDown size={15} className="transition group-hover:rotate-180" />}
              </NavLink>
              {item.hasMegaMenu && (
                <div className="pointer-events-none absolute left-1/2 top-full w-[680px] -translate-x-1/2 translate-y-3 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:translate-y-2 group-hover:opacity-100">
                  <div className="grid grid-cols-[1fr_0.9fr] gap-6 rounded-[2rem] border border-stone-200 bg-white/95 p-6 shadow-[0_26px_80px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-teal-700">Shop by category</p>
                      <div className="mt-4 grid gap-3">
                        {categories.map((category) => (
                          <Link key={category.id} to="/products" className="rounded-2xl border border-stone-100 p-3 transition hover:border-teal-200 hover:bg-teal-50/70">
                            <span className="block text-sm font-semibold text-stone-950">{category.name}</span>
                            <span className="mt-1 block text-xs leading-5 text-stone-500">{category.description}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[1.5rem] border border-stone-200 bg-stone-50 p-5 text-stone-900">
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-teal-700">Featured edits</p>
                      <div className="mt-4 space-y-3">
                        {collections.map((collection) => (
                          <Link key={collection.id} to="/collections" className="block rounded-2xl border border-stone-200 bg-white p-3 transition hover:border-teal-300 hover:bg-teal-50/60">
                            <span className="block text-sm font-semibold">{collection.name}</span>
                            <span className="mt-1 block text-xs leading-5 text-stone-500">{collection.accent}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setIsSearchOpen(true)} aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25">
            <Search size={19} />
          </button>
          <Link to="/wishlist" aria-label="Wishlist" className="hidden h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25 sm:inline-flex">
            <Heart size={19} />
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative hidden h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25 sm:inline-flex">
            <ShoppingCart size={19} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-stone-950 px-1 text-[10px] font-bold text-white">0</span>
          </Link>
          <div className="relative hidden md:block">
            <button type="button" onClick={() => setIsUserOpen((open) => !open)} aria-label="User menu" aria-expanded={isUserOpen} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25">
              <User size={19} />
            </button>
            {isUserOpen && (
              <div className="absolute right-0 top-full mt-3 w-56 rounded-[1.5rem] border border-stone-200 bg-white p-2 shadow-[0_22px_70px_rgba(15,23,42,0.14)]">
                {accountItems.map((item) => (
                  <Link key={item.href} to={item.href} className="block rounded-2xl px-4 py-3 text-sm font-medium text-stone-600 transition hover:bg-stone-50 hover:text-stone-950">
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link to="/products" className="hidden rounded-full bg-stone-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25 md:inline-flex">
            Shop new
          </Link>
          <button type="button" onClick={() => setIsMobileOpen((open) => !open)} aria-label={isMobileOpen ? 'Close mobile menu' : 'Open mobile menu'} aria-expanded={isMobileOpen} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-teal-500 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/25 lg:hidden">
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/30 px-4 py-4 backdrop-blur-sm sm:py-8">
          <div ref={searchPanelRef} className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.22)]">
            <div className="flex items-center gap-3 border-b border-stone-100 p-3 sm:p-4">
              <Search size={20} className="ml-2 shrink-0 text-stone-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="h-12 min-w-0 flex-1 bg-transparent text-base font-medium text-stone-950 outline-none placeholder:text-stone-400"
                placeholder="Search coats, trousers, bags..."
                aria-label="Search products"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="inline-flex h-10 w-10 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-100 hover:text-stone-950" aria-label="Clear search">
                  <X size={18} />
                </button>
              )}
              <button type="button" onClick={() => setIsSearchOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-stone-950 text-white transition hover:bg-stone-800" aria-label="Close search">
                <X size={18} />
              </button>
            </div>
            <div className="max-h-[68vh] overflow-y-auto p-4 sm:p-5">
              {isLoading && (
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => <div key={item} className="h-16 animate-pulse rounded-2xl bg-stone-100" />)}
                </div>
              )}
              {!isLoading && suggestions.length > 0 && (
                <div className="space-y-2">
                  {suggestions.map((item, index) => (
                    <Link
                      key={`${item.href}-${item.label}`}
                      to={item.href}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`block rounded-2xl border px-4 py-3 transition ${activeIndex === index ? 'border-teal-200 bg-teal-50 text-stone-950' : 'border-transparent text-stone-700 hover:border-stone-200 hover:bg-stone-50'}`}
                    >
                      <span className="block text-sm font-bold">{item.label}</span>
                      <span className="mt-1 block text-xs text-stone-500">{item.detail}</span>
                    </Link>
                  ))}
                </div>
              )}
              {!isLoading && suggestions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-stone-200 p-8 text-center">
                  <p className="text-sm font-bold text-stone-950">No results found</p>
                  <p className="mt-2 text-sm leading-6 text-stone-500">Try a category, product name, or one of the popular searches.</p>
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button key={term} type="button" onClick={() => submitSearch(term)} className="rounded-full border border-stone-200 px-4 py-2 text-xs font-bold text-stone-600 transition hover:border-teal-500 hover:text-teal-700">
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`overflow-hidden border-t border-stone-200 bg-white/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${isMobileOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'}`}>
        <nav className="mx-auto grid max-w-[1320px] gap-2 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} className={({ isActive }) => `rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? 'bg-stone-950 text-white' : 'bg-stone-50 text-stone-700 hover:bg-teal-50 hover:text-teal-700'}`}>
              {item.label}
            </NavLink>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4">
            <Link to="/wishlist" className="rounded-2xl border border-stone-200 px-4 py-3 text-center text-sm font-bold text-stone-700">Wishlist</Link>
            <Link to="/cart" className="rounded-2xl border border-stone-200 px-4 py-3 text-center text-sm font-bold text-stone-700">Cart</Link>
            <Link to="/login" className="rounded-2xl border border-stone-200 px-4 py-3 text-center text-sm font-bold text-stone-700">Login</Link>
            <Link to="/products" className="rounded-2xl bg-stone-950 px-4 py-3 text-center text-sm font-bold text-white">Shop new</Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
