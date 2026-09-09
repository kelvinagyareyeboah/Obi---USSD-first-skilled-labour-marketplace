# Obi

> **Skilled help, accessible to everyone.**

**Obi** is a USSD-first marketplace connecting customers with **verified skilled artisans across Ghana** — including plumbers, electricians, carpenters, tailors, and other service professionals.

Obi is designed around one simple principle:

**You shouldn't need a smartphone or internet connection to find trusted skilled help.**

Customers can simply dial a USSD code, select the service they need, choose their district, and get matched with an available artisan. Payments are handled securely through **Moolre**, with customer deposits held in **escrow** until the job is completed.

---

## 🚀 The Problem

Finding a reliable artisan in Ghana is often based on:

* Word of mouth
* WhatsApp groups
* Personal contacts
* Unverified recommendations
* Random phone numbers
* Informal payments

This creates problems for both customers and artisans.

### Customers struggle with:

* Finding trustworthy artisans
* Knowing whether an artisan is actually skilled
* Getting reliable pricing
* Risking money before work is completed
* Limited access when they don't have smartphones or internet

### Artisans struggle with:

* Finding consistent customers
* Building credibility
* Getting discovered outside their immediate network
* Receiving secure payments
* Establishing a trusted professional reputation

---

## 💡 The Solution

Obi creates a simple, accessible marketplace where customers can request skilled services **without downloading an app or using the internet**.

### How it works

```text
Customer
   │
   ▼
Dial USSD Code
   │
   ▼
Select Service
   │
   ▼
Select District
   │
   ▼
View / Receive Artisan Match
   │
   ▼
Confirm Request
   │
   ▼
Deposit Secured by Moolre
   │
   ▼
Artisan Completes Job
   │
   ▼
Customer Confirms Completion
   │
   ▼
Payment Released
```

---

## 📱 USSD-First

Obi is built for accessibility.

There is:

* ❌ No mobile app required
* ❌ No smartphone required
* ❌ No internet connection required
* ❌ No complicated registration process

A basic feature phone is enough to access Obi.

Customers interact with the marketplace through a familiar USSD flow.

### Example

```text
Welcome to Obi

1. Find an Artisan
2. My Requests
3. Account
4. Help

Select:
```

The customer can then choose:

```text
Select a Service

1. Plumbing
2. Electrical
3. Carpentry
4. Tailoring
5. Other
```

Followed by their district:

```text
Select your District

1. Accra
2. Tema
3. Madina
4. Adenta
5. Kasoa
...
```

Obi then handles the matching process and connects the customer with a suitable artisan.

---

## 🔐 Verified Artisans

Trust is at the core of Obi.

Artisans are verified before being listed on the marketplace.

Each artisan can have a profile containing information such as:

* Name
* Trade / Skill
* Location
* District
* Experience
* Verification status
* Customer ratings
* Completed jobs
* Availability

This allows Obi to build a marketplace where customers can confidently request professional services.

---

## 💰 Secure Payments with Escrow

Obi integrates **Moolre** to facilitate payments.

Instead of sending money directly to an artisan before the work begins, the customer's deposit is placed into **escrow**.

### Payment flow

```text
Customer
    │
    │ Deposit
    ▼
Moolre Escrow
    │
    │ Job Completed
    ▼
Customer Confirmation
    │
    ▼
Artisan Paid
```

This protects both sides:

**Customers** don't have to blindly hand money to an unknown artisan.

**Artisans** have confidence that funds have already been secured before starting the job.

---

## 🧑🏾‍🔧 Supported Artisans

Obi can support a wide range of skilled professionals, including:

| Category            | Examples                           |
| ------------------- | ---------------------------------- |
| 🔧 Plumbing         | Pipe repairs, installations, leaks |
| ⚡ Electrical        | Wiring, repairs, installations     |
| 🪚 Carpentry        | Furniture, doors, repairs          |
| 🧵 Tailoring        | Clothing, alterations, custom work |
| 🧱 Masonry          | Construction and repairs           |
| 🎨 Painting         | Interior and exterior painting     |
| ❄️ Appliance Repair | AC, refrigerators, appliances      |
| 🔩 Welding          | Metalwork and fabrication          |

The marketplace can expand into additional categories as Obi grows.

---

## 🎯 Target Users

### Customers

Obi is designed for anyone who needs reliable skilled help, particularly users who may not have access to smartphones or reliable internet connectivity.

### Artisans

Independent skilled workers can use Obi to:

* Find new customers
* Receive job requests
* Build their professional reputation
* Increase their visibility
* Receive secure payments

