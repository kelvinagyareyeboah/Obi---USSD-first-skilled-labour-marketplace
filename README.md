# Obi 🇬🇭

### USSD-first marketplace for trusted skilled artisans in Ghana

**Obi** connects customers with verified skilled artisans — plumbers, electricians, carpenters, tailors, and more — without requiring a smartphone, mobile app, or internet connection.

> **No app. No internet. No smartphone required. Just dial, choose, and get the job done.**

---

## 🚀 What is Obi?

Obi is a **USSD-first service marketplace** built for the realities of everyday life in Ghana.

Finding a reliable artisan can be difficult. Customers often depend on word-of-mouth recommendations, while skilled artisans struggle to consistently find customers.

Obi bridges the gap.

A customer simply:

1. 📞 **Dials the Obi USSD code**
2. 🔧 **Selects the type of service they need**
3. 📍 **Selects their district**
4. 💰 **Pays a deposit**
5. 🔒 **Moolre holds the deposit in escrow**
6. 👷 **A verified artisan is matched to the job**
7. ✅ **The job is completed**
8. 💵 **Payment is released**

The entire experience can happen through a basic mobile phone.

---

## 🎯 The Problem

Millions of people rely on skilled artisans for everyday services:

* Plumbing
* Electrical work
* Carpentry
* Tailoring
* Masonry
* Painting
* Appliance repair
* Welding
* And many others

But the current process is often fragmented.

### For customers

* Difficult to find trustworthy artisans
* Unclear pricing
* Limited accountability
* Reliance on personal referrals
* Risk of paying before work is completed
* Internet and smartphone requirements exclude many people

### For artisans

* Finding customers is inconsistent
* Limited digital presence
* Difficult to build trust with new customers
* Payments can be uncertain
* Existing platforms may require smartphones and data

---

## 💡 The Solution

Obi creates a simple, accessible marketplace where **trust and access are built into the transaction**.

### Customer journey

```text
Customer
   │
   ▼
Dial USSD
   │
   ▼
Select Service
   │
   ▼
Select District
   │
   ▼
Describe / Confirm Job
   │
   ▼
Pay Deposit
   │
   ▼
Moolre Escrow
   │
   ▼
Match Verified Artisan
   │
   ▼
Job Completed
   │
   ▼
Confirm Completion
   │
   ▼
Release Payment
```

---

## 📱 USSD-First

Obi is designed around **USSD rather than a mobile application**.

That means customers don't need:

* ❌ A smartphone
* ❌ Mobile data
* ❌ An internet connection
* ❌ An app download
* ❌ An account on a traditional marketplace

They only need a mobile phone capable of dialing USSD.

Example:

```text
*XXX#

Welcome to Obi

1. Find an Artisan
2. My Jobs
3. My Payments
4. Help

Select:
```

### Service selection

```text
Select a service:

1. Plumbing
2. Electrical
3. Carpentry
4. Tailoring
5. Painting
6. Other

Select:
```

### Location selection

```text
Select your district:

1. Accra Metropolitan
2. La Nkwantanang
3. Ayawaso West
4. Ga East
5. Tema
6. Other

Select:
```

---

## 🔒 Payments & Escrow

Obi uses **Moolre** to facilitate payment and escrow.

Instead of paying an artisan directly upfront:

```text
Customer
   │
   │ Deposit
   ▼
Moolre
   │
   │ Locked in escrow
   ▼
Obi Marketplace
   │
   │ Job completed
   ▼
Customer confirms
   │
   │ Release
   ▼
Artisan
```

This creates a safer transaction for both sides.

### Why escrow?

**For customers**

* Deposit isn't immediately handed to the artisan
* Payment can be tied to job completion
* Creates accountability

**For artisans**

* Customer has already committed funds
* Reduced risk of completing work for a customer who cannot pay
* Clearer payment process

> **Note:** The exact escrow, settlement, refund, dispute, and fee flows should follow Moolre's supported capabilities and applicable Ghanaian payment regulations.

---

## 👷 Verified Artisans

Obi is not simply a directory of phone numbers.

Artisans go through a verification process before being listed.

Potential verification information includes:

* Full name
* Phone number
* Service category
* District
* Years of experience
* Identification information
* References
* Work history
* Customer ratings
* Verification status

Example artisan profile:

```text
OBI ARTISAN

Name: Kwame A.
Trade: Plumbing
District: Accra Metropolitan
Experience: 8 years

Verification: ✓ Verified
Jobs completed: 47
Rating: 4.8/5
```

---

## 🏗️ Core Features

### Customer

* [x] USSD service discovery
* [x] Service category selection
* [x] District-based matching
* [x] Deposit payments
* [x] Escrow-based transactions
* [x] Job tracking
* [x] Artisan verification
* [ ] Customer ratings
* [ ] Dispute management
* [ ] SMS notifications

### Artisan

* [ ] Artisan onboarding
* [ ] Identity verification
* [ ] Service registration
* [ ] District registration
* [ ] Job acceptance
* [ ] Job status updates
* [ ] Earnings tracking
* [ ] Customer ratings
* [ ] Withdrawal / settlement

### Platform

* [ ] Artisan management
* [ ] Job management
* [ ] Payment management
* [ ] Escrow management
* [ ] Dispute resolution
* [ ] Admin dashboard
* [ ] Analytics
* [ ] Fraud detection
* [ ] Notifications

---

## 🧱 Architecture

A possible Obi architecture:

