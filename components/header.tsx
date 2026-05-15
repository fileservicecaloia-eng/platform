import Link from 'next/link'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">E</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            ECU Mappe
          </span>
        </Link>
        
        <nav className="hidden items-center gap-8 md:flex">
          <Link 
            href="#servizi" 
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Servizi
          </Link>
          <Link 
            href="#prezzi" 
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Prezzi
          </Link>
          <Link 
            href="#contatti" 
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contatti
          </Link>
        </nav>

        <Link
          href="#contatti"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Richiedi Accesso B2B
        </Link>
      </div>
    </header>
  )
}
