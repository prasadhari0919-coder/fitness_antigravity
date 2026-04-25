# 🌟 FitStart — 7-Day Beginner Workout Planner

A fully functional, mobile-first beginner fitness web app with daily bodyweight routines, an exercise timer, and progress tracking. Zero equipment. Zero experience needed. Just open and start.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🏠 **Home Dashboard** | Progress ring, streak counter, and quick-start button |
| 📅 **7-Day Plan** | Structured weekly program from intro to final challenge |
| 🏋️ **Workout Preview** | See all exercises before starting a session |
| ⏱️ **Exercise Timer** | Circular countdown for timed exercises with play/pause |
| 💪 **Rep Counter** | Large rep display for strength exercises |
| 😴 **Rest Periods** | 15-second rest overlay between exercises with skip option |
| 🎉 **Day Complete** | Confetti celebration with workout stats |
| 📊 **Progress Tracker** | Visual ring, weekly dots, and detailed completion list |
| 💾 **Local Storage** | Progress persists across browser sessions — no login needed |
| 📱 **Responsive** | Mobile-first design, works on all screen sizes |

---

## 🗓️ The 7-Day Program

| Day | Title | Focus | Exercises |
|-----|-------|-------|-----------|
| 1 | Full Body Intro | Full Body | Jumping Jacks · Squats · Knee Push-ups · Standing Crunches · Wall Sit |
| 2 | Lower Body Focus | Legs & Glutes | March in Place · Lunges · Glute Bridges · Calf Raises · Sumo Squats · Wall Sit |
| 3 | Upper Body Focus | Arms & Chest | Arm Circles · Knee Push-ups · Tricep Dips · Shoulder Taps · Plank |
| 4 | Core & Cardio | Core & Cardio | High Knees · Bicycle Crunches · Mountain Climbers · Leg Raises · Plank · Burpees |
| 5 | Full Body Blast | Full Body | Jumping Jacks · Squats · Push-ups · Plank · Lunges · High Knees |
| 6 | Flex & Balance | Flexibility | Neck Rolls · Toe Touch · Single Leg Stand · Cat-Cow · Child's Pose · Hip Circles |
| 7 | Final Challenge | Full Body | Jumping Jacks · Push-ups · Squats · Mountain Climbers · Plank · Burpees · Cool-Down |

---

## 🚀 Getting Started

### Option 1 — Just Open It
Double-click `index.html` in your browser. That's it.

### Option 2 — Local Server
If you prefer a local server (for full URL routing):

```bash
# Python
python -m http.server 3000

# Node.js
npx serve . -l 3000

# PowerShell (no dependencies)
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
FITNESS/
├── index.html     # All 6 screens (semantic HTML5 + inline SVG icons)
├── styles.css     # Dark theme, gradients, glassmorphism, animations
├── app.js         # Exercise data, timer logic, navigation, localStorage
├── serve.ps1      # PowerShell HTTP server (optional)
└── README.md      # You are here
```

**Total size: ~50 KB** · **Zero dependencies** · **No build step**

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#0a0a1a` |
| Primary Gradient | `#6C63FF` → `#FF6B9D` |
| Success | `#00D4AA` |
| Font | [Inter](https://fonts.google.com/specimen/Inter) (400–900) |
| Border Radius | 16px (cards), 100px (pills) |
| Cards | `rgba(255,255,255,0.04)` with 1px border |

### Animations
- **Pulsing glow** on primary CTA button
- **Bounce** on exercise emoji
- **Fade + slide** on screen transitions
- **Confetti particles** on day completion
- **Smooth ring fill** on progress indicators

---

## 📱 App Screens

### Home
Hero section with gradient text, progress stats, and quick-start CTA.

### 7-Day Plan
Scrollable list of all workout days with completion checkmarks.

### Workout Preview
Exercise list for the selected day with emoji icons and rep/time details.

### Active Exercise
Circular countdown timer (timed) or large rep display (strength), with play/pause controls and auto-advance.

### Rest Overlay
Full-screen 15-second countdown between exercises showing the next exercise name.

### Day Complete
Celebration screen with confetti, workout summary stats, and streak count.

### Progress
Large percentage ring, 7-day dot indicators, and detailed completion list with reset option.

---

## 🔧 Technical Details

- **Storage**: `localStorage` key `fitstart_progress` stores `{ completed: [1,2,...], streak: 0 }`
- **Timer**: `setInterval`-based with circular SVG `stroke-dashoffset` animation
- **Navigation**: Single-page app with CSS `display` toggling and `fadeSlideIn` animation
- **Icons**: Inline SVG (no icon library dependency)
- **Font**: Google Fonts CDN (only external dependency)

---

## 📄 License

MIT — free to use, modify, and distribute.

---

<p align="center">
  Built with 💪 for beginners, by beginners.
</p>
