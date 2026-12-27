/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  // TIJDELIJK het workers.dev-adres: het domein (helonprojecten.be of helon-outdoor.be) moet Sam nog kiezen.
  url: 'https://helon-outdoor.nick-c6f.workers.dev',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://helon-outdoor.nick-c6f.workers.dev',
  name: 'Helon Outdoor',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Rolluiken, zonwering en vliegenramen van Helon Outdoor, de nieuwe afdeling van Helon. Doe je aanvraag online.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'aanvragen@helonprojecten.be',
    phone: '',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: '',
      postalCode: '',
      city: '',
      country: 'BE',
    },
    vat: '', // BE0123.456.789
  },

  /** Aanbod: gebruikt op de homepage én als keuzes in het aanvraagformulier */
  products: [
    { id: 'rolluiken', label: 'Rolluiken' },
    { id: 'zonwering', label: 'Zonwering' },
    { id: 'vliegenramen', label: 'Vliegenramen' },
  ],

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Aanbod', href: '/#aanbod' },
    { label: 'Realisaties', href: '/#realisaties' },
    { label: 'Over Helon', href: '/#over' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: { label: 'Doe je aanvraag', href: '/#aanvraag' } as { label: string; href: string } | null,

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan: het aanvragenadres en het info-adres (Gert-Jan) */
    to: ['aanvragen@helonprojecten.be', 'info@helonprojecten.be'],
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'aanvragen@helonprojecten.be', name: 'Website Helon Outdoor' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.billiebranding.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'aanvragen@helonprojecten.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Widget "Helon Outdoor aanvraagformulier" in Cloudflare.
     * Bij de livegang: het echte domein toevoegen aan die widget.
     */
    turnstileSiteKey: '0x4AAAAAAHEukZytnkEdtiVm',
  },

  /**
   * Bezoekersstatistieken gebeuren standaard via Cloudflare Web Analytics (zonder cookies,
   * automatisch ingevoegd door Cloudflare, aan te zetten per zone in het dashboard).
   * Google Analytics 4 alleen als de klant het echt nodig heeft. Leeg = geen GA en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-28',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
