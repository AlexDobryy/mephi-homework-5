import { useState } from 'react'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import type { ProductListProps } from '../components/ProductList'
export default function CatalogPage(props: ProductListProps) { const [query, setQuery] = useState(''); const filtered = props.products.filter(product => product.title.toLowerCase().includes(query.toLowerCase())); return <><h1 className="mt-7 text-3xl font-bold">Каталог товаров</h1><SearchForm onSearch={setQuery}/>{filtered.length ? <ProductList {...props} products={filtered}/> : <p>Ничего не найдено</p>}</> }
