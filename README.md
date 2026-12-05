# GrowX Media Website

Official website for **GrowX Media** ([growxmedia.digital](https://growxmedia.digital)), a creative and digital marketing agency founded by Nitin Tailor, serving brands Pan India.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Animations:** Framer Motion
- **Smooth Scroll:** Lenis
- **Icons:** Lucide React & Custom SVG

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```

### 4. Code Quality
```bash
npm run lint
npx tsc --noEmit
```

---

## Environment Variables

Copy `.env.example` to `.env.local` to configure optional analytics trackers:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID (e.g. `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel ID (e.g. `123456789012345`) |

---

## Deploy on Vercel

The project is pre-configured for automated deployment on [Vercel](https://vercel.com):

1. Push this repository to GitHub.
2. In the Vercel dashboard, click **Add New Project** and import the repository.
3. Keep default settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
4. Add any environment variables (`NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`) under **Project Settings > Environment Variables**.
5. Click **Deploy**. Future pushes to `main` branch will automatically trigger production deployments with preview branches on pull requests.
