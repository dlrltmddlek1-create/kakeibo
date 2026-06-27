import { Transaction } from '@/types'

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (t: Transaction) => void
  onDelete: (id: string) => Promise<void>
}

function formatKRW(amount: number) {
  return new Intl.NumberFormat('ko-KR').format(amount)
}

function formatDate(dateStr: string) {
  const [, m, d] = dateStr.split('-')
  return `${parseInt(m)}/${parseInt(d)}`
}

export default function TransactionList({ transactions, onEdit, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3">📒</p>
        <p className="text-sm">내역이 없습니다. 추가해보세요!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {transactions.map(t => (
        <div
          key={t.id}
          className="bg-white rounded-xl border border-gray-200 px-4 py-3 flex items-center gap-3"
        >
          <span className="text-xs text-gray-400 w-10 shrink-0 text-center font-medium">
            {formatDate(t.date)}
          </span>

          <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 font-medium ${
            t.type === 'income'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-red-50 text-red-600'
          }`}>
            {t.category}
          </span>

          <span className="text-sm text-gray-600 flex-1 truncate min-w-0">
            {t.memo || <span className="text-gray-300">-</span>}
          </span>

          <span className={`text-sm font-semibold shrink-0 ${
            t.type === 'income' ? 'text-emerald-600' : 'text-red-500'
          }`}>
            {t.type === 'income' ? '+' : '-'}{formatKRW(t.amount)}원
          </span>

          <div className="flex gap-1 shrink-0">
            <button
              onClick={() => onEdit(t)}
              className="text-xs text-gray-400 hover:text-indigo-600 px-1.5 py-1 rounded hover:bg-indigo-50 transition-colors"
            >
              수정
            </button>
            <button
              onClick={() => onDelete(t.id)}
              className="text-xs text-gray-400 hover:text-red-500 px-1.5 py-1 rounded hover:bg-red-50 transition-colors"
            >
              삭제
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
