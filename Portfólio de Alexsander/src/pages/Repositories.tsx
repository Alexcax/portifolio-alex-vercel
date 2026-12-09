import { useEffect, useState } from 'react'
import { fetchRepositories, type Repository } from '../services/api'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
export function Repositories() {
  const [items, setItems] = useState<Repository[]>([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    fetchRepositories(controller.signal).then(data => { setItems(data); setStatus('ready') }).catch(() => { if (!controller.signal.aborted) setStatus('error') })
    return () => controller.abort()
  }, [attempt])
  return <section className="mx-auto max-w-5xl px-5 py-16"><h2 className="mb-6 text-center text-2xl font-bold">Repositórios no GitHub</h2><p className="mb-6 text-center">Projetos atualizados pela API pública do GitHub.</p><div role="status">{status === 'loading' && 'Carregando projetos…'}{status === 'error' && <><p>Não foi possível carregar os projetos.</p><Button onClick={() => { setStatus('loading'); setAttempt(v => v + 1) }}>Tentar novamente</Button></>}{status === 'ready' && !items.length && 'Nenhum repositório encontrado.'}</div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <Card key={item.id}><h3 className="break-words font-bold">{item.name}</h3><p className="my-3">{item.description || 'Sem descrição'}</p><p className="mb-3">{item.language || 'Linguagem não informada'}</p><a className="underline" href={item.html_url} target="_blank" rel="noreferrer">Ver no GitHub</a></Card>)}</div></section>
}
