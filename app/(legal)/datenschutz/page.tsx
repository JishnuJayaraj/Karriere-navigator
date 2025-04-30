import Link from 'next/link'

export default function Datenschutz() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-8 text-white">Datenschutzerklärung</h1>
      <div className="prose prose-invert max-w-none">

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Allgemeine Hinweise</h2>
        <p className="text-white/80 mb-4">
          Wir freuen uns über Ihren Besuch auf unserer Webseite. Der Schutz Ihrer personenbezogenen Daten ist für uns ein wichtiges Anliegen, und wir möchten, dass Sie sich beim Besuch unserer Webseite sicher fühlen. Wir schützen Ihre Privatsphäre und Ihre personenbezogenen Daten. Wir verarbeiten Ihre personenbezogenen Daten in Übereinstimmung mit dem Inhalt dieser Datenschutzerklärung, den uns betreffenden landesspezifischen Datenschutzbestimmungen und der Datenschutz-Grundverordnung („DSGVO“).
        </p>
        <p className="text-white/80 mb-4">
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Externes Hosting</h2>
        <p className="text-white/80 mb-4">
          Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v. a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über eine Website generiert werden, handeln.
        </p>
        <p className="text-white/80 mb-4">
          Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO). Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDG, soweit die Einwilligung die Speicherung von Cookies oder den Zugriff auf Informationen im Endgerät des Nutzers (z. B. Device-Fingerprinting) im Sinne des TDDG umfasst. Die Einwilligung ist jederzeit widerrufbar.
        </p>
        <p className="text-white/80 mb-4">
          Unser Hoster wird Ihre Daten nur insoweit verarbeiten, wie dies zur Erfüllung seiner Leistungspflichten erforderlich ist und unsere Weisungen in Bezug auf diese Daten befolgen.
        </p>
        <p className="text-white/80 mb-4">
          Wir setzen folgenden Hoster ein:<br/>
          Hetzner Online GmbH<br/>
          Industriestraße 25<br/>
          91710 Gunzenhausen<br/>
          Standort der Server: Nürnberg, Deutschland
        </p>
        <h3 className="text-lg font-medium mb-2 text-white">Auftragsverarbeitung</h3>
        <p className="text-white/80 mb-4">
          Wir haben einen Vertrag über Auftragsverarbeitung (AVV) mit Hetzner Online GmbH geschlossen. Dieser Vertrag stellt sicher, dass Hetzner Ihre personenbezogenen Daten ausschließlich in unserem Auftrag und gemäß der DSGVO verarbeitet.
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Allgemeine Hinweise und Pflichtinformationen</h2>

        <h3 className="text-lg font-medium mb-2 text-white">Datenschutz</h3>
        <p className="text-white/80 mb-4">
          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre 
          personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie 
          dieser Datenschutzerklärung.
        </p>
        <p className="text-white/80 mb-4">
          Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erhebn und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
        </p>
        <p className="text-white/80 mb-4">
          Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Hinweis zur verantwortlichen Stelle</h3>
        <p className="text-white/80 mb-4">
          Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br/><br/>
          Die MYPEGASUS GmbH, Burkhardt + Weber Straße, 72760 Reutlingen ist als Betreiber der Webseite <a href="https://www.mypegasus.de/" target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-500">https://www.mypegasus.de/</a> die verantwortliche Stelle im Sinne der DSGVO und anderer, landesspezifischer Datenschutzbestimmungen. Ansprechpartner ist Michael Plentinger (datenschutz@mypegasus.de).<br/><br/>
          Telefon: (0)7121 / 34 75 – 0<br />
          E-Mail: info@mypegasus.de<br /><br />
          Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
        </p>
        <h3 className="text-lg font-medium mb-2 text-white">Datenschutzbeauftragter</h3>
        <p className="text-white/80 mb-4">
          Sie können sich jederzeit mit allen datenschutzrechtlichen Belangen an unseren Datenschutzbeauftragten unter datenschutz@emetz.de wenden.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">Allgemeine Hinweise zu den Rechtsgrundlagen der Datenverarbeitung auf dieser Website</h3>
        <p className="text-white/80 mb-4">
          Sofern Sie in die Datenverarbeitung eingewilligt haben, verarbeiten wir Ihre personenbezogenen Daten auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO bzw. Art. 9 Abs. 2 lit. a DSGVO, sofern besondere Datenkategorien nach Art. 9 Abs. 1 DSGVO verarbeitet werden. Im Falle einer ausdrücklichen Einwilligung in die Übertragung personenbezogener Daten in Drittstaaten erfolgt die Datenverarbeitung außerdem auf Grundlage von Art. 49 Abs. 1 lit. a DSGVO. Sofern Sie in die Speicherung von Cookies oder in den Zugriff auf Informationen in Ihr Endgerät (z. B. via Device-Fingerprinting) eingewilligt haben, erfolgt die Datenverarbeitung zusätzlich auf Grundlage von § 25 Abs. 1 TDDDG. Die Einwilligung ist jederzeit widerrufbar. Sind Ihre Daten zur Vertragserfüllung oder zur Durchführung vorvertraglicher Maßnahmen erforderlich, verarbeiten wir Ihre Daten auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Des Weiteren verarbeiten wir Ihre Daten, sofern diese zur Erfüllung einer rechtlichen Verpflichtung erforderlich sind auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO. Die Datenverarbeitung kann ferner auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO erfolgen. Über die jeweils im Einzelfall einschlägigen Rechtsgrundlagen wird in den folgenden Absätzen dieser Datenschutzerklärung informiert.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">Auskunft, Berichtigung und Löschung</h3>
        <p className="text-white/80 mb-4">
          Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit an uns wenden.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">Recht auf Einschränkung der Verarbeitung</h3>
        <p className="text-white/80 mb-4">
          Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden. Das Recht auf Einschränkung der Verarbeitung besteht in folgenden Fällen:
        </p>
        <ul className="list-disc list-inside text-white/80 mb-4 ml-4">
          <li className="mb-2">Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten personenbezogenen Daten bestreiten, benötigen wir in der Regel Zeit, um dies zu überprüfen. Für die Dauer der Prüfung haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
          <li className="mb-2">Wenn die Verarbeitung Ihrer personenbezogenen Daten unrechtmäßig geschah/geschieht, können Sie statt der Löschung die Einschränkung der Datenverarbeitung verlangen.</li>
          <li className="mb-2">Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen, Sie sie jedoch zur Ausübung, Verteidigung oder Geltendmachung von Rechtsansprüchen benötigen, haben Sie das Recht, statt der Löschung die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
          <li className="mb-2">Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO eingelegt haben, muss eine Abwägung zwischen Ihren und unseren Interessen vorgenommen werden. Solange noch nicht feststeht, wessen Interessen überwiegen, haben Sie das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
        </ul>
        <p className="text-white/80 mb-4">
          Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten eingeschränkt haben, dürfen diese Daten – von ihrer Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen oder zum Schutz der Rechte einer anderer natürlichen oder juristischen Person oder aus Gründen eines wichtigen öffentlichen Interesses der Europäischen Union oder eines Mitgliedstaats verarbeitet werden.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
        <p className="text-white/80 mb-4">
          WENN DIE DATENVERARBEITUNG AUF GRUNDLAGE VON ART. 6 ABS. 1 LIT. E ODER F DSGVO ERFOLGT, HABEN SIE JEDERZEIT DAS RECHT, AUS GRÜNDEN, DIE SICH AUS IHRER BESONDEREN SITUATION ERGEBEN, GEGEN DIE VERARBEITUNG IHRER PERSONENBEZOGENEN DATEN WIDERSPRUCH EINZULEGEN; DIES GILT AUCH FÜR EIN AUF DIESE BESTIMMUNGEN GESTÜTZTES PROFILING. DIE JEWEILIGE RECHTSGRUNDLAGE, AUF DENEN EINE VERARBEITUNG BERUHT, ENTNEHMEN SIE DIESER DATENSCHUTZERKLÄRUNG. WENN SIE WIDERSPRUCH EINLEGEN, WERDEN WIR IHRE BETROFFENEN PERSONENBEZOGENEN DATEN NICHT MEHR VERARBEITEN, ES SEI DENN, WIR KÖNNEN ZWINGENDE SCHUTZWÜRDIGE GRÜNDE FÜR DIE VERARBEITUNG NACHWEISEN, DIE IHRE INTERESSEN, RECHTE UND FREIHEITEN ÜBERWIEGEN ODER DIE VERARBEITUNG DIENT DER GELTENDMACHUNG, AUSÜBUNG ODER VERTEIDIGUNG VON RECHTSANSPRÜCHEN (WIDERSPRUCH NACH ART. 21 ABS. 1 DSGVO).
        </p>
        <p className="text-white/80 mb-4">
          WERDEN IHRE PERSONENBEZOGENEN DATEN VERARBEITET, UM DIREKTWERBUNG ZU BETREIBEN, SO HABEN SIE DAS RECHT, JEDERZEIT WIDERSPRUCH GEGEN DIE VERARBEITUNG SIE BETREFFENDER PERSONENBEZOGENER DATEN ZUM ZWECKE DERARTIGER WERBUNG EINZULEGEN; DIES GILT AUCH FÜR DAS PROFILING, SOWEIT ES MIT SOLCHER DIREKTWERBUNG IN VERBINDUNG STEHT. WENN SIE WIDERSPRECHEN, WERDEN IHRE PERSONENBEZOGENEN DATEN ANSCHLIESSEND NICHT MEHR ZUM ZWECKE DER DIREKTWERBUNG VERWENDET (WIDERSPRUCH NACH ART. 21 ABS. 2 DSGVO).
        </p>

        <h2 className="text-xl font-semibold mb-4 mt-8 text-white">Datenerfassung auf dieser Website</h2>
        
        <h3 className="text-lg font-medium mb-2 text-white">Cookies</h3>
        <p className="text-white/80 mb-4">
          Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert. Session-Cookies werden nach Ende Ihres Besuchs automatisch gelöscht. Permanente Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese selbst löschen oder eine automatische Löschung durch Ihren Webbrowser erfolgt.
        </p>
        <p className="text-white/80 mb-4">
          Cookies können von uns (First-Party-Cookies) oder von Drittunternehmen stammen (sog. Third-Party-Cookies). Third-Party-Cookies ermöglichen die Einbindung bestimmter Dienstleistungen von Drittunternehmen innerhalb von Webseiten (z. B. Cookies zur Abwicklung von Zahlungsdienstleistungen).
        </p>
        <p className="text-white/80 mb-4">
          Cookies haben verschiedene Funktionen. Zahlreiche Cookies sind technisch notwendig, da bestimmte Webseitenfunktionen ohne diese nicht funktionieren würden (z. B. die Warenkorbfunktion oder die Anzeige von Videos). Andere Cookies können zur Auswertung des Nutzerverhaltens oder zu Werbezwecken verwendet werden.
        </p>
        <p className="text-white/80 mb-4">
          Cookies, die zur Durchführung des elektronischen Kommunikationsvorgangs, zur Bereitstellung bestimmter, von Ihnen erwünschter Funktionen (z. B. für die Warenkorbfunktion) oder zur Optimierung der Website (z. B. Cookies zur Messung des Webpublikums) erforderlich sind (notwendige Cookies), werden auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO gespeichert, sofern keine andere Rechtsgrundlage angegeben wird. Der Websitebetreiber hat ein berechtigtes Interesse an der Speicherung von notwendigen Cookies zur technisch fehlerfreien und optimierten Bereitstellung seiner Dienste. Sofern eine Einwilligung zur Speicherung von Cookies und vergleichbaren Wiedererkennungstechnologien abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage dieser Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG); die Einwilligung ist jederzeit widerrufbar.
        </p>
        <p className="text-white/80 mb-4">
          Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschließen sowie das automatische Löschen der Cookies beim Schließen des Browsers aktivieren. Bei der Deaktivierung von Cookies kann die Funktionalität dieser Website eingeschränkt sein.
        </p>
        <p className="text-white/80 mb-4">
          Welche Cookies und Dienste auf dieser Website eingesetzt werden, können Sie der Seite <a href="https://www.mypegasus.de/cookie-richtlinie-eu/" target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-500">https://www.mypegasus.de/cookie-richtlinie-eu/</a> entnehmen.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">Cookie Consent mit Complianz</h3>
        <p className="text-white/80 mb-4">
          Unsere Website verwendet die Cookie-Consent-Technologie von „Complianz GDPR/CCPA Cookie Consent“, um Ihre Zustimmung zur Speicherung bestimmter Cookies in Ihrem Browser einzuholen und diese gemäß den Datenschutzbestimmungen zu dokumentieren. Die Technologie wird von Complianz B.V., Atoomweg 6b, 9743 AK Groningen, Niederlande (nachfolgend „Complianz“) bereitgestellt.
        </p>
        <p className="text-white/80 mb-4">
          Beim Betreten unserer Website wird ein Complianz-Cookie in Ihrem Browser abgelegt, das die erteilten Zustimmungen oder den Widerruf dieser Zustimmungen speichert.
        </p>
        <p className="text-white/80 mb-4">
          Die erfassten Daten bleiben gespeichert, bis Sie uns zur Löschung auffordern, das Complianz-Cookie selbst löschen oder der Zweck der Datenspeicherung entfällt. Zwingende gesetzliche Aufbewahrungsfristen bleiben davon unberührt. Weitere Details zur Datenverarbeitung durch Complianz finden Sie unter <a href="https://complianz.io/privacy-statement" target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:text-brand-500">https://complianz.io/privacy-statement</a>.
        </p>
        <p className="text-white/80 mb-4">
          Die Anwendung der Complianz-Cookie-Consent-Technologie erfolgt, um die gesetzlich erforderlichen Zustimmungen für die Verwendung von Cookies einzuholen. Die rechtliche Grundlage dafür ist Artikel 6 Absatz 1 Satz 1 lit. c DSGVO.
        </p>
        
        <h3 className="text-lg font-medium mb-2 text-white">Anfrage per E-Mail, Telefon oder Telefax</h3>
        <p className="text-white/80 mb-4">
          Wenn Sie uns per E-Mail, Telefon oder Telefax kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
        </p>
        <p className="text-white/80 mb-4">
          Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) sofern diese abgefragt wurde; die Einwilligung ist jederzeit widerrufbar.
        </p>
        <p className="text-white/80 mb-4">
          Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung Ihres Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche Aufbewahrungsfristen – bleiben unberührt.
        </p>

        <h3 className="text-lg font-medium mb-2 text-white">SSL- bzw. TLS-Verschlüsselung</h3>
        <p className="text-white/80 mb-4">
          Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Bestellungen oder Anfragen, die Sie an uns als Seitenbetreiber senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
        </p>
        <p className="text-white/80 mb-4">
          Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden.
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