import { Flower2, Heart, Mail, PenTool, Sparkles } from 'lucide-react'
import type { AppPage } from '../types'

interface HeaderProps {
  activePage: AppPage
  onNavigate: (page: AppPage) => void
  stemCount: number
  basketCount: number
}

export function Header({ activePage, onNavigate, stemCount, basketCount }: HeaderProps) {
  const navItems: { id: AppPage; label: string; badge?: number; icon: typeof Flower2 }[] = [
    { id: 'home', label: 'Shop', icon: Sparkles },
    { id: 'library', label: 'Flower Library', badge: basketCount > 0 ? basketCount : undefined, icon: Heart },
    { id: 'studio', label: 'Bouquet Studio', badge: stemCount > 0 ? stemCount : undefined, icon: Flower2 },
    { id: 'message', label: 'Write Note', icon: PenTool },
  ]

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fcf9f2]/95 backdrop-blur-[2px] border-b border-[#d9ccb8]">
      {/* Thin signature sage gingham ribbon along the very top edge */}
      <div className="h-2 w-full bg-sage-plaid-mini border-b border-[#b9c4b0]/70" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="w-9 h-9 rounded-full bg-sage-mist border border-[#b8c4ae] flex items-center justify-center text-[#5d6f52] group-hover:rotate-[-6deg] transition-transform">
            <Flower2 className="w-5 h-5" strokeWidth={1.6} />
          </span>
          <div className="leading-none">
            <span className="block font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#5c4636]">
              Bloom <span className="italic font-normal text-[#a9636c]">&amp;</span> Tell
            </span>
            <span className="hidden sm:block font-hand text-[13px] text-[#82654d] tracking-wide -mt-0.5">
              little botanical gifts, made by hand
            </span>
          </div>
        </button>

        {/* Simple, friendly navigation */}
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (item.id === 'message' && (activePage === 'preview' || activePage === 'share'))
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative px-2 sm:px-3 py-1.5 rounded-full text-sm transition-all whitespace-nowrap cursor-pointer flex items-center gap-1 shrink-0 ${
                  isActive
                    ? 'bg-[#e3e8dc] text-[#45553b] font-semibold border border-[#bac6b0]'
                    : 'text-[#6e5543] hover:bg-[#f2ebdd] border border-transparent'
                }`}
              >
                <span className="font-hand text-[15px] sm:text-[16.5px] leading-none">{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-sans font-bold ${
                      isActive
                        ? 'bg-[#5d6f52] text-[#fcf9f2]'
                        : 'bg-[#d89ca2] text-[#fcf9f2]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}

          {stemCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('preview')}
              className="hidden lg:inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-[#a9636c] hover:bg-[#935159] text-[#fcf9f2] font-hand text-[16px] transition-colors cursor-pointer paper-shadow-sm shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Preview Gift</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
