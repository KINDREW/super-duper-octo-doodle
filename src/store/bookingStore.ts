import { create } from 'zustand'
import type { BookingDetails, BookingState, BookingStep, Court, PaymentMethod } from '../types'
import { COURTS, generateRef } from '../lib/courts'

interface BookingStore extends BookingState {
  setCourt: (court: Court) => void
  setDate: (date: Date) => void
  setSlot: (slot: string) => void
  setHours: (hours: number) => void
  setStep: (step: BookingStep) => void
  setDetails: (details: BookingDetails) => void
  setPaymentMethod: (method: PaymentMethod) => void
  confirmPayment: () => void
  reset: () => void
}

const initialState: BookingState = {
  court: COURTS[0],
  date: null,
  slot: null,
  hours: 1,
  step: 'idle',
  details: null,
  paymentMethod: null,
  ref: null,
}

export const useBookingStore = create<BookingStore>((set) => ({
  ...initialState,
  setCourt: (court) => set({ court, slot: null }),
  setDate: (date) => set({ date, slot: null }),
  setSlot: (slot) => set({ slot }),
  setHours: (hours) => set({ hours }),
  setStep: (step) => set({ step }),
  setDetails: (details) => set({ details }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  confirmPayment: () => set({ step: 'success', ref: generateRef() }),
  reset: () => set({ ...initialState, court: COURTS[0] }),
}))
