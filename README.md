# DreamHouse

**DreamHouse** is a Web3 real-estate **POC** that combines **immersive 3D tours**, **AI-assisted ranking**, and **fractional NFT ownership** (from **$10**) so retail and institutional investors can discover, evaluate, and (eventually) settle premium property on-chain.

<p align="center">
  <img src="./public/readme.jpg" alt="DreamHouse — 3D · AI · Web3 Real Estate" width="100%" />
</p>

> **POC (Proof of Concept)** — not an MVP or production product. Demo only: no legal real-estate title, KYC, or live settlement.

---

## Branch structure (GitHub)

This repository is organized by purpose. Clone the branch that matches what you need:

| Branch | Purpose | Typical contents |
|--------|---------|------------------|
| **`master`** | Initial / baseline version | First public snapshot of the project (stable reference point). |
| **`docs`** | Documentation | Project requirements, product roadmap, and related planning docs (`docs/`). |
| **`video`** | Project videos | Intro / marketing videos (e.g. `public/videos/`, storyboard assets, voiceover notes). |
| **`dev`** | Full active codebase | Complete app: frontend, backend, contracts, scripts, and shared assets. **Use this for day-to-day development.** |

### How to switch the Branch

```text
Please open the terminal windows and switch the any branch.
```

```bash
# Check the Branch status.
git branch

# Switch the Branch
git checkout master
git checkout docs
git checkout video
git checkout dev
```

---

## What’s included (current POC)

### Frontend (`src/`) — React + Tailwind + Framer Motion

- Marketing: Home, Properties, Property Detail, About, FAQ, Privacy, Blog
- Product: 3D property tour (`/property-3d`), investor dashboard scaffold, wallet connect (injected / MetaMask)
- AI chatbot assistant (keyword-based POC), neon glass UI theme
- Intro video page: `/intro`

### 3D

- React Three Fiber + Drei scene with `public/models/house1.glb`

### Smart contract (demo)

- `contracts/DreamHousePropertyShare.sol` — list property, `buyShares`, royalty deposit/claim  
- ABI + helper: `src/abi/`, `src/web3/dreamHouseContract.js`

### Backend (`server/`)

- Express scaffolding (auth / user routes and related ecommerce-era modules). Many paths are legacy; the marketing UI runs largely on client mock data.

---

## Local setup

### Prerequisites

- Node.js **20 / 22 / 24** ([download](https://nodejs.org))
- npm (bundled with Node)

### Install & run

```bash
npm install
npm start
```

Backend only:

```bash
npm run server
```

### Environment

Backend uses `dotenv` (JWT, DB, SendGrid, Cloudinary, etc. depending on which routes you hit).  
Without a configured `.env`, **frontend pages still work**; API-backed auth/email flows may fail.

Optional frontend contract address:

```bash
REACT_APP_PROPERTY_SHARE_ADDRESS=0xYourDeployedAddress
```

---

## Main routes

| Path | Description |
|------|-------------|
| `/` | Home |
| `/properties` | Marketplace listings (mock data) |
| `/properties/:id` | Listing detail |
| `/property-3d` | Interactive 3D tour |
| `/dashboard/*` | Investor dashboard scaffold |
| `/about` `/faq` `/privacy` | Company / legal / help |
| `/blog` `/blog/:slug` | Insights & news |
| `/intro` | ~90s platform intro video player |

---

## Repository layout

```text
src/           React app (UI, wallet, chatbot, web3 helpers)
server/        Express API scaffolding
public/        Static assets + models + videos + README preview
contracts/     Solidity demo + ABI notes
docs/          Requirements & roadmap (canonical on `docs` branch)
scripts/       Tooling (e.g. intro video rebuild)
```

---

## Documentation & video

**Official HashKode specs (source of truth on the `docs` branch):**

| Document | File |
|----------|------|
| Project Requirements | [`docs/Project-Requirement.pdf`](./docs/Project-Requirement.pdf) |
| White Paper & Roadmap | [`docs/Project-Roadmap.pdf`](./docs/Project-Roadmap.pdf) |

Markdown summaries (for quick reading in GitHub): [`docs/REQUIREMENTS.md`](./docs/REQUIREMENTS.md), [`docs/ROADMAP.md`](./docs/ROADMAP.md). Prefer the **PDFs** when they differ.

- **Intro video:** `public/videos/dreamhouse-intro.mp4` (~90s). Watch at `/intro` (also on the **`video`** branch).
- **Voiceover script:** `scripts/intro-voiceover.md`
- **Rebuild intro MP4** (optional; needs `ffmpeg-static`):

```bash
npm install --no-save ffmpeg-static
node scripts/build-intro-video.js
```

---

## License / disclaimer

**POC** for demonstration and product exploration. Smart-contract and UI flows do **not** constitute an offer of securities or legal real-estate ownership.
