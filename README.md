# Minimalist Pomodoro Timer Watch

A clean, minimalist pomodoro timer watch application with a beautiful watch-like interface.

## Features

✨ **Minimalist Design** - Clean circular watch interface with smooth animations

⏱️ **Pomodoro Technique** - 25 min work sessions with 5 min short breaks and 15 min long breaks

📊 **Progress Ring** - Visual progress indicator showing session completion

📈 **Session Tracking** - Tracks completed pomodoro sessions

🔔 **Audio Notifications** - Beep sound when session completes

💾 **Persistent State** - Saves progress using localStorage

⌨️ **Keyboard Shortcuts** - Press Space to start/pause, R to reset

📱 **Responsive Design** - Works on desktop and mobile devices

## How to Use

1. Open `index.html` in a web browser
2. Click **Start** to begin a 25-minute work session
3. The timer will automatically switch to a 5-minute break after each session
4. Every 4th break will be 15 minutes (long break)
5. Click **Reset** to restart the timer

## Keyboard Shortcuts

- **Space** - Start/Pause timer
- **R** - Reset timer

## Timer Durations

- Work Session: 25 minutes
- Short Break: 5 minutes
- Long Break: 15 minutes (after every 4 sessions)

## Technologies Used

- HTML5
- CSS3 (with gradients and animations)
- Vanilla JavaScript
- Web Audio API (for notifications)
- LocalStorage API (for persistence)

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # Styling and animations
├── script.js       # Timer logic and interactions
└── README.md       # Documentation
```

## Browser Support

Works on all modern browsers that support:
- CSS Grid/Flexbox
- SVG
- Web Audio API
- LocalStorage

## License

MIT License - Feel free to use and modify