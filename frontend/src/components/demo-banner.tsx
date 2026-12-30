import { Link, useNavigate } from 'react-router-dom'
import { Sparkles, RotateCcw, X, ArrowRight } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { useDemoData } from '@/lib/demo-data-context'
import { useToast } from '@/components/ui/toast'

export function DemoBanner() {
  const { isDemo, exitDemo } = useAuth()
  const { resetDemo } = useDemoData()
  const { toast } = useToast()
  const navigate = useNavigate()

  if (!isDemo) return null

  const handleReset = () => {
    resetDemo()
    toast('success', 'Demo data reset to defaults')
  }

  const handleExit = () => {
    exitDemo()
    navigate('/')
  }

  return (
    <div className="sticky top-[57px] z-30 w-full border-b border-primary/20 bg-primary/10 backdrop-blur-md lg:top-0">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-5 md:px-10">
        <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
            <Sparkles className="size-3" />
          </span>
          <p className="truncate font-medium text-foreground">
            <span className="hidden sm:inline">You&apos;re exploring the </span>
            <span className="font-semibold text-primary">Interactive Demo</span>
            <span className="hidden md:inline text-muted-foreground"> — sample data, changes stay local</span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleReset}
            title="Reset demo data"
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-border/80 bg-card/70 px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground sm:px-2.5 sm:text-xs"
          >
            <RotateCcw className="size-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <Link
            to="/auth?mode=signup"
            onClick={() => exitDemo()}
            className="inline-flex h-7 items-center gap-1 rounded-lg bg-primary px-2.5 text-[11px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-3 sm:text-xs"
          >
            <span>Sign up</span>
            <ArrowRight className="size-3" />
          </Link>

          <button
            type="button"
            onClick={handleExit}
            aria-label="Exit demo mode"
            title="Exit demo"
            className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card/80 hover:text-foreground"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
