# Ferdigstilling av Agent Smith-komponenten

Denne guiden beskriver hva som gjenstar for aa gaa fra prototype til produksjonsklar PCF-komponent i Dynamics/Power Pages.

## 1. Funksjonell ferdigstilling

1. Bekreft at venstre halvdel er chat-feed + multiline input.
2. Bekreft at hoyre topp viser temperatur 0-100 med groenn-til-roed skala.
3. Bekreft at temperaturfeltet viser forklarende kommentar under speedometeret.
4. Bekreft at hoyre bunn har to badge-soner:
   - valgte badges
   - tilgjengelige badges
5. Bekreft at valgte badges faktisk brukes som kontekst i chat-respons.

## 2. PCF-spesifikk ferdigstilling

1. Verifiser `ControlManifest.Input.xml` for riktige bound properties:
   - `sentimentValue`
   - `selectedBadges`
   - `chatHistory`
2. Implementer output-mapping fra React state til PCF output-verdier.
3. Kall `notifyOutputChanged()` naer en av output-verdiene endres.
4. Verifiser at komponenten fungerer i:
   - model-driven app (Dynamics)
   - Power Pages

## 3. AI-integrasjon (naer du er klar)

1. Flytt API-verdier til miljo-variabler eller sikker konfigurasjon.
2. Bytt mock-respons i `Smith.tsx` med kall til `AzureOpenAIService`.
3. Koble sentiment til faktisk AI-sentiment i stedet for lokal heuristikk.
4. Legg til fallback ved feil:
   - timeout
   - nettverksfeil
   - ugyldig respons
5. Legg til enkel retry-strategi (f.eks. 1-2 forsok).

## 4. Kvalitet og robusthet

1. Legg til enhetstester for:
   - sentimentberegning
   - badge-valg/fjerning
   - melding-flyt
2. Legg til minimum en UI-smoketest uten AI (se `UI_TEST_UTEN_AI.md`).
3. Legg til tilgjengelighet:
   - labels for input/knapper
   - tastaturnavigasjon
   - fokusmarkering
4. Verifiser responsivt oppsett paa desktop og mobil.

## 5. Build og release

1. Kjor lokal build:

```bash
npm run build
```

2. Bekreft at bundle er oppdatert i `dist/`.
3. Pakk komponenten for Dynamics/Power Platform deployment.
4. Test i et separat testmiljo foer produksjon.

## 6. Definition of Done

Komponenten regnes som ferdig naer:

1. UI-delene fungerer stabilt uten AI.
2. Bound outputs oppdateres korrekt i PCF-host.
3. AI-integrasjon fungerer med fallback.
4. Minimum smoke-test er dokumentert og gjennomfort.
5. Komponenten er validert i baade Dynamics og Power Pages.
