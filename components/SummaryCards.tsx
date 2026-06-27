import { Transaction } from '@/types'

interface SummaryCardsProps {
  transactions: Transaction[]
}

function formatKRW(amount: number) {
  return new Intl.NumberFormat('ko-KR').format(amount) + '원'
}

export default function SummaryCards({ transactions }: SummaryCardsProps) {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  const cards = [
    { label: '총 수입', value: formatKRW(totalIncome), color: 'text-emerald-600' },
    { label: '총 지출', value: formatKRW(totalExpense), color: 'text-red-500' },
    {
      label: '잔액',
      value: formatKRW(Math.abs(balance)),
      prefix: balance < 0 ? '-' : '',
      color: balance >= 0 ? 'text-indigo-600' : 'text-red-500',
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {cards.map(card => (
        <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-400 mb-1">{card.label}</p>
          <p className={`text-base font-bold ${card.color} truncate`}>
            {card.prefix}{card.value}
          </p>
        </div>
      ))}
    </div>
  )
}
