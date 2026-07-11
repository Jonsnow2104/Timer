// Pomodoro Timer Configuration
const WORK_DURATION = 25 * 60;  // 25 minutes in seconds
const BREAK_DURATION = 5 * 60;  // 5 minutes in seconds
const LONG_BREAK_DURATION = 15 * 60; // 15 minutes in seconds

// State variables
let timerState = {
    isRunning: false,
    isWorkSession: true,
    timeRemaining: WORK_DURATION,
    sessionsCompleted: 0,
    totalTime: WORK_DURATION
};

let intervalId = null;

// DOM Elements
const timeDisplay = document.getElementById('time');
const statusDisplay = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const progressFill = document.getElementById('progressFill');
const sessionsDisplay = document.getElementById('sessions');
const watch = document.querySelector('.watch');

// Format time display as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Update display
function updateDisplay() {
    timeDisplay.textContent = formatTime(timerState.timeRemaining);
    updateProgress();
}

// Update progress ring
function updateProgress() {
    const progressPercent = (timerState.totalTime - timerState.timeRemaining) / timerState.totalTime;
    const circumference = 596.9;
    const offset = circumference - (progressPercent * circumference);
    progressFill.style.strokeDashoffset = offset;
}

// Toggle timer start/pause
function toggleTimer() {
    timerState.isRunning = !timerState.isRunning;
    startBtn.textContent = timerState.isRunning ? 'Pause' : 'Start';
    watch.classList.toggle('active', timerState.isRunning);
    
    if (timerState.isRunning) {
        startTimer();
    } else {
        clearInterval(intervalId);
    }
}

// Start timer interval
function startTimer() {
    intervalId = setInterval(() => {
        timerState.timeRemaining--;
        
        if (timerState.timeRemaining <= 0) {
            handleSessionComplete();
        }
        
        updateDisplay();
    }, 1000);
}

// Handle session completion
function handleSessionComplete() {
    clearInterval(intervalId);
    timerState.isRunning = false;
    
    // Play notification sound
    playNotification();
    
    if (timerState.isWorkSession) {
        timerState.sessionsCompleted++;
        sessionsDisplay.textContent = timerState.sessionsCompleted;
        
        // Determine break duration
        const breakDuration = timerState.sessionsCompleted % 4 === 0 
            ? LONG_BREAK_DURATION 
            : BREAK_DURATION;
        
        timerState.isWorkSession = false;
        timerState.timeRemaining = breakDuration;
        timerState.totalTime = breakDuration;
    } else {
        timerState.isWorkSession = true;
        timerState.timeRemaining = WORK_DURATION;
        timerState.totalTime = WORK_DURATION;
    }
    
    updateStatusDisplay();
    updateDisplay();
    startBtn.textContent = 'Start';
    watch.classList.remove('active');
}

// Update status display
function updateStatusDisplay() {
    const status = timerState.isWorkSession ? 'Work' : 'Break';
    statusDisplay.textContent = status;
    statusDisplay.className = `status ${timerState.isWorkSession ? 'work' : 'break'}`;
}

// Reset timer
function resetTimer() {
    clearInterval(intervalId);
    timerState.isRunning = false;
    timerState.isWorkSession = true;
    timerState.timeRemaining = WORK_DURATION;
    timerState.totalTime = WORK_DURATION;
    
    updateStatusDisplay();
    updateDisplay();
    startBtn.textContent = 'Start';
    watch.classList.remove('active');
}

// Play notification sound
function playNotification() {
    // Create a simple beep using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        toggleTimer();
    }
    if (e.code === 'KeyR') {
        resetTimer();
    }
});

// Initialize display
updateStatusDisplay();
updateDisplay();

// Save state to localStorage
window.addEventListener('beforeunload', () => {
    localStorage.setItem('pomodoroState', JSON.stringify(timerState));
});

// Restore state from localStorage
window.addEventListener('load', () => {
    const savedState = localStorage.getItem('pomodoroState');
    if (savedState) {
        timerState = JSON.parse(savedState);
        sessionsDisplay.textContent = timerState.sessionsCompleted;
        updateStatusDisplay();
        updateDisplay();
    }
});