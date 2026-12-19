import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import TodayHeader from './components/TodayHeader.jsx'
import BottomNav from './components/BottomNav.jsx'
import AttendanceSummary from './components/AttendanceSummary.jsx'
import NeedsAttention from './components/NeedsAttention.jsx'
import ChildrenView from './components/ChildrenView.jsx'
import FeesView from './components/FeesView.jsx'
import MoreView from './components/MoreView.jsx'
import MarkAttendanceSheet from './components/MarkAttendanceSheet.jsx'
import StudentDetailSheet from './components/StudentDetailSheet.jsx'
import InvoiceActionSheet from './components/InvoiceActionSheet.jsx'
import { classroomConfig, isLowStock, mockDaycareData, navTabs } from './data/mockDaycareData.js'
import { rolePermissions } from './config/rolePermissions.js'
import { currentTime } from './utils/format.js'

function TodayView({ data, demoState, role, permissions, onToggleDemo, onRoleChange, onMarkAttendance, onAttention }) {
  const screenRef = useRef(null)
  const classrooms = classroomConfig.map((classroom) => {
    const students = data.students.filter((student) => student.classroom === classroom.name)
    return { ...classroom, enrolled: students.length, checkedIn: students.filter((student) => student.checkedIn).length }
  })
  const pending = data.admissions.filter((admission) => admission.status === 'pending').length
  const overdue = data.invoices.filter((invoice) => invoice.status === 'Overdue').length
  const low = data.inventory.filter(isLowStock).length
  const attentionItems = [
    { id: 'admissions', count: pending, label: `admission${pending === 1 ? '' : 's'} to review` },
    { id: 'fees', count: overdue, label: `fee${overdue === 1 ? '' : 's'} overdue` },
    { id: 'inventory', count: low, label: low === 1 ? 'supply running low' : 'supplies running low' },
  ].filter((item) => item.count > 0 && (
    item.id === 'inventory' && permissions.canViewInventory ||
    item.id === 'admissions' && permissions.canReviewAdmissions ||
    item.id === 'fees' && permissions.canViewFees
  ))

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.fromTo('[data-entrance]', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.27, stagger: 0.035, ease: 'power2.out' })
    }, screenRef)
    return () => context.revert()
  }, [])

  const recorded = data.attendanceRecorded && demoState === 'recorded'

  return <div ref={screenRef}>
    <TodayHeader preview={recorded ? 'recorded' : 'empty'} onTogglePreview={onToggleDemo} role={role} onRoleChange={onRoleChange} />
    <main className="px-page pb-[calc(112px+env(safe-area-inset-bottom))] pt-7">
      <div data-entrance><AttendanceSummary classrooms={classrooms} recorded={recorded} updatedAt={data.attendanceUpdatedAt} onMarkAttendance={onMarkAttendance} /></div>
      <div data-entrance><NeedsAttention items={attentionItems} onSelect={onAttention} /></div>
    </main>
  </div>
}

