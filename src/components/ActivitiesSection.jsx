import { useMemo, useState } from 'react'
import { CalendarIcon, ClockIcon, MapPinIcon, SparklesIcon, UsersIcon } from './Icons'

function getActivityBadgeClass(estado) {
  if (estado === 'En curso') return 'badge-open'
  if (estado === 'Próxima') return 'badge-soon'
  return 'badge-closed'
}

export function ActivitiesSection({ activities, onSelectActivity }) {
  const [statusFilter, setStatusFilter] = useState('Todas')
  const [categoryFilter, setCategoryFilter] = useState('Todas')

  const categories = useMemo(
    () => ['Todas', ...new Set(activities.map((a) => a.categoria))],
    [activities],
  )

  const featured = activities.find((a) => a.destacada) || activities[0]

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchStatus = statusFilter === 'Todas' || item.estado === statusFilter
      const matchCategory = categoryFilter === 'Todas' || item.categoria === categoryFilter
      return matchStatus && matchCategory
    })
  }, [activities, statusFilter, categoryFilter])

  return (
    <section id="actividades" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">
              <SparklesIcon size={14} /> Vida institucional CETPRO
            </span>
            <h2 className="section-title">Nuestras Actividades como CETPRO</h2>
            <p className="section-subtitle">
              Ferias productivas, campañas de proyección social, visitas técnicas y ceremonias de
              certificación junto a nuestros estudiantes y comunidad.
            </p>
          </div>
        </div>

        {featured && (
          <div className="featured-activity">
            <div>
              <div className="card-meta-row" style={{ marginBottom: '0.65rem' }}>
                <span className="badge badge-warn">Actividad destacada</span>
                <span className={`badge ${getActivityBadgeClass(featured.estado)}`}>
                  {featured.estado}
                </span>
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.55rem' }}>{featured.titulo}</h3>
              <p className="card-desc" style={{ marginBottom: '1rem' }}>
                {featured.descripcion}
              </p>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => onSelectActivity(featured)}
              >
                Ver detalles de la actividad
              </button>
            </div>

            <div className="featured-box">
              <div className="meta-item">
                <CalendarIcon size={16} />
                <strong>Fecha:</strong> {featured.fecha}
              </div>
              <div className="meta-item">
                <ClockIcon size={16} />
                <strong>Horario:</strong> {featured.hora}
              </div>
              <div className="meta-item">
                <MapPinIcon size={16} />
                <strong>Lugar:</strong> {featured.lugar}
              </div>
              <div className="meta-item">
                <UsersIcon size={16} />
                <strong>Participan:</strong> {featured.participantes}
              </div>
            </div>
          </div>
        )}

        <div className="toolbar">
          <div className="filter-pills" role="group" aria-label="Filtrar actividades por estado">
            {['Todas', 'Próxima', 'En curso', 'Realizada'].map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status === 'Todas' ? 'Todas' : status}
              </button>
            ))}
          </div>

          <div className="search-controls">
            <label htmlFor="activity-category" className="sr-only">
              Categoría de actividad
            </label>
            <select
              id="activity-category"
              className="input-control"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'Todas' ? 'Todas las categorías' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="empty-state">
            No se encontraron actividades con los filtros seleccionados.
          </div>
        ) : (
          <div className="cards-grid">
            {filteredActivities.map((activity) => (
              <article key={activity.id} className="card">
                <div className="card-top">
                  <div className="card-meta-row">
                    <span className="badge badge-neutral">{activity.categoria}</span>
                    <span className={`badge ${getActivityBadgeClass(activity.estado)}`}>
                      {activity.estado}
                    </span>
                  </div>

                  <h3 className="card-title">{activity.titulo}</h3>
                  <p className="card-desc">{activity.descripcion}</p>

                  <div className="meta-list">
                    <div className="meta-item">
                      <CalendarIcon size={15} />
                      <span>{activity.fecha}</span>
                    </div>
                    <div className="meta-item">
                      <ClockIcon size={15} />
                      <span>{activity.hora}</span>
                    </div>
                    <div className="meta-item">
                      <MapPinIcon size={15} />
                      <span>{activity.lugar}</span>
                    </div>
                  </div>
                </div>

                <div className="card-actions">
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {activity.participantes}
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onSelectActivity(activity)}
                  >
                    Ver ficha
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
