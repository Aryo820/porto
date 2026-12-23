export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'md' | 'sm' | 'lg' | 'modal'

const buttonBase =
  'inline-flex items-center justify-center gap-sm rounded border font-body whitespace-nowrap [transition:translate_0.2s_cubic-bezier(0.2,0,0,1),background-color_0.2s_cubic-bezier(0.2,0,0,1),border-color_0.2s_cubic-bezier(0.2,0,0,1),color_0.2s_cubic-bezier(0.2,0,0,1)] hover:-translate-y-px active:translate-y-0 [&_svg]:shrink-0'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-on-primary hover:bg-primary-soft',
  secondary:
    'border-border bg-surface text-text hover:border-primary hover:text-primary',
  ghost:
    'border-border bg-surface-raised text-text hover:border-primary hover:text-primary',
}

const buttonSizes: Record<ButtonSize, string> = {
  md: 'min-h-11 px-lg py-3 text-label-lg',
  sm: 'min-h-10 px-md py-2 text-label-md',
  lg: 'min-h-12 px-lg py-3 text-label-lg',
  modal: 'min-h-11 px-lg py-3 text-label-lg',
}

export function buttonClass(
  options: {
    variant?: ButtonVariant
    size?: ButtonSize
  } = {},
): string {
  const { variant = 'primary', size = 'md' } = options
  return `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]}`
}

export const container = 'mx-auto w-full max-w-[1200px] px-5 sm:px-lg'

export const section = 'relative py-2xl'

export const tagClass =
  'inline-flex max-w-full items-center rounded-sm border border-border bg-surface px-sm py-xs font-title text-pixel-label text-muted'

export const pixelLabel = 'font-title text-pixel-label text-primary'

export const fieldClass =
  'w-full rounded-sm border border-muted/60 bg-bg px-md py-3 font-body text-body-md text-text placeholder:text-muted/70 focus:border-primary focus:ring-1 focus:ring-primary focus-visible:outline-none'
