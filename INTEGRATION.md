# CardStack integration notes

## What the codebase actually is

This project is **not** a shadcn / Next.js / Tailwind / TypeScript project. It is a
single static landing page (`INDEX.HTML` + `style.css`) that loads React 18 from a
CDN and runs JSX that has been pre-compiled to plain `.js` by `build.js`.

So the component was integrated in two forms:

| File | Purpose |
| --- | --- |
| `components/ui/card-stack.tsx` | The exact source you supplied (shadcn/Next.js/TypeScript ready). |
| `components/ui/demo.tsx` | The exact demo you supplied (reference usage). |
| `components/ui/card-stack.jsx` | The runtime version used by this static page (globals instead of imports, `<a>` instead of `next/link`, one extra `stageMinHeight` prop for small screens). |
| `components/card-stack-app.jsx` | Our Coffee mount: coffee items with Unsplash images + responsive sizing. |

Both `.jsx` files are compiled by `build.js`:

```bash
node build.js
```

Do **not** edit the generated `.js` files directly.

## Dependencies

The component needs `react`, `framer-motion` and `lucide-react`. Here they are
loaded as UMD builds in `INDEX.HTML`:

```html
<script src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/framer-motion@11.11.17/dist/framer-motion.js"></script>
<script src="https://unpkg.com/lucide-react@0.468.0/dist/umd/lucide-react.js"></script>
```

Tailwind utilities are provided by the Play CDN with **preflight disabled**, so
the existing `style.css` design is not reset. Theme tokens used by the component
(`foreground`, `muted-foreground`, `secondary`) are defined in `tailwind.config`.

No context provider is required. `useReducedMotion()` reads the OS
`prefers-reduced-motion` setting internally; the only state is the active index
and the hover flag inside the component.

## Why `components/ui` matters

The existing convention here is a flat `components/` folder for page widgets.
`/components/ui` was created anyway because that is the shadcn default:

- copied shadcn components assume `@/components/ui/...` imports, so keeping the
  folder means components can be pasted without rewriting paths;
- it separates reusable primitives (`ui/`) from page-specific mounts
  (`card-stack-app.jsx`, `bubble-menu-app.jsx`, `carousel-app.jsx`);
- it avoids name collisions with existing files such as `BounceCards.*`;
- it makes a future migration to a real shadcn project a file copy, not a refactor.

Styles in this project remain in `style.css` (global) and per-component `.css`
files; Tailwind classes come from the Play CDN.

## Migrating to a real shadcn project (optional)

If you later want the original `.tsx` files to run as written:

```bash
npx create-next-app@latest aurum --typescript --tailwind --eslint --app
cd aurum
npx shadcn@latest init
npx shadcn@latest add card
npm install framer-motion lucide-react
```

`shadcn init` creates `components.json` (default `components/ui`), sets up
Tailwind and adds the `@/*` alias in `tsconfig.json`. Then:

1. copy `components/ui/card-stack.tsx` and `components/ui/demo.tsx` into the new
   project's `components/ui/` folder;
2. render `CardStackDemoPage` from `app/page.tsx` (or replace the items with
   your own `CardStackItem[]`);
3. `next/link`, the TypeScript types and the Tailwind classes then work
   unchanged — the UMD adaptation is no longer needed.

`next` is only required in that Next.js setup; it is intentionally not used in
this static CDN build.

## Assumptions made

- **Data/props:** five coffee items (`Arabica`, `Robusta`, `Liberica`,
  `Signature Roast`, `Cold Brew`) passed through the existing `CardStackItem`
  shape. No `href` is set, so the external-link icon stays hidden; all props
  keep their original defaults except the responsive ones below.
- **State:** fully local (`active`, `hovering`). No global store or provider.
- **Assets:** Unsplash stock photo URLs embedded in `card-stack-app.jsx`;
  the Lucide `SquareArrowOutUpRight` icon is used for external links.
- **Responsive behavior:** <480px → 3 visible cards, ~230–300px wide;
  <768px → 5 cards, 340px wide; ≥768px → original 7 cards, 520px wide.
  Sizing updates on window resize.
- **Placement:** the Our Coffee section (`#beans`) mount point, replacing the
  old BounceCards component. All BounceCards source, compiled and CSS files were
  removed.
