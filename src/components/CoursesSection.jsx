import { useMemo, useState } from 'react'
import {
  AwardIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  SearchIcon,
} from './Icons'

function getCourseBadge(course, seatsLeft) {
  if (!course.inscripcionActiva) {
    return {
      className: course.estadoInscripcion === 'Próximamente' ? 'badge-soon' : 'badge-closed',
      label: course.estadoInscripcion,
    }
  }
  if (seatsLeft === 0) {
    return { className: 'badge-closed', label: 'Vacantes agotadas' }
  }
  if (seatsLeft <= 5 || course.estadoInscripcion === 'Últimos cupos') {
    return { className: 'badge-warn', label: `Últimos ${seatsLeft} cupos` }
  }
  return { className: 'badge-open', label: 'Inscripción activa' }
}

export function CoursesSection({
  courses,
  onlyActive,
  onToggleOnlyActive,
  onSelectCourse,
  onEnrollCourse,
}) {
  const [selectedFamily, setSelectedFamily] = useState('Todas')
  const [searchTerm, setSearchTerm] = useState('')

  const families = useMemo(
    () => ['Todas', ...new Set(courses.map((c) => c.familia))],
    [courses],
  )

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return courses.filter((course) => {
      const matchFamily = selectedFamily === 'Todas' || course.familia === selectedFamily
      const matchActive = !onlyActive || course.inscripcionActiva
      const matchSearch =
        !query ||
        course.titulo.toLowerCase().includes(query) ||
        course.familia.toLowerCase().includes(query) ||
        course.docente.toLowerCase().includes(query)
      return matchFamily && matchActive && matchSearch
    })
  }, [courses, selectedFamily, onlyActive, searchTerm])

  return (
    <section id="cursos" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">
              <BookOpenIcon size={14} /> Oferta Formativa Modular
            </span>
            <h2 className="section-title">Nuestros Cursos y Módulos CETPRO</h2>
            <p className="section-subtitle">
              Cursos prácticos orientados al empleo y emprendimiento con certificación oficial.
              Verifica aquí qué cursos tienen vacantes abiertas hoy.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="filter-pills" role="group" aria-label="Filtrar cursos por especialidad">
            {families.map((fam) => (
              <button
                key={fam}
                type="button"
                className={`filter-pill ${selectedFamily === fam ? 'active' : ''}`}
                onClick={() => setSelectedFamily(fam)}
              >
                {fam}
              </button>
            ))}
          </div>

          <div className="search-controls">
            <div className="search-input-wrap">
              <span className="search-input-icon">
                <SearchIcon size={15} />
              </span>
              <input
                type="search"
                className="input-control with-icon"
                placeholder="Buscar curso o docente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Buscar curso"
              />
            </div>

            <button
              type="button"
              className={`toggle-chip ${onlyActive ? 'checked' : ''}`}
              onClick={onToggleOnlyActive}
              aria-pressed={onlyActive}
            >
              <CheckCircleIcon size={15} />
              Solo inscripción activa
            </button>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            No hay cursos que coincidan con tu búsqueda. Prueba limpiando los filtros.
          </div>
        ) : (
          <div className="cards-grid">
            {filteredCourses.map((course) => {
              const seatsLeft = Math.max(0, course.cuposTotales - course.cuposOcupados)
              const percent = Math.min(
                100,
                Math.round((course.cuposOcupados / course.cuposTotales) * 100),
              )
              const badge = getCourseBadge(course, seatsLeft)
              const canEnroll = course.inscripcionActiva && seatsLeft > 0

              return (
                <article key={course.id} className="card">
                  <div className="card-top">
                    <div className="card-meta-row">
                      <span className="badge badge-neutral">{course.familia}</span>
                      <span className={`badge ${badge.className}`}>{badge.label}</span>
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          marginBottom: '0.2rem',
                        }}
                      >
                        {course.codigo} · Nivel {course.nivel}
                      </div>
                      <h3 className="card-title">{course.titulo}</h3>
                    </div>

                    <p className="card-desc">{course.descripcion}</p>

                    <div className="meta-list">
                      <div className="meta-item">
                        <ClockIcon size={15} />
                        <span>
                          {course.duracion} ({course.horas} h) · Turno {course.turno}
                        </span>
                      </div>
                      <div className="meta-item">
                        <CalendarIcon size={15} />
                        <span>Inicio: {course.fechaInicio}</span>
                      </div>
                      <div className="meta-item">
                        <AwardIcon size={15} />
                        <span>Docente: {course.docente}</span>
                      </div>
                    </div>

                    {course.inscripcionActiva ? (
                      <div className="progress-block">
                        <div className="progress-header">
                          <span>
                            Inscritos: {course.cuposOcupados}/{course.cuposTotales}
                          </span>
                          <span
                            style={{
                              color:
                                seatsLeft <= 5
                                  ? 'var(--status-warn-text)'
                                  : 'var(--status-open-text)',
                            }}
                          >
                            {seatsLeft} vacantes libres
                          </span>
                        </div>
                        <div className="progress-track">
                          <div
                            className={`progress-fill ${seatsLeft <= 5 ? 'warn' : ''}`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="progress-block">
                        <div className="progress-header" style={{ marginBottom: 0 }}>
                          <span>{course.fechaCierreInscripcion}</span>
                          <span>{course.cuposTotales} vacantes</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onSelectCourse(course)}
                    >
                      Plan de estudios
                    </button>

                    {canEnroll ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onEnrollCourse(course.id)}
                      >
                        Inscribirse
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => onSelectCourse(course)}
                      >
                        Ver info
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
