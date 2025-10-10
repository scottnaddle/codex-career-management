# Repository Guidelines

## Project Structure & Module Organization
Keep source code in the existing TypeScript/React layout. `App.tsx` is the demo shell that wires feature modules. Feature UI lives in `components`, while shadcn-derived primitives sit in `components/ui`. Shared fixtures and types remain in `lib/mock-data.ts` and `types/index.ts`. Global styling belongs in `styles/globals.css`, and static imports stay under `imports/`. Add new modules beside related peers and co-locate supporting docs where helpful.

## Build, Test, and Development Commands
We run this project inside a Vite-powered React toolchain. Install dependencies (`npm install`) and start the playground (`npm run dev`) to iterate on components. Use the production build to validate bundling (`npm run build`). Expose linting or formatting scripts as `npm run lint` / `npm run format`, and mirror the same names across pnpm or yarn workspaces.

## Coding Style & Naming Conventions
Use TypeScript everywhere, keep the compiler strict, and prefer explicit types for public props. Components and files use `PascalCase`, hooks `useCamelCase`, utilities `camelCase`, and union types live in `types/index.ts`. Follow the prevailing two-space indentation and trailing commas on multiline literals. Import primitives from `components/ui` instead of vendor packages when possible, and route icons through `lucide-react`.

## Testing Guidelines
There are no committed tests yet; new features should ship with coverage. Add component specs alongside implementations using the pattern `ComponentName.test.tsx` and React Testing Library. Reuse data from `lib/mock-data.ts` to avoid duplicate fixtures. Snapshot tests suit presentational pieces, while interaction flows should assert on DOM behavior. Wire new suites into `npm test` so they run in CI.

## Commit & Pull Request Guidelines
Use Conventional Commits (`feat:`, `fix:`, `chore:`) so automated tooling can infer release notes. Keep commits scoped to one concern with passing tests. Pull requests should include a concise summary, screenshots or GIFs when UI changes, and references to tracking issues. Mention reviewers when touching shared primitives in `components/ui`, and list follow-up tasks in the PR description.

## Design & Accessibility Notes
The `components/figma` directory documents current design tokens; update code and design references together. Preserve semantic HTML (`button`, `nav`, `section`) and ensure focus management when extending dialogs or sheets. Validate color contrast in `styles/globals.css` before shipping.
