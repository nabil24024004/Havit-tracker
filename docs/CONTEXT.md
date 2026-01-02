# Project Context

## Product Name
**Momentum** — Bento Dashboard Habit Tracker

## Version
2.0.0 (Bento Dashboard Redesign)

---

## What is Momentum?

Momentum is a visual habit operating system designed for users who want to track habits with precision and clarity. It transforms daily actions into measurable progress through data-dense visualizations.

### Target Users
- Self-improvement focused individuals
- Data-driven professionals
- Users who prefer serious, professional tools over gamified apps
- People recovering from habit app burnout

---

## Core Philosophy

1. **Visualization over Gamification**
   - No streak breaking guilt
   - Cumulative progress that never resets
   - Clear, honest representation of effort

2. **Data Density**
   - Single-page dashboard
   - Table-first layouts
   - Maximum information per screen

3. **Emotional Neutrality**
   - Never uses "failed" or "missed"
   - Prefers "in progress" or "not logged"
   - Avoids red/warning states

4. **Focus & Discipline**
   - Dark professional theme
   - Minimal motion
   - Stoic motivational quotes

---

## Architecture Decisions

### Single Page Dashboard
Unlike multi-page habit trackers, Momentum uses a single bento-grid dashboard. All modules are visible on one scrollable page.

**Rationale**: Reduces friction, provides instant overview, encourages engagement.

### Table-First Design
Core features (Week Table, Month Table) use traditional table layouts instead of card grids.

**Rationale**: Tables are more information-dense and familiar for data-oriented users.

### Cumulative Milestones
Streak milestones count total "perfect days" (days where all scheduled habits are completed) rather than consecutive days.

**Rationale**: Missing one day shouldn't erase weeks of progress. This encourages long-term consistency without punishment.

---

## Technology Choices

| Choice | Reason |
|--------|--------|
| React + Vite | Fast development, modern tooling |
| TypeScript | Type safety, better DX |
| Supabase | Managed PostgreSQL, built-in auth, RLS |
| TanStack Query | Efficient data fetching and caching |
| Vanilla CSS | Full control, no framework overhead |
| Lucide React | Clean, consistent icon set |

---

## Design Constraints

- **Mobile-first**: Responsive down to 320px width
- **Dark mode only**: No light theme (intentional)
- **No animations**: Respect reduced motion preferences
- **Accessibility**: WCAG AA contrast ratios
