import RolePreviewControl from './RolePreviewControl.jsx'

function ScreenHeader({ title, subtitle, role, onRoleChange }) {
  return (
    <header className="px-page pt-[max(20px,env(safe-area-inset-top))]">
      <div className="flex min-h-12 items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-semibold leading-7 tracking-[-0.02em] text-ink">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm leading-5 text-muted">{subtitle}</p>}
        </div>
        <RolePreviewControl role={role} onRoleChange={onRoleChange} />
      </div>
    </header>
  )
}

export default ScreenHeader
