export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">E</span>
            </div>
            <span className="font-bold text-foreground">ECU Mappe</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="#servizi" className="transition-colors hover:text-foreground">
              Servizi
            </a>
            <a href="#prezzi" className="transition-colors hover:text-foreground">
              Prezzi
            </a>
            <a href="#contatti" className="transition-colors hover:text-foreground">
              Contatti
            </a>
            <a href="mailto:lucacaloia9@gmail.com" className="transition-colors hover:text-foreground">
              lucacaloia9@gmail.com
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            ecumappe.eu
          </p>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ECU Mappe. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  )
}
