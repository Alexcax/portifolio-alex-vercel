import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

const assetPathPrefix = '/assets'
const sections = ['Home', 'About', 'Skills', 'Project', 'Contact'] as const
const filters = ['Best Works', 'App UI', 'Web UI', 'Desktop App UI'] as const
const contactLabels = ['Email', 'Phone', 'Linkedin', 'WhatsApp']
const email = 'teste@gmail.com'
const skillRows = [
  [
    ['HTML', '32dd5.svg', 'ae571.png'], ['CSS 3', '6dab5.svg', '433dc.png'],
    ['JavaScript', '0b212.svg', '37ee4.png'], ['PHP', '44d9a.svg', '08a33.png'],
    ['Bootstrap', '7950d.svg', 'f6d64.png'], ['Tailwind CSS', 'fbd2f.svg', '4bc1c.png'],
    ['Atom', 'f89b9.svg', '98c15.png'], ['Python', '3031f.svg', '8a4bf.png'],
  ],
  [
    ['Node.js', '9407a.svg', 'cd82c.svg'], ['MongoDB', '2690c.svg', 'aaa56.svg'],
    ['Django', 'e0475.svg', 'fee43.svg'], ['Figma', '4fb36.svg', 'b872e.png'],
    ['Lunacy', 'fcd97.svg', '23648.png'], ['Adobe XD', '72ef3.svg', '2ad0a.png'],
    ['Inkscape', 'f4e8c.svg', '6d48b.png'], ['Photoshop', '8d320.svg', '3d921.png'],
  ],
] as const

