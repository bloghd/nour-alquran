import type { RadioStation } from '~/types/radio'

export const radioStations: RadioStation[] = [
  {
    id: 'cairo-live',
    name: 'إذاعة القرآن الكريم من القاهرة',
    description: 'أثير إذاعة القرآن الكريم من القاهرة - بث حي مباشر على مدار الساعة',
    url: 'https://radio.xecod.com/station/quran-cairo',
    city: 'القاهرة',
    country: 'مصر'
  },
  {
    id: 'saudi-live',
    name: 'إذاعة القرآن الكريم - السعودية',
    description: 'البث الإذاعي الحي المباشر من المملكة العربية السعودية',
    url: 'https://stream.radiojar.com/0tpy1h0kxtzuv',
    city: 'مكة المكرمة / الرياض',
    country: 'السعودية'
  },
  {
    id: 'abdulbasit-mojawwad',
    name: 'تلاوات الشيخ عبد الباسط عبد الصمد',
    description: 'المصحف المجود برواية حفص عن عاصم بصوت قيثارة السماء',
    url: 'https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad',
    city: 'تلاوات خاشعة',
    country: 'مصر'
  },
  {
    id: 'menshawi-murattal',
    name: 'تلاوات الشيخ محمد صديق المنشاوي',
    description: 'المصحف المرتل برواية حفص عن عاصم بصوت ندي خاشع',
    url: 'https://backup.qurango.net/radio/mohammed_siddiq_alminshawi',
    city: 'تلاوات خاشعة',
    country: 'مصر'
  },
  {
    id: 'husary-murattal',
    name: 'تلاوات الشيخ محمود خليل الحصري',
    description: 'المصحف المرتل لشيخ المقارئ المصرية مع تحقيق مخارج الحروف',
    url: 'https://backup.qurango.net/radio/mahmoud_khalil_alhussary',
    city: 'تلاوات متقنة',
    country: 'مصر'
  },
  {
    id: 'mustafa-ismail',
    name: 'تلاوات الشيخ مصطفى إسماعيل',
    description: 'روائع التلاوات الخاشعة للشيخ مصطفى إسماعيل',
    url: 'https://backup.qurango.net/radio/mustafa_ismail',
    city: 'تلاوات خاشعة',
    country: 'مصر'
  }
]
