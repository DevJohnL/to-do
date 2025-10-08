import { useState } from 'react'
import { TodoList } from './components/TodoList'
import { TodoForm } from './components/TodoForm'
import { TodoFilters } from './components/TodoFilters'

export type Filter = 'all' | 'active' | 'completed'

export default function App() {
	const [filter, setFilter] = useState<Filter>('all')

	return (
		<div className="container">
			<h1>To‑Do</h1>
			<TodoForm />
			<TodoFilters value={filter} onChange={setFilter} />
			<TodoList filter={filter} />
		</div>
	)
}

