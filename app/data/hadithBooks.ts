import type { HadithBook } from '~/types/hadith'

export const hadithBooksList: HadithBook[] = [
  {
    id: 'nawawi40',
    title: 'الأربعون النووية',
    author: 'الإمام يحيى بن شرف النووي',
    totalHadiths: 42,
    description: 'الأحاديث الجامعة لقواعد الدين وأصول الشريعة الإسلامية، محققة ومخرجة من أصح الأسانيد.',
    isAvailableLocally: true
  },
  {
    id: 'riyad-us-saliheen',
    title: 'رياض الصالحين',
    author: 'الإمام يحيى بن شرف النووي',
    totalHadiths: 1896,
    description: 'أحاديث نبوية في الترغيب والترهيب، والآداب، والزهد، ومكارم الأخلاق مسندة إلى الصحاح.',
    isAvailableLocally: false
  },
  {
    id: 'sahih-bukhari',
    title: 'صحيح البخاري',
    author: 'الإمام محمد بن إسماعيل البخاري',
    totalHadiths: 7563,
    description: 'الجامع المسند الصحيح المختصر من أمور رسول الله صلى الله عليه وسلم وسننه وأيامه.',
    isAvailableLocally: false
  },
  {
    id: 'sahih-muslim',
    title: 'صحيح مسلم',
    author: 'الإمام مسلم بن الحجاج النيسابوري',
    totalHadiths: 3033,
    description: 'المسند الصحيح المختصر بنقل العدل عن العدل إلى رسول الله صلى الله عليه وسلم.',
    isAvailableLocally: false
  }
]
