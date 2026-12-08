# World module interface (draft)

Base: `4dd1b10cd63895dd9cee7c56e8fc2cdbc06b5835`. Review this contract before either feature branch changes shared files.

- The shell owns page navigation and is responsible for mounting the World view when that tab first becomes active.
- World owns `world/index.js`, `world/tokens.css`, and `world/assets/`. Expose `window.OutliersWorld.mount(root, {assetBase, setTab})`. Mount once into the supplied element; do not replace shell markup, bind global navigation, or reach into the other tabs. Asset paths should be relative to `assetBase` (`world/`).
- Use the shared palette custom properties `--outliers-paper`, `--outliers-ink`, `--outliers-muted`, `--outliers-line`, `--outliers-orange`, `--outliers-accent-ink`, and optionally `--outliers-muted-surface`. Scope all World-only styles beneath the supplied root. The private shell has warm fallback values pending palette handoff.
- Private content and media are not included. Use the shared production notes for private preview coordination.
- Review the mount lifecycle, keyboard navigation, narrow layouts and reduced-motion handling before integration. Keep changes on feature branches and do not merge without approval.
