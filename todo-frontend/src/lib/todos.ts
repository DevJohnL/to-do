import { http } from './api'

export type Todo = {
	id: string
	title: string
	completed: boolean
	createdAt: string
}

export type CreateTodoInput = {
	title: string
}

export type UpdateTodoInput = {
	title?: string
	completed?: boolean
}

export function listTodos(): Promise<Todo[]> {
	return http<Todo[]>('/todos')
}

export function createTodo(input: CreateTodoInput): Promise<Todo> {
	return http<Todo>('/todos', {
		method: 'POST',
		body: JSON.stringify(input)
	})
}

export function updateTodo(id: string, input: UpdateTodoInput): Promise<Todo> {
	return http<Todo>(`/todos/${id}`, {
		method: 'PATCH',
		body: JSON.stringify(input)
	})
}

export function deleteTodo(id: string): Promise<void> {
	return http<void>(`/todos/${id}`, { method: 'DELETE' })
}

export function clearCompleted(): Promise<{ removed: number }> {
	return http<{ removed: number }>(`/todos/clear-completed`, { method: 'POST' })
}

