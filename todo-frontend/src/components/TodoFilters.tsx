import type { Filter } from '../App'

type Props = {
	value: Filter
	onChange: (f: Filter) => void
}

export function TodoFilters({ value, onChange }: Props) {
	return (
		<div className="filters" role="group" aria-label="Filtros">
			<button className={value === 'all' ? 'primary' : ''} onClick={() => onChange('all')}>Todos</button>
			<button className={value === 'active' ? 'primary' : ''} onClick={() => onChange('active')}>Ativos</button>
			<button className={value === 'completed' ? 'primary' : ''} onClick={() => onChange('completed')}>Concluídos</button>
		</div>
	)
}

