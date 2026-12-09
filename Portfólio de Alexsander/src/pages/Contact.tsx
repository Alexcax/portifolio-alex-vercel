import { Art } from '../components/Art'
import { email } from '../data'
export function Contact() {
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

