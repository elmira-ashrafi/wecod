# WeCod

**WeCod** (وی‌کد) is a Persian, right-to-left digital agency portfolio built as a single-page React application. The experience is inspired by the [Dropbox Brand Guidelines](https://brand.dropbox.com/) interaction pattern: a scroll-driven bento grid of eight service tiles that animate into place, then expand into full-screen detail views with FLIP transitions.

The repository also includes a Laravel 12 backend scaffold for future API or CMS integration. The live product experience lives in `frontend/`.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Wecod.ashrafisolutions.com-orange?style=for-the-badge)](https://Wecod.ashrafisolutions.com)

**Live Site:** [https://Wecod.ashrafisolutions.com](https://Wecod.ashrafisolutions.com)

### Screenshots

![WeCod homepage — scroll-driven bento grid with eight service tiles](docs/screenshots/homepage-bento-grid.png)

---

## Production Infrastructure

WeCod is deployed in production at [https://Wecod.ashrafisolutions.com](https://Wecod.ashrafisolutions.com), serving the pre-built React SPA to visitors worldwide. Traffic enters through Cloudflare's proxied edge network, terminates TLS on the host Nginx layer, and is forwarded to a Docker container that serves static assets with Nginx — no Apache or PHP runtime is involved in the live deployment.

| Layer | Component | Role |
|---|---|---|
| **1 — Edge** | Cloudflare (proxied DNS, orange cloud) | CDN caching, DDoS protection, SSL termination at edge, hides origin IP |
| **2 — Origin** | Host Nginx (on server OS, **not** in Docker) | Domain routing by `server_name`, `proxy_pass` to mapped container port, Let's Encrypt / Certbot SSL in Full (Strict) mode |
| **3 — Runtime** | Docker container | WeCod SPA runs Nginx on port 80 serving the static Vite build; other containers on the same host may run Apache + PHP (Laravel) or other stacks |

| Detail | Value |
|---|---|
| Live site | [https://Wecod.ashrafisolutions.com](https://Wecod.ashrafisolutions.com) |
| Container host port | Dedicated mapped host port → container `:80` |
| Runtime in container | Nginx :80 serving static React SPA (`frontend/dist`) |
| Framework / stack | React 19 + TypeScript + Vite 6 |
| Webhooks / external callbacks | None |

### Architecture Overview

```mermaid
flowchart TB
    Client[Browser / Client]

    subgraph Cloudflare["Cloudflare (Proxied DNS — Orange Cloud)"]
        CFEdge[Cloudflare Edge Network<br/>CDN · DDoS Protection · SSL]
        CFProxy[Reverse Proxy<br/>Hides origin IP]
    end

    subgraph Host["Production Server (Host OS)"]
        Nginx[Nginx Web Server<br/>Host-level — NOT in Docker<br/>:80 / :443]
        Certbot[Certbot / Let's Encrypt<br/>SSL on host Nginx]

        subgraph Docker["Docker Engine"]
            subgraph ContainerA["Container: wecod<br/>mapped host port → container :80"]
                NginxA[Nginx<br/>Serves static SPA build]
                StaticA[React SPA Assets<br/>index.html · JS · CSS · fonts]
            end

            subgraph ContainerB["Container: afghanpro<br/>host :8081 → container :80"]
                ApacheB[Apache 2.4<br/>Listens on :80]
                PHPB[PHP 8.2 + Laravel 12]
            end
        end
    end

    Client -->|HTTPS| CFEdge
    CFEdge --> CFProxy
    CFProxy -->|HTTPS Full Strict| Nginx
    Nginx -->|Wecod.ashrafisolutions.com<br/>proxy_pass mapped host port| NginxA
    Nginx -->|afghanpro.ashrafisolutions.com<br/>proxy_pass localhost:8081| ApacheB
    NginxA --> StaticA
    ApacheB --> PHPB
    Certbot -->|Issues & renews certs| Nginx
```

### Request Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant CF as Cloudflare
    participant NX as Host Nginx
    participant DK as Docker (mapped port)
    participant NG as Nginx :80
    participant SPA as Static SPA Assets

    C->>CF: HTTPS request (Wecod.ashrafisolutions.com)
    CF->>CF: CDN cache check · DDoS filter · SSL
    CF->>NX: Forward to origin (CF-Connecting-IP, X-Forwarded-Proto)
    NX->>NX: Match domain → proxy_pass mapped host port
    NX->>DK: HTTP via host port mapping
    DK->>NG: Route to container port 80
    NG->>SPA: Serve index.html or static asset
    SPA-->>NG: Asset response
    NG-->>DK: HTTP response
    DK-->>NX: Response
    NX-->>CF: HTTPS response
    CF-->>C: Deliver to client
```

**Cloudflare** — All domains use proxied DNS (orange cloud). Traffic passes through Cloudflare's edge network for caching, DDoS mitigation, and SSL before reaching the origin. Headers such as `CF-Connecting-IP` and `X-Forwarded-Proto` preserve the real client address and original protocol for the host Nginx layer.

**Host Nginx** — Nginx runs directly on the server operating system, not inside Docker. It routes each domain to the correct container via `server_name` and `proxy_pass` to a mapped host port (e.g. `Wecod.ashrafisolutions.com` → dedicated host port). SSL certificates from Let's Encrypt / Certbot are managed at this layer in Full (Strict) mode alongside Cloudflare.

**Docker + Nginx (static SPA)** — WeCod runs in an isolated container with a published host port mapped to container port 80. Inside, Nginx listens on port 80 and serves the pre-built React SPA from `frontend/dist`, falling back to `index.html` for client-side routes. Unlike PHP/Laravel containers on the same server — such as the AfghanPro app on port 8081 with Apache and PHP — this container has no Apache or PHP runtime; it delivers only static files.

---

## Project overview

WeCod presents a programming studio and digital agency offering strategy, marketing, branding, technology, security, quality standards, contact, and launch services. Content is authored in Persian with RTL layout, custom typography, and a premium motion-first UI.

The site opens with a branded loading animation, then guides visitors through a 300vh scroll sequence where tiles fly in from off-screen and settle into a responsive grid. Clicking a tile opens a modal section with spring-based layout animation, deep-linked routes, and keyboard dismissal.

---

## Main features

- **Scroll-driven tile choreography** — Eight tiles animate from calculated off-screen positions into a bento grid as the user scrolls (`usePosition`, `getOffset`).
- **FLIP section modals** — Full-screen detail panels expand from the clicked tile with measured origin coordinates and spring physics (`SectionWindow`).
- **Client-side routing** — Deep links such as `/approach`, `/identity`, and `/work` via React Router v7.
- **Eight service sections** — Strategy, marketing, branding, tech stack, security, standards, contact, and delivery — each with themed tile art and Persian copy (`sections.ts`).
- **Branded loading sequence** — SVG stroke-draw logo animation gates scroll interaction until the intro completes.
- **RTL-first design** — Persian content, custom fonts (Noora, Bitsumis), and responsive desktop/mobile layouts.
- **Contact integration** — Email, phone, and WhatsApp links in the contact section.
- **Laravel scaffold** — PHP backend ready for future APIs, auth, or content management (currently decoupled from the SPA).

---

## Technologies and frameworks

### Frontend (`frontend/`)

| Technology | Purpose |
|---|---|
| React 19 | UI components and state |
| TypeScript | Type-safe application code |
| Vite 6 | Dev server and production bundling |
| Motion (`motion/react`) | Scroll tracking, FLIP, spring animations |
| Tailwind CSS v4 | Utility-first styling |
| React Router DOM v7 | Client-side section routing |
| Lottie (`@lottiefiles/dotlottie-react`) | Logo tile hover animation |
| clsx + tailwind-merge | Conditional class composition |

### Backend (repository root)

| Technology | Purpose |
|---|---|
| PHP 8.2+ | Server runtime |
| Laravel 12 | Application framework and tooling |
| SQLite | Default local database (configurable) |
| PHPUnit 11 | Backend test suite |
| Vite 7 + Tailwind v4 | Laravel asset pipeline (default welcome page) |

---

## Architecture and project structure

```
wecod/
├── frontend/                 # React SPA — primary application
│   ├── public/               # Static assets (logo SVG, Lottie)
│   └── src/
│       ├── components/       # UI: tiles, modals, brand, dropbox grid
│       ├── context/          # Loading gate + active section state
│       ├── data/             # Section content and contact info
│       ├── hooks/            # Scroll position, grid scale, outside click
│       └── lib/              # Offset math and utilities
├── app/                      # Laravel application code
├── routes/                   # Laravel web and console routes
├── database/                 # Migrations, factories, seeders
├── tests/                    # PHPUnit feature and unit tests
├── resources/                # Laravel Blade views and default assets
└── public/                   # Laravel web root
```

### How the pieces fit together

```mermaid
flowchart LR
    subgraph Frontend["React SPA (frontend/)"]
        A[Loading animation] --> B[Scroll-driven tile grid]
        B --> C[Tile click]
        C --> D[FLIP section modal]
        D --> E[React Router deep links]
    end

    subgraph Backend["Laravel (root)"]
        F[GET / welcome page]
        G[GET /up health check]
        H[Future API / CMS]
    end

    Frontend -.->|decoupled today| Backend
```

The React app runs independently via Vite. Laravel serves the default welcome page at `/` and exposes a health endpoint at `/up`. There is no REST API yet; the frontend is a static SPA suitable for deployment to any static host or behind Laravel in a future integration.

---

## Installation and setup

### Prerequisites

- **Node.js** 20+ and npm
- **PHP** 8.2+ and Composer (for Laravel backend and tests)
- Git

### Frontend (recommended for local development)

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Backend (optional)

```bash
composer install
cp .env.example .env    # Windows: copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Laravel will be available at `http://localhost:8000`.

### Full stack setup (Composer script)

From the repository root:

```bash
composer run setup
```

This installs PHP dependencies, creates `.env`, generates an app key, runs migrations, installs npm packages, and builds Laravel assets.

---

## Usage instructions

### Development

| Command | Location | Description |
|---|---|---|
| `npm run dev` | `frontend/` | Start Vite dev server with HMR |
| `npm run build` | `frontend/` | Type-check and build production bundle to `frontend/dist/` |
| `npm run preview` | `frontend/` | Preview production build locally |
| `composer run dev` | root | Run Laravel server, queue, logs, and Vite concurrently |
| `php artisan serve` | root | Serve Laravel only |

### Navigation

- Scroll down after the loading animation to reveal the tile grid.
- Click any tile to open its full-screen section.
- Press **Escape** or use the close control to dismiss a section.
- Section URLs update in the address bar (e.g. `/stack`, `/work`).

### Content

Edit section copy, colors, and contact details in `frontend/src/data/sections.ts`.

---

## API overview

There is **no public API** in the current version.

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Laravel default welcome page (not used by the SPA) |
| `/up` | GET | Laravel health check |

Future Laravel routes can be added under `routes/web.php` or a new `routes/api.php` for CMS, forms, or authentication.

---

## Testing instructions

### Backend (PHPUnit)

```bash
composer test
# or
php artisan test
```

Tests run against an in-memory SQLite database (see `phpunit.xml`). The feature suite verifies that `GET /` returns HTTP 200.

### Frontend

No automated frontend test suite is configured. Manual checks:

1. `cd frontend && npm run build` — confirms TypeScript and Vite build succeed.
2. `npm run lint` — runs ESLint on the frontend codebase.

CI runs the Laravel test suite on push to `main` via GitHub Actions.

---

## Deployment notes

### Static frontend (recommended for the SPA)

```bash
cd frontend
npm ci
npm run build
```

Deploy the contents of `frontend/dist/` to any static host (Vercel, Netlify, Cloudflare Pages, S3 + CDN, etc.). Configure the host to serve `index.html` for client-side routes.

### Laravel backend

For the PHP application:

1. Set `APP_ENV=production`, `APP_DEBUG=false`, and a strong `APP_KEY`.
2. Run `php artisan migrate --force` and `php artisan config:cache`.
3. Point the web server document root to `public/`.
4. Ensure `storage/` and `bootstrap/cache/` are writable.

To serve the React build from Laravel, copy `frontend/dist/` into `public/` or configure Vite/Laravel to build into `public/build` in a future integration.

---

## Author

**Elmira Ashrafi**

- GitHub: [@elmira-ashrafi](https://github.com/elmira-ashrafi)

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Acknowledgments

- Interaction pattern inspired by [Dropbox Brand Guidelines](https://brand.dropbox.com/)
- Tile expansion pattern adapted from concepts in [ofcljaved/dropbox](https://github.com/ofcljaved/dropbox) and [Aceternity Expandable Cards](https://ui.aceternity.com/components/expandable-card)
