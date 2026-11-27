import { useState } from 'react'
import { AcademicIcon, CloseIcon, MenuIcon } from './Icons'

export function Navbar({ institution, activeCoursesCount, onOpenEnroll }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#actividades', label: 'Actividades' },
    { href: '#cursos', label: 'Cursos' },
    { href: '#inscripciones', label: 'Inscripciones' },
    { href: '#contacto', label: 'Contacto' },
  ]

  return (
    <header className="site-header">
      <div className="container navbar">
        <a href="#inicio" className="brand">
          <span className="brand-mark">
            <AcademicIcon size={22} />
          </span>
          <span className="brand-text">
            <span className="brand-title">{institution.nombre}</span>
            <span className="brand-subtitle">Portal Institucional · Periodo {institution.periodoActual}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#inscripciones"
            className={`status-live-pill ${activeCoursesCount > 0 ? '' : 'closed'}`}
            title="Estado actual de matrículas"
          >
            {activeCoursesCount > 0 && <span className="pulse-dot" />}
            {activeCoursesCount > 0
              ? `Inscripciones activas (${activeCoursesCount} cursos)`
              : 'Inscripciones cerradas'}
          </a>

          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenEnroll()}>
            Inscribir estudiante
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  )
}
