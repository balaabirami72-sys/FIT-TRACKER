# Fitness Tracker Design Guidelines

## Design Approach

**Reference-Based Strategy:** Drawing inspiration from premium fitness applications (Apple Fitness, Strava, MyFitnessPal) to create a motivating, performance-focused experience that balances data visualization with emotional engagement.

**Core Principles:**
- Performance clarity over decoration
- Motivational without being overwhelming
- Data-dense but scannable
- Achievement-focused visual language

---

## Color Palette

### Primary Colors (Dark Mode)
- **Background Base:** 220 15% 12% (deep slate)
- **Surface:** 220 15% 16% (elevated cards)
- **Brand Primary:** 142 76% 45% (energetic green - progress/achievement)
- **Text Primary:** 0 0% 98%
- **Text Secondary:** 220 10% 70%

### Accent Colors
- **Calories Burned:** 25 95% 53% (vibrant orange)
- **Water Intake:** 200 90% 60% (bright blue)
- **Calorie Intake:** 290 70% 55% (purple)
- **Success/Goals Met:** 142 76% 45% (matches primary)
- **Warning/Goals Missed:** 45 93% 47% (amber)

### Light Mode
- **Background Base:** 0 0% 98%
- **Surface:** 0 0% 100%
- **Brand Primary:** 142 70% 40%
- **Text Primary:** 220 15% 15%
- **Text Secondary:** 220 10% 40%

---

## Typography

**Font Stack:**
- **Primary:** Inter (via Google Fonts) - body text, data labels
- **Display/Numbers:** JetBrains Mono - metrics, calories, duration for data emphasis

**Hierarchy:**
- **Page Titles:** text-3xl md:text-4xl font-bold
- **Section Headers:** text-xl md:text-2xl font-semibold
- **Card Titles:** text-lg font-semibold
- **Metrics/Numbers:** text-2xl md:text-4xl font-mono font-bold
- **Body Text:** text-sm md:text-base
- **Labels:** text-xs uppercase tracking-wide font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, h-8, py-12, px-16)

**Grid Structure:**
- **Dashboard:** 12-column grid with responsive breakpoints
- **Desktop:** 3-column layout (sidebar navigation, main content, quick stats)
- **Tablet:** 2-column (collapsible nav, main content)
- **Mobile:** Single column stack

**Container Widths:**
- **Main Dashboard:** max-w-7xl mx-auto
- **Forms:** max-w-2xl mx-auto
- **Card Content:** p-6 md:p-8

---

## Component Library

### Navigation
- **Top App Bar:** Fixed with blur backdrop, logo left, user profile right, theme toggle
- **Side Navigation (Desktop):** Persistent with icons + labels (Dashboard, Log Workout, Reports, Goals)
- **Mobile Nav:** Bottom navigation bar with 4 key actions

### Dashboard Cards
**Stat Cards (Today's Summary):**
- Rounded-2xl with subtle shadow
- Icon in colored circle (size-12) top-left
- Large metric number (font-mono, text-3xl)
- Label and comparison to goal below
- Micro progress bar at bottom (h-1)

**Performance Comparison Card:**
- Split design showing two days side-by-side
- Winner highlighted with subtle green glow
- Arrow indicators for better/worse
- Key metrics in grid (calories burned, duration, exercises)

### Forms & Input
**Workout Logging:**
- Multi-step form with progress indicator
- Exercise name (text input with autocomplete suggestions)
- Duration (number input with +/- controls, unit label "mins")
- Calories (number input with calculator icon)
- Visual validation (green check for valid, red border for errors)
- Error messages in red-500 below input

**Daily Intake Form:**
- Horizontal slider for calorie intake (0-5000 range)
- Water intake with cup icons (250ml increments)
- Live preview of goal progress

### Data Visualization
**Progress Rings (Circular):**
- Goal completion for calories/water
- Animated stroke-dasharray progression
- Percentage in center (font-mono)
- Color coding: green (met), amber (close), red (far)

**Exercise History List:**
- Timeline view with connecting vertical line
- Each exercise card with name, duration badge, calorie pill
- Grouped by date with sticky headers

**Weekly Report Chart:**
- Bar chart for calories burned per day
- Line overlay for calories consumed
- X-axis: Days (Mon-Sun)
- Y-axis: Calories (with 500 increments)
- Hover tooltip with exact values

### Buttons & Actions
- **Primary CTA:** bg-green-600 hover:bg-green-700, px-6 py-3, rounded-lg, font-semibold
- **Secondary:** border border-gray-700 hover:bg-gray-800
- **Icon Buttons:** size-10, rounded-full, centered icon
- **Floating Action (Mobile):** Fixed bottom-right, circular, shadow-lg for "Log Workout"

### Overlays
- **Modal for Exercise Entry:** Centered, max-w-lg, backdrop blur-sm
- **Error Toast:** Top-right, slide-in animation, auto-dismiss after 3s
- **Success Confirmation:** Green checkmark with message

---

## Animations

**Use Sparingly:**
- Progress ring fill: 1s ease-out on data load
- Stat number count-up: 0.8s for initial render
- Chart bars: Staggered 0.1s delay per bar
- Card hover: subtle lift (translate-y-1) with shadow increase
- Page transitions: 200ms fade

**No animations on:** Form inputs, navigation clicks, scrolling effects

---

## Images

**Hero Section (Dashboard Top):**
- Background: Abstract gradient mesh (green/blue) with low opacity overlay
- Height: h-48 md:h-64 (not full viewport)
- Contains: Welcome message, today's date, motivational tagline
- User avatar overlaid in bottom-right corner

**Empty States:**
- Illustration for "No workouts logged" (simple line art, centered)
- "Set your first goal" with dumbbell icon

**Achievement Badges:**
- Small circular icons for milestones (7-day streak, 1000 calories burned, etc.)
- Displayed in profile or achievement gallery

---

## Key Screens Layout

**Dashboard:**
1. Hero with greeting and date
2. 3-stat card row (Calories Burned, Intake, Water) 
3. Performance comparison card (if multiple days logged)
4. Recent exercises timeline
5. Weekly chart section

**Log Workout:**
1. Page title with date selector
2. Exercise entry form (centered, max-w-2xl)
3. Preview of today's logged exercises below
4. Submit button fixed at bottom on mobile

**Reports:**
1. Date range selector (dropdown)
2. Summary cards grid
3. Full-width chart
4. Detailed table export option

**Goals:**
1. Current goals display with progress
2. Edit form with sliders
3. Historical goal achievement list