```text
                         ┌─────────────────┐
                         │    Customer     │
                         │  Basic Phone    │
                         └────────┬────────┘
                                  │
                                 USSD
                                  │
                                  ▼
                         ┌─────────────────┐
                         │   USSD Gateway  │
                         └────────┬────────┘
                                  │
                                  ▼
                    ┌─────────────────────────┐
                    │      Obi Backend        │
                    │                         │
                    │ • Users                 │
                    │ • Artisans              │
                    │ • Jobs                  │
                    │ • Matching              │
                    │ • Payments              │
                    │ • Escrow                │
                    │ • Notifications         │
                    └───────┬─────────┬───────┘
                            │         │
                 ┌──────────┘         └──────────┐
                 ▼                               ▼
        ┌─────────────────┐             ┌─────────────────┐
        │     Moolre      │             │    Database     │
        │ Payments/Escrow │             │                 │
        └─────────────────┘             └─────────────────┘
                                                │
                                                ▼
                                        ┌─────────────────┐
                                        │    Artisans     │
                                        │     Network     │
                                        └─────────────────┘
```

---

## 🛠️ Tech Stack

The exact implementation can evolve, but the platform is designed around:

| Layer              | Technology               |
| ------------------ | ------------------------ |
| Customer interface | USSD                     |
| Payments           | Moolre                   |
| Backend            | TBD                      |
| Database           | TBD                      |
| API                | REST / JSON              |
| Notifications      | SMS                      |
| Admin interface    | Web                      |
| Authentication     | Phone number + OTP / PIN |
| Hosting            | TBD                      |

---

## 📂 Project Structure

A potential project structure:

```text
obi/
├── backend/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── utils/
│
├── ussd/
│   ├── flows/
│   ├── handlers/
│   └── menus/
│
├── payments/
│   ├── moolre/
│   ├── escrow/
│   └── webhooks/
│
├── notifications/
│   ├── sms/
│   └── templates/
│
├── admin/
│   └── dashboard/
│
├── database/
│   ├── migrations/
│   └── seeds/
│
├── tests/
│
├── .env.example
├── README.md
└── package.json
```

---

## 🔄 Job Lifecycle

A job can move through the following states:

```text
CREATED
   │
   ▼
DEPOSIT_PENDING
   │
   ▼
FUNDED
   │
   ▼
ARTISAN_MATCHED
   │
   ▼
ARTISAN_ACCEPTED
   │
   ▼
IN_PROGRESS
   │
   ▼
COMPLETED
   │
   ▼
CUSTOMER_CONFIRMED
   │
   ▼
PAYMENT_RELEASED
```

Possible exception states:

```text
CANCELLED
DISPUTED
REFUNDED
EXPIRED
```

---

## 🔐 Trust & Safety

Trust is a core part of Obi.

The platform should support:

* Artisan verification
* Transaction records
* Escrow-based payments
* Customer confirmation
* Artisan ratings
* Dispute resolution
* Fraud monitoring
* Account protection
* Audit logs

Sensitive information should be stored and handled according to applicable data-protection and financial regulations.

---

## 🇬🇭 Built for Ghana

Obi is designed around the way people already use mobile phones and mobile money in Ghana.

The goal isn't to force everyone onto a smartphone.

The goal is to make **access to trusted skilled services as simple as dialing a number**.

```text
                 OBI

      Find trusted skilled help
              ↓
         Dial a code
              ↓
       Choose a service
              ↓
        Choose a district
              ↓
       Secure the deposit
              ↓
       Get the job done
```

---

## 🗺️ Roadmap

### Phase 1 — MVP

* [ ] USSD customer flow
* [ ] Customer registration
* [ ] Artisan registration
* [ ] Artisan verification
* [ ] Service categories
* [ ] District-based matching
* [ ] Moolre payment integration
* [ ] Deposit / escrow workflow
* [ ] Basic job lifecycle
* [ ] SMS notifications

### Phase 2 — Trust & Operations

* [ ] Ratings and reviews
* [ ] Dispute management
* [ ] Artisan performance metrics
* [ ] Admin dashboard
* [ ] Fraud detection
* [ ] Automated notifications
* [ ] Better matching

### Phase 3 — Scale

* [ ] More districts
* [ ] More artisan categories
* [ ] Improved matching algorithms
* [ ] Business accounts
* [ ] Repeat-service workflows
* [ ] Optional web/mobile interfaces

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/my-feature
```

3. Make your changes
4. Run tests

```bash
npm test
```

5. Commit your changes

```bash
git commit -m "feat: add artisan matching"
```

6. Push your branch

```bash
git push origin feature/my-feature
```

7. Open a Pull Request

---

## 🔑 Environment Variables

Create a `.env` file based on `.env.example`.

```env
PORT=3000

DATABASE_URL=

MOOLRE_API_KEY=
MOOLRE_SECRET=
MOOLRE_WEBHOOK_SECRET=

USSD_SERVICE_CODE=

SMS_API_KEY=
SMS_SENDER_ID=
```

**Never commit secrets or production credentials to Git.**

---

## 📜 License

This project is currently proprietary unless otherwise specified.

---

## 🌍 Vision

> **Obi exists to make trusted skilled services accessible to anyone with a phone.**

From a leaking tap in Accra to a tailor in Kumasi, a carpenter in Tamale, or an electrician in Tema — **Obi makes finding trusted help as simple as dialing a code.**

**No app. No internet. No smartphone. Just Obi. 🇬🇭**

