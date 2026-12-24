# Julequiz

Et julespill på bokmål for 2–8 spillere eller lag på én skjerm. Åpne dist/index.html i nettleseren. Velg fullskjerm på TV-en. Bruk A, B, C eller D og Enter for å sende et svar. Alle andre må se bort ved innlevering i finalen.

## Git og Vercel

Denne mappen inneholder statiske filer. Ingen avhengigheter, miljøvariabler eller byggetrinn er nødvendige for å spille. vercel.json angir dist som publiseringsmappe. Bruk prosjektroten som rotmappe.

For å publisere fra Windows med GitHub CLI og Git installert, pakk ut ZIP-filen, åpne PowerShell i mappen ved siden av denne filen og kjør følgende. Logg inn med din egen GitHub-konto dersom GitHub CLI ber om det.

```powershell
gh auth login
git init -b main
git add .
git commit -m "Julequiz"
gh repo create julequiz --private --source=. --remote=origin --push
```

Hvis et prosjekt med samme navn allerede finnes, velg et ledig prosjektnavn. Importer det nye Git-prosjektet på [Vercel](https://vercel.com/new). Velg GitHub-konto og prosjekt. Behold standard rotmappe og velg «Deploy». Senere endringer som sendes til main, publiseres automatisk når Git-integrasjonen er aktiv.

## Spillet

• Alle får 30 sekunder hver. Klokken går også når poengtavlen er åpen. Feil eller tidsavbrudd trekker poeng. Hvis alle bommer, fortsetter spilleren etter den som åpnet ruten.

• Julegaven tillater en innsats fra 1 til det høyeste av 500 og egen poengsum. Ved stjeling brukes rutens verdi. I finalen er også 0 tillatt. Lik toppscore gir delt seier.

• Angre påvirker bare poengene. Etter at finalen er avslørt, kan hele finaleoppgjøret angres samlet.

• Spillet husker fremdrift og brukte spørsmål i nettleseren. Hold dere i samme fane og på samme adresse hele kvelden. Nettutgaven og en nedlastet fil har separat historikk. Klokken 06.00 lokal tid begynner en ny spilledag ved neste oppsett. Et tema rekker til to hele brett. Bytt til de fem andre temaene når de første er brukt opp.

• Svar og innsatser er skjult på skjermen frem til avsløringen. Spillet lagrer dem lokalt og sender ingen spillerdata til en server. Det er laget for en felles skjerm med tillit mellom spillerne.

## Vedlikehold

Rediger dist/sporsmal.js for å endre oppgaver. Hver temaliste har to oppgaver per nivå fra 100 til 500. Første alternativ i hver rad er fasiten. Alternativene stokkes ved start. Finaler har et eget tema som første felt.

Med Node.js 20 eller nyere kan du kjøre testene og lage en enkelt fil med innebygde illustrasjoner og skrifter.

```sh
node tests/test.cjs
node bygg.cjs
```

## Faktasjekk og rettigheter

Spørsmålene er egenformulerte. Et utvalg oppslagskilder for juletradisjoner, filmer, musikk, idrett og astronomi følger her.

- [Store norske leksikon om juletreet](https://snl.no/juletre), [tjuendedagen](https://snl.no/tjuendedagen) og [helligtrekongersdag](https://snl.no/helligtrekongersdag)
- [Tre nøtter til Askepott](https://snl.no/Tre_n%C3%B8tter_til_Askepott) og [Reisen til julestjernen](https://snl.no/Reisen_til_julestjernen)
- [Glade jul](https://snl.no/Glade_jul), [Franz Xaver Gruber](https://snl.no/Franz_Xaver_Gruber) og [Juleoratoriet](https://snl.no/Juleoratoriet)
- [Åbo kommune om julefreden](https://www.turku.fi/en/events-historic-brinkkala), [Visit Iceland](https://www.visiticeland.com/article/christmas-in-iceland/) og [Italia.it om La Befana](https://www.italia.it/en/marche/things-to-do/befana-history-and-festival-in-urbania)
- [Vinter-OL 1924](https://snl.no/Vinter-OL_i_1924) og [Ganymedes](https://snl.no/Ganymedes_-_m%C3%A5ne)
- [Vercel om Git](https://vercel.com/docs/git)

Illustrasjoner er laget for spillet. Fraunces og Nunito er inkludert med SIL Open Font License. Lisenstekstene ligger i dist.
