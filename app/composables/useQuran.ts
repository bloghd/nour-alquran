import { ref } from 'vue'
import { surahsList } from '~/data/surahs'
import type { SurahMeta, Verse, VerseTafsir } from '~/types/quran'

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
      // الاعتماد على واجهة Quran.com API v4 الرسمية بالرسم العثماني المعتمد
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
    } catch (e: any) {
      error.value = 'تعذر تحميل الآيات الكريمة في هذه اللحظة، يرجى التحقق من الاتصال وإعادة المحاولة.'
      return []
    } finally {
      loading.value = false
    }
  }

  async function fetchVerseTafsir(verseKey: string): Promise<VerseTafsir | null> {
    try {
      // استعلام تفسير الميسر المعتمد رسمياً (resource_id = 16)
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
    loading,
    error,
    getSurahMeta,
    fetchSurahVerses,
    fetchVerseTafsir,
    saveLastRead,
    getLastRead
  }
}
