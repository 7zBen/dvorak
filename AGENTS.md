# Learn Dvorak contributor guide

Learn Dvorak is a US Dvorak touch typing trainer for desktop and mobile. The public site is https://7zben.github.io/dvorak/. Keep the README short and focused on learners. Update this guide when the architecture, persistence format or release process changes.

## Repository map

- GitHub Pages serves the root of `main` directly. There is no bundler, framework, package installation, server API or account system. Keep asset URLs relative so they work under `/dvorak/`. The empty `.nojekyll` file enables plain static hosting.
- `index.html` contains the header, statistics, exercise, keyboard containers and shared native dialog. Its small inline script restores manual theme choices before first paint. The main script is deferred.
- `mark.svg` is the open-book keyboard logo used in the header and favicon. `fonts/` contains local DM Sans and JetBrains Mono files and their SIL licenses.
- `style.css` controls typography, layout, finger colors, key states, dialogs and responsive sizing. The root uses `color-scheme: light dark` and `light-dark()`. Automatic mode leaves the root inline scheme empty so device changes apply immediately. Test both themes when editing colors.
- `app.js` is plain browser JavaScript. The SVG icon paths and lesson data come first, followed by storage, keyboard construction, practice logic, input handlers and dialog screens. The final calls initialize sound controls and start the selected lesson.

## How practice works

1. Each `lessons` entry holds a title, focus label and sample. The final entry uses `review()` to generate words from the highest weighted missed keys. An empty history falls back to home-row words. When adding lessons, preserve the final review position and migrate saved indices if they change.
2. Keyboard rows align Dvorak characters, shifted variants and US QWERTY positions. The physical keyboard handler normally reads `event.key`. Simulation maps `event.code` by physical position. On-screen buttons share `type()` and use one-shot Shift. Keep mobile typing free of editable fields so autocorrect cannot change input.
3. `start()` prepares character spans. `type()` advances only on a correct hit. Each miss adds one to the expected character’s weight. A correct hit subtracts 0.25 down to zero. `refresh()` keeps the current character visible and points to the correct finger and key.
4. Timing begins with the first attempt. Dialogs, loss of focus and visibility changes pause timing. WPM uses five correct characters per word, including spaces. Accuracy is the fraction of attempts that were correct. `complete()` records a result. Best speed requires at least 95% accuracy.

## Preserve existing users’ data

The localStorage key `dvorak.trainer.v1` holds a JSON object. It contains the zero-based lesson index, results (`i`, `wpm`, `accuracy`, `date` in milliseconds), per-character `misses`, boolean settings `sound`, `simulate`, `hints`, and `theme` (auto, light or dark). Defaults fill missing fields from older sessions. An unfinished exercise restarts on reload. Storage may be unavailable, so keep the in-memory fallback working. If the storage key changes, update the head script and migrate previous data.

## Before shipping

Run `node --check app.js` and serve the repository root with `python3 -m http.server 8080`. Open the site on port 8080. There is no checked-in automated test suite. Use a fresh browser profile for these checks.

- Enter a wrong character and then the correct one. Check accuracy, cursor movement, the finger cue and Esc restart. With simulation enabled, physical K J D should type “the”.
- At 320 px and desktop widths, verify wrapping and that the current character remains visible. Complete Symbols using on-screen Shift. Check the lesson chooser, weak-key review, results and progress after reloading.
- Switch the browser’s preferred scheme while Automatic is selected. Check manual overrides across reloads, return to Automatic and verify the exercise position survives opening Settings.
- Review `git diff` and `git status` for unintended changes. A push to `main` publishes the site. When publishing is requested, verify the GitHub Pages build corresponds to the pushed commit.
