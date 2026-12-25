# Citrus Leads

Public website for Citrus Leads, a month-to-month lead-generation subscription for independent HVAC companies in Orlando and Central Florida.

- Founder: Kenny Mitchell
- Service area: Orange, Seminole, Osceola, and Brevard counties
- Email: kenny@citrusleads.com
- Phone: (321) 749-0116

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

Inquiry submissions are stored in Postgres when `DATABASE_URL` is set, and in local PGlite otherwise.

## Production build

```bash
npm run build
npm start
```
