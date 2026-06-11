# Obi

> Trust infrastructure for Ghana's informal labour economy

Obi is a USSD-first marketplace connecting customers to verified skilled artisans — plumbers, electricians, carpenters, tailors — across Ghana. No app, no internet, no smartphone required. A customer dials a code, picks a job type and district, and Moolre locks their deposit in escrow. When the job is done, one confirmation releases the payout straight to the artisan's mobile money wallet.

Built for **Moolre Startup Cup 2026**.

---

## How it works

```
Customer dials USSD
  → Picks job type + district
    → Moolre Collections locks deposit
      → Artisan matched + notified via SMS
        → Job completed
          → Moolre Disbursements releases payout to artisan's MoMo
```

---

## Tech stack

| Layer | Tool |
|---|---|
| Server | Node.js + Express |
| Database | Supabase |
| Payments | Moolre API (Collections + Disbursements) |
| USSD + SMS | Africa's Talking |

---

## Setup

1. Clone the repo and run `npm install`
2. Copy `.env.example` to `.env` and fill in your keys
3. Paste `supabase_schema.sql` into your Supabase SQL editor and run it
4. Run `npm run dev` — server starts on port 3000
5. Expose your local server with `npx ngrok http 3000` and paste the URL into your Africa's Talking USSD webhook

### Keys you need

- **Supabase** — free project at [supabase.com](https://supabase.com)
- **Moolre** — sandbox keys from the Moolre developer dashboard
- **Africa's Talking** — free sandbox at [africastalking.com](https://africastalking.com)

---

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/ussd` | Africa's Talking webhook — entire USSD flow |
| `GET` | `/api/jobs` | All jobs — for the dashboard |
| `POST` | `/api/jobs/:id/complete` | Mark job done, fire Moolre disbursement |
| `POST` | `/api/jobs/:id/dispute` | Raise a dispute, hold payment |
| `GET` | `/api/artisans` | List artisans — filter by district or job type |
| `POST` | `/api/artisans` | Register a new artisan |
| `PATCH` | `/api/artisans/:id/availability` | Toggle artisan availability |
| `GET` | `/health` | Health check |

---

## Project structure

```
obi-backend/
├── src/
│   ├── config/
│   │   ├── env.js           # Environment variables
│   │   └── supabase.js      # Supabase client
│   ├── controllers/
│   │   ├── ussdController.js    # Full USSD menu logic
│   │   ├── jobController.js     # Job completion + disputes
│   │   └── artisanController.js # Artisan registration + availability
│   ├── services/
│   │   ├── moolre.js            # Collections + Disbursements
│   │   ├── africastalking.js    # SMS sending
│   │   └── matching.js          # Artisan matching by district + job type
│   ├── routes/
│   │   ├── ussd.js
│   │   ├── jobs.js
│   │   └── artisans.js
│   ├── app.js
│   └── server.js
├── supabase_schema.sql
├── .env.example
└── package.json
```

---

## Dispute resolution

If a customer refuses to release payment after a job is completed, the artisan can flag the job. Payment is held and a manual review is triggered within 48 hours. If no response from either party within 48 hours of job completion, the payment auto-releases to the artisan.

---

## The bigger vision

Every transaction on Obi builds a payment history for artisans who have never had a bank account. Over time that history becomes a credit score — onboarding the informal economy into financial identity, one job at a time.

---

*Ghana's informal economy deserves trust infrastructure.*
