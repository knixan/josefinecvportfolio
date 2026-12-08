---
name: granska-kritiskt
description: Granska en ändring i Josefine CV & Portfolio kritiskt för UI/UX, tillgänglighet, översättningar, bilder, länkar och prestanda. Använd när användaren ber om kritisk granskning eller review av frontendändringar.
---

# Kritisk frontendgranskning

Granska angiven diff eller, om ingen anges, arbetskopians ändringar inklusive nya filer. Läs relevanta komponenter och båda språkfilerna. Fokusera på fel som påverkar besökaren:

- Mobil layout, läsbarhet, kontrast, fokusordning och tangentbordsstyrning.
- Svensk och engelsk text som saknas, skiljer sig sakligt eller visar råa översättningsnycklar.
- Trasiga projektlänkar, fel projektbild, saknade bildfiler, fel `alt`/`sizes` eller onödigt tunga bilder.
- Navigation, modaler, filtrering och nedladdningar som inte fungerar eller blockerar sidan.
- Next.js- och Vercel-specifika regressionsrisker som kan beläggas i kod eller byggresultat.

Rapportera bara konkreta, verifierbara fynd med fil och rad, allvarlighetsgrad och kort följd för besökaren. Skilj på bekräftade fel och sådant som kräver webbläsartest. Hitta inte på databas- eller auth-krav för denna statiska portfolio. Ändra inga filer om uppgiften bara är granskning.
