import { useEffect, useId } from 'react'
import { motion } from 'framer-motion'

let activeSheetLocks = 0
let previousBodyOverflow = ''

function SheetShell({ title, onClose, children, footer, full = false }) {
  const headingId = useId()

  useEffect(() => {
    if (activeSheetLocks === 0) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    activeSheetLocks += 1
    const onEscape = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onEscape)
    return () => {
      activeSheetLocks -= 1
      if (activeSheetLocks === 0) document.body.style.overflow = previousBodyOverflow
      window.removeEventListener('keydown', onEscape)
    }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        onMouseDown={(event) => event.stopPropagation()}
        initial={full ? { y: '100%' } : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={full ? { y: '100%' } : { y: 24, opacity: 0 }}
        transition={full ? { type: 'spring', stiffness: 440, damping: 42 } : { duration: 0.22, ease: 'easeOut' }}
        className={`flex w-full max-w-[430px] flex-col border-x border-border bg-canvas ${full ? 'h-[100dvh]' : 'max-h-[92dvh] rounded-t-[20px] border-t'}`}
      >
        <div className={`flex shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-page ${full ? 'pt-[max(20px,env(safe-area-inset-top))] pb-4' : 'py-4'}`}>
          <h2 id={headingId} className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
          <button type="button" onClick={onClose} className="min-h-12 px-1 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-primary">Cancel</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="shrink-0 border-t border-border bg-surface px-page pb-[calc(12px+env(safe-area-inset-bottom))] pt-3">{footer}</div>}
      </motion.div>
    </motion.div>
  )
}

export default SheetShell
