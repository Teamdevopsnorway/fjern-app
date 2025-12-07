export default function Privacy() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-8">
          Personvernerklæring
        </h1>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">
          Sist oppdatert: 7. desember 2025
        </p>

        <div className="prose prose-zinc dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              1. Innledning
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Denne personvernerklæringen beskriver hvordan fjærn ("vi", "oss", "vår") samler inn, bruker og beskytter dine personopplysninger i samsvar med EUs personvernforordning (GDPR) og norsk personopplysningslov.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi tar ditt personvern på alvor og er forpliktet til å beskytte dine personopplysninger.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              2. Behandlingsansvarlig
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Behandlingsansvarlig for dine personopplysninger er:
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              fjærn<br />
              E-post: support@fjernapp.app<br />
              Adresse: [Din adresse]<br />
              Organisasjonsnummer: [Ditt org.nr]
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              3. Hvilke opplysninger samler vi inn?
            </h2>

            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3 mt-6">
              3.1 Informasjon du gir oss
            </h3>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li>E-postadresse (hvis du oppretter en konto)</li>
              <li>Betalingsinformasjon (håndteres av Apple App Store)</li>
              <li>Korrespondanse hvis du kontakter vår support</li>
            </ul>

            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3 mt-6">
              3.2 Informasjon samlet automatisk
            </h3>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li>Enhetstype og operativsystem</li>
              <li>App-versjon og unikt bruker-ID</li>
              <li>Bruksstatistikk (antall slettede bilder, funksjoner brukt)</li>
              <li>Krasjrapporter og teknisk diagnostikk</li>
            </ul>

            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3 mt-6">
              3.3 Bilder og fotogalleri
            </h3>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              <strong>VIKTIG:</strong> Alle bilder behandles lokalt på din enhet. Vi laster IKKE opp, lagrer eller sender dine bilder til våre servere. AI-analysen av bildene dine skjer 100% lokalt på telefonen din.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi har INGEN tilgang til innholdet i bildene dine. Vi kan kun se anonymisert metadata som antall bilder analysert.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              4. Formål med behandlingen
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi behandler personopplysninger for følgende formål:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li><strong>Levere tjenesten:</strong> For å gi deg tilgang til Appens funksjoner</li>
              <li><strong>Forbedre produktet:</strong> Analysere bruksmønstre for å forbedre Appen</li>
              <li><strong>Support:</strong> Besvare dine henvendelser og gi teknisk støtte</li>
              <li><strong>Fakturering:</strong> Behandle betalinger for premium-funksjoner</li>
              <li><strong>Sikkerhet:</strong> Oppdage og forhindre misbruk</li>
              <li><strong>Lovpålagte krav:</strong> Oppfylle juridiske forpliktelser</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              5. Rettslig grunnlag for behandling
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi behandler dine personopplysninger basert på følgende rettslige grunnlag:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li><strong>Samtykke:</strong> Du har gitt samtykke til behandlingen</li>
              <li><strong>Kontraktsoppfyllelse:</strong> Nødvendig for å levere tjenesten du har bestilt</li>
              <li><strong>Berettiget interesse:</strong> For å forbedre og sikre tjenesten</li>
              <li><strong>Lovpålagt:</strong> For å oppfylle juridiske forpliktelser</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              6. Deling av opplysninger
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi deler ikke dine personopplysninger med tredjeparter, med unntak av:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li><strong>Apple:</strong> For betalingsprosessering gjennom App Store</li>
              <li><strong>Analyseverktøy:</strong> Anonymisert data til tjenester som Firebase Analytics</li>
              <li><strong>Cloud-leverandører:</strong> For hosting av teknisk infrastruktur</li>
              <li><strong>Juridiske krav:</strong> Hvis loven krever det eller ved rettskjennelse</li>
            </ul>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Alle tredjeparter vi samarbeider med er forpliktet til å beskytte dine data i samsvar med GDPR.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              7. Overføring til tredjeland
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Dine personopplysninger kan bli overført til og lagret i land utenfor EU/EØS. I slike tilfeller sikrer vi at det finnes passende sikkerhetstiltak, som:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li>EU-kommisjonens standardkontraktsklausuler</li>
              <li>Sertifisering under EU-US Data Privacy Framework</li>
              <li>Andre lovlige overføringsmekanismer godkjent av GDPR</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              8. Lagringstid
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi lagrer dine personopplysninger bare så lenge det er nødvendig:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li><strong>Kontodata:</strong> Så lenge kontoen er aktiv, deretter 30 dager</li>
              <li><strong>Bruksstatistikk:</strong> Anonymiseres etter 12 måneder</li>
              <li><strong>Support-henvendelser:</strong> 3 år etter siste kontakt</li>
              <li><strong>Betalingsdata:</strong> I samsvar med bokføringsloven (5 år)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              9. Dine rettigheter
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              I henhold til GDPR har du følgende rettigheter:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li><strong>Rett til innsyn:</strong> Du kan be om en kopi av dine personopplysninger</li>
              <li><strong>Rett til retting:</strong> Du kan be om at uriktige opplysninger korrigeres</li>
              <li><strong>Rett til sletting:</strong> Du kan be om at dine opplysninger slettes</li>
              <li><strong>Rett til begrensning:</strong> Du kan be om at behandlingen begrenses</li>
              <li><strong>Rett til dataportabilitet:</strong> Du kan få dine data i et strukturert format</li>
              <li><strong>Rett til å protestere:</strong> Du kan protestere mot behandling basert på berettiget interesse</li>
              <li><strong>Rett til å trekke samtykke:</strong> Du kan når som helst trekke ditt samtykke</li>
            </ul>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              For å utøve dine rettigheter, kontakt oss på support@fjernapp.app
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              10. Klagerett
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Du har rett til å klage til Datatilsynet hvis du mener vi behandler dine personopplysninger i strid med personvernregelverket.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Datatilsynet<br />
              Postboks 8177 Dep.<br />
              0034 Oslo<br />
              Telefon: 22 39 69 00<br />
              E-post: postkasse@datatilsynet.no
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              11. Sikkerhet
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi implementerer passende tekniske og organisatoriske sikkerhetstiltak for å beskytte dine personopplysninger mot:
            </p>
            <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300 mb-4 space-y-2">
              <li>Uautorisert tilgang</li>
              <li>Utilsiktet tap eller endring</li>
              <li>Ulovlig ødeleggelse eller bruk</li>
            </ul>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Dette inkluderer kryptering, tilgangskontroll, regelmessige sikkerhetstester og personopplæring.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              12. Cookies og sporings teknologi
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Appen bruker ikke cookies. Vi bruker mobile analyseverktøy (som Firebase Analytics) for å samle anonymisert bruksdata. Du kan når som helst deaktivere analyse-sporing i appens innstillinger.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              13. Barn
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Appen er ikke rettet mot barn under 13 år. Vi samler ikke bevisst inn personopplysninger fra barn under 13 år. Hvis du er forelder og oppdager at ditt barn har gitt oss personopplysninger, kontakt oss umiddelbart.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              14. Endringer i personvernerklæringen
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Vi kan oppdatere denne personvernerklæringen fra tid til annen. Vesentlige endringer vil bli varslet gjennom Appen eller via e-post. Vi oppfordrer deg til å gjennomgå denne erklæringen regelmessig.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              15. Kontakt oss
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              Hvis du har spørsmål om denne personvernerklæringen eller hvordan vi behandler dine personopplysninger, kan du kontakte oss:
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4">
              E-post: support@fjernapp.app<br />
              Adresse: [Din adresse]<br />
              Organisasjonsnummer: [Ditt org.nr]
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <a
            href="/"
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
          >
            ← Tilbake til forsiden
          </a>
        </div>
      </div>
    </div>
  );
}
