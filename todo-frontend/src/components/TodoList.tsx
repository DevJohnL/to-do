import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { clearCompleted, listTodos, Todo } from '../lib/todos'
import { TodoItem } from './TodoItem'
import type { Filter } from '../App'

type Props = {
	filter: Filter
}

export function TodoList({ filter }: Props) {
	const { data, isLoading, isError, error } = useQuery<Todo[]>({
		queryKey: ['todos'],
		queryFn: listTodos
	})

	const qc = useQueryClient()
	const clearM = useMutation({
		mutationFn: clearCompleted,
		onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] })
	})

	if (isLoading) return <p className="muted">Carregando...</p>
	if (isError) return <p className="error">Erro: {String(error?.message || error)}</p>

	const todos = (data ?? []).filter((t) => {
		if (filter === 'active') return !t.completed
		if (filter === 'completed') return t.completed
		return true
	})

	const activeCount = (data ?? []).filter((t) => !t.completed).length
	const completedCount = (data ?? []).length - activeCount

	return (
		<div>
			<ul>
				{todos.map((todo) => (
					<TodoItem key={todo.id} todo={todo} />
				))}
				{todos.length === 0 && <li className="muted">Nenhum item.</li>}
			</ul>
			<div className="footer">
				<span className="muted">{activeCount} pendente(s), {completedCount} concluído(s)</span>
				<button onClick={() => clearM.mutate()} disabled={completedCount === 0}>Limpar concluídos</button>
			</div>
		</div>
	)
}

