export type ButtonVariant = 'primary' | 'ghost' | 'lime' | 'outline-light'
export type ButtonSize = 'md' | 'sm' | 'lg' | 'modal'

const buttonBase =
  'inline-flex items-center justify-center border-[1.5px] border-solid rounded-pill font-body font-bold leading-[1.1] whitespace-nowrap cursor-pointer [transition:translate_0.2s_var(--ease-snap),background-color_0.2s_ease,border-color_0.2s_ease,color_0.2s_ease,box-shadow_0.2s_ease] hover:-translate-y-0.5 active:translate-y-0 [&_svg]:shrink-0 [&_svg]:[transition:translate_0.2s_var(--ease-snap)]'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-cobalt text-white hover:bg-cobalt-deep',
  ghost:
    'border-line-strong bg-white/[0.72] text-ink hover:border-ink hover:bg-surface',
  lime: 'border-transparent bg-lime text-ink hover:bg-[#e4f985]',
  'outline-light':
    'border-white/[0.46] bg-white/[0.06] text-white hover:border-white hover:bg-white/[0.14]',
}

const buttonSizes: Record<ButtonSize, string> = {
  md: 'min-h-12 gap-[9px] px-[22px] text-[0.9375rem] max-[600px]:px-[19px]',
  sm: 'min-h-11 gap-[7px] px-4 text-[0.875rem] max-[600px]:px-[13px]',
  lg: 'min-h-[50px] gap-[9px] px-6 text-[0.9375rem] max-[600px]:px-[18px]',
  modal: 'min-h-[46px] gap-[9px] px-[18px] text-[0.875rem]',
}

export function buttonClass(options: {
  variant?: ButtonVariant
  size?: ButtonSize
} = {}): string {
  const { variant = 'primary', size = 'md' } = options
  return `${buttonBase} ${buttonVariants[variant]} ${buttonSizes[size]}`
}

export type IconTone = 'cobalt' | 'lime' | 'ink'

const iconTileBase =
  'inline-flex items-center justify-center rounded-sm shrink-0'

export const iconTileSizes = {
  md: 'size-11',
  contact: 'size-11 max-[600px]:size-10',
  skill: 'size-[46px] max-[600px]:size-[42px]',
} as const

const iconTileTones: Record<IconTone, string> = {
  cobalt: 'bg-cobalt-soft text-cobalt',
  lime: 'bg-lime text-ink',
  ink: 'bg-ink text-lime',
}

export function iconTileClass(
  tone: IconTone,
  size: keyof typeof iconTileSizes = 'md',
): string {
  return `${iconTileBase} ${iconTileSizes[size]} ${iconTileTones[tone]}`
}

export const container =
  'mx-auto w-full max-w-[calc(1200px_+_2_*_var(--spacing-gutter))] px-gutter'

export const section = 'relative py-section max-[600px]:py-[72px]'

export const tagClass =
  'inline-flex items-center min-h-7 px-[11px] py-1 border border-[rgba(14,31,26,0.09)] rounded-pill bg-[#eef1ea] text-ink-soft font-body text-[0.75rem] font-semibold leading-[1.2] whitespace-nowrap'

export const sectionHead =
  'grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-end gap-x-16 gap-y-6 mb-[clamp(36px,5vw,56px)] max-[900px]:grid-cols-1 max-[900px]:items-start max-[900px]:gap-[18px]'

export const sectionHeadTitle = 'text-h2 leading-[1.04] tracking-[-0.035em]'

const sectionHeadLeadBase =
  'max-w-[47ch] justify-self-end text-[1.0625rem] leading-[1.72] max-[900px]:justify-self-start max-[900px]:max-w-[56ch] max-[900px]:text-[1rem]'

export const sectionHeadLead = `${sectionHeadLeadBase} text-ink-soft`

export const sectionHeadLeadDark = `${sectionHeadLeadBase} text-on-dark-soft`

const sectionKickerBase =
  'inline-block font-mono text-[0.7rem] font-semibold leading-[1.4] tracking-[0.08em] uppercase'

export const sectionKicker = `${sectionKickerBase} text-cobalt`

export const sectionKickerDark = `${sectionKickerBase} text-lime`
