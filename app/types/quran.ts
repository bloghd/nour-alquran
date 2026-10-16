export interface SurahMeta {
  id: number
  name: string
  transliteration: string
  translation: string
  totalVerses: number
  revelationType: 'meccan' | 'medinan'
  page: number
}

export interface Verse {
  id: number
  verseNumber: number
  verseKey: string
  textUthmani: string
  pageNumber: number
  juzNumber: number
  hizbNumber: number
}

export interface VerseTafsir {
  verseKey: string
  text: string
  resourceName: string
}
