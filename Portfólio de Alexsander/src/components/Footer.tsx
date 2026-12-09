import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { contactLabels, email } from '../data'
export function Footer() {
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
          <Link className="inline-flex items-center" to="/" aria-label="Alexsander — início">ax</Link>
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

