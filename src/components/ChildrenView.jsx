import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import ScreenHeader from './ScreenHeader.jsx'
import FilterStrip from './FilterStrip.jsx'

function ChildrenView({ students, admissions, filter, onFilterChange, onSelectStudent, onReviewAdmission, permissions, role, onRoleChange }) {
  const [search, setSearch] = useState('')
  const pending = admissions.filter((admission) => admission.status === 'pending')
  const options = [
    { value: 'All', label: 'All' },
    { value: 'Baby Room', label: 'Baby Room' },
    { value: 'Toddlers', label: 'Toddlers' },
    { value: 'Preschoolers', label: 'Preschoolers' },
    ...(permissions.canReviewAdmissions ? [{ value: 'Admissions', label: `Admissions (${pending.length})` }] : []),
  ]
  const query = search.trim().toLowerCase()
  const visibleStudents = students.filter((student) => (filter === 'All' || student.classroom === filter) && (!query || `${student.name} ${student.guardianName}`.toLowerCase().includes(query)))
  const visibleAdmissions = pending.filter((admission) => !query || `${admission.childName} ${admission.parentName}`.toLowerCase().includes(query))

  return (
    <>
      <ScreenHeader title="Children" subtitle={`${students.length} enrolled`} role={role} onRoleChange={onRoleChange} />
      <main className="px-page pb-[calc(112px+env(safe-area-inset-bottom))] pt-5">
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search child or guardian..." aria-label="Search child or guardian" className="h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-sm text-ink placeholder:text-muted focus:outline-2 focus:outline-primary" />
        <div className="mt-4"><FilterStrip options={options} value={filter} onChange={onFilterChange} label="Children filter" /></div>

        {filter === 'Admissions' && permissions.canReviewAdmissions ? (
          <div className="pt-5">
            {visibleAdmissions.length ? <div className="overflow-hidden rounded-card border border-border bg-surface">
              {visibleAdmissions.map((admission) => (
                <div key={admission.id} className="border-b border-divider p-card last:border-b-0">
                  <div className="text-[15px] font-medium text-ink">{admission.childName}</div>
                  <div className="mt-0.5 text-[13px] text-muted">{admission.ageGroup} · {admission.ageLabel} · {admission.parentName}</div>
                  <div className="mt-1 text-[12px] text-muted">Submitted {admission.submittedDate} · {admission.notes}</div>
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => onReviewAdmission(admission.id, 'approved')} className="min-h-12 rounded-[8px] border border-primary px-4 text-[13px] font-medium text-primary focus-visible:outline-2 focus-visible:outline-primary">Approve</button>
                    <button type="button" onClick={() => onReviewAdmission(admission.id, 'waitlisted')} className="min-h-12 rounded-[8px] border border-border px-4 text-[13px] font-medium text-muted focus-visible:outline-2 focus-visible:outline-primary">Waitlist</button>
                  </div>
                </div>
              ))}
            </div> : <p className="py-8 text-center text-sm text-muted">No pending admissions.</p>}
          </div>
        ) : (
          <div className="pt-5">
            {visibleStudents.length ? <div className="overflow-hidden rounded-card border border-border bg-surface">
              {visibleStudents.map((student) => (
                <button key={student.id} type="button" onClick={() => onSelectStudent(student.id)} className="flex min-h-14 w-full items-center justify-between gap-4 border-b border-divider px-card py-2 text-left last:border-b-0 focus-visible:outline-2 focus-visible:outline-primary">
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium text-ink">{student.name}</span>
                    <span className="block text-[13px] text-muted">{student.classroom} · {student.ageLabel}</span>
                    {student.health.allergies.length > 0 && <span className="block text-[12px] text-warning">Allergy: {student.health.allergies.join(', ')}</span>}
                  </span>
                  <ChevronRight size={16} strokeWidth={1.75} className="shrink-0 text-subtle" aria-hidden="true" />
                </button>
              ))}
            </div> : <p className="py-8 text-center text-sm text-muted">No children match this search.</p>}
          </div>
        )}
      </main>
    </>
  )
}

export default ChildrenView
