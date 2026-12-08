import { useState } from 'react'
import type { FormEvent } from 'react'
export default function SearchForm({ onSearch }: { onSearch: (query: string) => void }) {
 const [value, setValue] = useState(''); const [error, setError] = useState('')
 function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const query = value.trim(); if (!query) { setError('Введите название товара'); return } if (query.length < 2) { setError('Введите минимум 2 символа'); return } setError(''); onSearch(query) }
 return <form onSubmit={submit} className="my-6"><label htmlFor="search" className="mb-2 block font-medium">Название товара</label><div className="flex flex-wrap gap-3"><input id="search" value={value} onChange={event => setValue(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'search-error' : undefined} className="min-w-0 flex-1 rounded-lg border border-slate-400 px-3 py-2"/><button className="rounded-lg bg-indigo-700 px-5 py-2 text-white">Найти</button><button type="button" onClick={() => { setValue(''); setError(''); onSearch('') }} className="rounded-lg border border-slate-400 px-5 py-2">Сбросить поиск</button></div>{error && <p id="search-error" role="alert" className="mt-2 text-red-700">{error}</p>}</form>
}
