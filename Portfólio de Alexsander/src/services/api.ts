export interface Repository { id: number; name: string; description: string | null; html_url: string; language: string | null }
export async function fetchRepositories(signal?: AbortSignal): Promise<Repository[]> {
  const response = await fetch('https://api.github.com/users/Alexcax/repos?sort=updated&per_page=12', { signal })
  if (!response.ok) throw new Error('Não foi possível carregar os repositórios.')
  const data: unknown = await response.json()
  if (!Array.isArray(data)) throw new Error('Resposta inválida da API.')
  return data.filter((r): r is Repository => r && typeof r.id === 'number' && typeof r.name === 'string' && typeof r.html_url === 'string' && r.html_url.startsWith('https://github.com/Alexcax/'))
}
