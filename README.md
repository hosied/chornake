Qoqer landing page — README

Project purpose
- Single-page frontend landing page for Qoqer (Ethiopian deep-fried biscuit). No backend or shopping engine: purely React/Next.js + Tailwind UI visuals.

How to run (macOS, zsh)
1. Ensure Node 18+ (use nvm if necessary).
2. Enable/install pnpm: `corepack enable && corepack prepare pnpm@latest --activate`.
3. Install deps: `pnpm install` (if prompted run `pnpm approve-builds` and accept `sharp`).
4. Start dev server: `pnpm dev` and open http://localhost:3000

What you built (high-level)
- Header/navigation: `components/navigation.tsx` (logo + "Order Now" button + mobile menu).
- Hero with main product image: `components/hero-section.tsx` (text + main image, animated entrance).
- Flavor carousel: `components/flavor-carousel.tsx` (interactive product cards, "Order Now" buttons).
- Footer: `components/footer.tsx`.
- Small UI helpers and hooks under `components/ui/` and `hooks/` (e.g. `use-toast.ts`).

Concepts used (mapped to files & examples)
- Services (headers, footers)
  - Header: `components/navigation.tsx` — top fixed nav with desktop and mobile variants.
  - Footer: `components/footer.tsx` — page footer.

- Arrow functions
  - Used everywhere for concise components and handlers, e.g. in `components/flavor-carousel.tsx`:
    const nextFlavor = () => paginate(1)

- Virtual DOM manipulation & re-rendering
  - React manages VDOM. You trigger re-renders via state hooks — e.g. `useState` in `components/flavor-carousel.tsx`:
    const [currentIndex, setCurrentIndex] = useState(0)
  - Changing `currentIndex` causes React to rerender the carousel region.

- TSX / JSX
  - All UI files are `.tsx` and use JSX syntax: `components/hero-section.tsx`, `components/navigation.tsx`, `components/flavor-carousel.tsx`.

- Destructuring
  - Array destructuring for state in `components/flavor-carousel.tsx`:
    const [[page, direction], setPage] = useState([0, 0])
  - Props / object destructuring is used across components where functions receive objects.

- State management
  - Local state: `useState` used in many components (carousel, navigation mobile open state).
  - Global-ish store: `hooks/use-toast.ts` implements a simple pub/sub in-memory store for toasts (acts like minimal global state). Use it as a reference for global management patterns.

- export / export default
  - Components are exported as named exports. Example: `export function HeroSection() { ... }` in `components/hero-section.tsx`.

- Events
  - Click handlers trigger actions: `onClick={nextFlavor}` in `components/flavor-carousel.tsx`, mobile menu toggle in `components/navigation.tsx`.

- Viewport / active viewport
  - Scrolling and element-in-view detection used for scroll animations:
    - `framer-motion`'s `whileInView` in `components/hero-section.tsx` and `components/lifestyle-section.tsx` (if present).
    - `useInView` in `components/lifestyle-section.tsx` (was present and removed earlier if you deleted it).
    - `useScroll` in `components/hero-section.tsx` for scroll-driven opacity.

- Conditional expressions (ternary `? :`)
  - Used for conditional classes and rendering: e.g. in `components/navigation.tsx` to select nav background:
    className={`${scrolled ? "bg-[#2A1810]/95 ..." : "bg-transparent"}`}

Missing or lightly touched concepts
- Deep global state libraries (Redux / Zustand) are not used — project uses local state and a small custom toast store.
- No forms or input validation (react-hook-form included in deps but not wired in this landing page).

Line/file pointers (where to look)
- Header / Shop button toggle: `components/navigation.tsx` (search for "Order Now" and mobile menu code).
- Hero + main image: `components/hero-section.tsx` (search for `Image src="/images/qoqer-main.png"`).
- Carousel and Add/Order button: `components/flavor-carousel.tsx` (search for `Order Now`).
- Toast/global store: `hooks/use-toast.ts` (look at `toast()` and `useToast()` implementations).

Guided steps to complete your assignment (recommended order)
1. Run the dev server and explore the existing components.
2. Walk the code for the hero and carousel to identify where to tweak content (text, images, colors).
3. Practice: change one prop/state (e.g., default carousel item) and observe re-rendering.
4. Add a new static section: copy `components/hero-section.tsx` pattern — create a small presentational component (functional arrow component), export it, import it into `app/page.tsx`, and test.
5. Implement a simple interaction using `useState` and events (e.g., a flavor detail toggle) to reinforce state & events.
6. If you need global state later, replicate `hooks/use-toast.ts` pattern or adopt a library like Zustand.

Notes, tips, and best practices
- Components are presentational; keep them pure and side-effect-free where possible.
- Prefer small, focused components; pass data via props (destructure props at top of component).
- Use ternary conditional expressions for inline conditional classes and rendering — they are concise in JSX.
- When Framer Motion types complain, either use named easing strings or cast variants to `any` (we used casts in a couple files to avoid type friction).