function App() {
  const [data, setData] = useState(() => structuredClone(mockDaycareData))
  const [role, setRole] = useState('admin')
  const [activeTab, setActiveTab] = useState('today')
  const [childrenFilter, setChildrenFilter] = useState('All')
  const [feesFilter, setFeesFilter] = useState('All')
  const [moreSection, setMoreSection] = useState(null)
  const [attendanceOpen, setAttendanceOpen] = useState(false)
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [selectedInvoiceId, setSelectedInvoiceId] = useState(null)
  const [demoState, setDemoState] = useState('recorded')
  const [notice, setNotice] = useState('')
  const permissions = rolePermissions[role]

  const navigate = (tab) => {
    if (tab === 'fees' && !permissions.canViewFees) return
    setActiveTab(tab)
    if (tab !== 'more') setMoreSection(null)
    window.scrollTo(0, 0)
  }

  const changeRole = (nextRole) => {
    setRole(nextRole)
    if (nextRole === 'staff') {
      setChildrenFilter((current) => current === 'Admissions' ? 'All' : current)
      setSelectedInvoiceId(null)
      setMoreSection((current) => current === 'inventory' || current === 'notifications' ? null : current)
      if (activeTab === 'fees') {
        setActiveTab('today')
        window.scrollTo(0, 0)
      }
    }
  }

  const openAttention = (id) => {
    if (id === 'admissions' && permissions.canReviewAdmissions) { setChildrenFilter('Admissions'); navigate('children') }
    if (id === 'fees' && permissions.canViewFees) { setFeesFilter('Overdue'); navigate('fees') }
    if (id === 'inventory' && permissions.canViewInventory) { setMoreSection('inventory'); navigate('more') }
  }

  const openMoreSection = (section) => {
    if (section === 'inventory' && !permissions.canViewInventory) return
    if (section === 'notifications' && !permissions.canViewNotifications) return
    setMoreSection(section)
  }

  const saveAttendance = (draft) => {
    const time = currentTime()
    setData((current) => ({
      ...current,
      attendanceRecorded: true,
      attendanceUpdatedAt: time,
      students: current.students.map((student) => ({
        ...student,
        checkedIn: Boolean(draft[student.id]),
        checkInTime: draft[student.id] ? (student.checkInTime || time) : null,
      })),
    }))
    setDemoState('recorded')
    setAttendanceOpen(false)
    setNotice('Attendance saved')
  }

  const reviewAdmission = (id, status) => {
    if (!permissions.canReviewAdmissions) return
    const admission = data.admissions.find((item) => item.id === id)
    if (!admission || admission.status !== 'pending') return
    setData((current) => {
      if (current.admissions.find((item) => item.id === id)?.status !== 'pending') return current
      return {
        ...current,
        admissions: current.admissions.map((item) => item.id === id ? { ...item, status } : item),
        students: status === 'approved' ? [...current.students, {
          id: `student-${id}`, name: admission.childName, ageLabel: admission.ageLabel,
          classroom: admission.ageGroup, checkedIn: false, checkInTime: null,
          guardianName: admission.parentName, guardianPhone: admission.guardianPhone,
          emergencyContact: 'Not provided',
          health: { allergies: [], medications: 'None recorded', immunizationStatus: 'Due soon', notes: 'Review new enrollment record.' },
        }] : current.students,
      }
    })
    setNotice(status === 'approved' ? 'Admission approved' : 'Admission waitlisted')
  }

  const saveStudent = (id, changes) => {
    if (!permissions.canEditStudentRecords) return
    setData((current) => ({ ...current, students: current.students.map((student) => student.id === id ? { ...student, ...changes } : student) }))
    setNotice('Student record saved')
  }

  const recordPayment = (id) => {
    if (!permissions.canViewFees) return
    setData((current) => ({ ...current, invoices: current.invoices.map((invoice) => invoice.id === id ? { ...invoice, status: 'Paid' } : invoice) }))
    setSelectedInvoiceId(null)
    setNotice('Payment recorded')
  }

  const restock = (id) => {
    if (!permissions.canRestockInventory) return
    setData((current) => ({ ...current, inventory: current.inventory.map((item) => item.id === id ? { ...item, quantity: Math.max(item.quantity + 6, item.minThreshold + 4), flaggedLow: false } : item) }))
    setNotice('Inventory restocked')
  }

  const toggleStaff = (id) => {
    if (!permissions.canToggleStaffShift) return
    setData((current) => ({ ...current, staff: current.staff.map((member) => member.id === id ? { ...member, status: member.status === 'On shift' ? 'Off duty' : 'On shift' } : member) }))
  }
  const sendNotification = (title, audience) => {
    if (!permissions.canViewNotifications || !permissions.notificationAudiences.includes(audience)) return
    const item = { id: `n-${Date.now()}`, title, audience, timestamp: `Today · ${currentTime()}`, read: false }
    setData((current) => ({ ...current, notifications: [item, ...current.notifications] }))
    setNotice('Notification sent')
  }
  const readNotification = (id) => {
    if (!permissions.canViewNotifications) return
    setData((current) => ({ ...current, notifications: current.notifications.map((item) => item.id === id ? { ...item, read: true } : item) }))
  }

  const selectedStudent = data.students.find((student) => student.id === selectedStudentId)
  const selectedInvoice = data.invoices.find((invoice) => invoice.id === selectedInvoiceId)

  return (
    <div className="mx-auto min-h-[100dvh] w-full max-w-[430px] border-x border-border bg-canvas text-ink">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeTab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          {activeTab === 'today' && <TodayView data={data} demoState={demoState} role={role} permissions={permissions} onToggleDemo={() => setDemoState((current) => current === 'recorded' ? 'empty' : 'recorded')} onRoleChange={changeRole} onMarkAttendance={() => setAttendanceOpen(true)} onAttention={openAttention} />}
          {activeTab === 'children' && <ChildrenView students={data.students} admissions={data.admissions} filter={childrenFilter} onFilterChange={setChildrenFilter} onSelectStudent={setSelectedStudentId} onReviewAdmission={reviewAdmission} permissions={permissions} role={role} onRoleChange={changeRole} />}
          {activeTab === 'fees' && permissions.canViewFees && <FeesView invoices={data.invoices} filter={feesFilter} onFilterChange={setFeesFilter} onSelectInvoice={setSelectedInvoiceId} role={role} onRoleChange={changeRole} />}
          {activeTab === 'more' && <MoreView section={moreSection} onSectionChange={openMoreSection} staff={data.staff} inventory={data.inventory} notifications={data.notifications} onToggleStaff={toggleStaff} onRestock={restock} onSendNotification={sendNotification} onReadNotification={readNotification} permissions={permissions} role={role} onRoleChange={changeRole} />}
        </motion.div>
      </AnimatePresence>

      {notice && <div role="status" className="fixed bottom-[calc(92px+env(safe-area-inset-bottom))] left-1/2 z-30 flex w-[calc(100%-40px)] max-w-[390px] -translate-x-1/2 items-center justify-between gap-4 rounded-card border border-border bg-surface px-4 py-3 text-sm text-ink"><span>{notice}</span><button type="button" onClick={() => setNotice('')} className="min-h-12 shrink-0 text-primary focus-visible:outline-2 focus-visible:outline-primary">Dismiss</button></div>}
      <BottomNav tabs={navTabs} activeTab={activeTab} onTabChange={navigate} role={role} />

      <AnimatePresence mode="wait">
        {attendanceOpen && <MarkAttendanceSheet key="attendance" students={data.students} onClose={() => setAttendanceOpen(false)} onSave={saveAttendance} />}
        {selectedStudent && <StudentDetailSheet key={selectedStudent.id} student={selectedStudent} onClose={() => setSelectedStudentId(null)} onSave={saveStudent} canEdit={permissions.canEditStudentRecords} />}
        {selectedInvoice && permissions.canViewFees && <InvoiceActionSheet key={selectedInvoice.id} invoice={selectedInvoice} onClose={() => setSelectedInvoiceId(null)} onRecordPayment={recordPayment} />}
      </AnimatePresence>
    </div>
  )
}

export default App
