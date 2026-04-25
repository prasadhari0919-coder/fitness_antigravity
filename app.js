// ===== EXERCISE DATA =====
const PROGRAM = [
    {
        day: 1, title: "Full Body Intro", focus: "Full Body", duration: "~12 min",
        exercises: [
            { name: "Jumping Jacks", emoji: "⭐", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Bodyweight Squats", emoji: "🦵", type: "reps", reps: 10, instruction: "10 reps" },
            { name: "Knee Push-ups", emoji: "💪", type: "reps", reps: 8, instruction: "8 reps" },
            { name: "Standing Crunches", emoji: "🔥", type: "reps", reps: 12, instruction: "12 reps" },
            { name: "Wall Sit", emoji: "🧱", type: "time", duration: 20, instruction: "20 seconds" },
        ]
    },
    {
        day: 2, title: "Lower Body Focus", focus: "Legs & Glutes", duration: "~14 min",
        exercises: [
            { name: "March in Place", emoji: "🚶", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Lunges", emoji: "🦵", type: "reps", reps: 8, instruction: "8 reps (each leg)" },
            { name: "Glute Bridges", emoji: "🍑", type: "reps", reps: 12, instruction: "12 reps" },
            { name: "Calf Raises", emoji: "🦶", type: "reps", reps: 15, instruction: "15 reps" },
            { name: "Sumo Squats", emoji: "🏋️", type: "reps", reps: 10, instruction: "10 reps" },
            { name: "Wall Sit", emoji: "🧱", type: "time", duration: 25, instruction: "25 seconds" },
        ]
    },
    {
        day: 3, title: "Upper Body Focus", focus: "Arms & Chest", duration: "~13 min",
        exercises: [
            { name: "Arm Circles", emoji: "🔄", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Knee Push-ups", emoji: "💪", type: "reps", reps: 10, instruction: "10 reps" },
            { name: "Tricep Dips (Chair)", emoji: "🪑", type: "reps", reps: 8, instruction: "8 reps" },
            { name: "Shoulder Taps", emoji: "🖐️", type: "reps", reps: 10, instruction: "10 reps (each side)" },
            { name: "Plank Hold", emoji: "🧘", type: "time", duration: 20, instruction: "20 seconds" },
        ]
    },
    {
        day: 4, title: "Core & Cardio", focus: "Core & Cardio", duration: "~14 min",
        exercises: [
            { name: "High Knees", emoji: "🏃", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Bicycle Crunches", emoji: "🚴", type: "reps", reps: 12, instruction: "12 reps" },
            { name: "Mountain Climbers", emoji: "⛰️", type: "time", duration: 20, instruction: "20 seconds" },
            { name: "Leg Raises", emoji: "🦵", type: "reps", reps: 10, instruction: "10 reps" },
            { name: "Plank", emoji: "🧘", type: "time", duration: 25, instruction: "25 seconds" },
            { name: "Burpees (Modified)", emoji: "🔥", type: "reps", reps: 5, instruction: "5 reps" },
        ]
    },
    {
        day: 5, title: "Full Body Blast", focus: "Full Body", duration: "~15 min",
        exercises: [
            { name: "Jumping Jacks", emoji: "⭐", type: "time", duration: 40, instruction: "40 seconds" },
            { name: "Squats", emoji: "🦵", type: "reps", reps: 12, instruction: "12 reps" },
            { name: "Push-ups", emoji: "💪", type: "reps", reps: 8, instruction: "8 reps" },
            { name: "Plank", emoji: "🧘", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Lunges", emoji: "🦵", type: "reps", reps: 10, instruction: "10 reps (each leg)" },
            { name: "High Knees", emoji: "🏃", type: "time", duration: 30, instruction: "30 seconds" },
        ]
    },
    {
        day: 6, title: "Flex & Balance", focus: "Flexibility", duration: "~12 min",
        exercises: [
            { name: "Neck Rolls", emoji: "🔄", type: "time", duration: 20, instruction: "20 seconds" },
            { name: "Standing Toe Touch", emoji: "🙆", type: "time", duration: 25, instruction: "25 seconds" },
            { name: "Single Leg Stand", emoji: "🦩", type: "time", duration: 20, instruction: "20 sec (each leg)" },
            { name: "Cat-Cow Stretch", emoji: "🐱", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Child's Pose", emoji: "🧘", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Hip Circles", emoji: "💫", type: "time", duration: 20, instruction: "20 seconds" },
        ]
    },
    {
        day: 7, title: "Final Challenge", focus: "Full Body", duration: "~16 min",
        exercises: [
            { name: "Jumping Jacks", emoji: "⭐", type: "time", duration: 45, instruction: "45 seconds" },
            { name: "Push-ups", emoji: "💪", type: "reps", reps: 10, instruction: "10 reps" },
            { name: "Squats", emoji: "🦵", type: "reps", reps: 15, instruction: "15 reps" },
            { name: "Mountain Climbers", emoji: "⛰️", type: "time", duration: 30, instruction: "30 seconds" },
            { name: "Plank", emoji: "🧘", type: "time", duration: 35, instruction: "35 seconds" },
            { name: "Burpees", emoji: "🔥", type: "reps", reps: 8, instruction: "8 reps" },
            { name: "Cool-Down Stretch", emoji: "🌿", type: "time", duration: 40, instruction: "40 seconds" },
        ]
    },
];

const REST_DURATION = 15; // seconds between exercises

// ===== STATE =====
let state = {
    currentDay: 0,
    currentExercise: 0,
    timerInterval: null,
    timerRunning: false,
    timeLeft: 0,
    totalDuration: 0,
    restInterval: null,
    workoutStartTime: null,
};

// ===== LOCAL STORAGE =====
function loadProgress() {
    try {
        const d = JSON.parse(localStorage.getItem('fitstart_progress'));
        return d || { completed: [], streak: 0 };
    } catch { return { completed: [], streak: 0 }; }
}
function saveProgress(p) { localStorage.setItem('fitstart_progress', JSON.stringify(p)); }

// ===== DOM HELPERS =====
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function showScreen(id) {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const screen = $(`#${id}`);
    screen.classList.add('active');
    screen.scrollTop = 0;
}

// ===== HOME =====
function updateHome() {
    const p = loadProgress();
    const done = p.completed.length;
    const pct = done / 7;

    $('#stat-ring-text-home').textContent = `${done}/7`;
    $('#stat-days-home').textContent = `${done} of 7 days`;
    $('#stat-streak-home').textContent = `${p.streak} day${p.streak !== 1 ? 's' : ''}`;

    // Ring animation
    const circumference = 2 * Math.PI * 34;
    const offset = circumference * (1 - pct);
    $('#ring-fill-home').style.strokeDasharray = circumference;
    setTimeout(() => { $('#ring-fill-home').style.strokeDashoffset = offset; }, 100);

    // Button text
    if (done >= 7) {
        $('#btn-start-workout').innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Program Complete! 🎉`;
    } else {
        const nextDay = getNextDay();
        $('#btn-start-workout').innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> Start Day ${nextDay}`;
    }
}

function getNextDay() {
    const p = loadProgress();
    for (let i = 1; i <= 7; i++) {
        if (!p.completed.includes(i)) return i;
    }
    return 7;
}

// ===== DAYS LIST =====
function renderDays() {
    const p = loadProgress();
    const list = $('#days-list');
    list.innerHTML = '';

    PROGRAM.forEach(day => {
        const done = p.completed.includes(day.day);
        const card = document.createElement('div');
        card.className = `day-card${done ? ' completed' : ''}`;
        card.id = `day-card-${day.day}`;
        card.innerHTML = `
            <div class="day-number">${day.day}</div>
            <div class="day-info">
                <div class="day-title">${day.title}</div>
                <div class="day-desc">${day.focus} · ${day.exercises.length} exercises · ${day.duration}</div>
            </div>
            <div class="day-check">
                ${done
                    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
                    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
                }
            </div>
        `;
        card.addEventListener('click', () => openWorkout(day.day));
        list.appendChild(card);
    });
}

// ===== WORKOUT PREVIEW =====
function openWorkout(dayNum) {
    const day = PROGRAM[dayNum - 1];
    state.currentDay = dayNum;

    $('#workout-day-title').textContent = `Day ${dayNum}: ${day.title}`;
    $('#workout-focus').textContent = day.focus;
    $('#workout-duration').textContent = day.duration;

    const list = $('#exercise-list');
    list.innerHTML = '';

    day.exercises.forEach((ex, i) => {
        const item = document.createElement('div');
        item.className = 'exercise-item';
        item.innerHTML = `
            <span class="exercise-item-num">${i + 1}</span>
            <span class="exercise-item-emoji">${ex.emoji}</span>
            <div class="exercise-item-info">
                <div class="exercise-item-name">${ex.name}</div>
                <div class="exercise-item-detail">${ex.instruction}</div>
            </div>
        `;
        list.appendChild(item);
    });

    showScreen('screen-workout');
}

// ===== ACTIVE WORKOUT =====
function beginWorkout() {
    state.currentExercise = 0;
    state.workoutStartTime = Date.now();
    showExercise();
    showScreen('screen-exercise');
}

function showExercise() {
    const day = PROGRAM[state.currentDay - 1];
    const ex = day.exercises[state.currentExercise];
    const total = day.exercises.length;

    $('#exercise-progress-text').textContent = `${state.currentExercise + 1} / ${total}`;
    $('#exercise-name').textContent = ex.name;
    $('#exercise-emoji').textContent = ex.emoji;
    $('#exercise-instruction').textContent = ex.instruction;

    // Reset timer state
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    $('#icon-play').style.display = '';
    $('#icon-pause').style.display = 'none';

    if (ex.type === 'time') {
        $('#timer-container').style.display = '';
        $('#reps-container').style.display = 'none';
        state.timeLeft = ex.duration;
        state.totalDuration = ex.duration;
        updateTimerDisplay();
        updateTimerRing();
        $('#btn-timer-toggle').style.display = '';
    } else {
        $('#timer-container').style.display = 'none';
        $('#reps-container').style.display = '';
        $('#reps-display').textContent = ex.reps;
        $('#btn-timer-toggle').style.display = 'none';
    }

    // Update next button text
    if (state.currentExercise >= total - 1) {
        $('#btn-next-exercise').innerHTML = `Finish Workout <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
    } else {
        $('#btn-next-exercise').innerHTML = `Next Exercise <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
    }
}

function toggleTimer() {
    if (state.timerRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    state.timerRunning = true;
    $('#icon-play').style.display = 'none';
    $('#icon-pause').style.display = '';

    state.timerInterval = setInterval(() => {
        state.timeLeft--;
        updateTimerDisplay();
        updateTimerRing();

        if (state.timeLeft <= 0) {
            clearInterval(state.timerInterval);
            state.timerRunning = false;
            $('#icon-play').style.display = '';
            $('#icon-pause').style.display = 'none';
            // Auto-advance after brief pause
            setTimeout(() => advanceExercise(), 600);
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    $('#icon-play').style.display = '';
    $('#icon-pause').style.display = 'none';
}

function updateTimerDisplay() {
    const min = Math.floor(state.timeLeft / 60);
    const sec = state.timeLeft % 60;
    $('#timer-display').textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function updateTimerRing() {
    const circumference = 2 * Math.PI * 88;
    const pct = state.timeLeft / state.totalDuration;
    const offset = circumference * (1 - pct);
    $('#timer-fill').style.strokeDasharray = circumference;
    $('#timer-fill').style.strokeDashoffset = offset;
}

function advanceExercise() {
    clearInterval(state.timerInterval);
    state.timerRunning = false;

    const day = PROGRAM[state.currentDay - 1];
    if (state.currentExercise >= day.exercises.length - 1) {
        completeDay();
        return;
    }

    // Show rest overlay
    const nextEx = day.exercises[state.currentExercise + 1];
    showRest(nextEx.name, () => {
        state.currentExercise++;
        showExercise();
    });
}

// ===== REST OVERLAY =====
function showRest(nextName, callback) {
    const overlay = $('#rest-overlay');
    overlay.classList.remove('hidden');
    $('#rest-next-exercise').textContent = nextName;

    let t = REST_DURATION;
    $('#rest-timer').textContent = t;

    state.restInterval = setInterval(() => {
        t--;
        $('#rest-timer').textContent = t;
        if (t <= 0) {
            clearInterval(state.restInterval);
            overlay.classList.add('hidden');
            callback();
        }
    }, 1000);

    $('#btn-skip-rest').onclick = () => {
        clearInterval(state.restInterval);
        overlay.classList.add('hidden');
        callback();
    };
}

// ===== DAY COMPLETE =====
function completeDay() {
    const p = loadProgress();
    if (!p.completed.includes(state.currentDay)) {
        p.completed.push(state.currentDay);
        p.streak = calcStreak(p.completed);
        saveProgress(p);
    }

    const day = PROGRAM[state.currentDay - 1];
    const elapsed = Math.round((Date.now() - state.workoutStartTime) / 60000);

    $('#complete-sub').textContent = `You crushed Day ${state.currentDay}! Keep the momentum going.`;
    $('#complete-exercises').textContent = day.exercises.length;
    $('#complete-time').textContent = `${Math.max(elapsed, 1)}m`;
    $('#complete-streak').textContent = p.streak;

    showScreen('screen-complete');
    spawnConfetti();
}

function calcStreak(completed) {
    let streak = 0;
    for (let i = 1; i <= 7; i++) {
        if (completed.includes(i)) streak++;
        else break;
    }
    return streak;
}

function spawnConfetti() {
    const area = $('#confetti-area');
    area.innerHTML = '';
    const colors = ['#6C63FF', '#FF6B9D', '#00D4AA', '#FFD93D', '#FF6B6B', '#4ECDC4'];

    for (let i = 0; i < 40; i++) {
        const c = document.createElement('div');
        c.className = 'confetti';
        c.style.left = Math.random() * 100 + '%';
        c.style.background = colors[Math.floor(Math.random() * colors.length)];
        c.style.animationDelay = Math.random() * 1.5 + 's';
        c.style.animationDuration = (2 + Math.random() * 2) + 's';
        c.style.width = (6 + Math.random() * 6) + 'px';
        c.style.height = (6 + Math.random() * 6) + 'px';
        area.appendChild(c);
    }
}

// ===== PROGRESS SCREEN =====
function renderProgress() {
    const p = loadProgress();
    const done = p.completed.length;
    const pct = Math.round((done / 7) * 100);

    $('#progress-percent').textContent = `${pct}%`;

    // Large ring
    const circ = 2 * Math.PI * 70;
    const offset = circ * (1 - done / 7);
    const ring = $('#ring-fill-progress');
    ring.style.strokeDasharray = circ;
    setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);

    // Week dots
    const week = $('#progress-week');
    week.innerHTML = '';
    const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    for (let i = 1; i <= 7; i++) {
        const isDone = p.completed.includes(i);
        const dot = document.createElement('div');
        dot.className = 'progress-day-dot';
        dot.innerHTML = `
            <div class="progress-dot${isDone ? ' done' : ''}">
                ${isDone
                    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>'
                    : i}
            </div>
            <span class="progress-dot-label">${dayLabels[i - 1]}</span>
        `;
        week.appendChild(dot);
    }

    // Detail cards
    const details = $('#progress-details');
    details.innerHTML = '';
    PROGRAM.forEach(day => {
        const isDone = p.completed.includes(day.day);
        const card = document.createElement('div');
        card.className = 'progress-detail-card';
        card.innerHTML = `
            <div class="progress-detail-check${isDone ? ' done' : ''}">
                ${isDone
                    ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>'
                    : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1"/></svg>'
                }
            </div>
            <div class="progress-detail-info">
                <div class="progress-detail-title">Day ${day.day}: ${day.title}</div>
                <div class="progress-detail-sub">${day.exercises.length} exercises · ${day.duration}</div>
            </div>
        `;
        details.appendChild(card);
    });
}

// ===== EXIT EXERCISE CONFIRMATION =====
function exitExercise() {
    clearInterval(state.timerInterval);
    state.timerRunning = false;
    if (confirm('Exit workout? Your progress for this day won\'t be saved.')) {
        showScreen('screen-workout');
    }
}

// ===== EVENT LISTENERS =====
function init() {
    updateHome();

    // Home buttons
    $('#btn-start-workout').addEventListener('click', () => {
        const p = loadProgress();
        if (p.completed.length >= 7) {
            renderDays();
            showScreen('screen-days');
        } else {
            const next = getNextDay();
            openWorkout(next);
            beginWorkout();
        }
    });

    $('#btn-view-plan').addEventListener('click', () => {
        renderDays();
        showScreen('screen-days');
    });

    $('#btn-progress-nav').addEventListener('click', () => {
        renderProgress();
        showScreen('screen-progress');
    });

    // Back buttons
    $$('.back-btn[data-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            if (target === 'screen-home') updateHome();
            if (target === 'screen-days') renderDays();
            showScreen(target);
        });
    });

    // Workout
    $('#btn-begin-workout').addEventListener('click', beginWorkout);
    $('#btn-timer-toggle').addEventListener('click', toggleTimer);
    $('#btn-next-exercise').addEventListener('click', advanceExercise);
    $('#btn-exit-exercise').addEventListener('click', exitExercise);

    // Complete
    $('#btn-complete-home').addEventListener('click', () => {
        updateHome();
        showScreen('screen-home');
    });

    // Reset
    $('#btn-reset-progress').addEventListener('click', () => {
        if (confirm('Reset all progress? This cannot be undone.')) {
            localStorage.removeItem('fitstart_progress');
            renderProgress();
            updateHome();
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
