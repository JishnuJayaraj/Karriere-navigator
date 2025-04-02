import Link from 'next/link'

export default function Impressum() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8 text-white">Impressum</h1>
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold mb-4 text-white">Angaben gemäß § 5 TMG</h2>
        <p className="text-white/80 mb-2">
          [Ihr Name/Firmenname]<br />
          [Straße, Hausnummer]<br />
          [PLZ, Ort]
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Kontakt</h2>
        <p className="text-white/80 mb-2">
          Telefon: [Ihre Telefonnummer]<br />
          E-Mail: [Ihre E-Mail-Adresse]
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Umsatzsteuer-ID</h2>
        <p className="text-white/80 mb-2">
          Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
          [Ihre USt-ID, falls vorhanden]
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
        <p className="text-white/80 mb-2">
          [Ihr Name/Firmenname]<br />
          [Straße, Hausnummer]<br />
          [PLZ, Ort]
        </p>
        
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-white/80 mb-2">
            Bitte ersetzen Sie alle Angaben in eckigen Klammern mit Ihren tatsächlichen Daten.
          </p>
          <Link href="/" className="text-brand-400 hover:text-brand-500">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  )
}