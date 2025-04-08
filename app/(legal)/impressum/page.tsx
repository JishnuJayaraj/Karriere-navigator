import Link from 'next/link'

export default function Impressum() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8 text-white">Impressum</h1>
      <div className="prose prose-invert max-w-none">
        <p className="text-white/80 mb-2">
          MYPEGASUS GmbH<br />
          Burkhardt + Weber Str. 57<br />
          72760 Reutlingen<br />
          fon: 0049 / (0)7121 / 34 75 – 0<br />
          fax: 0049 / (0)7121 / 34 75 – 15<br />
          info@mypegasus.de
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Handelsregister</h2>
        <p className="text-white/80 mb-2">
          Registergericht Amtsgericht Stuttgart HRB 354113<br />
          Geschäftsführung: Dr. Jan Kiehne
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Umsatzsteuernr.</h2>
        <p className="text-white/80 mb-2">78094 / 72269</p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Verantwortlich für den Inhalt</h2>
        <p className="text-white/80 mb-2">
          Dr. Jan Kiehne, Dušan Vesenjak
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Konzept und Realisierung</h2>
        <p className="text-white/80 mb-2">
          Konzept: Zet B Werbung und Marketing GmbH, Stuttgart<br />
          Realisierung: Triple Sixty, Reutlingen
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Verantwortlicher nach § 55 II RStV</h2>
        <p className="text-white/80 mb-2">
          Für den journalistisch-redaktionellen Teil der Webseite ist Dušan Vesenjak verantwortlich.
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Online-Streitbeilegung</h2>
        <p className="text-white/80 mb-2">
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit, die Sie unter{' '}
          <a href="http://ec.europa.eu/consumers/odr/" className="text-brand-400 hover:text-brand-500" target="_blank" rel="noopener noreferrer">
            http://ec.europa.eu/consumers/odr/
          </a>{' '}
          finden. Zur Teilnahme an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle sind wir nicht verpflichtet und grundsätzlich nicht bereit.
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Haftung für Links</h2>
        <p className="text-white/80 mb-2">
          Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei bekannt werden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Urheberrecht</h2>
        <p className="text-white/80 mb-2">
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Die Betreiber der Seiten sind bemüht, stets die Urheberrechte anderer zu beachten bzw. auf selbst erstellte sowie lizenzfreie Werke zurückzugreifen.
        </p>

        <div className="mt-12 border-t border-white/10 pt-8">
          <Link href="/" className="text-brand-400 hover:text-brand-500">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  )
}