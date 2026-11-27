import { useState } from 'react'
import { AwardIcon, CalendarIcon, CheckCircleIcon, ClockIcon, CloseIcon, MapPinIcon } from './Icons'

export function EnrollmentModal({ isOpen, courses, initialCourseId, onClose, onSubmitEnrollment }) {
  const activeCourses = courses.filter((c) => c.inscripcionActiva && c.cuposOcupados < c.cuposTotales)
  const defaultCourseId =
    initialCourseId && activeCourses.some((c) => c.id === initialCourseId)
      ? initialCourseId
      : activeCourses[0]?.id || ''

  const [estudiante, setEstudiante] = useState('')
  const [dni, setDni] = useState('')
  const [telefono, setTelefono] = useState('')
  const [cursoId, setCursoId] = useState(defaultCourseId)
  const [turno, setTurno] = useState('Mañana')
  const [errors, setErrors] = useState({})
  const [receipt, setReceipt] = useState(null)

  if (!isOpen) return null

  const selectedCourse = activeCourses.find((c) => c.id === cursoId) || activeCourses[0]

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}

    if (estudiante.trim().length < 5) {
      nextErrors.estudiante = 'Ingresa nombres y apellidos completos.'
    }
    if (!/^\d{8}$/.test(dni.trim())) {
      nextErrors.dni = 'El DNI debe tener exactamente 8 dígitos.'
    }
    if (telefono.trim().length < 7) {
      nextErrors.telefono = 'Ingresa un número de celular o teléfono válido.'
    }
    if (!selectedCourse) {
      nextErrors.cursoId = 'No hay cursos con vacantes disponibles en este momento.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const newRecord = onSubmitEnrollment({
      estudiante: estudiante.trim(),
      dni: dni.trim(),
      telefono: telefono.trim(),
      cursoId: selectedCourse.id,
      turno,
    })

    setReceipt({
      ...newRecord,
      cursoTitulo: selectedCourse.titulo,
    })
    setErrors({})
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="enroll-modal-title">
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h2 id="enroll-modal-title" style={{ fontSize: '1.25rem' }}>
              Registro de Inscripción CETPRO
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Separa tu vacante en los cursos con matrícula activa.
            </p>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </div>

        {receipt ? (
          <div className="alert-success">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
              <CheckCircleIcon size={20} />
              <span>¡Preinscripción registrada con éxito!</span>
            </div>
            <p style={{ fontSize: '0.9rem' }}>
              El estudiante <strong>{receipt.estudiante}</strong> (DNI {receipt.dni}) quedó
              registrado en <strong>{receipt.cursoTitulo}</strong> en el turno{' '}
              <strong>{receipt.turno}</strong>.
            </p>
            <p style={{ fontSize: '0.82rem' }}>
              Estado actual: <strong>{receipt.estado}</strong> · Fecha: {receipt.fechaRegistro}. Ya
              puedes visualizar este registro en el padrón de inscripciones activas.
            </p>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-navy btn-sm" onClick={onClose}>
                Entendido
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="est-nombre" className="form-label">
                  Nombres y apellidos del estudiante
                </label>
                <input
                  id="est-nombre"
                  type="text"
                  className="input-control"
                  placeholder="Ej. Rosa Elena Vargas Campos"
                  value={estudiante}
                  onChange={(e) => setEstudiante(e.target.value)}
                />
                {errors.estudiante && <span className="form-error">{errors.estudiante}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="est-dni" className="form-label">
                  Número de DNI
                </label>
                <input
                  id="est-dni"
                  type="text"
                  maxLength={8}
                  className="input-control"
                  placeholder="8 dígitos"
                  value={dni}
                  onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                />
                {errors.dni && <span className="form-error">{errors.dni}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="est-tel" className="form-label">
                  Celular / WhatsApp
                </label>
                <input
                  id="est-tel"
                  type="tel"
                  className="input-control"
                  placeholder="Ej. 987 654 321"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                />
                {errors.telefono && <span className="form-error">{errors.telefono}</span>}
              </div>

              <div className="form-field full">
                <label htmlFor="est-curso" className="form-label">
                  Curso con inscripción activa
                </label>
                <select
                  id="est-curso"
                  className="input-control"
                  value={selectedCourse?.id || ''}
                  onChange={(e) => setCursoId(e.target.value)}
                >
                  {activeCourses.map((c) => {
                    const left = Math.max(0, c.cuposTotales - c.cuposOcupados)
                    return (
                      <option key={c.id} value={c.id}>
                        {c.titulo} ({left} vacantes libres)
                      </option>
                    )
                  })}
                </select>
                {errors.cursoId && <span className="form-error">{errors.cursoId}</span>}
              </div>

              <div className="form-field full">
                <label htmlFor="est-turno" className="form-label">
                  Turno preferido
                </label>
                <select
                  id="est-turno"
                  className="input-control"
                  value={turno}
                  onChange={(e) => setTurno(e.target.value)}
                >
                  <option value="Mañana">Mañana (8:00 a. m. - 12:30 p. m.)</option>
                  <option value="Tarde">Tarde (2:00 p. m. - 6:00 p. m.)</option>
                  <option value="Noche">Noche (6:00 p. m. - 9:30 p. m.)</option>
                </select>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '0.75rem',
                marginTop: '1.35rem',
              }}
            >
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" disabled={activeCourses.length === 0}>
                Confirmar preinscripción
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export function DetailModal({ course, activity, onClose, onEnrollCourse }) {
  if (!course && !activity) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
      <div className="modal-dialog">
        {course && (
          <>
            <div className="modal-header">
              <div>
                <span className="badge badge-neutral" style={{ marginBottom: '0.45rem' }}>
                  {course.familia} · {course.codigo}
                </span>
                <h2 id="detail-modal-title" style={{ fontSize: '1.25rem' }}>
                  {course.titulo}
                </h2>
              </div>
              <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Cerrar">
                <CloseIcon />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p className="card-desc">{course.descripcion}</p>

              <div className="meta-list">
                <div className="meta-item">
                  <ClockIcon size={15} />
                  <span>
                    <strong>Horario:</strong> {course.horario} ({course.horas} horas)
                  </span>
                </div>
                <div className="meta-item">
                  <CalendarIcon size={15} />
                  <span>
                    <strong>Inicio:</strong> {course.fechaInicio} · <strong>Cierre:</strong>{' '}
                    {course.fechaCierreInscripcion}
                  </span>
                </div>
                <div className="meta-item">
                  <AwardIcon size={15} />
                  <span>
                    <strong>Certificación:</strong> {course.certificacion}
                  </span>
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '0.96rem', marginBottom: '0.45rem' }}>Unidades formativas</h3>
                <ul className="syllabus-list">
                  {course.modulos.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '0.96rem', marginBottom: '0.45rem' }}>Requisitos de matrícula</h3>
                <ul className="syllabus-list">
                  {course.requisitos.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '0.75rem',
                  paddingTop: '0.5rem',
                  borderTop: '1px solid var(--border-light)',
                }}
              >
                <button type="button" className="btn btn-outline" onClick={onClose}>
                  Cerrar
                </button>
                {course.inscripcionActiva && course.cuposOcupados < course.cuposTotales && (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      onClose()
                      onEnrollCourse(course.id)
                    }}
                  >
                    Inscribirme en este curso
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {activity && (
          <>
            <div className="modal-header">
              <div>
                <span className="badge badge-neutral" style={{ marginBottom: '0.45rem' }}>
                  {activity.categoria} · {activity.estado}
                </span>
                <h2 id="detail-modal-title" style={{ fontSize: '1.25rem' }}>
                  {activity.titulo}
                </h2>
              </div>
              <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Cerrar">
                <CloseIcon />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p className="card-desc">{activity.descripcion}</p>

              <div className="meta-list">
                <div className="meta-item">
                  <CalendarIcon size={15} />
                  <span>
                    <strong>Fecha:</strong> {activity.fecha}
                  </span>
                </div>
                <div className="meta-item">
                  <ClockIcon size={15} />
                  <span>
                    <strong>Horario:</strong> {activity.hora}
                  </span>
                </div>
                <div className="meta-item">
                  <MapPinIcon size={15} />
                  <span>
                    <strong>Lugar:</strong> {activity.lugar}
                  </span>
                </div>
              </div>

              <div className="progress-block">
                <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Impacto y participación
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {activity.resumenImpacto}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-navy" onClick={onClose}>
                  Cerrar ficha
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
