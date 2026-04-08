# eBay Explorer — Product Search

A full-stack web application that connects to the eBay Browse API and allows users to search for products. Built as a take-home assignment demonstrating REST API integration, OAuth 2.0, clean architecture, and modern UI design.

---

## Features

- **Product Search** — Type a keyword and instantly find eBay listings
- **Secure OAuth** — Client credentials never reach the browser; token is cached server-side
- **Premium Dark UI** — Glassmorphism cards, animations, responsive design
- **Pagination** — Navigate through pages of search results
- **Filters** — Filter by condition (New/Used) and price range
- **Search Debounce** — 300ms debounce avoids unnecessary API calls
- **Error Handling** — Graceful loading, empty, and error states

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | Single repo with React frontend + API routes backend |
| Frontend | React 19 | Modern component-based UI with hooks |
| Backend | Next.js API Routes | Server-side credential security; no separate server |
| Styling | Vanilla CSS | Full control, no framework dependency |
| Auth | OAuth 2.0 (Client Credentials) | eBay's required auth flow |

---

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- An eBay developer account ([developer.ebay.com](https://developer.ebay.com))

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ebay-search.git
cd ebay-search
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your eBay API credentials:

```
EBAY_CLIENT_ID=your_actual_client_id
EBAY_CLIENT_SECRET=your_actual_client_secret
EBAY_ENVIRONMENT=sandbox
```

To get credentials:
1. Go to [developer.ebay.com](https://developer.ebay.com)
2. Create an application
3. Copy the **Client ID** (App ID) and **Client Secret** (Cert ID)
4. For sandbox testing, use the Sandbox keys

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Architecture

```
ebay-search/
├── app/
│   ├── api/
│   │   └── search/
│   │       └── route.js        # GET /api/search — proxies eBay API
│   ├── components/
│   │   ├── SearchBar.js        # Input with debounce
│   │   ├── ResultsGrid.js      # Product card grid
│   │   ├── FilterPanel.js      # Condition & price filters
│   │   ├── Pagination.js       # Page navigation
│   │   ├── LoadingState.js     # Skeleton loader
│   │   ├── ErrorState.js       # Error display + retry
│   │   └── EmptyState.js       # No results feedback
│   ├── globals.css             # Design system & styles
│   ├── layout.js               # Root layout + metadata
│   └── page.js                 # Main search page
├── lib/
│   └── ebay.js                 # eBay OAuth + Browse API client
├── .env.example                # Env var template
└── README.md
```

### Key Design Decisions

**Single API route pattern**: The frontend only calls `/api/search`. The backend handles all eBay communication, so API credentials are never exposed to the client.

**In-memory token caching**: The OAuth token is cached with a 60-second pre-expiry buffer. If a 401 is returned, the token is invalidated and re-fetched automatically (single retry).

**Response normalization**: The raw eBay API response is transformed into a clean, minimal JSON shape. The frontend never sees the full eBay payload—only the fields it needs.


## Tradeoffs

- I used Next.js API routes instead of a separate backend service to keep the solution simple and fast to deliver.
- I used in-memory token caching because it is sufficient for a take-home assignment, though a shared cache would be better for multi-instance deployments.
- I focused on core search, normalization, and error handling first before adding tests or deployment.

## What I'd Improve With More Time

- Add backend unit/integration tests for the search route and normalization logic
- Add stronger validation for filter inputs
- Add a deployed live demo
- Improve accessibility and mobile polish


## Environment Notes

- **Sandbox**: Uses `api.sandbox.ebay.com`. Sandbox data may be limited or return test data. Set `EBAY_ENVIRONMENT=sandbox` in `.env.local`.
- **Production**: Uses `api.ebay.com`. Set `EBAY_ENVIRONMENT=production`. Requires approved production credentials.
- If you encounter rate limits or API access issues, the application handles errors gracefully with informative messages and retry capabilities.


