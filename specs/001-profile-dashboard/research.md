# Research & Decisions: Login Profiles & Payment Dashboard

## 1. Storage Mechanism
- **Decision**: localStorage (Browser Local Storage)
- **Rationale**: Since the stack is purely Vanilla Web (HTML/CSS/JS) with no backend explicitly requested for this prototype, localStorage provides a synchronous, easy-to-implement persistent storage for the MVP. It allows keeping profiles and payment records between page reloads.
- **Alternatives considered**: IndexedDB (too complex for a simple tabular MVP), external mocked API (violates offline/simplicity principles for this phase).

## 2. Abbreviating Employee Names
- **Decision**: Custom Vanilla JS string manipulation function.
- **Rationale**: We need to parse "Cleber da Silva Santos" to "Cleber S. S.". We will split the string by spaces, keep the first element intact, ignore prepositions (de, da, do, dos, das), and take the first character of the remaining elements appended with a dot.
- **Alternatives considered**: Regular expressions (can be unreadable for this specific edge case), external libraries (forbidden by Constitution).

## 3. Date Filtering for Employee Payments
- **Decision**: Standard <input type="date"> and JS Date object comparisons.
- **Rationale**: Native HTML5 date inputs are widely supported and easy to use. In JS, we will parse the stored dates and the filter dates to timestamp (getTime()) for straightforward >= and <= comparisons.
- **Alternatives considered**: Third-party date pickers (forbidden), string-based comparison (error-prone for DD/MM/YYYY formats).

## 4. Single Page Application (SPA) Routing
- **Decision**: Hash-based or simple DOM display toggling (e.g., hiding/showing sections via CSS classes).
- **Rationale**: The Constitution strictly mandates Vanilla JS and forbids frameworks like React. To achieve a smooth transition from the Profile Selection screen to the Dashboard and Employee History view, we will use a single index.html file and toggle the visibility of <section> elements using a simple JS router/state manager.
- **Alternatives considered**: Multiple HTML pages (harder to share state seamlessly without query parameters or repeating localStorage access logic), external routers (forbidden).
