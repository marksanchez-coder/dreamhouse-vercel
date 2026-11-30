# DreamHouse — White Paper & Roadmap

**Source of truth:** [Project-Roadmap.pdf](./Project-Roadmap.pdf)  
Prepared for **HashKode** (Orlando, Florida, US) — [hashkode.com](https://www.hashkode.com/)

This markdown indexes that PDF. Prefer the PDF for full narrative.

> Repo status: **POC**. The PDF roadmap covers MVP launch through community/NFT phases.

---

## 1. Executive summary

DreamHouse combines fractional ownership, blockchain tokenization, AI-driven insights, and immersive 3D/AR visualization to make property investment accessible, transparent, and engaging.

**Key goals**

- Fractional ownership of income-generating properties  
- AI predictive insights (value, yields, portfolio optimization)  
- Interactive 3D tours and AR experiences  
- Social, gamified community with NFT incentives  
- Secure, compliant, scalable blockchain infrastructure  

---

## 2. Market overview

- **Problem:** High capital, illiquidity, low transparency in traditional RE  
- **Opportunity:** Tokenization enables fractional ownership and liquidity  
- **Trend:** Blockchain, AI analytics, and digital visualization in real estate  
- **Users:** Small-to-medium / tech-savvy / global investors seeking passive income  

---

## 3. Vision & value proposition

| Principle | Meaning |
|-----------|---------|
| Accessibility | Start with minimal capital |
| Transparency | Traceable, tamper-proof on-chain ownership |
| Insightfulness | AI/ML for trends and risk |
| Immersion | 3D / AR makes assets tangible |
| Engagement | Social features, gamification, NFTs |

---

## 4. Technology stack (target)

- **Blockchain:** Ethereum / Polygon / Solana  
- **Contracts:** Solidity (EVM) / Rust (Solana)  
- **AI/ML:** Python (TensorFlow / PyTorch / SageMaker)  
- **3D:** Three.js, Babylon.js, Unity WebGL  
- **Front-end:** React / Next.js, Tailwind CSS  
- **Back-end:** Node.js / Python, GraphQL  
- **Data:** PostgreSQL / MongoDB / IPFS  
- **Security:** OAuth, MFA, Web3 wallets  
- **Analytics:** Power BI / Looker / custom dashboards  

---

## 5. User journey

1. Account creation — connect wallet, KYC/AML  
2. Browse properties — filter by location, ROI, price  
3. Property detail — tokens, fraction, expected returns  
4. Investment — buy tokens, track holdings, receive dividends  
5. AI insights — ROI / yield / risk  
6. 3D / AR — explore before investing  
7. Community — forums, ratings, NFT badges  
8. Portfolio dashboard — holdings, dividends, forecasts  

---

## 6. Tokenomics & ownership

- Fractional ownership tokens per property  
- Smart-contract dividend distribution to holders  
- Secondary market for on-chain liquidity  
- NFT rewards for gamification milestones  

---

## 7. Roadmap & milestones

### Deliverable timeline (PDF)

| Milestone | Target |
|-----------|--------|
| MVP launch | Month 3 |
| AI insights | Month 6 |
| 3D / AR tours | Month 8–9 |
| Full smart contracts | Month 10–12 |
| Community & NFTs | Month 12+ |

### Phased plan

| Phase | Timeline | Key deliverables |
|-------|----------|------------------|
| **1 — Core Platform MVP** | 1–3 months | Home, Browse, Detail, Invest/Purchase, Portfolio, Legal/Support |
| **2 — AI / ML** | 3–6 months | Predictive analytics, ROI forecasts, risk alerts, portfolio insights |
| **3 — 3D / AR** | 4–8 months | Interactive 3D models, AR mobile previews |
| **4 — Advanced Blockchain** | 3–6 months (overlap) | Dividends, secondary market, multi-chain, audits |
| **5 — Social & Gamification** | 2–4 months | Forums, ratings, NFT badges, achievements |

---

## 8. Legal & compliance

- KYC/AML for onboarding  
- Regulatory disclaimers for tokenized real estate  
- Third-party smart-contract audits  
- Transparent on-chain reporting and dividends  

---

## 9. Conclusion (PDF)

DreamHouse aims to democratize real estate investing via blockchain, AI/ML, and immersive 3D — with a phased roadmap toward a secure, transparent digital ecosystem.

---

## Branch mapping (this repo)

| Deliverable | Git branch |
|-------------|------------|
| App code & contracts | `dev` |
| Requirements / roadmap PDFs & notes | `docs` |
| Intro & marketing videos | `video` |
| Frozen baseline snapshot | `master` |

## POC note

The current codebase demonstrates an early slice of the vision (UI, browse/detail, 3D demo, wallet scaffold, demo share contract). It is **not** the Month-3 MVP described in the PDF.
