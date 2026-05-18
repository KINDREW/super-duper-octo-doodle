import type { Court } from '../types'

export const COURTS: Court[] = [
  {
    id: 'court-1',
    name: 'Court 1',
    label: 'The Arena',
    type: 'indoor',
    description: 'Flagship enclosed court with climate control, broadcast-grade LED lighting and spectator seating for 30 guests.',
    features: ['Climate controlled', 'LED lighting', 'Spectator seating', '4-wall glass'],
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
    slots: ['06:00', '07:30', '09:00', '10:30', '14:00', '15:30', '17:00', '18:30', '20:00'],
    fullSlots: ['07:30', '15:30'],
  },
  {
    id: 'court-2',
    name: 'Court 2',
    label: 'The Club',
    type: 'indoor',
    description: 'Versatile indoor court perfect for casual play and training. Full glass walls with excellent natural light.',
    features: ['Full glass walls', 'Training wall', 'Pro turf'],
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80',
    slots: ['07:00', '08:30', '11:00', '13:00', '16:00', '17:30', '19:00'],
    fullSlots: ['08:30', '13:00'],
  },
  {
    id: 'court-3',
    name: 'Court 3',
    label: 'The Open',
    type: 'outdoor',
    description: 'Open-air padel under the Accra sky. Shaded surround with evening floodlights. Best when the breeze is blowing.',
    features: ['Floodlit', 'Shaded walkway', 'Open air'],
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
    slots: ['06:30', '08:00', '10:00', '12:30', '16:30', '18:00', '19:30', '21:00'],
    fullSlots: ['08:00', '18:00'],
  },
  {
    id: 'court-4',
    name: 'Court 4',
    label: 'The View',
    type: 'outdoor',
    description: 'Elevated outdoor court with panoramic Accra skyline views. Most photographed spot on site — book early.',
    features: ['Panoramic view', 'Floodlit', 'Premium turf'],
    image: 'https://images.unsplash.com/photo-1599474924187-334a4ae5bd3b?w=800&q=80',
    slots: ['07:30', '09:30', '11:30', '14:30', '17:00', '18:30', '20:30'],
    fullSlots: ['09:30', '17:00'],
  },
]

export const RATE_PER_HOUR = 180

export function calcPrice(hours: number): number {
  return Math.round(RATE_PER_HOUR * hours)
}

export function formatHours(h: number): string {
  if (h === 1) return '1 hr'
  if (Number.isInteger(h)) return `${h} hrs`
  return `${h} hrs`
}

export function generateRef(): string {
  return 'SP-' + Math.random().toString(36).substring(2, 10).toUpperCase()
}
