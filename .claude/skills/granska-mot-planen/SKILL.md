---
name: granska-mot-planen
description: Jämför en frontendändring i Josefine CV & Portfolio med uppgiften eller planen och med AGENTS.md, med två separata granskarperspektiv. Använd när användaren uttryckligen begär granskning mot plan eller regler.
---

# Granska mot planen

1. Bestäm underlag: användarens uppgift eller angiven plan, `git diff HEAD` och nya filer från `git ls-files --others --exclude-standard`. Om ingen plan finns, granska mot den uttryckliga uppgiften; hitta inte på krav.
2. Kör två separata perspektiv: **Planen** (är önskat resultat faktiskt uppnått?) och **Reglerna** (bryter ändringen mot en konkret regel i `AGENTS.md`?). Använd vid tillgänglighet granskarna `plan-granskare` och `regel-granskare` i `.codex/agents/`; annars gör perspektiven själv. Starta inte underagenter utan användarens begäran om denna granskning.
3. Rapportera perspektiven var för sig. Varje fynd ska hänvisa till uppgift/plan eller regel och till relevant fil och rad. Skilj saknade delar från extra ändringar; extra arbete är inte automatiskt ett fel.
4. Kontrollera varje fynd mot koden innan någon rättning. Om användaren också bett om att åtgärda, rätta bekräftade fynd och kör relevanta kontroller igen.
