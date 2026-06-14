# Tasks: Profile Dashboard

**Input**: Design documents from /specs/001-profile-dashboard/

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: [ID] [P?] [Story] Description

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure (src/, src/css/, src/js/)
- [x] T002 Create base src/index.html structure with semantic tags (header, main, sections for views)
- [x] T003 [P] Create empty CSS files (src/css/main.css, src/css/profiles.css, src/css/dashboard.css) and link in index.html
- [x] T004 [P] Create empty JS files (src/js/main.js, src/js/storage.js, src/js/ui.js, src/js/profiles.js, src/js/dashboard.js, src/js/utils.js) and link as modules in index.html

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T005 Implement localStorage wrapper for Profiles (CRUD) in src/js/storage.js
- [x] T006 Implement localStorage wrapper for Payments (CRUD) in src/js/storage.js
- [x] T007 Implement basic SPA router/view toggler in src/js/main.js (hiding/showing <section> elements by ID)
- [x] T008 [P] Implement DOM utilities (e.g. element creation, clearing children) in src/js/ui.js
- [x] T009 [P] Implement name abbreviation utility in src/js/utils.js (e.g., "Cleber da Silva" -> "Cleber S.")

**Checkpoint**: Foundation ready - basic structure, storage access, and utilities are available.

---

## Phase 3: User Story 1 - Profile Selection (Priority: P1) 🎯 MVP

**Goal**: Select personal profile from a list when opening the app.

**Independent Test**: App launches, shows "Marcos" by default, clicking it logs the selection and transitions to the empty dashboard view.

### Implementation for User Story 1

- [x] T010 [US1] Implement initialization logic in src/js/storage.js to create default "Marcos" profile if empty
- [x] T011 [US1] Create Profile Selection UI markup within <section id="profiles-view"> in src/index.html
- [x] T012 [P] [US1] Style Profile Selection screen in src/css/profiles.css
- [x] T013 [US1] Implement profile listing and selection logic in src/js/profiles.js (loads profiles, renders buttons, handles click)
- [x] T014 [US1] Wire profile selection to trigger view transition to Dashboard in src/js/main.js

**Checkpoint**: User Story 1 fully functional.

---

## Phase 4: User Story 2 - Profile Creation (Priority: P2)

**Goal**: Add a new profile to the application (max 5).

**Independent Test**: Can add a new profile via UI, appears in list, fails if trying to add 6th.

### Implementation for User Story 2

- [x] T015 [US2] Add "Create Profile" form/modal markup to src/index.html (profiles-view section)
- [x] T016 [P] [US2] Style creation form in src/css/profiles.css
- [x] T017 [US2] Implement creation logic in src/js/profiles.js (validate max 5 limit, save via storage.js, re-render list)

**Checkpoint**: Profiles can be created and selected.

---

## Phase 5: User Story 3 & 4 - Payment Dashboard View & Management (Priority: P1)

*Note: Combined US3 (View) and US4 (Manage) as they heavily interdepend on the same table component for an MVP.*

**Goal**: View abbreviated worker names, add, edit, and delete payment records in the dashboard.

**Independent Test**: Can add a record, see it abbreviated in the table, edit it, and delete it.

### Implementation for User Story 3 & 4

- [x] T018 [US3/4] Create Dashboard UI markup (Table structure, "Add Record" button, form modal) in src/index.html (<section id="dashboard-view">)
- [x] T019 [P] [US3/4] Style Dashboard table and forms in src/css/dashboard.css
- [x] T020 [US3/4] Implement Dashboard render logic in src/js/dashboard.js (fetch payments via storage.js, format dates/currency, apply utils.abbreviateName)
- [x] T021 [US3/4] Implement "Add Record" logic in src/js/dashboard.js (capture form data, append active profile ID, save, re-render)
- [x] T022 [US3/4] Implement "Delete Record" logic in src/js/dashboard.js (handle row delete button, remove via storage.js, re-render)
- [x] T023 [US3/4] Implement "Edit Record" logic in src/js/dashboard.js (populate form with row data, update via storage.js, re-render)

**Checkpoint**: Full CRUD capabilities on the dashboard table.

---

## Phase 6: User Story 5 - Employee Payment History (Priority: P2)

**Goal**: Separate view to filter specific employee payments by date range.

**Independent Test**: Navigate to History view, select employee, set dates, verify table updates correctly.

### Implementation for User Story 5

- [x] T024 [US5] Create History UI markup (Filters: Employee Dropdown, Start Date, End Date; Results Table) in src/index.html (<section id="history-view">)
- [x] T025 [P] [US5] Style History view in src/css/dashboard.css
- [x] T026 [US5] Implement Employee dropdown population logic in src/js/dashboard.js (extract unique worker names from storage)
- [x] T027 [US5] Implement filter logic and render function for History view in src/js/dashboard.js (filter by exact worker name match, evaluate date boundaries)
- [x] T028 [US5] Wire navigation buttons between Dashboard and History views in src/js/main.js

**Checkpoint**: All user stories functionally complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T029 [P] Global styling review and refinement (src/css/main.css)
- [x] T030 Refactor and clean up src/js/dashboard.js if it became too monolithic

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
- **Polish (Phase 7)**: Depends on all desired user stories being complete

### Parallel Opportunities

- CSS styling tasks can be done in parallel with JS logic implementation for the same User Story once HTML structure is agreed upon.
- Utility functions (T008, T009) can be written alongside storage wrappers.
