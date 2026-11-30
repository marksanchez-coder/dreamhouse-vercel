# DreamHouse — Project Requirements

**Source of truth:** [Project-Requirement.pdf](./Project-Requirement.pdf)  
Prepared for **HashKode** (Orlando, Florida, US) — [hashkode.com](https://www.hashkode.com/)

This markdown is a concise index of that PDF. Prefer the PDF for full wording.

> This repository ships a **POC**. The PDF describes the full product vision (including post-POC MVP and later phases).

---

## 1. Project overview

DreamHouse is a secure, blockchain-based platform for **fractional real estate investing**, combining:

- Blockchain tokenization for property ownership  
- AI/ML analytics for predictive investment insights  
- 3D & AR visualization for immersive property experiences  
- Gamification & NFT rewards for community engagement  

**Objectives**

- Invest in tokenized properties with low minimum capital  
- Automate dividend distribution and secure ownership via smart contracts  
- Provide actionable insights via AI/ML  
- Offer interactive 3D and AR property tours  
- Build a social, gamified platform for engagement  

---

## 2. Functional requirements

### 2.1 User management

- Registration / login with Web3 wallets (MetaMask, Coinbase Wallet)  
- KYC/AML with document upload and approval workflow  
- Multi-factor authentication  

### 2.2 Property management

- Listings with fractional token info, ROI, rental income, location  
- Admin dashboard to add/update properties  
- Filter/search (location, ROI, price, risk score)  

### 2.3 Token management

- Fractional ownership tokens per property  
- On-chain purchase and transaction management  
- Secondary market for trading (future phase)  
- Smart-contract dividend distribution  

### 2.4 AI / ML analytics

- Predictive ROI and rental yield forecasts  
- Risk scoring per property  
- Personalized portfolio recommendations  
- Alerts for market / portfolio events  

### 2.5 3D / AR visualization

- Interactive 3D walkthroughs  
- AR preview for mobile  
- Overlays for analytics, token info, ownership  

### 2.6 Community & gamification

- Forums, discussion, Q&A  
- Property ratings and reviews  
- Achievement badges, progress tracking, NFT rewards  

### 2.7 Reporting & dashboard

- Portfolio holdings, transactions, dividends  
- Visual AI insights and property performance  
- Downloadable tax / investment reports  

### 2.8 Notifications & support

- Email, in-app, and push notifications  
- AI-powered chatbot for support / FAQ  
- Ticket submission and tracking  

---

## 3. Non-functional requirements

| Category | Requirement |
|----------|-------------|
| Security | End-to-end encryption, secure wallet integration, smart contract audits, MFA |
| Performance | Dashboard load &lt; 2s, 99.9% uptime |
| Scalability | Thousands of concurrent users and token transactions |
| Reliability | Automated backups, failover |
| Compliance | KYC/AML, GDPR / US privacy |
| Usability | Intuitive UI, mobile-friendly, WCAG 2.1 |
| Interoperability | Multi-chain support, third-party APIs |
| Maintainability | Modular architecture, clear developer docs |

---

## 4. Integration requirements

- Web3 wallets (MetaMask, Coinbase Wallet)  
- Fiat payment gateways (fiat → token)  
- Oracles for property values / rental rates  
- Push notification services  
- AR/VR APIs for mobile visualization  

---

## 5. Technical architecture (target)

| Layer | Stack |
|-------|--------|
| Front-end | React / Next.js, Tailwind CSS |
| Back-end | Node.js / Python, GraphQL API |
| Database | PostgreSQL / MongoDB; IPFS for token metadata |
| Blockchain | Ethereum / Polygon / Solana (multi-chain) |
| Smart contracts | Solidity / Rust (audited) |
| AI / ML | Python (TensorFlow, PyTorch), AWS SageMaker |
| 3D / AR | Three.js, Babylon.js, Unity WebGL |
| Analytics | Custom dashboards, Power BI / Looker |

---

## 6. Milestones (from requirements PDF)

| Phase | Timeline | Key deliverables |
|-------|----------|------------------|
| **1 — Core Platform MVP** | 1–3 months | Home, Browse Properties, Property Detail, Invest/Purchase, Portfolio Dashboard, Legal/Support |
| **2 — AI / ML Integration** | 3–6 months | Predictive analytics, ROI forecasts, risk notifications, portfolio insights |
| **3 — 3D / AR Visualization** | 4–8 months | Interactive 3D models, AR mobile previews |
| **4 — Advanced Blockchain** | 3–6 months (overlap) | Automated dividends, secondary market, multi-chain, security audits |
| **5 — Social & Gamification** | 2–4 months | Forums, ratings, NFT badges, achievements |

---

## 7. Success criteria

- Core investment + dashboard launched (MVP target in PDF)  
- AI/ML insights useful for predictive guidance  
- 3D/AR immersive and stable across devices  
- Smart contracts secure and audited  
- Community metrics: forum activity, NFT badge adoption, gamification completion  

## 8. Future enhancements

- Secondary token market for liquidity  
- Multi-language support  
- Mobile app with push + AR/VR tours  
- AI portfolio optimization across asset classes  

---

## POC status vs PDF

This codebase is a **POC** demonstrating parts of Phase 1–3 (marketing UI, browse/detail, 3D demo, wallet connect scaffold, demo share contract, rule-based chatbot). Full KYC, audited production contracts, AR, GraphQL, and gamification remain on the PDF roadmap.
