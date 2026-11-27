import { CheckCircleIcon, ClipboardCheckIcon } from './Icons'

export function EnrollmentBanner({
  activeCoursesCount,
  totalAvailableSeats,
  fechaCierreGeneral,
  onFilterActiveCourses,
  onOpenEnroll,
}) {
  return (
    <div className="container enrollment-strip-wrap">
      <div className="enrollment-strip" role="region" aria-label="Estado de inscripciones">
        <div className="strip-info">
          <div className="strip-icon">
            <ClipboardCheckIcon size={22} />
          </div>
          <div>
            <h2 className="strip-title">
              {activeCoursesCount > 0
                ? `Inscripciones Activas: ${activeCoursesCount} cursos abiertos (${totalAvailableSeats} vacantes totales)`
                : 'Actualmente no hay matrículas abiertas'}
            </h2>
            <p className="strip-desc">
              {activeCoursesCount > 0
                ? `Las inscripciones para nuestros estudiantes permanecen abiertas hasta el ${fechaCierreGeneral} o hasta completar vacantes por taller.`
                : 'Revisa el cronograma de próximos inicios para reservar tu vacante.'}
            </p>
            <div className="strip-reqs">
              <span className="req-chip">
                <CheckCircleIcon size={13} /> DNI vigente (desde 14 años)
              </span>
              <span className="req-chip">
                <CheckCircleIcon size={13} /> Certificación Modular MINEDU
              </span>
              <span className="req-chip">
                <CheckCircleIcon size={13} /> Prácticas en taller real
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={onFilterActiveCourses}>
            Ver solo cursos abiertos
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenEnroll()}>
            Inscribir estudiante
          </button>
        </div>
      </div>
    </div>
  )
}
