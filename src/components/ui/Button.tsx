import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'ghost' | 'outline'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-ink font-bold hover:opacity-90',
  ghost: 'bg-transparent border border-white/20 text-white/60 hover:text-white hover:border-white/40',
  outline: 'bg-transparent border border-white/15 text-white hover:border-white/35',
}

const sizes = {
  sm: 'text-xs px-3 py-2',
  md: 'text-sm px-5 py-3',
  lg: 'text-sm px-7 py-3.5',
}

export function Button({ variant = 'primary', size = 'md', fullWidth, className, children, disabled, ...props }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled}
      className={cn(
        'rounded-full font-semibold tracking-tight transition-opacity duration-150 cursor-pointer',
        'disabled:opacity-30 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
