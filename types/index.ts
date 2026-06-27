export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  user_id: string
  type: TransactionType
  amount: number
  category: string
  memo: string
  date: string
  created_at: string
  updated_at: string
}

export type TransactionFormData = {
  type: TransactionType
  amount: number
  category: string
  memo: string
  date: string
}

export const INCOME_CATEGORIES = ['급여', '부수입', '투자수익', '이자', '용돈', '기타']
export const EXPENSE_CATEGORIES = [
  '식비', '교통비', '주거/통신', '쇼핑', '문화/여가',
  '의료/건강', '교육', '경조사', '기타',
]
