import SheetShell from './SheetShell.jsx'
import { formatMoney } from '../utils/format.js'

function InvoiceActionSheet({ invoice, onClose, onRecordPayment }) {
  return (
    <SheetShell title="Invoice" onClose={onClose} footer={<button type="button" onClick={() => onRecordPayment(invoice.id)} className="h-12 w-full rounded-[16px] bg-primary text-[15px] font-medium text-on-primary">Record payment</button>}>
      <div className="p-page">
        <div className="rounded-card border border-border bg-surface p-card">
          <div className="text-[18px] font-semibold text-ink">{invoice.childName}</div>
          <div className="mt-1 text-[13px] text-muted">{invoice.classroom} · {invoice.termLabel}</div>
          <dl className="mt-5 space-y-3 border-t border-divider pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Amount</dt><dd className="font-semibold tabular-nums text-ink">{formatMoney(invoice.amount)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Due date</dt><dd className="text-ink">{invoice.dueDate}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Status</dt><dd className={invoice.status === 'Overdue' ? 'text-danger' : 'text-muted'}>{invoice.status}</dd></div>
          </dl>
        </div>
      </div>
    </SheetShell>
  )
}

export default InvoiceActionSheet
