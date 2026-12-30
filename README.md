# CRM · Rekrutacja

[Otwórz demo](https://crm-cv-demo.vercel.app/) · [Portfolio](https://fullstack-studio.dev/#realizacje)

Wyszukaj „Oliwia”, otwórz przykładowe CV i sprawdź eksport CSV lub XLSX z dokumentem w paczce ZIP. Przycisk **Odśwież demo** przywraca stan początkowy.

To samodzielny demonstrator bez połączenia z bazą CRM i portalami. Rekordy, przykładowe PDF-y, adresy w domenie example.test i numery zaczynające się od 000 są fikcyjne. Nie dodawaj prawdziwych CV ani danych logowania. Integracje zewnętrzne są symulowane.

## Commands

```powershell
npm install
npm run dev
npm run build
```

## Safety rules

- Public builds always use demo mode; keep API keys and private data out of this project.
- Do not copy `.env`, `.vercel`, `storage`, `.portal-sessions`, `.portal-rpa-debug`, `.logs`, backups or real documents.
- Use only neutral candidates, companies, phone numbers, emails, notes and documents.