function Art({ file, className, alt = '', fallback }: { file: string; className?: string; alt?: string; fallback?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className={`asset-fallback ${className ?? ''}`} aria-hidden={!alt}>{fallback ?? (alt ? 'Imagem indisponível' : '◇')}</span>
    : <img className={className} src={`${assetPathPrefix}/${file}`} alt={alt} onError={() => setFailed(true)} />
}

function Header({ project, light, onTheme }: { project: boolean; light: boolean; onTheme: () => void }) {
  return (
    <header className="site-header">
      <nav className="navbar relative flex items-center justify-between" aria-label="Navegação principal">
        <a className="brand inline-flex items-center" href="#home" aria-label="Alexsander — início">
          ax <Art file="933d2.svg" className="nav-divider" />
        </a>
        <div className="nav-links flex flex-wrap items-center justify-center">
          {(project ? sections.slice(0, 1) : sections).map((section) => (
            <a href={`#${section.toLowerCase()}`} key={section}>{section}</a>
          ))}
        </div>
        <button type="button" className="theme-button grid cursor-pointer place-items-center" aria-label="Tema claro" aria-pressed={light} onClick={onTheme}>
          <Art file="7ad5e.svg" />
        </button>
      </nav>
    </header>
  )
}

function Skills() {
  return (
    <section id="skills" className="skills text-center" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section-title">SKILLS &amp; TOOLS</h2>
      <div className="skill-grid">
        {skillRows.map((row, index) => (
          <ul className="skill-row grid grid-cols-4 sm:grid-cols-8" key={index}>
            {row.map(([name, disc, logo]) => (
              <li className="skill relative isolate grid place-items-center" title={name} key={name}>
                <Art file={disc} className="skill-disc" />
                <Art file={logo} className={`skill-logo ${name === 'CSS 3' ? 'css-logo' : ''}`} alt={name} fallback={name} />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="brand-strip flex items-center overflow-hidden" aria-label="Developper web, Graphic Designer">
        <div className="brand-track flex shrink-0 items-center" aria-hidden="true">
          {['Developper web', 'Developper web', 'Developper web', 'Developper web', 'Developper web', 'Graphic Designer'].map((label, index) => (
            <div className="brand-item flex shrink-0 items-center" key={index}>
              <Art file={index === 0 || index === 5 ? '996e1.svg' : 'b1879.svg'} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects({ selected, onSelect }: { selected: (typeof filters)[number]; onSelect: (filter: (typeof filters)[number]) => void }) {
  return (
    <section id="project" className="projects text-center" aria-labelledby="projects-heading">
      <div className="filters inline-flex flex-wrap justify-center" role="group" aria-label="Categorias de projeto">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={selected === filter} onClick={() => onSelect(filter)}>{filter}</button>
        ))}
      </div>
      <h2 id="projects-heading" className="section-title">PERSONNAL PROJECT</h2>
      <div className="project-results" aria-live="polite">
        {selected === 'Desktop App UI' ? (
          <p className="empty-projects">Nenhum projeto nesta categoria.</p>
        ) : (
          <a className="project-card mx-auto block text-left" href="#finance-plus" data-node-id="26:107">
            <Art file="0bcdd.png" className="project-thumb" alt="Prévia do dashboard Finance+ em desktop e celular" />
            <h3 className="text-center">App: Finance+</h3>
            <p>O Finance+ é uma aplicação web de organização financeira que ajuda o usuário a controlar seus gastos, acompanhar receitas e despesas, definir orçamentos e visualizar sua situação financeira por meio de gráficos e relatórios.</p>
          </a>
        )}
      </div>
    </section>
  )
}

function Contact() {
  const cards = [
    { title: 'Get in Touch', copy: `Email : ${email}`, label: 'SEND EMAIL', icon: 'd5386.svg', href: `mailto:${email}` },
    { title: 'Freelance', copy: 'Have a project? Contanct Me Now', label: 'CONTACT', icon: '16d36.svg', href: `mailto:${email}?subject=Projeto%20freelance` },
  ]
  return (
    <section id="contact" className="contact relative text-center" aria-labelledby="contact-heading">
      <Art file="eaf54.svg" className="contact-glow glow-one" />
      <Art file="eaf54.svg" className="contact-glow glow-two" />
      <Art file="80d22.svg" className="contact-glow glow-three" />
      <h2 id="contact-heading" className="section-title relative">CONTACT</h2>
      <div className="contact-panel relative mx-auto grid justify-items-center">
        {cards.map((card) => (
          <article className="contact-card flex flex-col items-center justify-center" key={card.title}>
            <Art file={card.icon} className="contact-icon" />
            <div><h3>{card.title}</h3><p>{card.copy}</p></div>
            <a className="contact-action flex items-center justify-between" href={card.href}>
              <span>{card.label}</span>
              <span className="contact-arrow relative grid shrink-0 place-items-center" aria-hidden="true">
                <Art file="53608.svg" className="absolute inset-0" />
                <Art file="35ffb.svg" className="relative arrow-icon" />
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const [submitted, setSubmitted] = useState(false)
  function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }
  return (
    <footer className="site-footer relative">
      <div className="footer-inner mx-auto grid">
        <div className="footer-brand">
          <a className="inline-flex items-center" href="#home" aria-label="Alexsander — início">ax</a>
          <p>Copyright © 2026</p>
        </div>
        {['Why trust us', 'Contact'].map((title) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>{contactLabels.map((label) => <li key={label}>{label === 'Email' ? <a href={`mailto:${email}`}>Email</a> : label}</li>)}</ul>
          </div>
        ))}
        <div>
          <h2>Join our newsletter</h2>
          <form onSubmit={join} className="newsletter flex items-center">
            <input type="email" name="email" aria-label="Seu endereço de e-mail" placeholder="Your email adress" required onChange={() => setSubmitted(false)} />
            <button type="submit">Join</button>
          </form>
          <p className="newsletter-status" role="status">{submitted ? 'Demonstração: nenhum e-mail foi enviado ou armazenado.' : ''}</p>
        </div>
      </div>
    </footer>
  )
}

const caseFeatures = [
  'Registro de receitas e despesas', 'Categorização automática de gastos', 'Dashboard com gráficos e relatórios',
  'Definição de metas financeiras', 'Acompanhamento do orçamento mensal', 'Interface responsiva (desktop e mobile)',
]
const caseNotes = [
  ['O problema', 'Muitas pessoas têm dificuldade em controlar seus gastos, planejar o orçamento e entender para onde o dinheiro está indo, o que pode gerar desorganização financeira e endividamento.'],
  ['Objetivo', 'Criar uma ferramenta intuitiva e fácil de usar que permita o acompanhamento dos gastos, o planejamento do orçamento e o controle financeiro em um só lugar.'],
  ['Solução', 'Foi desenvolvida uma plataforma web com um dashboard completo, onde o usuário pode registrar suas transações, visualizar gráficos, categorizar gastos e definir metas financeiras.'],
]

function FinanceCase() {
  const [failed, setFailed] = useState(false)
  return (
    <main id="finance-plus" className="case-page relative mx-auto" tabIndex={-1} data-node-id="4027:961">
      <div className="case-art relative">
        {!failed && <img className="block w-full" src={`${assetPathPrefix}/8c4a0.png`} width="1040" height="1512" alt="Composição visual do estudo de caso Finance+ com o dashboard no computador e no celular." onError={() => setFailed(true)} />}
        {!failed && <a className="case-back case-back-overlay inline-flex items-center" href="#project"><Art file="780fb.svg" />Projects</a>}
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
        <a className="case-back inline-flex items-center" href="#project"><Art file="780fb.svg" />Projects</a>
      </article>
    </main>
  )
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const [light, setLight] = useState(false)
  const [selected, setSelected] = useState<(typeof filters)[number]>('Best Works')
  const previous = useRef<string | null>(null)
  const project = hash === '#finance-plus'

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    const fromProject = previous.current === '#finance-plus'
    if (project || fromProject || (previous.current === null && hash)) {
      const target = document.getElementById(hash.slice(1) || 'home')
      target?.scrollIntoView({ behavior: 'instant' })
      if (project) target?.focus({ preventScroll: true })
      else if (fromProject) target?.querySelector<HTMLElement>('.project-card, h1')?.focus({ preventScroll: true })
    }
    previous.current = hash
    document.documentElement.lang = 'pt-BR'
    document.title = project ? 'Finance+ — Alexsander' : 'Alexsander — Dev Front-End'
  }, [hash, project])

  return (
    <div className={`site relative isolate ${light ? 'light-theme' : ''} ${project ? 'case-site' : 'portfolio-site'}`}>
      <Header project={project} light={light} onTheme={() => setLight(!light)} />
      {project ? <FinanceCase /> : (
        <>
          <main>
            <section id="home" className="hero px-4 text-center" aria-label="Apresentação">
              <h1 tabIndex={-1}>Oi, eu sou Alexsander</h1>
              <p>Dev Front-End</p>
            </section>
            <section id="about" className="about px-4 text-center" aria-labelledby="about-heading">
              <h2 id="about-heading" className="section-title">ABOUT ME</h2>
              <div className="about-panel mx-auto">
                <h3>Conheça um pouco</h3>
                <p>Estudante de Engenharia da Computação, me especializando em Front-End. Tenho participações em projetos e estou sempre buscando evoluir na área de desenvolvimento web.</p>
                <div className="about-badge mx-auto grid place-content-center">
                  <strong>+1</strong>
                  <span>Projeto<br />Concluído</span>
                </div>
              </div>
            </section>
            <Skills />
            <Projects selected={selected} onSelect={setSelected} />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  )
}
