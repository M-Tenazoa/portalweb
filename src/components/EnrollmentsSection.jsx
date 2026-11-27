import { useMemo, useState } from 'react'
import { CheckCircleIcon, ClipboardCheckIcon, SearchIcon, UsersIcon } from './Icons'

function getEnrollmentStatusBadge(estado) {
  if (estado === 'Confirmada') return 'badge-open'
  if (estado === 'En verificación') return 'badge-warn'
  return 'badge-soon'
}

export function EnrollmentsSection({
  courses,
  enrollments,
  onOpenEnroll,
  onCycleStatus,
  onResetDemo,
}) {
  const [courseFilter, setCourseFilter] = useState('Todos')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [dniLookup, setDniLookup] = useState('')

  const courseMap = useMemo(() => {
    const map = {}
    for (const c of courses) {
      map[c.id] = c
    }
    return map
  }, [courses])

  const filteredEnrollments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return enrollments.filter((item) => {
      const matchCourse = courseFilter === 'Todos' || item.cursoId === courseFilter
      const matchStatus = statusFilter === 'Todos' || item.estado === statusFilter
      const matchQuery =
        !query ||
        item.estudiante.toLowerCase().includes(query) ||
        item.dni.includes(query)
      return matchCourse && matchStatus && matchQuery
    })
  }, [enrollments, courseFilter, statusFilter, searchQuery])

  const lookupResult = useMemo(() => {
    const clean = dniLookup.trim()
    if (clean.length < 4) return null
    return enrollments.filter((item) => item.dni.includes(clean))
  }, [enrollments, dniLookup])

  const confirmedCount = enrollments.filter((e) => e.estado === 'Confirmada').length
  const pendingCount = enrollments.length - confirmedCount

  return (
    <section id="inscripciones" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">
              <ClipboardCheckIcon size={14} /> Control de Matrículas
            </span>
            <h2 className="section-title">Inscripciones Activas con Estudiantes</h2>
            <p className="section-subtitle">
              Verifica el padrón de estudiantes inscritos en el periodo actual, consulta tu estado
              por DNI o registra una nueva inscripción en los cursos abiertos.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onResetDemo}>
              Restaurar datos demo
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenEnroll()}>
              + Nueva inscripción
            </button>
          </div>
        </div>

        <div className="enrollments-layout">
          <div className="panel-card">
            <h3 style={{ fontSize: '1.08rem', marginBottom: '0.35rem' }}>
              Resumen de Inscripciones
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Estado general del proceso de matrícula con nuestros estudiantes.
            </p>

            <div className="meta-list" style={{ gap: '0.65rem' }}>
              <div className="hero-course-row">
                <div className="meta-item">
                  <UsersIcon size={16} />
                  <span>Total en padrón activo</span>
                </div>
                <strong>{enrollments.length} registros</strong>
              </div>

              <div className="hero-course-row">
                <div className="meta-item">
                  <CheckCircleIcon size={16} />
                  <span>Matrículas confirmadas</span>
                </div>
                <span className="badge badge-open">{confirmedCount}</span>
              </div>

              <div className="hero-course-row">
                <div className="meta-item">
                  <ClipboardCheckIcon size={16} />
                  <span>Pendientes / En verificación</span>
                </div>
                <span className="badge badge-warn">{pendingCount}</span>
              </div>
            </div>

            <div className="lookup-box">
              <label htmlFor="dni-lookup" className="form-label" style={{ display: 'block', marginBottom: '0.4rem' }}>
                Consulta rápida de estudiante por DNI
              </label>
              <input
                id="dni-lookup"
                type="text"
                maxLength={8}
                className="input-control"
                placeholder="Ej. 72458910"
                value={dniLookup}
                onChange={(e) => setDniLookup(e.target.value.replace(/\D/g, ''))}
              />
              {dniLookup.trim().length > 0 && dniLookup.trim().length < 4 && (
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                  Ingresa al menos 4 dígitos del DNI para consultar.
                </p>
              )}
              {lookupResult && (
                <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {lookupResult.length === 0 ? (
                    <p style={{ fontSize: '0.82rem', color: 'var(--status-warn-text)' }}>
                      No se encontró ninguna inscripción con ese DNI. Puedes registrarte ahora.
                    </p>
                  ) : (
                    lookupResult.map((match) => (
                      <div
                        key={match.id}
                        style={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-light)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '0.6rem 0.75rem',
                          fontSize: '0.82rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <strong>{match.estudiante}</strong>
                          <span className={`badge ${getEnrollmentStatusBadge(match.estado)}`}>
                            {match.estado}
                          </span>
                        </div>
                        <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                          {courseMap[match.cursoId]?.titulo || 'Curso CETPRO'} · Turno {match.turno}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="panel-card">
            <div className="toolbar" style={{ marginBottom: '1rem' }}>
              <div className="search-input-wrap" style={{ flex: '1 1 200px' }}>
                <span className="search-input-icon">
                  <SearchIcon size={15} />
                </span>
                <input
                  type="search"
                  className="input-control with-icon"
                  placeholder="Buscar estudiante o DNI..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Buscar estudiante inscrito"
                />
              </div>

              <select
                className="input-control"
                style={{ width: 'auto', minWidth: '185px' }}
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                aria-label="Filtrar por curso"
              >
                <option value="Todos">Todos los cursos</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titulo}
                  </option>
                ))}
              </select>

              <select
                className="input-control"
                style={{ width: 'auto' }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filtrar por estado de matrícula"
              >
                <option value="Todos">Todos los estados</option>
                <option value="Confirmada">Confirmada</option>
                <option value="En verificación">En verificación</option>
                <option value="Preinscrito">Preinscrito</option>
              </select>
            </div>

            {filteredEnrollments.length === 0 ? (
              <div className="empty-state">
                No hay estudiantes registrados con los filtros actuales.
              </div>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Estudiante</th>
                      <th>Curso / Turno</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Gestión</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEnrollments.map((item) => {
                      const courseTitle = courseMap[item.cursoId]?.titulo || 'Curso CETPRO'
                      return (
                        <tr key={item.id}>
                          <td>
                            <div className="student-name">{item.estudiante}</div>
                            <div className="student-dni">
                              DNI: {item.dni} · Tel: {item.telefono}
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{courseTitle}</div>
                            <div className="student-dni">Turno {item.turno}</div>
                          </td>
                          <td>{item.fechaRegistro}</td>
                          <td>
                            <span className={`badge ${getEnrollmentStatusBadge(item.estado)}`}>
                              {item.estado}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => onCycleStatus(item.id)}
                              title="Cambiar estado de inscripción"
                            >
                              {item.estado === 'Confirmada' ? 'Revisar' : 'Confirmar'}
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
