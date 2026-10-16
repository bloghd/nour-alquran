export interface HadithBook {
  id: string
  title: string
  author: string
  totalHadiths: number
  description: string
  isAvailableLocally: boolean
}

export interface HadithItem {
  id: number
  number: number
  bookId: string
  chapter: string
  narrator: string
  text: string
  takhrij: string
  grade: string
}
