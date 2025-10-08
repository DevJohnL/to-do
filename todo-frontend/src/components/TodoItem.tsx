import { useState } from 'react'
import { Todo, deleteTodo, updateTodo } from '../lib/todos'
import { useMutation, useQueryClient } from '@tanstack/react-query'

type Props = {
	todo: Todo
}

export function TodoItem({ todo }: Props) {
	const [editing, setEditing] = useState(false)
	const [title, setTitle] = useState(todo.title)
	const qc = useQueryClient()

	const updateM = useMutation({
		mutationFn: (data: { id: string; title?: string; completed?: boolean }) =>
			updateTodo(data.id, { title: data.title, completed: data.completed }),
		onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] })
	})

	const deleteM = useMutation({
		mutationFn: (id: string) => deleteTodo(id),
		onSuccess: () => qc.invalidateQueries({ queryKey: ['todos'] })
	})

	function toggleComplete() {
		updateM.mutate({ id: todo.id, completed: !todo.completed })
	}

	function onSave() {
		const trimmed = title.trim()
		if (!trimmed || trimmed === todo.title) {
			setEditing(false)
			setTitle(todo.title)
			return
		}
		updateM.mutate({ id: todo.id, title: trimmed })
		setEditing(false)
	}

	return (
		<li className="todo-item">
			<input type="checkbox" checked={todo.completed} onChange={toggleComplete} aria-label="completar" />
			{editing ? (
				<input
					autoFocus
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					onBlur={onSave}
					onKeyDown={(e) => e.key === 'Enter' && onSave()}
				/>
			) : (
				<span className={`todo-title ${todo.completed ? 'completed' : ''}`}>{todo.title}</span>
			)}
			<div className="row">
				{!editing && (
					<button className="ghost" onClick={() => setEditing(true)} aria-label="editar">Editar</button>
				)}
				<button className="danger" onClick={() => deleteM.mutate(todo.id)} aria-label="remover">Remover</button>
			</div>
		</li>
	)
}

