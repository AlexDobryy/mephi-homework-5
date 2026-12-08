import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import type { ProductListProps } from '../components/ProductList'
export default function ProductPage({ products, favorites, onToggle }: ProductListProps) { const { id } = useParams(); const product = products.find(item => String(item.id) === id); return <section className="py-7"><Link className="mb-5 inline-block text-indigo-800 underline" to="/">В каталог</Link>{product ? <ProductCard product={product} favorite={favorites.includes(product.id)} onToggle={onToggle}/> : <h1 className="text-2xl font-bold">Товар не найден</h1>}</section> }
