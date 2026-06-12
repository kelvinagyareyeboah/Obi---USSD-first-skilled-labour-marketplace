<div align="center">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Moolre-API-1D9E75?style=flat-square"/>
  <img src="https://img.shields.io/badge/Africa's%20Talking-USSD%20%2B%20SMS-7F77DD?style=flat-square"/>
  <img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase&logoColor=white"/>
  <img src="https://img.shields.io/badge/Moolre%20Startup%20Cup-2026-EF9F27?style=flat-square&logo=trophy"/>
</div>

<br/>

<div align="center">
  <h1>🔧 Obi</h1>
  <p><strong>Trust infrastructure for Ghana's informal labour economy</strong></p>
  <p><em>No app. No internet. No smartphone required.</em></p>
</div>

---

A USSD-first marketplace where any Ghanaian can hire a verified skilled artisan and pay securely. Moolre locks the deposit in escrow. The artisan shows up. Job done — payout fires instantly to their MoMo wallet.

---

## ⚡ How it works

```
01 📲  Customer dials USSD   →  picks job type + district
02 🔒  Deposit locked        →  Moolre Collections (escrow)
03 💬  Artisan matched       →  SMS alert via Africa's Talking
04 ✅  Job completed         →  Moolre Disbursements fires payout
```

No trust required between strangers. The money moves only when both sides confirm.

---

## 🛠 Tech stack

| | Tool | Role |
|---|---|---|
| 🖥 | **Express** | REST API server |
| 🗄 | **Supabase** | Database + auth |
| 💳 | **Moolre** | Collections + Disbursements |
| 📱 | **Africa's Talking** | USSD + SMS |

---

## 🚀 Setup

**1. Install dependencies**
```bash
git clone https://github.com/your-team/obi-backend
cd obi-backend
npm install
```

**2. Configure environment**
```bash
cp .env.example .env
# Fill in your Supabase, Moolre, and Africa's Talking keys
```

**3. Set up the database**

Paste `supabase_schema.sql` into your Supabase SQL editor and run it.

**4. Start the server**
```bash
npm run dev
# Server starts on port 3000
```

**5. Expose for USSD testing**
```bash
npx ngrok http 3000
# Paste the ngrok URL into your Africa's Talking USSD webhook
```

### Keys you need

- 🟢 **Supabase** — free project at [supabase.com](https://supabase.com)
- 🟢 **Moolre** — sandbox keys from the Moolre developer dashboard
- 🟢 **Africa's Talking** — free sandbox at [africastalking.com](https://africastalking.com)

---

## 🔌 API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/ussd` | Africa's Talking webhook — full USSD flow |
| `GET` | `/api/jobs` | All jobs — for the dashboard |
| `POST` | `/api/jobs/:id/complete` | Mark done, fire Moolre disbursement |
| `POST` | `/api/jobs/:id/dispute` | Raise a dispute, hold payment |
| `GET` | `/api/artisans` | List artisans — filter by district or job type |
| `POST` | `/api/artisans` | Register a new artisan |
| `PATCH` | `/api/artisans/:id/availability` | Toggle artisan availability |
| `GET` | `/health` | Health check |

---

## 📁 Project structure

```
obi-backend/
├── src/
│   ├── config/
│   │   ├── env.js                  # Environment variables
│   │   └── supabase.js             # Supabase client
│   ├── controllers/
│   │   ├── ussdController.js       # Full USSD menu logic ← start here
│   │   ├── jobController.js        # Job completion + disputes
│   │   └── artisanController.js    # Registration + availability
│   ├── services/
│   │   ├── moolre.js               # Collections + Disbursements
│   │   ├── africastalking.js       # SMS sending
│   │   └── matching.js             # Match artisan by district + job type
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

## 🛡 Dispute resolution

If a customer refuses to release payment after job completion, either party can raise a dispute. Payment is held and reviewed manually within 48 hours. If no response from either side within 48 hours of job completion, payment auto-releases to the artisan.

---

## 🌍 The bigger vision

> Every transaction on Obi builds a payment history for artisans who have never had a bank account. Over time that history becomes a credit score — onboarding the informal economy into financial identity, one job at a time.

**Ghana first. West Africa next.**

---

<div align="center">
  <sub>Built for Moolre Startup Cup 2026 &nbsp;·&nbsp; Ghana's informal economy deserves trust infrastructure.</sub>
</div>
