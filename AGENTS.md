# Agentregler för Josefine CV & Portfolio

## Projektet

En publik, tvåspråkig portfolio byggd med Next.js 16 (App Router), React 19, TypeScript och Tailwind CSS 4. Den visar CV, utvecklingsresa och projekt. Hosting är Vercel. Det finns ingen databas, autentisering eller serverlagrad användardata; inför inte sådant utan en uttrycklig uppgift.

## Struktur och innehåll

- `src/app/` innehåller sidor, layout och global CSS. Återanvändbara vyer ligger i `src/components/`.
- Projektordning, kategorier, bilder och externa länkar finns i `src/components/portfolio.tsx`. Ändra projekt där, inte i flera separata listor.
- Visningstexter finns i `src/locales/langs/se.json` och `en.json`. Uppdatera båda språk när en text eller ett projekt ändras. Svenska är standardspråk. Behåll etablerade översättningsnycklar när möjligt.
- Statisk media finns i `public/`. Använd `next/image` för bilder i UI med korrekt `alt` och `sizes`. Bildfiler som refereras måste finnas och följa med i Git. Bevara Next.js bildoptimering för Vercel om inte statisk export uttryckligen krävs.
- Behåll den mörka visuella profilen, responsiv layout och fungerande tangentbordsnavigering. Kontrollera särskilt mobilbredder och läsbar kontrast vid UI-ändringar.
- Externa projektlänkar och kodlänkar ska peka på rätt destination och öppnas säkert i ny flik enligt befintligt mönster.
- Använd klientkomponenter bara där interaktivitet eller i18n kräver det. Kontrollera installerad Next.js-dokumentation i `node_modules/next/dist/docs/` vid osäkerhet om versionsspecifika API:er.

## Arbetsflöde

- Läs berörda filer och håll ändringen avgränsad. Använd `$arbetsflode` för större frontenduppgifter.
- Validera med `npx tsc --noEmit` och `npx eslint <ändrade kodfiler>` när de är relevanta. Kör `npm run build` vid ändringar som kan påverka bygge, routing eller Next-konfiguration. Skriptet `npm run lint` är för närvarande inte användbart eftersom det kör `next lint`.
- För synliga ändringar, granska sidan i mobil- och datorstorlek när webbläsaråtkomst finns. Använd `$granska-i-appen` för en fullständig visuell kontroll.
- För en uttrycklig granskning mot uppgift och reporegler, använd `$granska-mot-planen`. För bredare kvalitetsgranskning, använd `$granska-kritiskt`.
- Ändra inte privata inställningar i `.claude/settings.local.json`. Committa eller pusha inte om användaren inte ber om det.

## Klart betyder

Beskriv vad som ändrats, vilken kontroll som faktiskt körts och eventuella kvarstående begränsningar. Låt inte en lyckad byggprocess ersätta en visuell kontroll när utseendet är själva uppgiften.
