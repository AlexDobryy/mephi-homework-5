import ProductList from '../components/ProductList'
import type { ProductListProps } from '../components/ProductList'
export default function FavoritesPage(props: ProductListProps) { const products = props.products.filter(product => props.favorites.includes(product.id)); return <><h1 className="my-7 text-3xl font-bold">Избранное</h1>{products.length ? <ProductList {...props} products={products}/> : <p>В избранном пока ничего нет</p>}</> }
