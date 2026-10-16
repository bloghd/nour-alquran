import { ref } from 'vue'
import { surahsList } from '~/data/surahs'
import type { SurahMeta, Verse, VerseTafsir } from '~/types/quran'

export interface VerseReciter {
  id: string
  name: string
  subfolder: string
}

export const verseReciters: VerseReciter[] = [
  { id: 'minshawi', name: 'الشيخ محمد صديق المنشاوي (مرتل)', subfolder: 'Minshawy_Murattal_128kbps' },
  { id: 'husary', name: 'الشيخ محمود خليل الحصري', subfolder: 'Husary_128kbps' },
  { id: 'afasy', name: 'الشيخ مشاري راشد العفاسي', subfolder: 'Alafasy_128kbps' },
  { id: 'abdulbasit', name: 'الشيخ عبد الباسط عبد الصمد (مرتل)', subfolder: 'Abdul_Basit_Murattal_192kbps' }
]

export function useQuran() {
  const loading = ref(false)
  const error = ref<string | null>(null)

  function getSurahMeta(id: number): SurahMeta | undefined {
    return surahsList.find(s => s.id === id)
  }

  async function fetchSurahVerses(surahId: number): Promise<Verse[]> {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<{ verses: any[] }>(`https://api.quran.com/api/v4/verses/by_chapter/${surahId}?language=ar&words=false&translations=false&fields=text_uthmani,chapter_id,verse_number,page_number,juz_number,hizb_number&per_page=300`)
      
      return res.verses.map(v => ({
        id: v.id,
        verseNumber: v.verse_number,
        verseKey: v.verse_key,
        textUthmani: v.text_uthmani,
        pageNumber: v.page_number,
        juzNumber: v.juz_number,
        hizbNumber: v.hizb_number
      }))
    } catch {
      error.value = 'تعذر تحميل الآيات الكريمة، يرجى التحقق من الاتصال وإعادة المحاولة.'
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchVerseTafsir(verseKey: string): Promise<VerseTafsir | null> {
    try {
      const res = await $fetch<{ tafsir: any }>(`https://api.quran.com/api/v4/tafsirs/16/by_ayah/${verseKey}`)
      return {
        verseKey,
        text: res.tafsir.text,
        resourceName: 'التفسير الميسر'
      }
    } catch {
      return null
    }
  }

  // ترجمة معاني الآية بالإنجليزية (Saheeh International)
  async function fetchVerseTranslation(verseKey: string): Promise<string | null> {
    try {
      const res = await $fetch<{ translations: any[] }>(`https://api.quran.com/api/v4/verses/by_key/${verseKey}?translations=131&fields=text_uthmani`)
      if (res.translations && res.translations.length > 0) {
        // تنظيف وسوم الـ HTML إن وُجدت
        return res.translations[0].text.replace(/<[^>]*>?/gm, '')
      }
      return null
    } catch {
      return null
    }
  }

  function getVerseAudioUrl(surahNum: number, verseNum: number, subfolder: string): string {
    const s = surahNum.toString().padStart(3, '0')
    const v = verseNum.toString().padStart(3, '0')
    return `https://everyayah.com/data/${subfolder}/${s}${v}.mp3`
  }

  function saveLastRead(surahId: number, verseNumber: number) {
    if (typeof window !== 'undefined') {
      const meta = getSurahMeta(surahId)
      if (meta) {
        localStorage.setItem('nour_quran_last_read', JSON.stringify({
          surahId,
          surahName: meta.name,
          verseNumber,
          timestamp: Date.now()
        }))
      }
    }
  }

  function getLastRead(): { surahId: number; surahName: string; verseNumber: number } | null {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nour_quran_last_read')
      if (saved) {
        try {
          return JSON.parse(saved)
        } catch {
          return null
        }
      }
    }
    return null
  }

  return {
    surahs: surahsList,
    reciters: verseReciters,
    loading,
    error,
    getSurahMeta,
    fetchSurahVerses,
    fetchVerseTafsir,
    fetchVerseTranslation,
    getVerseAudioUrl,
    saveLastRead,
    getLastRead
  }
}
