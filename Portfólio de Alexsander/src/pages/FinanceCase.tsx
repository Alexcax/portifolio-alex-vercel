import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Art } from '../components/Art'
import { assetPathPrefix } from '../data'
const caseFeatures = [
  'Registro de receitas e despesas', 'Categorização automática de gastos', 'Dashboard com gráficos e relatórios',
  'Definição de metas financeiras', 'Acompanhamento do orçamento mensal', 'Interface responsiva (desktop e mobile)',
]
const caseNotes = [
  ['O problema', 'Muitas pessoas têm dificuldade em controlar seus gastos, planejar o orçamento e entender para onde o dinheiro está indo, o que pode gerar desorganização financeira e endividamento.'],
  ['Objetivo', 'Criar uma ferramenta intuitiva e fácil de usar que permita o acompanhamento dos gastos, o planejamento do orçamento e o controle financeiro em um só lugar.'],
  ['Solução', 'Foi desenvolvida uma plataforma web com um dashboard completo, onde o usuário pode registrar suas transações, visualizar gráficos, categorizar gastos e definir metas financeiras.'],
]

export function FinanceCase() {
  const [failed, setFailed] = useState(false)
  return (
    <section id="finance-plus" className="case-page relative mx-auto" tabIndex={-1} data-node-id="4027:961">
      <div className="case-art relative">
        {!failed && <img className="block w-full" src={`${assetPathPrefix}/8c4a0.png`} width="1040" height="1512" alt="Composição visual do estudo de caso Finance+ com o dashboard no computador e no celular." onError={() => setFailed(true)} />}
        {!failed && <Link className="case-back case-back-overlay inline-flex items-center" to="/projects"><Art file="780fb.svg" />Projects</Link>}
      </div>
      <article className={`case-transcript ${failed ? 'case-transcript-fallback' : ''}`}>
        {failed && <p>Imagem do projeto indisponível.</p>}
        <p>PROJETO 01</p>
        <h1>Finance+</h1>
        <p>Dashboard para acompanhamento de gastos e organização financeira</p>
        <p>O Finance+ é uma aplicação web desenvolvida para ajudar os usuários a controlarem seus gastos, planejarem seu orçamento e acompanharem sua saúde financeira de forma simples, prática e visual.</p>
        <h2>Sobre o projeto</h2>
        <p>O Finance+ é uma aplicação web desenvolvida para facilitar a organização financeira, permitindo que os usuários controlem seus gastos, planejem seu orçamento e acompanhem sua saúde financeira de forma simples, prática e visual.</p>
        {caseNotes.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <h2>Funcionalidades</h2>
        <ul>{caseFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <h2>Tecnologias e ferramentas</h2>
        <p>HTML · CSS · JavaScript · Figma</p>
        <h2>Meu papel</h2>
        <p>Desenvolvimento da interface, estruturação das telas e prototipação no Figma.</p>
        <Link className="case-back inline-flex items-center" to="/projects"><Art file="780fb.svg" />Projects</Link>
      </article>
    </section>
  )
}

