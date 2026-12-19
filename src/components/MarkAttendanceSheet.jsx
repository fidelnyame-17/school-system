import { useState } from 'react'
import { motion } from 'framer-motion'
import SheetShell from './SheetShell.jsx'
import { classroomConfig } from '../data/mockDaycareData.js'

function MarkAttendanceSheet({ students, onClose, onSave }) {
  const [room, setRoom] = useState(classroomConfig[0].name)
  const [draft, setDraft] = useState(() => Object.fromEntries(students.map((student) => [student.id, student.checkedIn])))
  const visibleStudents = students.filter((student) => student.classroom === room)

  return (
    <SheetShell
      title="Mark attendance"
      onClose={onClose}
      full
      footer={<motion.button type="button" whileTap={{ scale: 0.985 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} onClick={() => onSave(draft)} className="h-12 w-full rounded-[16px] bg-primary text-[15px] font-medium text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Save attendance</motion.button>}
    >
      <div role="tablist" aria-label="Classroom" className="grid grid-cols-3 gap-1 border-b border-border bg-surface p-3">
        {classroomConfig.map((classroom) => {
          const roomStudents = students.filter((student) => student.classroom === classroom.name)
          const present = roomStudents.filter((student) => draft[student.id]).length
          return (
            <button key={classroom.id} type="button" role="tab" aria-selected={room === classroom.name} onClick={() => setRoom(classroom.name)} className={`min-h-12 rounded-[8px] px-1 text-center text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-primary ${room === classroom.name ? 'bg-primary-soft text-primary' : 'text-muted'}`}>
              <span className="block whitespace-nowrap">{classroom.name}</span>
              <span className="block text-[11px] tabular-nums">{present}/{roomStudents.length}</span>
            </button>
          )
        })}
      </div>
      <p className="px-page py-4 text-[13px] text-muted">Tap a child to update today’s check-in.</p>
      <div className="mx-page overflow-hidden rounded-card border border-border bg-surface">
        {visibleStudents.map((student) => (
          <motion.button
            key={student.id}
            type="button"
            role="checkbox"
            aria-checked={draft[student.id]}
            aria-label={`${student.name} checked in`}
            onClick={() => setDraft((current) => ({ ...current, [student.id]: !current[student.id] }))}
            whileTap={{ backgroundColor: 'var(--press-surface)' }}
            className="flex min-h-14 w-full items-center justify-between gap-4 border-b border-divider px-card text-left last:border-b-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span>
              <span className="block text-[15px] font-medium text-ink">{student.name}</span>
              {draft[student.id] && <span className="block text-[13px] text-muted">{student.checkedIn && student.checkInTime ? `Checked in ${student.checkInTime}` : 'Check-in pending save'}</span>}
            </span>
            <span aria-hidden="true" className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[5px] border text-sm font-semibold ${draft[student.id] ? 'border-primary bg-primary text-on-primary' : 'border-subtle bg-surface'}`}>{draft[student.id] ? '✓' : ''}</span>
          </motion.button>
        ))}
      </div>
      <div className="h-6" />
    </SheetShell>
  )
}

export default MarkAttendanceSheet
