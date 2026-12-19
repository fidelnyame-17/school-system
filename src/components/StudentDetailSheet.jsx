import { useState } from 'react'
import SheetShell from './SheetShell.jsx'

const fieldClass = 'mt-1 h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-sm text-ink focus:outline-2 focus:outline-primary'
const labelClass = 'block text-[12px] font-medium text-muted'

const draftFromStudent = (student) => ({
  guardianName: student.guardianName,
  guardianPhone: student.guardianPhone,
  emergencyContact: student.emergencyContact,
  allergies: student.health.allergies.join(', '),
  medications: student.health.medications,
  immunizationStatus: student.health.immunizationStatus,
  notes: student.health.notes,
})

function StudentDetailSheet({ student, onClose, onSave, canEdit }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(() => draftFromStudent(student))
  const set = (key, value) => setDraft((current) => ({ ...current, [key]: value }))
  const emergencyPhone = student.emergencyContact.match(/\d{3}-\d{4}/)?.[0]
  const emergencyName = emergencyPhone ? student.emergencyContact.replace(/\s*·\s*\d{3}-\d{4}/, '') : student.emergencyContact
  const toggleEdit = () => {
    if (editing) setDraft(draftFromStudent(student))
    setEditing(!editing)
  }

  const save = () => {
    onSave(student.id, {
      guardianName: draft.guardianName.trim(),
      guardianPhone: draft.guardianPhone.trim(),
      emergencyContact: draft.emergencyContact.trim(),
      health: {
        allergies: draft.allergies.split(',').map((allergy) => allergy.trim()).filter(Boolean),
        medications: draft.medications.trim() || 'None recorded',
        immunizationStatus: draft.immunizationStatus,
        notes: draft.notes.trim() || 'No additional notes.',
      },
    })
    setEditing(false)
  }

  return (
    <SheetShell title={student.name} onClose={onClose} footer={editing && canEdit ? <button type="button" onClick={save} className="h-12 w-full rounded-[16px] bg-primary text-[15px] font-medium text-on-primary">Save record</button> : !canEdit ? <p className="py-2 text-center text-[13px] text-muted">Contact an administrator to update official records.</p> : null}>
      <div className="space-y-5 p-page">
        <section className="rounded-card border border-border bg-surface p-card">
          <h3 className="mb-4 text-[11px] font-semibold tracking-[0.06em] text-muted">STUDENT & GUARDIAN</h3>
          <dl className="space-y-3 text-sm">
            <div><dt className="text-muted">Classroom</dt><dd className="font-medium text-ink">{student.classroom}</dd></div>
            <div><dt className="text-muted">Age</dt><dd className="font-medium text-ink">{student.ageLabel}</dd></div>
            {editing ? (
              <>
                <label className={labelClass}>Primary guardian<input className={fieldClass} value={draft.guardianName} onChange={(event) => set('guardianName', event.target.value)} /></label>
                <label className={labelClass}>Phone<input className={fieldClass} value={draft.guardianPhone} onChange={(event) => set('guardianPhone', event.target.value)} /></label>
                <label className={labelClass}>Emergency contact<input className={fieldClass} value={draft.emergencyContact} onChange={(event) => set('emergencyContact', event.target.value)} /></label>
              </>
            ) : (
              <>
                <div><dt className="text-muted">Primary guardian</dt><dd className="font-medium text-ink">{student.guardianName}</dd></div>
                <div><dt className="text-muted">Phone</dt><dd><a href={`tel:${student.guardianPhone}`} className="font-medium text-primary underline-offset-2 hover:underline">{student.guardianPhone}</a></dd></div>
                <div><dt className="text-muted">Emergency contact</dt><dd className="font-medium text-ink">{emergencyName}{emergencyPhone && <> · <a href={`tel:${emergencyPhone}`} className="text-primary underline-offset-2 hover:underline">{emergencyPhone}</a></>}</dd></div>
              </>
            )}
          </dl>
        </section>
        <section className="rounded-card border border-border bg-surface p-card">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="text-[11px] font-semibold tracking-[0.06em] text-muted">HEALTH & MEDICAL</h3>
            {canEdit && <button type="button" onClick={toggleEdit} className="min-h-12 text-[13px] font-medium text-primary">{editing ? 'Cancel edit' : 'Edit record'}</button>}
          </div>
          {editing ? (
            <div className="space-y-4">
              <label className={labelClass}>Allergies (comma separated)<input className={fieldClass} value={draft.allergies} onChange={(event) => set('allergies', event.target.value)} /></label>
              <label className={labelClass}>Medications<input className={fieldClass} value={draft.medications} onChange={(event) => set('medications', event.target.value)} /></label>
              <label className={labelClass}>Immunization status<select className={fieldClass} value={draft.immunizationStatus} onChange={(event) => set('immunizationStatus', event.target.value)}><option>Up to date</option><option>Due soon</option></select></label>
              <label className={labelClass}>Staff notes<textarea className="mt-1 min-h-20 w-full rounded-[8px] border border-border bg-surface p-3 text-sm text-ink focus:outline-2 focus:outline-primary" value={draft.notes} onChange={(event) => set('notes', event.target.value)} /></label>
            </div>
          ) : (
            <dl className="space-y-3 text-sm">
              <div><dt className="text-muted">Allergies</dt><dd className={`font-medium ${student.health.allergies.length ? 'text-warning' : 'text-ink'}`}>{student.health.allergies.join(', ') || 'None recorded'}</dd></div>
              <div><dt className="text-muted">Medications</dt><dd className="font-medium text-ink">{student.health.medications}</dd></div>
              <div><dt className="text-muted">Immunizations</dt><dd className="font-medium text-ink">{student.health.immunizationStatus}</dd></div>
              <div><dt className="text-muted">Staff notes</dt><dd className="font-medium text-ink">{student.health.notes}</dd></div>
            </dl>
          )}
        </section>
      </div>
    </SheetShell>
  )
}

export default StudentDetailSheet
