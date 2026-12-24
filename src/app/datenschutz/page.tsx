import type { Metadata } from "next";
import TextPage from "@/components/TextPage/TextPage";
import { getLegalAddress } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Chris Reski",
  description: "Datenschutzerklärung für www.resaki.de",
  robots: { index: false },
};

export default function Datenschutz() {
  const { name, street, city } = getLegalAddress();

  return (
    <TextPage title={"Datenschutz\u00ADerklärung"} lang="de">
      <p>Stand: 24. Dezember 2026</p>

      <h2>1. Verantwortlicher</h2>
      <address className="not-italic">
        {name}
        <br />
        {street}
        <br />
        {city}
        <br />
        Deutschland
        <br />
        E-Mail: <a href="mailto:info@resaki.de">info@resaki.de</a>
      </address>

      <h2>2. Überblick</h2>
      <p>
        Diese Website setzt keine Cookies, zeigt keine Werbung und erstellt
        keine Profile. Schriftarten und Bilder werden vom eigenen Webspace
        geladen. Personenbezogene Daten werden nur verarbeitet, soweit es für
        den Betrieb der Website, eine einfache Besucherstatistik und die
        Beantwortung von Anfragen nötig ist.
      </p>

      <h2>3. Hosting und Auslieferung der Website</h2>
      <p>
        Die Website wird von Cloudflare, Inc., 101 Townsend St., San Francisco,
        CA 94107, USA, gehostet und ausgeliefert. Beim Aufruf verarbeitet
        Cloudflare technisch notwendige Verbindungsdaten. Dazu gehören die
        IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, die zuvor
        besuchte Seite (Referrer) sowie Angaben zu Browser und Betriebssystem.
      </p>
      <p>
        Zweck ist die sichere und fehlerfreie Bereitstellung der Website
        einschließlich der Abwehr von Angriffen. Aus diesen Daten erstellt
        Cloudflare zusammengefasste Zugriffszahlen, zum Beispiel nach Tag und
        Land. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte
        Interesse liegt im sicheren und zuverlässigen Betrieb der Website.
      </p>
      <p>
        Die Zugriffsdaten sind für den Betreiber dieser Website höchstens 31
        Tage abrufbar, zusammengefasste Tageszahlen etwa ein Jahr.
      </p>
      <p>
        Cloudflare wird als Auftragsverarbeiter auf Grundlage eines{" "}
        <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">
          Vertrags zur Auftragsverarbeitung
        </a>{" "}
        tätig. Weitere Informationen enthält die{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">
          Datenschutzerklärung von Cloudflare
        </a>
        .
      </p>

      <h2>4. Besucherstatistik mit Cloudflare Web Analytics</h2>
      <p>
        Um zu sehen, wie viele Personen die Website besuchen und woher sie
        kommen, wird Cloudflare Web Analytics eingesetzt. Dafür lädt die Website
        ein kleines Skript. Erfasst werden die aufgerufene Seite, die zuvor
        besuchte Seite (Referrer), das Land, Browser, Betriebssystem, Gerätetyp
        und Ladezeiten. Bei der Übertragung wird technisch bedingt auch die
        IP-Adresse verarbeitet.
      </p>
      <p>
        Es werden keine Cookies gesetzt und keine Informationen auf dem Gerät
        gespeichert. Die Auswertung zeigt nur zusammengefasste Zahlen und
        erlaubt keinen Rückschluss auf einzelne Personen. Rechtsgrundlage ist
        Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte Interesse liegt darin, die
        Reichweite der Website zu verstehen und sie zu verbessern. Die Statistik
        ist etwa sechs Monate abrufbar.
      </p>

      <h2>5. Kontakt per E-Mail und Kontaktformular</h2>
      <p>
        Bei einer Anfrage per E-Mail oder über das Kontaktformular werden die
        mitgeteilten Daten verarbeitet, also insbesondere Name, E-Mail-Adresse
        und Inhalt der Nachricht. Das Kontaktformular verwendet außerdem
        kurzzeitig die IP-Adresse, um massenhafte Anfragen zu verhindern.
      </p>
      <p>
        Zweck ist die Beantwortung der Anfrage. Rechtsgrundlage ist Art. 6 Abs.
        1 lit. b DSGVO, wenn die Anfrage einen Vertrag oder dessen Anbahnung
        betrifft, und sonst Art. 6 Abs. 1 lit. f DSGVO. Das berechtigte
        Interesse liegt in der Beantwortung von Anfragen und dem Schutz vor
        Missbrauch.
      </p>
      <p>
        Nachrichten werden über Cloudflare an ein Postfach bei iCloud
        weitergeleitet. Anbieter ist die Apple Distribution International
        Limited, Hollyhill Industrial Estate, Hollyhill, Cork, Irland. Weitere
        Informationen enthält die{" "}
        <a href="https://www.apple.com/legal/privacy/de-ww/">
          Datenschutzrichtlinie von Apple
        </a>
        .{" "}
      </p>
      <p>
        Die Nachrichten werden gelöscht, sobald die Anfrage erledigt ist. Müssen
        sie aus handels- oder steuerrechtlichen Gründen länger aufbewahrt
        werden, geschieht dies auf Grundlage von Art. 6 Abs. 1 lit. c DSGVO bis
        zum Ende der gesetzlichen Frist. Technische Versandprotokolle bei
        Cloudflare sind höchstens 31 Tage abrufbar.
      </p>

      <h2>6. Übermittlung in die USA</h2>
      <p>
        Bei der Nutzung von Cloudflare können Daten in die USA übermittelt
        werden. Cloudflare ist nach dem EU-U.S. Data Privacy Framework
        zertifiziert, für das ein Angemessenheitsbeschluss der Europäischen
        Kommission nach Art. 45 DSGVO besteht. Ergänzend gelten die
        Standardvertragsklauseln der Europäischen Kommission.
      </p>

      <h2>7. Links zu anderen Websites</h2>
      <p>
        Diese Website enthält Links zu anderen Angeboten, zum Beispiel zu
        LinkedIn und GitHub. Daten werden dorthin erst übertragen, wenn ein Link
        angeklickt wird. Für die Verarbeitung auf diesen Seiten sind deren
        Betreiber verantwortlich.
      </p>

      <h2>8. Ihre Rechte</h2>
      <p>Sie haben nach der DSGVO das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre Daten und eine Kopie davon (Art. 15)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16)</li>
        <li>Löschung (Art. 17)</li>
        <li>Einschränkung der Verarbeitung (Art. 18)</li>
        <li>Datenübertragbarkeit (Art. 20)</li>
      </ul>
      <p>
        Eine Nachricht an <a href="mailto:info@resaki.de">info@resaki.de</a>{" "}
        genügt. Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde
        beschweren (Art. 77 DSGVO). Zuständig ist der Landesbeauftragte für den
        Datenschutz und die Informationsfreiheit Baden-Württemberg, Heilbronner
        Straße 35, 70191 Stuttgart,{" "}
        <a href="https://www.baden-wuerttemberg.datenschutz.de">
          www.baden-wuerttemberg.datenschutz.de
        </a>
        .
      </p>

      <h2>9. Widerspruchsrecht nach Art. 21 DSGVO</h2>
      <p>
        <strong>
          Soweit Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeitet
          werden, können Sie der Verarbeitung aus Gründen, die sich aus Ihrer
          besonderen Situation ergeben, jederzeit widersprechen. Eine Nachricht
          an info@resaki.de genügt.
        </strong>
      </p>

      <h2>10. Pflicht zur Bereitstellung, automatisierte Entscheidungen</h2>
      <p>
        Sie sind nicht verpflichtet, personenbezogene Daten bereitzustellen.
        Ohne die Verbindungsdaten kann die Website jedoch nicht angezeigt und
        ohne Kontaktdaten eine Anfrage nicht beantwortet werden. Automatisierte
        Entscheidungen einschließlich Profiling finden nicht statt.
      </p>
    </TextPage>
  );
}
