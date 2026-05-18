import { format } from 'date-fns'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { useCalendar } from '../../hooks/useCalendar'
import { cn } from '../../lib/utils'

interface Props {
  selected: Date | null
  onSelect: (d: Date) => void
}

const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export function BookingCalendar({ selected, onSelect }: Props) {
  const { viewDate, cells, prev, next, select } = useCalendar(selected, onSelect)

  return (
    <div className="px-5 pt-4 pb-2">
      <div className="flex items-center justify-between mb-3">
        <button onClick={prev} className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer">
          <CaretLeft size={13} weight="bold" />
        </button>
        <span className="text-[13px] font-bold">{format(viewDate, 'MMMM yyyy')}</span>
        <button onClick={next} className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer">
          <CaretRight size={13} weight="bold" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {DOW.map((d) => (
          <div key={d} className="text-[10px] text-white/30 uppercase tracking-widest py-1">{d}</div>
        ))}
        {cells.map((cell, i) =>
          cell === null ? (
            <div key={`e-${i}`} />
          ) : (
            <button
              key={cell.day}
              onClick={() => select(cell.date)}
              disabled={cell.isPast}
              className={cn(
                'relative text-[12px] py-1.5 rounded-lg transition-colors duration-100 bg-transparent cursor-pointer border-none',
                cell.isPast && 'opacity-20 cursor-not-allowed',
                cell.isSelected ? 'bg-lime text-ink font-black' :
                cell.isToday ? 'text-white font-bold' : 'text-white/50 hover:bg-white/7 hover:text-white',
              )}
            >
              {cell.day}
              {cell.hasDots && !cell.isSelected && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-lime opacity-60" />
              )}
              {cell.isSelected && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-ink" />
              )}
            </button>
          )
        )}
      </div>
    </div>
  )
}
