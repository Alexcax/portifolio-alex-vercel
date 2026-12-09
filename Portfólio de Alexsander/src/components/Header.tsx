import { NavLink } from 'react-router-dom'
import { Art } from './Art'
import { useTheme } from '../hooks/useTheme'
export function Header() {
 const {light,toggle}=useTheme()
 return <header className="site-header"><nav className="navbar relative flex items-center justify-between" aria-label="Navegação principal"><NavLink className="brand inline-flex items-center" to="/">ax <Art file="933d2.svg" className="nav-divider" /></NavLink><div className="nav-links flex flex-wrap items-center justify-center">{[['/','Home'],['/about','About'],['/skills','Skills'],['/projects','Project'],['/contact','Contact']].map(([path,label])=><NavLink key={path} to={path} end={path==='/'}>{label}</NavLink>)}</div><button type="button" className="theme-button grid cursor-pointer place-items-center" aria-label="Alternar tema" aria-pressed={light} onClick={toggle}><Art file="7ad5e.svg" /></button></nav></header>
}