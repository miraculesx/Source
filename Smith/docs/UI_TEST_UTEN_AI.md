# UI-test uten AI (mock)

Denne testen validerer grensesnittet uten noen ekstern AI eller input/output-kobling.

## Forutsetning

1. Avhengigheter installert (`npm install`).
2. Bundle bygget (`npm run build`).

## Kjor testmiljo

Alternativ A (enkel):

1. Aapne `test.html` i nettleser.

Alternativ B (lokal server):

1. Kjor `npm start`.
2. Aapne `http://localhost:8080/test.html`.

## Manuell testsekvens

1. Bekreft at layouten er delt 50/50:
   - venstre: chat
   - hoyre: gauge + badges
2. Klikk `+` paa en eller flere tilgjengelige badges.
3. Skriv i chat-boksen: `Dette er fantastisk, veldig bra!`
4. Trykk `Ctrl+Enter` eller klikk `Send`.
5. Bekreft at:
   - bruker-meldingen vises i feeden
   - bot-svar kommer etter kort delay
   - temperaturmaaler oppdateres
   - kommentarfeltet under maaler oppdateres
6. Skriv negativ melding: `Dette er daarlig og frustrerende`.
7. Bekreft at verdien gaar ned mot roed sone.

## Forventet resultat

1. Chat fungerer uten AI-endepunkt.
2. Feed viser input/output i riktig rekkefolge.
3. Gauge holder seg i intervallet 0-100.
4. Badge-valg flyttes mellom tilgjengelig og valgt.
5. Ingen runtime-feil i nettleser-konsoll.
