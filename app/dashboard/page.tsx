'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Transaction, TransactionFormData } from '@/types'
import SummaryCards from '@/components/SummaryCards'
import TransactionForm from '@/components/TransactionForm'
import TransactionList from '@/components/TransactionList'

export const dynamic = 'force-dynamic'

export default function DashboardPage() {
  const supabaseRef = useRef(createClient())
  const supabase = supabaseRef.current
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<Transaction | null>(null)

  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)

  const fetchTransactions = useCallback(async () => {
    setLoading(true)
    const start = `${year}-${String(month).padStart(2, '0')}-01`
    const lastDay = new Date(year, month, 0).getDate()
    const end = `${year}-${String(month).padStart(2, '0')}-${lastDay}`

    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .gte('date', start)
      .lte('date', end)
      .order('date', { ascending: false })
      .order('created_at', { ascending: false })

    if (!error && data) setTransactions(data as Transaction[])
    setLoading(false)
  }, [year, month])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  async function handleAdd(data: TransactionFormData) {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from('transactions').insert({ ...data, user_id: user.id })
    setShowForm(false)
    fetchTransactions()
  }

  async function handleEdit(data: TransactionFormData) {
    if (!editTarget) return
    await supabase.from('transactions').update(data).eq('id', editTarget.id)
    setEditTarget(null)
    setShowForm(false)
    fetchTransactions()
  }

  async function handleDelete(id: string) {
    if (!confirm('이 내역을 삭제할까요?')) return
    await supabase.from('transactions').delete().eq('id', id)
    fetchTransactions()
  }

  function openEditForm(t: Transaction) {
    setEditTarget(t)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditTarget(null)
  }

  function changeMonth(delta: number) {
    const d = new Date(year, month - 1 + delta, 1)
    setYear(d.getFullYear())
    setMonth(d.getMonth() + 1)
  }

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        {/* 월 네비게이션 */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => changeMonth(-1)}
            className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-lg transition-colors text-xl"
          >
            ‹
          </button>
          <span className="font-semibold text-gray-800">
            {year}년 {month}월
          </span>
          <button
            onClick={() => changeMonth(1)}
            className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 rounded-lg transition-colors text-xl"
          >
            ›
          </button>
        </div>

        {/* 요약 카드 */}
        <SummaryCards transactions={transactions} />

        {/* 추가 버튼 */}
        <button
          onClick={() => { setEditTarget(null); setShowForm(true) }}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl text-sm transition-colors"
        >
          + 내역 추가
        </button>

        {/* 내역 리스트 */}
        {loading ? (
          <div className="text-center py-16 text-gray-400 text-sm">불러오는 중...</div>
        ) : (
          <TransactionList
            transactions={transactions}
            onEdit={openEditForm}
            onDelete={handleDelete}
          />
        )}
      </div>

      {showForm && (
        <TransactionForm
          initial={editTarget ?? undefined}
          onSubmit={editTarget ? handleEdit : handleAdd}
          onCancel={closeForm}
        />
      )}
    </>
  )
}
