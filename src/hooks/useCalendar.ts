import { useMemo, useState } from 'react'
import { addMonths, subMonths, startOfMonth, getDay, getDaysInMonth, isBefore, startOfDay, isToday } from 'date-fns'

const SLOT_DOT_DAYS = [3, 5, 7, 9, 12, 14, 16, 17, 19, 21, 22, 24, 26, 28]

export function useCalendar(selectedDate: Date | null, onSelect: (d: Date) => void) {
  const [viewDate, setViewDate] = useState(new Date())
  const today = startOfDay(new Date())

  const cells = useMemo(() => {
    const first = startOfMonth(viewDate)
    const offset = getDay(first)
    const days = getDaysInMonth(viewDate)
    return Array.from({ length: offset + days }, (_, i) => {
      if (i < offset) return null
      const day = i - offset + 1
      const date = new Date(viewDate.getFullYear(), viewDate.getMonth(), day)
      return {
        day,
        date,
        isPast: isBefore(date, today),
        isToday: isToday(date),
        isSelected: selectedDate?.toDateString() === date.toDateString(),
        hasDots: SLOT_DOT_DAYS.includes(day) && !isBefore(date, today),
      }
    })
  }, [viewDate, selectedDate, today])

  return {
    viewDate,
    cells,
    prev: () => setViewDate((d) => subMonths(d, 1)),
    next: () => setViewDate((d) => addMonths(d, 1)),
    select: (date: Date) => { if (!isBefore(startOfDay(date), today)) onSelect(date) },
  }
}
