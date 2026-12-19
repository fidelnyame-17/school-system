import { motion } from 'framer-motion'
import { CalendarDays, UsersRound, CreditCard, Menu } from 'lucide-react'

const icons = { today: CalendarDays, children: UsersRound, fees: CreditCard, more: Menu }

function BottomNav({ tabs, activeTab, onTabChange, role }) {
  const visibleTabs = role === 'staff' ? tabs.filter((tab) => tab.id !== 'fees') : tabs
  return (
    <nav aria-label="Main navigation" className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 rounded-t-[20px] border-t border-border bg-surface px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2">
      <div className={`grid gap-1 ${role === 'staff' ? 'grid-cols-3' : 'grid-cols-4'}`}>
        {visibleTabs.map((tab) => {
          const Icon = icons[tab.id]
          const active = tab.id === activeTab
          return (
            <motion.button
              key={tab.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onTabChange(tab.id)}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className={`relative flex min-h-14 min-w-12 flex-col items-center justify-center gap-0.5 rounded-[12px] text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? 'text-primary' : 'text-muted'}`}
            >
              {active && <motion.span layoutId="activeTabPill" className="absolute inset-0 rounded-[12px] bg-primary-soft" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
              <Icon className="relative" size={24} strokeWidth={1.75} aria-hidden="true" />
              <span className="relative">{tab.label}</span>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}

export default BottomNav
