export type ApiConfig = {
	baseUrl: string
}

const defaultConfig: ApiConfig = {
	baseUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
}

export function getApiConfig(): ApiConfig { return defaultConfig }

export async function http<T>(path: string, init?: RequestInit): Promise<T> {
	const { baseUrl } = getApiConfig()
	const url = `${baseUrl}${path}`
	const response = await fetch(url, {
		...init,
		headers: {
			'Content-Type': 'application/json',
			...(init?.headers ?? {})
		}
	})
	if (!response.ok) {
		const text = await response.text().catch(() => '')
		throw new Error(text || `HTTP ${response.status}`)
	}
	if (response.status === 204) return undefined as unknown as T
	return (await response.json()) as T
}

