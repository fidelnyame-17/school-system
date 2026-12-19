import ScreenHeader from './ScreenHeader.jsx'
import FilterStrip from './FilterStrip.jsx'
import { formatMoney } from '../utils/format.js'

const statusColor = { Overdue: 'text-danger', Due: 'text-muted', Paid: 'text-success' }

function FeesView({ invoices, filter, onFilterChange, onSelectInvoice, role, onRoleChange }) {
  const collected = invoices.filter((invoice) => invoice.status === 'Paid').reduce((total, invoice) => total + invoice.amount, 0)
  const outstanding = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((total, invoice) => total + invoice.amount, 0)
  const visible = invoices.filter((invoice) => filter === 'All' || invoice.status === filter)
  const options = ['All', 'Overdue', 'Due', 'Paid'].map((value) => ({ value, label: value }))

  return (
    <>
      <ScreenHeader title="Fees" role={role} onRoleChange={onRoleChange} />
      <main className="px-page pb-[calc(112px+env(safe-area-inset-bottom))] pt-5">
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-y border-border py-3 text-[13px] tabular-nums text-muted">
          <span>Collected: <strong className="font-semibold text-ink">{formatMoney(collected)}</strong></span>
          <span>Outstanding: <strong className="font-semibold text-ink">{formatMoney(outstanding)}</strong></span>
        </div>
        <div className="mt-4"><FilterStrip options={options} value={filter} onChange={onFilterChange} label="Invoice filter" /></div>
        <div className="pt-5">
          {visible.length ? <div className="overflow-hidden rounded-card border border-border bg-surface">
            {visible.map((invoice) => (
              <button key={invoice.id} type="button" disabled={invoice.status === 'Paid'} onClick={() => onSelectInvoice(invoice.id)} className="flex min-h-[60px] w-full items-center justify-between gap-3 border-b border-divider px-card py-2 text-left last:border-b-0 enabled:cursor-pointer focus-visible:outline-2 focus-visible:outline-primary">
                <span className="min-w-0"><span className="block text-[15px] font-medium text-ink">{invoice.childName}</span><span className="block text-[13px] text-muted">{invoice.classroom} · Due {invoice.dueDate}</span></span>
                <span className="shrink-0 text-right"><span className="block text-[15px] font-semibold tabular-nums text-ink">{formatMoney(invoice.amount)}</span><span className={`block text-[13px] ${statusColor[invoice.status]}`}>{invoice.status}</span></span>
              </button>
            ))}
          </div> : <p className="py-8 text-center text-sm text-muted">No invoices in this filter.</p>}
        </div>
      </main>
    </>
  )
}

export default FeesView
