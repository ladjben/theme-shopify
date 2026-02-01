# RevealWaveImage Integration Guide

## Project structure (current)

This codebase is set up with:

- **shadcn-style structure**: `components.json` at root, `@/components` and `@/components/ui` aliases
- **Tailwind CSS**: `tailwind.config.ts`, `postcss.config.mjs`, styles in `app/globals.css`
- **TypeScript**: `tsconfig.json` with `paths` for `@/*`
- **Default component path**: **`/components/ui`** — this is where `reveal-wave-image.tsx` lives

## Why `/components/ui` matters

If your project did **not** use `components/ui` by default:

1. **shadcn CLI** — `npx shadcn@latest add button` (and all other components) install into the path defined as `ui` in `components.json`. The default is `@/components/ui`. Using the same folder keeps all UI primitives (shadcn + custom) in one place and avoids path confusion.
2. **Imports** — Code and docs assume `@/components/ui/reveal-wave-image`. A different path would require changing every import and any future shadcn components.
3. **Convention** — `components/ui` is the standard for shadcn-based apps. Sticking to it makes the project easier to navigate and to add more components later.

So the component is in **`/components/ui/reveal-wave-image.tsx`** to match this convention.

## Default paths

| Purpose        | Path               |
|----------------|--------------------|
| UI components  | `components/ui/`   |
| Global styles  | `app/globals.css`  |
| Utils (e.g. cn)| `lib/utils.ts`     |

## Setup (if starting from scratch)

If you ever need to recreate this setup in another repo:

### 1. Next.js + TypeScript

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
```

### 2. shadcn UI

```bash
npx shadcn@latest init
```

Choose default style, base color, and confirm **Yes** for Tailwind and TypeScript. This creates `components.json` and sets `components/ui` as the UI path.

### 3. Install RevealWaveImage dependencies

```bash
npm install three @react-three/fiber @react-three/drei
npm install -D @types/three
```

### 4. Copy component and demo

- Copy `components/ui/reveal-wave-image.tsx` into the new project’s `components/ui/`.
- Use `app/page.tsx` (or a route like `app/demo/page.tsx`) as in this repo to render the demo.

## Component usage

**Props:**

- `src` (required): Image URL (e.g. Unsplash; ensure domain is in `next.config.ts` `images.remotePatterns` if using `next/image` elsewhere).
- `revealRadius`, `revealSoftness`, `pixelSize`, `waveSpeed`, `waveFrequency`, `waveAmplitude`, `mouseRadius`: optional tuning (defaults in component).
- `className`: optional Tailwind classes (default `"h-full w-full"`).

**Data/props:** Pass a single `src` string. No extra state or context required.

**Assets:** Any publicly reachable image URL. The demo uses Unsplash; same or other stock URLs work.

**Responsive behavior:** The wrapper uses `className` (e.g. `h-full w-full`); size is controlled by the parent (e.g. `w-screen h-svh` on the demo page).

**Where to use:** Hero sections, feature blocks, or any full-bleed image where you want a B&W dither + wave + mouse-reveal effect.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the RevealWaveImage demo.
