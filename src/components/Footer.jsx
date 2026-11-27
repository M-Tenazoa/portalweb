const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ institution }) {
  return (
    <footer id="contacto" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-title">{institution.nombre}</div>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8', maxWidth: '42ch' }}>
              {institution.lema}. Portal informativo de actividades académicas, módulos técnicos y
              seguimiento de inscripciones estudiantiles.
            </p>
          </div>

          <div>
            <div className="footer-title">Secciones del portal</div>
            <ul className="footer-list">
              <li>
                <a href="#inicio">Inicio y resumen</a>
              </li>
              <li>
                <a href="#actividades">Actividades del CETPRO</a>
              </li>
              <li>
                <a href="#cursos">Cursos y módulos técnicos</a>
              </li>
              <li>
                <a href="#inscripciones">Inscripciones activas</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-title">Atención e informes</div>
            <ul className="footer-list">
              <li>Dirección: {institution.direccion}</li>
              <li>Teléfonos: {institution.telefono}</li>
              <li>Correo: {institution.correo}</li>
              <li>Horario: {institution.horarioAtencion}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {institution.nombre}. Educación Técnico-Productiva.
          </span>
          <span>Periodo académico {institution.periodoActual}</span>
        </div>
      </div>
    </footer>
  )
}
