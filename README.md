# PulseDesk

PulseDesk is a lightweight desktop application for monitoring website availability and response times.

## Features

- Add and remove website monitors
- Manual website checks
- Automatic monitoring every 60 seconds
- Online and offline status indicators
- Response time measurement
- Animated status indicators
- Persistent storage using SQLite
- Dark and light themes

## Screenshots

### Dark Mode

![Dark Mode](screenshots/dark-mode.png)

### Light Mode

![Light Mode](screenshots/light-mode.png)

## Technologies

- Electron
- JavaScript
- HTML5
- CSS3
- Node.js
- SQLite (better-sqlite3)

## Installation

### Linux (x64)

Download the latest AppImage from the [Releases](https://github.com/parram1386/PulseDesk/releases) page.

Make the file executable:

```bash
chmod +x PulseDesk-1.0.0.AppImage
```

Run the application:

```bash
./PulseDesk-1.0.0.AppImage
```

## Development

Clone the repository:

```bash
git clone https://github.com/parram1386/PulseDesk.git
cd PulseDesk
npm install
npm start
```

## Build

```bash
npm run dist
```

## Roadmap

- [x] Website management
- [x] Manual monitoring
- [x] Automatic monitoring
- [x] SQLite persistence
- [x] Dark and light themes
- [ ] Response time charts
- [ ] Monitoring history
- [ ] Uptime statistics
- [ ] Desktop notifications
- [ ] Custom monitoring intervals

## License

ISC

## Author

Developed by Parham.
