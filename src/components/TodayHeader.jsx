import RolePreviewControl from './RolePreviewControl.jsx'

const today = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
}).format(new Date())

function TodayHeader({ preview, onTogglePreview, role, onRoleChange }) {
  return (
    <header data-entrance className="flex items-start justify-between gap-3 px-page pb-1 pt-[max(20px,env(safe-area-inset-top))]">
      <div>
        <h1 className="text-[24px] font-semibold leading-7 tracking-[-0.02em]">Today</h1>
        <p className="mt-0.5 text-sm leading-5 text-muted">{today}</p>
      </div>
      <RolePreviewControl role={role} onRoleChange={onRoleChange} demoState={preview} onToggleDemo={onTogglePreview} />
    </header>
  )
}

export default TodayHeader
