import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

function NeedsAttention({ items, onSelect }) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="attention-heading" className="mt-section">
      <h2 id="attention-heading" className="mb-3 text-[11px] font-semibold tracking-[0.06em] text-muted">NEEDS ATTENTION</h2>
      <div className="overflow-hidden rounded-card border border-border bg-surface">
        {items.slice(0, 3).map((item) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            whileTap={{ backgroundColor: 'var(--press-surface)' }}
            className="flex min-h-12 w-full items-center justify-between gap-3 border-b border-divider px-card text-left text-[15px] text-ink last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
          >
            <span><strong className="font-semibold tabular-nums">{item.count}</strong> {item.label}</span>
            <ChevronRight size={16} strokeWidth={1.75} className="shrink-0 text-subtle" aria-hidden="true" />
          </motion.button>
        ))}
      </div>
    </section>
  )
}

export default NeedsAttention
