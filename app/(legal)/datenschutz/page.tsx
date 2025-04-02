import Link from 'next/link'

export default function Datenschutz() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8 text-white">Datenschutzerklärung</h1>
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold mb-4 text-white">1. Datenschutz auf einen Blick</h2>
        
        <h3 className="text-lg font-medium mb-2 text-white">Allgemeine Hinweise</h3>
        <p className="text-white/80 mb-4">
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, 
          wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert 
          werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text 
          aufgeführten Datenschutzerklärung.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Datenerfassung auf dieser Website</h3>
        <p className="text-white/80 mb-4">
          <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
          Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
          können Sie dem Impressum dieser Website entnehmen.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Wie erfassen wir Ihre Daten?</h3>
        <p className="text-white/80 mb-4">
          Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
          z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
        </p>
        <p className="text-white/80 mb-4">
          Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. 
          Das sind vor allem technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). 
          Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Wofür nutzen wir Ihre Daten?</h3>
        <p className="text-white/80 mb-4">
          Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. 
          Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Welche Rechte haben Sie bezüglich Ihrer Daten?</h3>
        <p className="text-white/80 mb-4">
          Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer 
          gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung 
          oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, 
          können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter 
          bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
        </p>
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">2. Allgemeine Hinweise und Pflichtinformationen</h2>
        
        <h3 className="text-lg font-medium mb-2 text-white">Datenschutz</h3>
        <p className="text-white/80 mb-4">
          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre 
          personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie 
          dieser Datenschutzerklärung.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Hinweis zur verantwortlichen Stelle</h3>
        <p className="text-white/80 mb-4">
          Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
          
          [Firmenname/Name]<br />
          [Straße, Hausnummer]<br />
          [PLZ, Ort]<br /><br />
          
          Telefon: [Telefonnummer]<br />
          E-Mail: [E-Mail-Adresse]
        </p>
        
        {/* Add more sections as needed */}
        
        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">3. Datenerfassung auf dieser Website</h2>
        
        <h3 className="text-lg font-medium mb-2 text-white">Cookies</h3>
        <p className="text-white/80 mb-4">
          Unsere Internetseiten verwenden an mehreren Stellen so genannte Cookies. 
          Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr Browser speichert. 
          Sie dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. 
          Des Weiteren ermöglichen Cookies unseren Systemen, Ihren Browser zu erkennen und Ihnen Services anzubieten.
        </p>
        <p className="text-white/80 mb-4">
          Die meisten der von uns verwendeten Cookies sind so genannte "Session-Cookies". 
          Sie werden nach Ende Ihres Besuchs automatisch gelöscht. 
          Andere Cookies bleiben auf Ihrem Endgerät gespeichert bis Sie diese löschen.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">E-Mail-Sammlung</h3>
        <p className="text-white/80 mb-4">
          Wenn Sie uns Ihre E-Mail-Adresse überlassen, verwenden wir diese ausschließlich, um Sie über 
          Stellenangebote und Karrieremöglichkeiten zu informieren. Sie können den Empfang unserer E-Mails 
          jederzeit abbestellen, indem Sie auf den "Abbestellen"-Link in jeder E-Mail klicken oder uns direkt kontaktieren.
        </p>
        
        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-white/80 mb-2">
            Diese Datenschutzerklärung ist ein Muster und muss an Ihre spezifischen Bedürfnisse angepasst werden. 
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