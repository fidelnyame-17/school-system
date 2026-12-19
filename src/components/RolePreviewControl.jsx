function RolePreviewControl({ role, onRoleChange, demoState, onToggleDemo }) {
  return (
    <div className="flex shrink-0 flex-col items-end">
      <div role="group" aria-label="Preview role" className="flex h-8 items-center gap-0.5 rounded-lg bg-preview/70 p-0.5">
        {['admin', 'staff'].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={role === option}
            onClick={() => onRoleChange(option)}
            className={`h-7 min-w-12 rounded-md px-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${role === option ? 'bg-surface text-ink shadow-2xs' : 'text-preview-ink hover:text-ink'}`}
          >
            {option === 'admin' ? 'Admin' : 'Staff'}
          </button>
        ))}
      </div>
      {onToggleDemo && (
        <button
          type="button"
          onClick={onToggleDemo}
          aria-label={`Switch to ${demoState === 'recorded' ? 'empty' : 'recorded'} attendance demo`}
          className="min-h-8 px-1 text-[11px] font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-primary"
        >
          Demo: {demoState === 'recorded' ? 'Recorded' : 'Empty'}
        </button>
      )}
    </div>
  )
}

export default RolePreviewControl
