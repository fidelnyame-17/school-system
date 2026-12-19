function FilterStrip({ options, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="-mx-page flex gap-1 overflow-x-auto border-b border-border px-page [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={`min-h-12 shrink-0 whitespace-nowrap border-b-2 px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary ${value === option.value ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default FilterStrip
