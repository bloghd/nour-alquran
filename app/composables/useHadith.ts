import { ref } from 'vue'
import { hadithBooksList } from '~/data/hadithBooks'
import { nawawiHadiths } from '~/data/nawawi40'
import type { HadithBook, HadithItem } from '~/types/hadith'

export function useHadith() {
  const books = hadithBooksList

  function getBookMeta(id: string): HadithBook | undefined {
    return books.find(b => b.id === id)
  }

  function getHadithsByBook(bookId: string): HadithItem[] {
    if (bookId === 'nawawi40') {
      return nawawiHadiths
    }
    return []
  }

  function toggleFavorite(hadith: HadithItem): boolean {
    if (typeof window === 'undefined') return false
    const current = getFavorites()
    const index = current.findIndex(h => h.id === hadith.id && h.bookId === hadith.bookId)
    
    if (index >= 0) {
      current.splice(index, 1)
      localStorage.setItem('nour_hadith_favorites', JSON.stringify(current))
      return false
    } else {
      current.push(hadith)
      localStorage.setItem('nour_hadith_favorites', JSON.stringify(current))
      return true
    }
  }

  function isFavorite(hadithId: number, bookId: string): boolean {
    if (typeof window === 'undefined') return false
    const current = getFavorites()
    return current.some(h => h.id === hadithId && h.bookId === bookId)
  }

  function getFavorites(): HadithItem[] {
    if (typeof window === 'undefined') return []
    try {
      const saved = localStorage.getItem('nour_hadith_favorites')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  }

  return {
    books,
    getBookMeta,
    getHadithsByBook,
    toggleFavorite,
    isFavorite,
    getFavorites
  }
}
