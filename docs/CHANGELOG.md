# Changelog

## v2.0.0 — Bento Dashboard Redesign
**Date**: January 2026

Complete redesign from soft, calm habit tracker to data-dense professional dashboard.

### Major Changes

#### UI/UX Overhaul
- **New**: Dark professional theme (`#0D0D0F` base)
- **New**: Bento grid layout (12-column responsive)
- **New**: Table-first design for Week and Month views
- **Removed**: Multi-page navigation (Calendar, Statistics, HabitDetail pages)
- **Removed**: Card-based soft UI
- **Removed**: Warm earthy color palette

#### New Components
- `HabitManager` — Flex-wrap habit grid with dropdown menus
- `WeekTable` — 7-day checkable matrix with progress bars
- `MonthTable` — Full month log with sticky headers
- `MonthCards` — Jan-Dec year overview grid
- `MilestoneTable` — Cumulative streak tracking
- `PatternInsights` — Weekly/monthly pattern analysis
- `MotivationModule` — Stoic quotes + month countdown

#### Habit Management
- **New**: Delete habit functionality with confirmation
- **New**: Archive habit (soft delete)
- **New**: Dropdown menu per habit chip
- **Updated**: Habit creation modal with icon picker

#### Backend
- **Added**: Delete policies for habits and check_ins tables
- **Updated**: Error handling with console logging

---

## v1.0.0 — Initial Release
**Date**: December 2025

- Basic habit tracking with soft, calm UI
- Monthly calendar view
- Statistics page with charts
- Habit detail pages with history
- Daily motivation quotes
- Email authentication via Supabase

---

## Pending / Future

- [ ] Archived habits management page
- [ ] Export data to CSV
- [ ] Custom color themes
- [ ] Keyboard shortcuts for check-ins
- [ ] Habit templates/presets
