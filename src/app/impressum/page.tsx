import type { Metadata } from "next";
import TextPage from "@/components/TextPage/TextPage";
import { getLegalAddress } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Impressum – Chris Reski",
  description: "Impressum von Christian Reski",
  robots: { index: false },
};

export default function Impressum() {
  const { name, street, city } = getLegalAddress();

  return (
    <TextPage title="Impressum" lang="de">
      <h2>Angaben gemäß § 5 DDG</h2>
      <address className="not-italic">
        {name}
        <br />
        {street}
        <br />
        {city}
        <br />
        Deutschland
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:info@resaki.de">info@resaki.de</a>
        <br />
        Kontaktformular: <a href="/contact">www.resaki.de/contact</a>
      </p>

      <h2>Wirtschafts-Identifikationsnummer</h2>
      <p>
        Wirtschafts-Identifikationsnummer gemäß § 139c Abgabenordnung:
        DE438915613-00001
      </p>
    </TextPage>
  );
}
