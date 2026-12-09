import { Art } from '../components/Art'
import { skillRows } from '../data'
export function Skills() {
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

