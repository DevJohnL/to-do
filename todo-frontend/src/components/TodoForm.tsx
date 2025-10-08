import { FormEvent, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createTodo } from '../lib/todos'

export function TodoForm() {
	const [title, setTitle] = useState('')
	const qc = useQueryClient()
	const { mutateAsync, isPending, error } = useMutation({
		mutationFn: createTodo,
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ['todos'] })
			setTitle('')
		}
	})

	async function onSubmit(e: FormEvent) {
		e.preventDefault()
		const trimmed = title.trim()
		if (!trimmed) return
		await mutateAsync({ title: trimmed })
	}

	return (
		<form onSubmit={onSubmit} className="row" aria-label="Adicionar To‑Do">
			<input
				type="text"
				placeholder="O que precisa fazer?"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				aria-label="Título do To‑Do"
				disabled={isPending}
			/>
			<button className="primary" type="submit" disabled={isPending}>
				Adicionar
			</button>
			{error && <span className="error">{String(error.message || error)}</span>}
		</form>
	)
}

