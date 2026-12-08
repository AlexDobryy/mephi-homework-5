import type { Product } from '../types'
import ProductCard from './ProductCard'
export interface ProductListProps { products: Product[]; favorites: number[]; onToggle: (id: number) => void }
export default function ProductList({ products, favorites, onToggle }: ProductListProps) { return <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{products.map(product => <ProductCard key={product.id} product={product} favorite={favorites.includes(product.id)} onToggle={onToggle}/>)}</div> }
