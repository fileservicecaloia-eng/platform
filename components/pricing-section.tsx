const services = [
  {
    name: 'EGR Off',
    price: 45,
    description: 'Disattivazione valvola EGR per eliminare problemi di intasamento e migliorare le prestazioni.',
    features: ['Eliminazione errori EGR', 'Miglioramento consumi', 'Maggiore affidabilità'],
  },
  {
    name: 'DTC Off',
    price: 35,
    description: 'Rimozione codici errore specifici dalla centralina per una diagnosi pulita.',
    features: ['Rimozione errori specifici', 'Diagnosi pulita', 'Compatibile con revisione'],
  },
  {
    name: 'DPF Off',
    price: 50,
    description: 'Disattivazione filtro antiparticolato per veicoli da competizione o uso privato.',
    features: ['Eliminazione rigenerazione', 'Aumento potenza', 'Riduzione consumi'],
  },
  {
    name: 'Stage 1',
    price: 50,
    description: 'Rimappatura ottimizzata per veicoli di serie senza modifiche hardware.',
    features: ['Aumento potenza 15-30%', 'Miglioramento coppia', 'Nessuna modifica hardware'],
  },
  {
    name: 'Stage 2',
    price: 65,
    description: 'Rimappatura avanzata per veicoli con scarico e aspirazione modificati.',
    features: ['Aumento potenza 30-50%', 'Richiede downpipe', 'Performance massime'],
    popular: true,
  },
  {
    name: 'Immo Off',
    price: 50,
    description: 'Disattivazione immobilizer per problemi chiave o sostituzione centralina.',
    features: ['Avviamento senza chiave', 'Soluzione emergenza', 'Tutte le centraline'],
  },
]

export function PricingSection() {
  return (
    <section id="prezzi" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Listino Prezzi B2B
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Prezzi riservati ai professionisti del settore. Tutti i file sono testati e garantiti.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className={`relative flex flex-col rounded-xl border ${
                service.popular 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border bg-card'
              } p-6 transition-all hover:border-primary/50`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Consigliato
                  </span>
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-card-foreground">{service.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">{service.price}</span>
                <span className="text-2xl font-bold text-primary">€</span>
                <span className="text-muted-foreground"> / file</span>
              </div>

              <ul className="mb-6 flex-1 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <svg
                      className="h-4 w-4 shrink-0 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contatti"
                className={`w-full rounded-lg py-2.5 text-center text-sm font-medium transition-colors ${
                  service.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'border border-border bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                Richiedi Preventivo
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-6 text-center">
          <p className="text-muted-foreground">
            Hai bisogno di più servizi combinati?{' '}
            <a href="#contatti" className="font-medium text-primary hover:underline">
              Contattaci per un preventivo personalizzato
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
