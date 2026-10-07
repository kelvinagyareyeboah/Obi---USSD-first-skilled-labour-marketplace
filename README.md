<div align="center">

# 🛠️ Obi

### Skilled artisans, one dial away.

**A USSD-first marketplace connecting customers to verified plumbers, electricians, carpenters and tailors across Ghana.**
No app. No internet. No smartphone.

<br/>

![Status](https://img.shields.io/badge/status-in%20development-orange?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-USSD-blue?style=for-the-badge&logo=gsmarena&logoColor=white)
![Payments](https://img.shields.io/badge/payments-Moolre%20Escrow-brightgreen?style=for-the-badge)
![Made in Ghana](https://img.shields.io/badge/made%20in-Ghana%20%F0%9F%87%AC%F0%9F%87%AD-red?style=for-the-badge)

![License](https://img.shields.io/badge/license-MIT-yellow?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)
![Node](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)
![Postgres](https://img.shields.io/badge/postgres-15-336791?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/redis-sessions-DC382D?style=flat-square&logo=redis&logoColor=white)
![Contributions](https://img.shields.io/badge/contributions-open-blueviolet?style=flat-square)

[📞 How it works](#-how-it-works) · [✨ Features](#-features) · [🏗️ Architecture](#%EF%B8%8F-architecture) · [🚀 Getting started](#-getting-started) · [🗺️ Roadmap](#%EF%B8%8F-roadmap) · [🤝 Contributing](#-contributing)

</div>

---

## 📖 About

Millions of Ghanaians need a reliable plumber, electrician, carpenter or tailor, but finding one means asking around, trusting strangers, and paying upfront with no protection. Meanwhile most marketplace apps assume a smartphone and a data plan.

**Obi** removes both barriers. Any phone that can dial a code can book a verified artisan, and the customer's deposit is held safely in **escrow** until the job is done.

| 😣 The problem | ✅ The Obi answer |
| --- | --- |
| Hard to find trustworthy artisans | Every artisan is **verified** before listing |
| Paying upfront means risk of no-shows | Deposit **locked in escrow** via Moolre |
| Apps need smartphones and data | **USSD** works on any phone, no internet |
| Informal, untracked bookings | Every job has a **reference and a record** |

---

## 📞 How it works

```text
┌──────────────────────────────────────────────┐
│  Customer dials  *XXX#                       │
├──────────────────────────────────────────────┤
│  Welcome to Obi                              │
│  1. Book an artisan                          │
│  2. My jobs                                  │
│  3. Help                                     │
├──────────────────────────────────────────────┤
│  > 1                                         │
│  Select job type:                            │
│  1. Plumber   2. Electrician                 │
│  3. Carpenter 4. Tailor                      │
├──────────────────────────────────────────────┤
│  > 1                                         │
│  Select district:                            │
│  1. Osu  2. Madina  3. Tema ...              │
├──────────────────────────────────────────────┤
│  > 2                                         │
│  Plumber in Madina - deposit GHS XX          │
│  1. Confirm & pay    2. Cancel               │
├──────────────────────────────────────────────┤
│  > 1   ->  Mobile Money prompt               │
│  Deposit locked in escrow 🔒                 │
└──────────────────────────────────────────────┘
```

### The journey

1. 📲 **Dial** the Obi USSD code.
2. 🔧 **Pick** a job type (plumbing, electrical, carpentry, tailoring).
3. 📍 **Choose** your district.
4. 💳 **Confirm** and approve the Mobile Money prompt. **Moolre** locks the deposit in escrow.
5. 🤝 **Match:** a verified artisan in that district is notified and accepts the job.
6. ✅ **Complete:** once the job is done and confirmed, escrow releases payment to the artisan.
7. ⚖️ **Dispute?** Funds stay held while the issue is reviewed.

---

## ✨ Features

- 📵 **USSD-first:** works on feature phones, with zero data required
- 🛡️ **Verified artisans:** onboarding checks before anyone can take jobs
- 🔒 **Escrow payments:** deposits held by Moolre until completion
- 📍 **District matching:** artisans are matched by location
- 💬 **SMS notifications:** booking confirmations, artisan acceptance, payment release
- 🧾 **Job tracking:** reference codes and job history from the USSD menu
- 🌍 **Multi-language ready:** menu strings kept separate for local language support
- ⚡ **Session handling:** fast, stateful USSD sessions with timeouts handled gracefully

---

## 🏗️ Architecture

```text
 ┌─────────────┐   USSD    ┌──────────────┐
 │  Customer   │ ────────► │ USSD Gateway │
 │ (any phone) │ ◄──────── │  (Telco/Agg) │
 └─────────────┘           └──────┬───────┘
                                  │ HTTP callback
                                  ▼
                        ┌───────────────────┐        ┌──────────┐
                        │     Obi API       │ ◄────► │  Redis   │
                        │ (menu + sessions) │        │ sessions │
                        └───┬───────────┬───┘        └──────────┘
                            │           │
                  ┌─────────▼───┐   ┌───▼──────────┐
                  │ PostgreSQL  │   │   Moolre     │
                  │ users, jobs │   │ escrow + MoMo│
                  │  artisans   │   └──────────────┘
                  └─────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │ SMS provider │
                     └──────────────┘
```

### Tech stack

| Layer | Technology |
| --- | --- |
| 📡 Channel | USSD via telco / aggregator callback |
| ⚙️ Backend | Node.js |
| 🗄️ Database | PostgreSQL |
| ⚡ Sessions | Redis |
| 💰 Payments & escrow | [Moolre](https://moolre.com) |
| 💬 Notifications | SMS provider |

> 📝 Adjust this table to match your actual stack.

---

## 🚀 Getting started

### Prerequisites

- 🟢 Node.js 18 or newer
- 🐘 PostgreSQL 15
- 🔴 Redis
- 🔑 A Moolre merchant account and API credentials
- 📡 A USSD short code from a telco or aggregator

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/obi.git
cd obi

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env

# 4. Run database migrations
npm run migrate

# 5. Start the dev server
npm run dev
```

### Environment variables

| Variable | Description |
| --- | --- |
| `PORT` | Server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `MOOLRE_API_KEY` | Moolre API credential |
| `MOOLRE_WEBHOOK_SECRET` | Secret to verify Moolre webhooks |
| `USSD_SHORTCODE` | Your assigned USSD code |
| `SMS_API_KEY` | SMS provider credential |

### Testing the USSD flow locally

Point your aggregator's callback URL to your dev server (use a tunnel such as ngrok), or simulate a request:

```bash
curl -X POST http://localhost:3000/ussd \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "test-123",
    "msisdn": "233200000000",
    "input": "1"
  }'
```

---

## 🔧 Supported services

| Icon | Service | Status |
| :---: | --- | :---: |
| 🚰 | Plumbing | ✅ Live |
| 💡 | Electrical | ✅ Live |
| 🪚 | Carpentry | ✅ Live |
| 🧵 | Tailoring | ✅ Live |
| 🧱 | Masonry | 🕒 Planned |
| 🎨 | Painting | 🕒 Planned |

---

## 🔐 Payments & escrow flow

```text
 Customer pays deposit ──► Moolre escrow (held)
                                 │
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
        Job completed       Job cancelled       Dispute raised
              │                  │                  │
       Release to artisan   Refund customer    Hold & review
```

- Deposits are never held by Obi directly. They sit in **Moolre escrow**.
- Webhooks update job status when payment is confirmed, released or refunded.
- All webhook payloads are signature-verified.

---

## 🗺️ Roadmap

- [x] USSD booking flow (job type, district, payment)
- [x] Moolre escrow integration
- [x] Artisan verification workflow
- [ ] 🌐 Local language menus (Twi, Ga, Ewe, Hausa)
- [ ] ⭐ Post-job ratings via USSD
- [ ] 🧑‍🔧 Artisan USSD dashboard (accept jobs, view earnings)
- [ ] 📊 Admin dashboard for verification and disputes
- [ ] 🗺️ Expansion to more districts and regions
- [ ] 🧱 More trades (masonry, painting, welding)

---

## 🤝 Contributing

Contributions are welcome! 💚

1. 🍴 Fork the repository
2. 🌱 Create a branch: `git checkout -b feature/amazing-feature`
3. 💾 Commit your changes: `git commit -m "Add amazing feature"`
4. 📤 Push: `git push origin feature/amazing-feature`
5. 🔁 Open a Pull Request

Please keep USSD menu text short, since screens are limited to roughly 160 characters.

---

## 🛡️ Security

Found a vulnerability? Please **do not** open a public issue. Email **security@your-domain.com** instead.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

**Built with ❤️ in Ghana 🇬🇭 for every artisan and every customer, smartphone or not.**

⭐ Star this repo if you believe in inclusive tech!

</div>
