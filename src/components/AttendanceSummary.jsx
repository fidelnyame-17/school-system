import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

function AttendanceCount({ count }) {
  const numberRef = useRef(null)

  useEffect(() => {
    const number = numberRef.current
    if (!number) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      number.innerText = String(count)
      return
    }

    number.innerText = '0'
    const tween = gsap.to(number, {
      innerText: count,
      snap: { innerText: 1 },
      duration: 0.5,
      ease: 'power2.out',
    })
    return () => tween.kill()
  }, [count])

  return <strong ref={numberRef} className="font-semibold text-ink">{count}</strong>
}

function AttendanceSummary({ classrooms, recorded, updatedAt, onMarkAttendance }) {
  return (
    <section aria-labelledby="attendance-heading" className="overflow-hidden rounded-card border border-border bg-surface">
      <div className="flex items-center justify-between gap-2 px-card pb-2 pt-card">
        <h2 id="attendance-heading" className="text-[11px] font-semibold tracking-[0.06em] text-muted">ATTENDANCE</h2>
        {recorded && updatedAt && <span className="text-[11px] text-muted">Updated {updatedAt}</span>}
      </div>

      <div className="px-card">
        {classrooms.map((classroom) => (
          <div key={classroom.id} className="flex min-h-16 items-center justify-between gap-3 border-b border-divider last:border-b-0">
            <div className="min-w-0">
              <h3 className="text-[15px] font-medium leading-5 text-ink">{classroom.name}</h3>
              <p className="mt-0.5 text-[13px] leading-4 text-muted">{classroom.ageRange}</p>
            </div>
            {recorded ? (
              <p className="shrink-0 whitespace-nowrap text-right text-[13px] leading-5 tabular-nums text-muted">
                <AttendanceCount count={classroom.checkedIn} /> of {classroom.enrolled} checked in
              </p>
            ) : (
              <p className="shrink-0 text-right text-[13px] leading-5 tabular-nums text-muted">
                <span className="block">Not recorded yet</span>
                <span className="block">{classroom.enrolled} enrolled</span>
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="p-card pt-2">
        <motion.button
          type="button"
          onClick={onMarkAttendance}
          whileTap={{ scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="flex h-12 w-full items-center justify-center rounded-[12px] bg-primary px-4 text-[15px] font-medium text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Mark attendance
        </motion.button>
      </div>
    </section>
  )
}

export default AttendanceSummary
