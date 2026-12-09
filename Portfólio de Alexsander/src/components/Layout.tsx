import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { useTheme } from '../hooks/useTheme'
export function Layout(){
 const {light}=useTheme()
 const {pathname}=useLocation()
 useEffect(()=>{window.scrollTo(0,0); document.documentElement.lang='pt-BR'; document.title=pathname.includes('finance-plus')?'Finance+ — Alexsander':'Alexsander — Dev Front-End'},[pathname])
 return <div className={'site relative isolate '+(light?'light-theme ':'')+(pathname.includes('finance-plus')?'case-site':'portfolio-site')}><Header/><main className={pathname==='/'?'':'route-content'}><Outlet/></main><Footer/></div>
}