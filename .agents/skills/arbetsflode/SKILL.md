---
name: arbetsflode
description: Planera, implementera och verifiera en större frontendändring i Josefine CV & Portfolio. Använd vid nya sektioner, ombyggd layout eller flera sammanhängande projektändringar; inte för en enkel länk- eller textändring.
---

# Arbetsflöde för frontend

1. Läs `AGENTS.md`, uppgiften och berörda komponenter, projektdata och språkfiler. Skriv en kort plan med synligt resultat och berörda filer. Fråga bara om ett beslut som inte går att härleda ur uppgiften.
2. Bygg avgränsat. Håll svenska och engelska texter i synk. Använd befintlig design och bildhantering.
3. Kontrollera relevanta filer med TypeScript och ESLint. Kör produktionsbygge när ändringen påverkar routing, konfiguration eller flera vyer.
4. För synliga ändringar, använd `$granska-i-appen` när webbläsare finns. Redovisa uttryckligen om visuell kontroll inte kunde göras.
5. Sammanfatta resultat och kvarstående begränsningar. Kör `$granska-mot-planen` eller `$granska-kritiskt` när användaren ber om respektive granskning; granskare ersätter inte egna kontroller.
