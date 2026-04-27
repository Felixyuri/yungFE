import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-55',
  {
    variants: {
      variant: {
        primary:
          'border-signal-violet/40 bg-[linear-gradient(135deg,rgba(139,125,255,0.92),rgba(83,194,255,0.82))] text-white shadow-[0_16px_50px_rgba(83,194,255,0.18)] hover:brightness-110',
        secondary:
          'border-white/12 bg-white/[0.05] text-slate-100 hover:border-white/20 hover:bg-white/[0.09]',
        ghost: 'border-transparent bg-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white',
      },
      size: {
        default: 'h-11',
        sm: 'h-9 px-3 text-xs',
        lg: 'h-12 px-5',
        icon: 'h-11 w-11 px-0',
      },
    },
    defaultVariants: {
      variant: 'secondary',
      size: 'default',
    },
  },
)
