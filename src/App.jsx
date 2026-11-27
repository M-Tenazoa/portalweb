import { useEffect, useMemo, useState } from 'react'
import { ActivitiesSection } from './components/ActivitiesSection'
import { CoursesSection } from './components/CoursesSection'
import { EnrollmentBanner } from './components/EnrollmentBanner'
import { EnrollmentsSection } from './components/EnrollmentsSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { DetailModal, EnrollmentModal } from './components/Modals'
import { Navbar } from './components/Navbar'
import {
  ACTIVIDADES_DATA,
  CURSOS_DATA,
  INSCRIPCIONES_ESTUDIANTES_INITIAL,
  INSTITUTION_INFO,
} from './data/cetproData'
import './App.css'

const STORAGE_KEY = 'cetpro_portal_inscripciones_v1'

function loadStoredEnrollments() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return INSCRIPCIONES_ESTUDIANTES_INITIAL
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INSCRIPCIONES_ESTUDIANTES_INITIAL
  } catch {
    return INSCRIPCIONES_ESTUDIANTES_INITIAL
  }
}

export function App() {
  const [enrollments, setEnrollments] = useState(loadStoredEnrollments)
  const [onlyActiveCourses, setOnlyActiveCourses] = useState(false)
  const [enrollModalOpen, setEnrollModalOpen] = useState(false)
  const [enrollCourseId, setEnrollCourseId] = useState('')
  const [selectedCourseDetail, setSelectedCourseDetail] = useState(null)
  const [selectedActivityDetail, setSelectedActivityDetail] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enrollments))
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [enrollments])

  // Calcula dinámicamente los cupos ocupados sumando inscripciones registradas por curso
  const coursesWithLiveSeats = useMemo(() => {
    const extraCounts = {}
    const initialIds = new Set(INSCRIPCIONES_ESTUDIANTES_INITIAL.map((e) => e.id))

    for (const item of enrollments) {
      if (!initialIds.has(item.id)) {
        extraCounts[item.cursoId] = (extraCounts[item.cursoId] || 0) + 1
      }
    }

    return CURSOS_DATA.map((course) => ({
      ...course,
      cuposOcupados: Math.min(
        course.cuposTotales,
        course.cuposBaseOcupados + (extraCounts[course.id] || 0),
      ),
    }))
  }, [enrollments])

  const activeCoursesCount = useMemo(
    () =>
      coursesWithLiveSeats.filter(
        (c) => c.inscripcionActiva && c.cuposOcupados < c.cuposTotales,
      ).length,
    [coursesWithLiveSeats],
  )

  const totalAvailableSeats = useMemo(
    () =>
      coursesWithLiveSeats
        .filter((c) => c.inscripcionActiva)
        .reduce((sum, c) => sum + Math.max(0, c.cuposTotales - c.cuposOcupados), 0),
    [coursesWithLiveSeats],
  )

  const handleOpenEnroll = (courseId = '') => {
    setEnrollCourseId(courseId)
    setEnrollModalOpen(true)
  }

  const handleFilterActiveCourses = () => {
    setOnlyActiveCourses(true)
    const section = document.getElementById('cursos')
    section?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleAddEnrollment = ({ estudiante, dni, telefono, cursoId, turno }) => {
    const today = new Date()
    const formattedDate = today.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })

    const newEntry = {
      id: `ins-${Date.now()}`,
      estudiante,
      dni,
      telefono,
      cursoId,
      turno,
      fechaRegistro: formattedDate,
      estado: 'Preinscrito',
      documentoCompleto: false,
    }

    setEnrollments((prev) => [newEntry, ...prev])
    return newEntry
  }

  const handleCycleStatus = (enrollmentId) => {
    const nextState = {
      Preinscrito: 'En verificación',
      'En verificación': 'Confirmada',
      Confirmada: 'En verificación',
    }

    setEnrollments((prev) =>
      prev.map((item) =>
        item.id === enrollmentId
          ? {
              ...item,
              estado: nextState[item.estado] || 'Confirmada',
              documentoCompleto: nextState[item.estado] === 'Confirmada',
            }
          : item,
      ),
    )
  }

  const handleResetDemo = () => {
    setEnrollments(INSCRIPCIONES_ESTUDIANTES_INITIAL)
  }

  return (
    <div className="portal-app">
      <Navbar
        institution={INSTITUTION_INFO}
        activeCoursesCount={activeCoursesCount}
        onOpenEnroll={handleOpenEnroll}
      />

      <main>
        <HeroSection
          institution={INSTITUTION_INFO}
          courses={coursesWithLiveSeats}
          activitiesCount={ACTIVIDADES_DATA.length}
          totalActiveStudents={enrollments.length}
          totalAvailableSeats={totalAvailableSeats}
          onOpenEnroll={handleOpenEnroll}
        />

        <EnrollmentBanner
          activeCoursesCount={activeCoursesCount}
          totalAvailableSeats={totalAvailableSeats}
          fechaCierreGeneral={INSTITUTION_INFO.fechaCierreGeneral}
          onFilterActiveCourses={handleFilterActiveCourses}
          onOpenEnroll={handleOpenEnroll}
        />

        <ActivitiesSection
          activities={ACTIVIDADES_DATA}
          onSelectActivity={setSelectedActivityDetail}
        />

        <CoursesSection
          courses={coursesWithLiveSeats}
          onlyActive={onlyActiveCourses}
          onToggleOnlyActive={() => setOnlyActiveCourses((prev) => !prev)}
          onSelectCourse={setSelectedCourseDetail}
          onEnrollCourse={handleOpenEnroll}
        />

        <EnrollmentsSection
          courses={coursesWithLiveSeats}
          enrollments={enrollments}
          onOpenEnroll={handleOpenEnroll}
          onCycleStatus={handleCycleStatus}
          onResetDemo={handleResetDemo}
        />
      </main>

      <Footer institution={INSTITUTION_INFO} />

      <EnrollmentModal
        key={enrollModalOpen ? `modal-${enrollCourseId || 'default'}` : 'closed'}
        isOpen={enrollModalOpen}
        courses={coursesWithLiveSeats}
        initialCourseId={enrollCourseId}
        onClose={() => setEnrollModalOpen(false)}
        onSubmitEnrollment={handleAddEnrollment}
      />

      <DetailModal
        course={selectedCourseDetail}
        activity={selectedActivityDetail}
        onClose={() => {
          setSelectedCourseDetail(null)
          setSelectedActivityDetail(null)
        }}
        onEnrollCourse={handleOpenEnroll}
      />
    </div>
  )
}

export default App
