## To‑Do Frontend (React + Vite + TS)

### Requisitos
- Node 18+

### Configuração
1. Copie `.env.example` para `.env` e ajuste `VITE_API_URL` para seu backend.
2. Instale dependências:

```bash
npm install
```

### Scripts
- `npm run dev` — servidor de desenvolvimento em `http://localhost:5173`
- `npm run build` — build de produção
- `npm run preview` — pré-visualizar build

### Contrato de API esperado
- `GET /todos` → `Todo[]`
- `POST /todos` body `{ title: string }` → `Todo`
- `PATCH /todos/:id` body `{ title?: string; completed?: boolean }` → `Todo`
- `DELETE /todos/:id` → `204 No Content`
- `POST /todos/clear-completed` → `{ removed: number }`

Tipo `Todo`:

```ts
type Todo = {
  id: string
  title: string
  completed: boolean
  createdAt: string
}
```

