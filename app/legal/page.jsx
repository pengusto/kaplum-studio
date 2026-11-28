import { assetUrl } from "../../src/asset-url";
import { legalCopy } from "../../src/legal";
export const metadata = { title: "Legal notice & privacy — Kaplum Studio" };
export default function LegalPage() {
  return <main className="legal-page">
    <h1>Kaplum Studio</h1>
    <nav aria-label="Legal languages">{Object.entries(legalCopy).map(([locale, copy]) => <a key={locale} href={`#${locale}`} lang={locale}>{copy.language}</a>)}</nav>
    {Object.entries(legalCopy).map(([locale, copy]) => <section id={locale} lang={locale} key={locale}>
      <a href={assetUrl("/#figures")}>{copy.back}</a>
      <h2>{copy.notice}</h2><h3>{copy.contact}</h3>
      <address>Enis Uysal<br />c/o Lebalix GmbH · LBX-11271<br />Gräbbachweg 25<br />53359 Rheinbach<br /><a href="mailto:hello@kikaio.de">hello@kikaio.de</a></address>
      <h2 id={`privacy-${locale}`}>{copy.privacy}</h2>
      {copy.sections.map(([heading, text]) => <div key={heading}><h3>{heading}</h3><p>{text}</p></div>)}
      <p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a> · <a href="https://www.ldi.nrw.de/">LDI NRW</a></p>
    </section>)}
  </main>;
}
