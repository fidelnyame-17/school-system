import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import ScreenHeader from './ScreenHeader.jsx'
import RolePreviewControl from './RolePreviewControl.jsx'
import { isLowStock } from '../data/mockDaycareData.js'

function StaffSection({ staff, canToggle, onToggleStaff }) {
  return <div className="overflow-hidden rounded-card border border-border bg-surface">
    {staff.map((member) => (
      <div key={member.id} className="flex min-h-[68px] items-center justify-between gap-3 border-b border-divider px-card py-2 last:border-b-0">
        <div className="min-w-0">
          <div className="text-[15px] font-medium text-ink">{member.name}</div>
          <div className="text-[13px] text-muted">{member.role} · {member.assignedRoom}</div>
          <div className="text-[12px] text-muted">{member.shift}</div>
        </div>
        {canToggle ? (
          <button type="button" aria-pressed={member.status === 'On shift'} onClick={() => onToggleStaff(member.id)} className={`min-h-12 shrink-0 text-right text-[13px] font-medium ${member.status === 'On shift' ? 'text-success' : 'text-muted'}`}>{member.status}</button>
        ) : (
          <span className={`shrink-0 text-right text-[13px] ${member.status === 'On shift' ? 'text-success' : 'text-muted'}`}>{member.status}</span>
        )}
      </div>
    ))}
  </div>
}

function InventorySection({ inventory, onRestock }) {
  return <div className="overflow-hidden rounded-card border border-border bg-surface">
    {inventory.map((item) => {
      const low = isLowStock(item)
      return <div key={item.id} className="flex min-h-[64px] items-center justify-between gap-3 border-b border-divider px-card py-2 last:border-b-0">
        <div className="min-w-0">
          <div className="text-[15px] font-medium text-ink">{item.itemName}</div>
          <div className="text-[13px] text-muted">{item.category} · <span className="tabular-nums">{item.quantity} {item.unit}</span></div>
          {low && <div className="text-[12px] text-warning">Low stock</div>}
        </div>
        {low && <button type="button" onClick={() => onRestock(item.id)} className="min-h-12 shrink-0 rounded-[8px] border border-border px-3 text-[13px] font-medium text-primary focus-visible:outline-2 focus-visible:outline-primary">+ Restock</button>}
      </div>
    })}
  </div>
}

function NotificationsSection({ notifications, audiences, onSendNotification, onReadNotification }) {
  const [audience, setAudience] = useState(audiences[0])
  const [message, setMessage] = useState('')
  const selectedAudience = audiences.includes(audience) ? audience : audiences[0]

  const send = (event) => {
    event.preventDefault()
    if (!message.trim()) return
    onSendNotification(message.trim(), selectedAudience)
    setMessage('')
  }

  return <div className="space-y-5">
    <form onSubmit={send} className="rounded-card border border-border bg-surface p-card">
      <h2 className="mb-3 text-[11px] font-semibold tracking-[0.06em] text-muted">SEND UPDATE</h2>
      <label className="block text-[12px] font-medium text-muted">
        Recipients
        <select value={selectedAudience} onChange={(event) => setAudience(event.target.value)} className="mt-1 h-10 w-full rounded-[8px] border border-border bg-surface px-3 text-sm text-ink focus:outline-2 focus:outline-primary">
          {audiences.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label className="mt-3 block text-[12px] font-medium text-muted">Message<textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a short update..." className="mt-1 min-h-24 w-full rounded-[8px] border border-border bg-surface p-3 text-sm text-ink placeholder:text-muted focus:outline-2 focus:outline-primary" /></label>
      <button type="submit" disabled={!message.trim()} className="mt-3 h-12 w-full rounded-[16px] bg-primary text-[15px] font-medium text-on-primary disabled:opacity-50">Send notification</button>
    </form>
    <section className="overflow-hidden rounded-card border border-border bg-surface" aria-label="Recent notifications">
      {notifications.map((notification) => <button key={notification.id} type="button" onClick={() => onReadNotification(notification.id)} className="min-h-14 w-full border-b border-divider px-card py-3 text-left last:border-b-0 focus-visible:outline-2 focus-visible:outline-primary">
        <span className="flex items-start justify-between gap-2"><span className="text-[15px] font-medium text-ink">{notification.title}</span>{!notification.read && <span className="shrink-0 text-[12px] font-medium text-primary">Unread</span>}</span>
        <span className="mt-1 block text-[13px] text-muted">{notification.audience} · {notification.timestamp}</span>
      </button>)}
    </section>
  </div>
}

const sectionTitles = { staff: 'Staff management', inventory: 'Inventory', notifications: 'Notifications' }

function MoreView({ section, onSectionChange, staff, inventory, notifications, onToggleStaff, onRestock, onSendNotification, onReadNotification, permissions, role, onRoleChange }) {
  const onShift = staff.filter((member) => member.status === 'On shift').length
  const low = inventory.filter(isLowStock).length
  const menu = [
    { id: 'staff', title: 'Staff management', subtitle: `${staff.length} staff · ${onShift} on shift` },
    ...(permissions.canViewInventory ? [{ id: 'inventory', title: 'Inventory', subtitle: `${low} ${low === 1 ? 'item' : 'items'} running low` }] : []),
    ...(permissions.canViewNotifications ? [{ id: 'notifications', title: 'Notifications', subtitle: 'Parent & staff updates' }] : []),
  ]

  return <AnimatePresence mode="wait">
    {section ? <motion.div key={section} initial={{ x: 16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 16, opacity: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
      <header className="px-page pt-[max(20px,env(safe-area-inset-top))]">
        <div className="flex items-start justify-between gap-3">
          <button type="button" onClick={() => onSectionChange(null)} className="min-h-12 text-[13px] font-medium text-primary">← More</button>
          <RolePreviewControl role={role} onRoleChange={onRoleChange} />
        </div>
        <h1 className="text-[24px] font-semibold tracking-[-0.02em] text-ink">{sectionTitles[section]}</h1>
      </header>
      <main className="px-page pb-[calc(112px+env(safe-area-inset-bottom))] pt-5">
        {section === 'staff' && <StaffSection staff={staff} canToggle={permissions.canToggleStaffShift} onToggleStaff={onToggleStaff} />}
        {section === 'inventory' && permissions.canViewInventory && <InventorySection inventory={inventory} onRestock={onRestock} />}
        {section === 'notifications' && permissions.canViewNotifications && <NotificationsSection notifications={notifications} audiences={permissions.notificationAudiences} onSendNotification={onSendNotification} onReadNotification={onReadNotification} />}
      </main>
    </motion.div> : <motion.div key="hub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
      <ScreenHeader title="More" role={role} onRoleChange={onRoleChange} />
      <main className="px-page pb-[calc(112px+env(safe-area-inset-bottom))] pt-5"><div className="overflow-hidden rounded-card border border-border bg-surface">
        {menu.map((item) => <button key={item.id} type="button" onClick={() => onSectionChange(item.id)} className="flex min-h-14 w-full items-center justify-between gap-4 border-b border-divider px-card py-2 text-left last:border-b-0 focus-visible:outline-2 focus-visible:outline-primary"><span><span className="block text-[15px] font-medium text-ink">{item.title}</span><span className="block text-[13px] text-muted">{item.subtitle}</span></span><ChevronRight size={16} strokeWidth={1.75} className="shrink-0 text-subtle" aria-hidden="true" /></button>)}
      </div></main>
    </motion.div>}
  </AnimatePresence>
}

export default MoreView
