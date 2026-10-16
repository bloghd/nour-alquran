import type { Config } from 'tailwindcss'

export default <Config>{
  darkMode: 'class',
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './content/**/*.{md,yml,json,xml}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F7F4',
          100: '#DCEEE6',
          200: '#BCDECFC',
          300: '#94C7B2',
          400: '#64A990',
          500: '#3D8C71',
          600: '#2A7057',
          700: '#1A5743',
          800: '#114434',
          900: '#0A3326',
          950: '#051D16', // الأخضر الزمردي الداكن الأساسي
        },
        gold: {
          50: '#FDFBF7',
          100: '#F9F5EB',
          200: '#F0E7D2',
          300: '#E4D5B2',
          400: '#D5BE8A',
          500: '#C5A869', // الذهبي الهادئ المعتمد
          600: '#AE8F4F',
          700: '#8E713A',
          800: '#735B30',
          900: '#5F4B2A',
        },
        sand: {
          50: '#FAF8F5',  // خلفية عاجية هادئة نهارية
          100: '#F5F1E9',
          200: '#EBE3D5',
          300: '#DDD1BD',
          800: '#222725',
          900: '#151918',  // خلفية ليلية داكنة مريحة للعين
          950: '#0C0F0E',
        }
      },
      fontFamily: {
        sans: ['Tajawal', 'system-ui', '-apple-system', 'sans-serif'],
        quran: ['"Amiri Quran"', '"Traditional Arabic"', 'serif'],
      }
    }
  }
}
