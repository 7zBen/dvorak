# Dvorak

A static US Dvorak touch typing trainer. Practice with a system Dvorak layout, enable QWERTY simulation in Settings, or tap the on-screen keyboard. The page uses buttons instead of editable text on mobile to avoid autocorrect.

## Run locally

From the repository root, run `python3 -m http.server 8080` and open the server in a browser. There is no build step. GitHub Pages serves the root of `main`.

## Practice and progress

Lessons build from home-row words to mixed prose. Speed is measured in groups of five correct characters per minute. Mistakes reduce accuracy and require a retry. Key review weights missed characters by adding one per miss and subtracting a quarter per correct hit. The browser stores the last lesson, settings, completed runs and key weights in local storage under `dvorak.trainer.v1`. No account or external services are required.

## Check changes

- Type a wrong key and confirm the cursor stays in place. Type the correct key and check that the cursor advances. Escape restarts the lesson.
- Enable QWERTY simulation and use K, J, D to type the first word of Home row.
- On a narrow screen, complete Symbols using the on-screen Shift key. Check the highlighted character stays visible as lines wrap.
- Finish a lesson, reload and open Progress to verify persistence.

DM Sans and JetBrains Mono are hosted locally under the SIL Open Font License. See the license files in `fonts/`.
