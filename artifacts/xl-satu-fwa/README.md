# XL SATU FWA – Wifi Rumah

Landing page promosi **XL SATU FWA Smart 50 Mbps** — internet rumah tanpa kabel menggunakan jaringan Ultra 5G.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **Tailwind CSS v4**
- **Framer Motion** (animasi)
- **shadcn/ui** (komponen UI)
- **Wouter** (routing)

## Struktur Proyek

```
/
├── public/           # Aset statis (gambar, favicon)
├── src/
│   ├── assets/       # Aset yang di-import langsung
│   ├── components/   # Komponen React
│   │   ├── home/     # Seksi halaman utama
│   │   └── ui/       # Komponen shadcn/ui
│   ├── hooks/        # Custom React hooks
│   ├── layouts/      # Layout wrapper
│   ├── pages/        # Halaman (route)
│   ├── styles/       # Global CSS
│   ├── utils/        # Utility functions
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Menjalankan Lokal

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```
