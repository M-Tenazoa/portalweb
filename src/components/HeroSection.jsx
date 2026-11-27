import { ArrowRightIcon, CheckCircleIcon, SparklesIcon } from './Icons'

export function HeroSection({
  institution,
  courses,
  activitiesCount,
  totalActiveStudents,
  totalAvailableSeats,
  onOpenEnroll,
}) {
  const activeCourses = courses.filter((c) => c.inscripcionActiva)

  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <SparklesIcon size={15} />
            <span>
              {activeCourses.length > 0
                ? `Matrícula ${institution.periodoActual} Abierta · Cierra el ${institution.fechaCierreGeneral}`
                : `Periodo ${institution.periodoActual} · Próxima apertura de matrículas`}
            </span>
          </div>

          <h1 className="hero-title">
            Formación técnica real, <span>actividades y cursos</span> con inscripción activa
          </h1>

          <p className="hero-desc">
            {institution.lema}. Consulta nuestras actividades institucionales, explora los módulos
            técnicos vigentes y verifica en tiempo real las inscripciones activas con nuestros estudiantes.
          </p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={() => onOpenEnroll()}>
              Registrar inscripción ahora
              <ArrowRightIcon size={16} />
            </button>
            <a href="#cursos" className="btn hero-btn-secondary">
              Ver cursos disponibles
            </a>
            <a href="#actividades" className="btn hero-btn-secondary">
              Agenda de actividades
            </a>
          </div>

          <div className="hero-kpis">
            <div className="kpi-card">
              <div className="kpi-value">{activeCourses.length}</div>
              <div className="kpi-label">Cursos con inscripción activa</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">{totalActiveStudents}</div>
              <div className="kpi-label">Estudiantes en padrón activo</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-value">{totalAvailableSeats}</div>
              <div className="kpi-label">Vacantes disponibles ({activitiesCount} actividades)</div>
            </div>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Monitor rápido de inscripciones activas">
          <div className="hero-panel-header">
            <div>
              <h2 className="hero-panel-title">¿Hay inscripciones activas hoy?</h2>
              <p className="hero-course-meta">Resumen en tiempo real por especialidad</p>
            </div>
            <span className="badge badge-open">
              <CheckCircleIcon size={14} />
              Sí, activas
            </span>
          </div>

          <div className="hero-panel-list">
            {activeCourses.slice(0, 4).map((course) => {
              const seatsLeft = Math.max(0, course.cuposTotales - course.cuposOcupados)
              const isLow = seatsLeft <= 5
              return (
                <div key={course.id} className="hero-course-row">
                  <div>
                    <div className="hero-course-name">{course.titulo}</div>
                    <div className="hero-course-meta">
                      {course.turno} · Inicio: {course.fechaInicio}
                    </div>
                  </div>
                  <span className={`badge ${isLow ? 'badge-warn' : 'badge-open'}`}>
                    {seatsLeft} vacantes
                  </span>
                </div>
              )
            })}
          </div>

          <div className="hero-panel-footer">
            <span>Revisa tu estado o registra un alumno</span>
            <a href="#inscripciones" className="btn btn-navy btn-sm">
              Ir a inscripciones
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
