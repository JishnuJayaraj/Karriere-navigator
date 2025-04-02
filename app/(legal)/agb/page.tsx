import Link from 'next/link'

export default function AGB() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8 text-white">Allgemeine Geschäftsbedingungen</h1>
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold mb-4 text-white">1. Geltungsbereich</h2>
        <p className="text-white/80 mb-4">
          Die nachstehenden Allgemeinen Geschäftsbedingungen gelten für die Nutzung des Karriere-Analysedienstes 
          von [Ihr Unternehmen] (im Folgenden "Anbieter" genannt), der unter der Webadresse [Ihre Webadresse] 
          angeboten wird.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">2. Leistungsbeschreibung</h2>
        <p className="text-white/80 mb-4">
          Der Anbieter stellt eine webbasierte Plattform zur Verfügung, die es Nutzern ermöglicht, ihre beruflichen 
          Fähigkeiten zu analysieren und Karriereempfehlungen zu erhalten. Die Nutzung erfolgt kostenfrei und 
          unverbindlich.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">3. Registrierung und Benutzerkonto</h2>
        <p className="text-white/80 mb-4">
          Für die Nutzung des Dienstes ist keine Registrierung erforderlich. Um jedoch personalisierte Empfehlungen 
          zu erhalten, können Nutzer freiwillig ihre E-Mail-Adresse hinterlegen.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">4. Nutzungsbedingungen</h2>
        <p className="text-white/80 mb-4">
          4.1 Der Nutzer verpflichtet sich, bei der Nutzung des Dienstes die geltenden Gesetze zu beachten und 
          keine Rechte Dritter zu verletzen.
        </p>
        <p className="text-white/80 mb-4">
          4.2 Der Nutzer ist für die Richtigkeit und Vollständigkeit seiner Angaben selbst verantwortlich.
        </p>
        <p className="text-white/80 mb-4">
          4.3 Der Anbieter behält sich das Recht vor, den Dienst jederzeit ohne Vorankündigung zu ändern, zu 
          erweitern, zu beschränken oder einzustellen.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">5. Datenschutz</h2>
        <p className="text-white/80 mb-4">
          Die Erhebung, Verarbeitung und Nutzung von personenbezogenen Daten erfolgt unter Beachtung der 
          gesetzlichen Datenschutzbestimmungen. Nähere Informationen hierzu finden Sie in unserer 
          Datenschutzerklärung.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">6. Haftung</h2>
        <p className="text-white/80 mb-4">
          6.1 Die vom Anbieter bereitgestellten Karriereempfehlungen stellen lediglich unverbindliche Vorschläge 
          dar und ersetzen keine professionelle Berufsberatung.
        </p>
        <p className="text-white/80 mb-4">
          6.2 Der Anbieter übernimmt keine Haftung für die Richtigkeit, Vollständigkeit und Aktualität der 
          bereitgestellten Informationen sowie für die erfolgreiche Vermittlung in Arbeitsverhältnisse.
        </p>
        <p className="text-white/80 mb-4">
          6.3 Der Anbieter haftet nicht für Schäden, die durch die Nutzung des Dienstes entstehen, es sei denn, 
          sie beruhen auf Vorsatz oder grober Fahrlässigkeit des Anbieters.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">7. Schlussbestimmungen</h2>
        <p className="text-white/80 mb-4">
          7.1 Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.
        </p>
        <p className="text-white/80 mb-4">
          7.2 Sollten einzelne Bestimmungen dieser Allgemeinen Geschäftsbedingungen unwirksam sein oder werden, 
          bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.
        </p>
        
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-white/80 mb-2">
            Diese AGB sind ein Muster und müssen an Ihre spezifischen Bedürfnisse angepasst werden. 
            Wir empfehlen Ihnen, einen Rechtsanwalt zu konsultieren, um sicherzustellen, dass alle gesetzlichen 
            Anforderungen erfüllt werden.
          </p>
          <Link href="/" className="text-brand-400 hover:text-brand-500">
            Zurück zur Startseite
          </Link>
        </div>
      </div>
    </div>
  )
}