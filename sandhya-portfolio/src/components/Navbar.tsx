import { useState } from 'react'
import { Menu, X, FileText } from 'lucide-react'
import { profile } from '../data/portfolioData'

const links = ['Home', 'About', 'Journey', 'Experience', 'Projects', 'Achievements', 'Skills', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="topbar">
    <a href="#home" className="identity"><span className="identity-mark">{profile.initials}</span><span><b>{profile.name.toUpperCase()}</b><small>MBA CANDIDATE · HR & DIGITAL MARKETING</small></span></a>
    <nav className={open ? 'main-nav nav-visible' : 'main-nav'}>
      {links.map((link, i) => <a key={link} className={i === 0 ? 'nav-home' : ''} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
      <a className="cv-button" href="/resume.pdf" target="_blank" rel="noreferrer"><FileText size={14}/> VIEW CV</a>
    </nav>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </header>
}
