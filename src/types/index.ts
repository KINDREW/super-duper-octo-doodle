export type Court = {
  id: string
  name: string
  label: string
  type: 'indoor' | 'outdoor'
  description: string
  features: string[]
  image: string
  fullSlots: string[]
  slots: string[]
}

export type BookingStep = 'idle' | 'details' | 'payment-method' | 'pay-online' | 'success'
export type PaymentMethod = 'online' | 'onsite'

export type BookingDetails = {
  name: string
  email: string
  phone: string
}

export type BookingState = {
  court: Court | null
  date: Date | null
  slot: string | null
  hours: number
  step: BookingStep
  details: BookingDetails | null
  paymentMethod: PaymentMethod | null
  ref: string | null
}