---

## 🌍 Why Obi?

Ghana has a large informal skilled-labor market, but discovering and trusting the right professional remains difficult.

Obi bridges this gap by combining:

**USSD + Artisan Verification + Location Matching + Escrow**

into one accessible marketplace.

The goal is to make finding skilled help as simple as:

> **Dial → Choose → Match → Pay → Get the job done.**

---

## 🏗️ Core Features

### Customer

* USSD service discovery
* Service category selection
* District-based matching
* Artisan recommendations
* Job requests
* Deposit payments
* Escrow protection
* Job status tracking
* Completion confirmation
* Artisan ratings

### Artisan

* Artisan registration
* Verification
* Skill/category selection
* Service area
* Availability management
* Job requests
* Job acceptance
* Job status updates
* Earnings tracking
* Customer ratings

### Platform

* Artisan verification
* Customer management
* Job management
* Location management
* Payment management
* Escrow management
* Dispute handling
* Ratings & reviews
* Marketplace analytics

---

## 🏛️ System Architecture

A possible Obi architecture:

```text
                    ┌─────────────────┐
                    │     Customer    │
                    │    USSD Phone   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   USSD Gateway  │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │   Obi Backend   │
                    │                 │
                    │ Matching Engine │
                    │ Job Management  │
                    │ User Management │
                    └───────┬─────────┘
                            │
              ┌─────────────┼─────────────┐
              │             │             │
              ▼             ▼             ▼
       ┌───────────┐ ┌────────────┐ ┌───────────┐
       │ Database  │ │   Moolre   │ │  Artisan  │
       │           │ │  Payments  │ │  Network  │
       └───────────┘ └────────────┘ └───────────┘
```

---

## 🔄 Job Lifecycle

A typical job follows this lifecycle:

```text
REQUESTED
    ↓
MATCHED
    ↓
ACCEPTED
    ↓
FUNDED
    ↓
IN_PROGRESS
    ↓
COMPLETED
    ↓
CONFIRMED
    ↓
PAID
```

If there is a problem, the job can enter:

```text
DISPUTED
```

and be handled through Obi's dispute-resolution process.

---

## 🛡️ Trust & Safety

Obi is designed with trust at every stage of the transaction.

Key mechanisms include:

* Artisan verification
* Location-based matching
* Customer ratings
* Transaction records
* Escrow payments
* Job status tracking
* Dispute resolution
* Fraud monitoring

---

## 📈 Future Vision

Obi's long-term vision is to become a **trusted digital infrastructure layer for Ghana's skilled-service economy**.

Future possibilities include:

* Mobile/web dashboard for artisans
* AI-powered artisan matching
* Smart pricing recommendations
* Artisan performance analytics
* Business accounts
* Recurring service bookings
* Emergency service requests
* Expansion across West Africa
* Credit and financial services for verified artisans

---

## 🗺️ Roadmap

### Phase 1 — MVP

* [ ] USSD customer flow
* [ ] Artisan registration
* [ ] Artisan verification
* [ ] Service categories
* [ ] District-based matching
* [ ] Job requests
* [ ] Moolre payment integration
* [ ] Escrow workflow
* [ ] Job completion confirmation

### Phase 2 — Marketplace

* [ ] Ratings & reviews
* [ ] Artisan dashboard
* [ ] Customer dashboard
* [ ] Dispute management
* [ ] Notifications
* [ ] Earnings management
* [ ] Marketplace analytics

### Phase 3 — Scale

* [ ] AI-powered matching
* [ ] Advanced pricing
* [ ] Emergency services
* [ ] Business accounts
* [ ] Nationwide expansion
* [ ] Regional expansion

---

## 🧰 Technology

The exact technology stack can evolve, but Obi's architecture can be built around:

* **USSD Gateway**
* **Backend API**
* **PostgreSQL / MongoDB**
* **Moolre**
* **REST APIs**
* **Location & district services**
* **Admin Dashboard**
* **Authentication & verification services**

---

## 🔑 Product Principles

### Accessibility

Technology should work for everyone — not only smartphone users.

### Trust

Every marketplace interaction should reduce uncertainty between customers and artisans.

### Simplicity

Finding a skilled professional should take minutes, not hours.

### Security

Customer and artisan payments should be protected throughout the transaction.

### Opportunity

Obi should help skilled artisans turn their skills into sustainable opportunities.

---

## 📄 License

This project is proprietary.

All rights reserved.

---

## 🌍 Obi

**Find skilled help. Anywhere. Without the internet.**

> **Dial. Match. Get it done.**

