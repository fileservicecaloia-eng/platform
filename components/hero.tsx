import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/ferrari-red.jpg"
          alt="Ferrari rossa - Rimappatura ECU Professionale"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>
      
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-sm text-primary">Portale B2B per Professionisti</span>
        </div>
        
        <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground md:text-7xl">
          Rimappature ECU
          <br />
          <span className="text-primary">Professionali</span>
        </h1>
        
        <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          Servizi di rimappatura ECU per officine e preparatori. 
          File modificati professionalmente con garanzia di qualità.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#prezzi"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Vedi Listino Prezzi
          </a>
          <a
            href="#contatti"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-secondary px-8 py-3 text-base font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            Contattaci
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            { value: '10+', label: 'Anni Esperienza' },
            { value: '5000+', label: 'File Modificati' },
            { value: '24h', label: 'Tempo di Risposta' },
            { value: '100%', label: 'Soddisfazione' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
