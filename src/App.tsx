import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import type { Product, ProductsResponse } from './types'
import Navigation from './components/Navigation'
import RequestState from './components/RequestState'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
export default function App() {
 const location = useLocation()
 const [products, setProducts] = useState<Product[]>([])
 const [favorites, setFavorites] = useState<number[]>([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(false)
 useEffect(() => {
  const controller = new AbortController()
  async function load() {
   try { const response = await fetch('https://dummyjson.com/products?limit=30', { signal: controller.signal }); if (!response.ok) throw new Error('HTTP error'); const data: ProductsResponse = await response.json(); if (!Array.isArray(data.products)) throw new Error('Invalid response'); setProducts(data.products); setError(false) }
   catch { if (!controller.signal.aborted) setError(true) }
   finally { if (!controller.signal.aborted) setLoading(false) }
  }
  void load()
  return () => controller.abort()
 }, [])
 function toggle(id: number) { setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]) }
 const props = { products, favorites, onToggle: toggle }
 const content = loading || error ? <RequestState loading={loading} error={error}/> : null
 return <main className="mx-auto min-h-screen max-w-6xl bg-slate-50 p-4 text-slate-900 sm:p-8"><Navigation count={favorites.length}/><Routes><Route path="/" element={content ?? <CatalogPage key={location.key} {...props}/>}/><Route path="/favorites" element={content ?? <FavoritesPage {...props}/>}/><Route path="/products/:id" element={content ?? <ProductPage {...props}/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></main>
}
