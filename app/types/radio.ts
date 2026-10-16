export interface RadioStation {
  id: string
  name: string
  description: string
  url: string
  city?: string
  country?: string
}

export type PlayerState = 'idle' | 'loading' | 'playing' | 'paused' | 'error'
