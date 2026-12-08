import { NavLink } from 'react-router-dom'
export default function Navigation({ count }: { count: number }) { return <nav className="flex flex-wrap gap-6 border-b border-slate-200 pb-5"><NavLink to="/">Каталог</NavLink><NavLink to="/favorites">Избранное ({count})</NavLink></nav> }
