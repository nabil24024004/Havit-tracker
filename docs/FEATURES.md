# Features

## Dashboard Modules

### 1. Motivation Module
**Location**: Top-left bento card

- Daily stoic/grounded quote (rotates by day of year)
- Days remaining in current month countdown
- Pinned for constant visibility

---

### 2. Habit Manager
**Location**: Top-right bento card

- Flex-wrap grid of active habits
- Each habit shows icon + name
- Dropdown menu per habit:
  - **Archive**: Soft-delete (reversible)
  - **Delete**: Permanent removal with confirmation
- Add button integrated in grid
- Maximum 10 habits supported

---

### 3. Week Table (Core Feature)
**Location**: Full-width bento card

The primary interaction surface for daily logging.

| Column | Description |
|--------|-------------|
| Day | Mon-Sun with date number |
| Habit Columns | One per active habit |
| Progress | Per-row completion percentage |

**Behavior**:
- Click cells to toggle check-in
- Future days are disabled
- Today's row is highlighted
- Progress bar updates instantly

---

### 4. Month Table
**Location**: Left side, medium height

Extended log for the entire current month (30-31 rows).

- Scrollable container with sticky header
- Same cell behavior as Week Table
- Monthly average shown in footer

---

### 5. Milestone Table
**Location**: Right side, medium height

Streak milestone tracking with cumulative progress.

| Tier | Days Required |
|------|---------------|
| Momentum Starter | 20 |
| Habit Builder | 30 |
| Consistency Champion | 50 |
| Discipline Master | 60 |
| Elite Performer | 75 |
| Iron Will | 90 |
| Centurion | 100+ |

**Key Behavior**: 
- Milestones are **cumulative** — missing a day does NOT reset progress
- Only "perfect days" count (all scheduled habits completed)
- Shows current/target + status (Locked/In Progress/Achieved)

---

### 6. Month Cards (Year Overview)
**Location**: Lower section, large width

12 cards representing Jan-Dec of current year.

- Each card shows month name + completion %
- Visual strip indicating progress
- Current month highlighted with glow
- Future months grayed out

---

### 7. Pattern Insights
**Location**: Right side, small card

Observational analysis of habit patterns.

**Insights Generated**:
- Best performing day of week
- Weekend vs weekday comparison
- Lowest completion habit

**Tone**: Factual observation only, no advice/judgment

---

## Authentication

- Email/password signup and login
- Supabase Auth with session management
- Protected routes requiring authentication
- Automatic redirect based on auth state

---

## Settings Page

Simple settings screen with:
- Profile display (name, email)
- App version info
- Sign out button

---

## Data Model

### Habits
```typescript
{
  id: string
  user_id: string
  name: string
  icon: string           // Emoji
  frequency: 'daily' | 'custom'
  custom_days: number[]  // 0=Sun, 6=Sat
  is_archived: boolean
  created_at: timestamp
  updated_at: timestamp
}
```

### Check-Ins
```typescript
{
  id: string
  user_id: string
  habit_id: string
  date: string           // YYYY-MM-DD
  created_at: timestamp
}
```

---

## UX Language Rules

| Avoid | Use Instead |
|-------|-------------|
| Failed | In progress |
| Missed | Not logged |
| Broken streak | Continue building |
| Red/warning colors | Neutral grays |
