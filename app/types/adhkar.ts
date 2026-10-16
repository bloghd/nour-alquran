export interface DhikrItem {
  id: number
  category: 'morning' | 'evening' | 'after_prayer' | 'sleep'
  text: string
  count: number
  currentCount?: number
  reward?: string
  source?: string
}

export type DhikrCategoryKey = 'morning' | 'evening' | 'after_prayer' | 'sleep'
