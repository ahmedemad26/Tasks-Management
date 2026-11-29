# Shared Components

## Overview

This document lists the UI components that should be built **once** and reused across the Taskly application.

The list was produced by reviewing the screens in the Figma file (`Rafiq | Taskly | Tasks Management`) - authentication, projects, members, epics, tasks board, task/epic popups, statistics, and their empty / loading / error states, on both desktop and mobile.

A component is listed as shared only when it appears on **multiple screens** and plays the **same role with the same behavior** there. Components that merely look alike but serve different purposes are kept separate (see [Reviewed but Not Shared](#reviewed-but-not-shared)).

> **Screenshots:** every row links to a screenshot in `docs/screenshots/` and to the exact node in Figma.
> Figma base: `https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/Rafiq-Taskly-Tasks-Management--Copy-?node-id=<node-id>`

---

## Shared Components

| # | Component | Description | Used In | Screenshot |
|---|-----------|-------------|---------|------------|
| 1 | Top App Bar | Top bar of the authenticated app showing the current user's name, role and avatar | All authenticated pages (Projects, Members, Epics, Tasks, Statistics, Add/Edit pages, popups) | [Screenshot](docs/screenshots/01-top-app-bar.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=2-62) |
| 2 | Sidebar Navigation | Main navigation: logo, Projects, My Statistics, collapsible Active Project group (Epics, Tasks, Members, Details), Collapse, Logout | All authenticated pages (desktop); mobile drawer on all authenticated mobile pages | [Screenshot](docs/screenshots/02-sidebar.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=32602-512) |
| 3 | Mobile Navigation | Mobile top bar (menu button, logo, avatar), bottom tab bar for the active project, and floating action button | All authenticated mobile pages | [Screenshot](docs/screenshots/03-mobile-navigation.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-293) |
| 4 | Brand Logo | Taskly icon + wordmark | Sidebar, auth header, mobile header, Accept Invitation | [Screenshot](docs/screenshots/04-brand-logo.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=32602-515) |
| 5 | Button | Primary, secondary/text, dark and icon buttons for all actions | Every screen | [Screenshot](docs/screenshots/05-button.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=1-2383) |
| 6 | Form Field | Wrapper that combines label, control, optional/required marker, helper text, character counter and inline error | Login, Sign Up, Forgot/Reset Password, Add/Edit Project, Add Epic, Add Task, Task/Epic Details, Invite Member | [Screenshot](docs/screenshots/06-form-field.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=44-2226) |
| 7 | Text Input | Single-line text input, with optional trailing icon | Login, Sign Up, Reset Password, Add/Edit Project, Add Epic, Add Task, Invite Member | [Screenshot](docs/screenshots/07-text-input.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=1-39) |
| 8 | Textarea | Multi-line input for descriptions | Add/Edit Project, Add Epic, Add Task, Task Details, Epic Details | [Screenshot](docs/screenshots/08-textarea.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=57-1608) |
| 9 | Select / Date Field | Dropdown for a single choice (status, assignee, epic) and date picker field | Add Task, Task Details, Epic Details, Add Epic, Statistics filters | [Screenshot](docs/screenshots/09-select-date-field.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=36148-1108) |
| 10 | Search Input | Search field with leading search icon | Tasks Board, Epics List | [Screenshot](docs/screenshots/10-search-input.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=36147-98) |
| 11 | Breadcrumbs | Location trail (Projects › Project › Section) | Members, Epics, Tasks Board, Add/Edit Project, Add Epic, Statistics | [Screenshot](docs/screenshots/11-breadcrumbs.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=36147-80) |
| 12 | Page Header | Page title, optional subtitle, and optional primary action on the right | Projects, Members, Epics, Tasks Board, Statistics, Add/Edit pages | [Screenshot](docs/screenshots/12-page-header.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-976) |
| 13 | Pagination | Previous / numbered pages / next control | Projects List, Epics List | [Screenshot](docs/screenshots/13-pagination.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=1-2485) |
| 14 | Avatar | User initials in a rounded square | Top App Bar, Members, Epic cards, Task cards, assignee/creator fields | [Screenshot](docs/screenshots/14-avatar.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=2-71) |
| 15 | Badge / Tag | Small label for IDs, roles, counts and status | Members (roles), Epic/Task cards and popups (IDs), Tasks Board (column counts, "Delayed"), Accept Invitation | [Screenshot](docs/screenshots/15-badge.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-912) |
| 16 | Modal | Overlay dialog with blurred backdrop, header, body and footer; becomes a bottom sheet on mobile | Add Task, Task Details, Epic Details (with/without tasks), Invite Member | [Screenshot](docs/screenshots/16-modal.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=43-1854) |
| 17 | Auth Card | Centered card with logo, heading, subtitle, form and footer link | Login, Sign Up, Forgot Password, Reset Password | [Screenshot](docs/screenshots/17-auth-card.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=1-351) |
| 18 | Empty State | Illustration/icon, message and a call-to-action when there is no data | Projects, Epics, Tasks Board, Epic Details (tasks) | [Screenshot](docs/screenshots/18-empty-state.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-545) |
| 19 | Error State | "Something went wrong" message with a retry button | Projects, Epics, Members | [Screenshot](docs/screenshots/19-error-state.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-826) |
| 20 | Loading Skeleton | Grey placeholder blocks shown while data loads | Projects, Epics, Members | [Screenshot](docs/screenshots/20-loading-skeleton.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=15-643) |
| 21 | Inline Alert | Message block for validation, server and success feedback | Add/Edit Project (server error), Sign Up (validation hints), Forgot Password (success) | [Screenshot](docs/screenshots/21-inline-alert.png) · [Figma](https://www.figma.com/design/QGhRjg6U2ihYTk7z2OgPrw/?node-id=32651-1355) |

---

## Component Details

### 1. Top App Bar
- **Why shared:** identical on every authenticated page; the user block must stay consistent.
- **Variants:** desktop (right-aligned user block); mobile (menu button + logo + avatar, see #3).
- **Not included:** auth pages use a reduced header with only the logo, and Accept Invitation shows no navigation.

### 2. Sidebar Navigation
- **Why shared:** one navigation structure drives every authenticated page, so route changes happen in one place.
- **Variants / states:**
  - Default: Projects + My Statistics.
  - With active project: expanded project group with Epics, Tasks, Members, Details.
  - Item states: default, active (highlighted), and active-project link state.
  - Collapsed sidebar (desktop).
  - Mobile drawer: same content, with a close button and a dimmed overlay.
- **Behavior:** Collapse toggles the width; Logout is always pinned at the bottom.

### 3. Mobile Navigation
- **Why shared:** every mobile page uses the same top bar and bottom tab bar (Epics, Tasks, Projects, Members, Details).
- **Variants:** bottom bar with an active tab; floating action button for the page's primary "add" action.
- **Note:** share the same navigation items/data as the Sidebar (#2) and only change the layout.

### 4. Brand Logo
- **Variants:** icon + wordmark (sidebar, headers); centered (Accept Invitation, auth pages).

### 5. Button
- **Why shared:** the most repeated element in the app; one source for size, radius, colors and states.
- **Variants:**
  - **Primary** (blue): Create New Project, Create Project, Log In, Add Task, Send Invitation, Accept Invitation, + New Epic.
  - **Primary with icon:** Invite Member, + New Epic, + Add Task.
  - **Dark:** Retry Connection.
  - **Secondary / text:** Back, Cancel, Close, Copy link.
  - **Icon-only:** modal close, pagination arrows, menu button.
  - **Floating action button** (mobile).
- **States:** default, hover, disabled, loading.

### 6. Form Field
- **Why shared:** every form repeats the same label → control → hint/error layout.
- **Includes:** label (normal and uppercase style), required `*` marker, "Optional" marker, helper text, character counter (`0 / 500`), inline error with icon.
- **Used to wrap:** Text Input (#7), Textarea (#8), Select / Date Field (#9).

### 7. Text Input
- **Variants:** default, with trailing icon (password visibility, email icon), error, filled, disabled.

### 8. Textarea
- **Variants:** default, with character counter, error, read-only/filled (Details popups).

### 9. Select / Date Field
- **Why shared:** status, assignee, epic and date fields share the same look and behavior.
- **Variants:** plain option, option with avatar (assignee), date with calendar icon, read-only display (Created By / Created At).

### 10. Search Input
- **Why shared:** same purpose (filter the current list) and same appearance on Epics and Tasks.
- **Variants:** desktop (fixed width), mobile (full width).

### 11. Breadcrumbs
- **Variants:** two levels (Projects › Add New Project), three levels (Projects › Project › Section). The last item is the current page.

### 12. Page Header
- **Includes:** title, optional subtitle, optional right-side action (button or search + button).
- **Variants:** title only; title + subtitle; title + action; title + search + action.

### 13. Pagination
- **Variants:** with ellipsis (`1 2 3 … 15`), first/last page (previous/next disabled).

### 14. Avatar
- **Variants:** sizes (header, list, card, inline), dark navy filled and light blue tint.

### 15. Badge / Tag
- **Variants (same container, different purpose):** ID tag (`TASK-1024`, `EPIC-102`), role (Owner, Admin, Member, Viewer), count (column totals), status (`Delayed`), info pill (`New Project Invitation`).
- **Note:** keep a single base component with a `variant` prop; do not create one component per use.

### 16. Modal
- **Why shared:** five popups share the same overlay, container, header, scrollable body and footer.
- **Variants:** two-column (form + side panel, Add Task / Task Details), single-column (Epic Details, Invite Member), mobile bottom sheet with a drag handle.
- **Behavior:** closes via the close button, the Cancel/Close action, or the backdrop; blurred backdrop.

### 17. Auth Card
- **Variants:** Login, Sign Up, Forgot Password, Reset Password - same container, spacing and typography; different form content.
- **Note:** the same background accents are used on all of these pages.

### 18. Empty State
- **Variants:** full page (Projects, Epics, Tasks Board) and inline inside a popup (Epic Details → "No tasks have been added").
- **Props:** icon/illustration, title, description, action label.

### 19. Error State
- **Why shared:** same copy pattern and retry behavior on every list page.
- **Props:** title, description, retry action.

### 20. Loading Skeleton
- **Variants:** card grid (Projects, Epics), table rows (Members), header/breadcrumb placeholders.

### 21. Inline Alert
- **Variants:** error (server error, inline validation), success (Forgot Password confirmation).

---

## Repeated Items (Candidates)

These repeat many times **within** their screens but are specific to one kind of data. Build them as their own components, built on a shared card surface (border, radius, shadow).

| Component | Where it repeats | Notes |
|-----------|------------------|-------|
| Project Card | Projects List (desktop + mobile, and its loading state) | Title, description, Epics/Tasks/Members counts, created date. A dashed "Add Project" card sits at the end of the grid. |
| Epic Card | Epics List (desktop + mobile, and its loading state) | Epic ID tag, title, assignee, creator, date. |
| Task Card | Tasks Board columns, mobile task list | Task ID, title, due date, assignee avatar; a "delayed" variant. |
| Member Row / Card | Members List (table on desktop, cards on mobile) | Avatar, name, email, role badge. |

---

## Reviewed but Not Shared

| Item | Reason |
|------|--------|
| Statistics cards, doughnut chart, weekly planner | Appear only on the Statistics page. |
| Board column (To Do, In Progress, …) | Appears only on the Tasks Board. |
| Accept Invitation card | Single-use page with a different layout from the Auth Card. |
| "Remember Me" checkbox | Used only on Login so far; promote it to a shared Checkbox if another screen needs one. |
| Background accents / blur shapes | Decorative, tied to the auth and invitation pages. |
| Project Card vs Epic Card vs Task Card | Look similar, but each has different content and behavior, so they stay separate components. |