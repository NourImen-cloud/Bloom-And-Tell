import { WAX_SEALS } from '../data/cards'
import type { WaxSealColorId } from '../types'

interface WaxSealProps {
  color: WaxSealColorId
  size?: 'sm' | 'md' | 'lg'
  label?: string
  className?: string
  onClick?: () => void
}

export function WaxSeal({ color, size = 'md', label, className = '', onClick }: WaxSealProps) {
  const seal = WAX_SEALS.find((s) => s.id === color) ?? WAX_SEALS[0]
  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 text-sm'
      : size === 'lg'
        ? 'w-20 h-20 text-2xl'
        : 'w-14 h-14 text-lg'

  const Tag = onClick ? 'button' : 'div'

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      style={{
        background: `radial-gradient(circle at 34% 30%, color-mix(in srgb, ${seal.bg} 82%, white 18%), ${seal.bg} 55%, ${seal.border} 100%)`,
        color: seal.iconColor,
      }}
      className={`wax-seal inline-flex items-center justify-center select-none ${sizeClass} ${
        onClick ? 'cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95' : ''
      } ${className}`}
      aria-label={label ?? `${seal.label} wax seal`}
    >
      {/* Delicate embossed botanical sprig */}
      <svg
        viewBox="0 0 36 36"
        className={size === 'sm' ? 'w-4 h-4 opacity-90' : size === 'lg' ? 'w-9 h-9 opacity-90' : 'w-6 h-6 opacity-90'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 29 C18 22 18 14 18 8" />
        <path d="M18 10 C15 7.5 13 8.5 14 11 C15 13 18 13.5 18 13.5" />
        <path d="M18 10 C21 7.5 23 8.5 22 11 C21 13 18 13.5 18 13.5" />
        <path d="M18 17 C13.5 15 11.5 17 12.5 19.5 C13.5 21.5 18 21.5 18 21.5" />
        <path d="M18 17 C22.5 15 24.5 17 23.5 19.5 C22.5 21.5 18 21.5 18 21.5" />
        <circle cx="18" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    </Tag>
  )
}
