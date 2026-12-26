# GrandMaster's Academy – Chess Tutor

GrandMaster's Academy – Chess Tutor is a browser-based chess learning application designed to help players of all ages and skill levels improve their game. It combines interactive lessons, mate-in-one puzzles, playable games against AI or another local player, and game analysis with rating tracking — all in a single-page, kid-friendly interface.

The application runs entirely in the browser. Player profiles, ratings, lesson progress, solved puzzles, and saved games are persisted in the browser's local storage, so nothing is sent to a server and no account is required.

## Features

### Learn
- **Structured lessons** covering chess fundamentals, opening principles, tactics, the Sicilian Defense, essential endgames, and strategic planning.
- Each lesson includes short sections, a quick-check quiz, and completion tracking.
- A home dashboard shows your next recommended lesson and a progress bar.

### Practice
- **Puzzle library** with 16 mate-in-one puzzles ranging from Beginner to Advanced, each with a theme and rating.
- Solve a puzzle to earn 10 puzzle points and archive it; replay solved puzzles anytime from the archive.
- A daily puzzle is featured on the home page.

### Play
- **Human vs AI** — challenge the computer at Easy, Medium, Hard, or Expert difficulty.
- **Human vs Human** — play a local match on the same device with a second player profile.
- **AI vs AI** — watch two simulated opponents play against each other.
- Legal moves are highlighted, the move history is shown live, and games end with checkmate or draw detection.
- Ratings update after every game using an Elo-style calculation.

### Analyze
- **Game analysis** replays any saved game move by move so you can review your decisions and results.
- A local leaderboard ranks players by rating.

### Customize
- Player profiles with names and ratings (every new player starts at 1200).
- Board themes: Classic Green, Academy Slate, and Warm Walnut.
- Responsive layout that works on desktop and mobile devices.
- Toasts and notifications keep you informed of progress and updates.

## Technology stack

- **HTML5 / CSS3** — markup and styling, with a responsive, mobile-first design.
- **Vanilla JavaScript (ES modules)** — application logic; no framework.
- **[chess.js](https://github.com/jhlywa/chess.js)** — chess move generation, validation, and checkmate/draw detection.
- **[Vite](https://vitejs.dev/)** — development server and production build tool.

## Project structure

```
grandmasters-academy/
├── index.html      # Application entry point and UI markup
├── app.js          # Main application logic (ES module)
├── styles.css      # All styles, including board themes and responsive breakpoints
├── package.json    # Project metadata and npm scripts
├── README.md       # This file
├── .gitignore      # Git ignore rules
└── dist/           # Production build output (generated, not committed)
```

## How to download

You can get the application by cloning the repository or downloading the source as a ZIP archive.

### Option 1: Clone with Git

Open a terminal and run:

```bash
git clone https://github.com/gafurmp/Grandmasters-academy
cd ChessTutor
```

### Option 2: Download a ZIP archive

If the code is hosted on a platform such as GitHub:

1. Open the repository page in your browser.
2. Click the green **Code** button and choose **Download ZIP**.
3. Extract the ZIP archive to a folder of your choice.
4. Open a terminal in that folder.

No external download of assets is required — fonts are loaded from Google Fonts when the app is online, and all other files are included in the repository.

## How to build

The application uses [Node.js](https://nodejs.org/) and npm. Make sure Node.js is installed on your machine before continuing.

### Install dependencies

From the project folder, run:

```bash
npm install
```

This installs the development dependency (Vite) and the runtime dependency (chess.js) listed in `package.json`.

### Create a production build

Run:

```bash
npm run build
```

Vite compiles and bundles the application into the `dist/` folder. The output is optimized for deployment: JavaScript is minified, and assets are hashed for caching.

You can serve the contents of `dist/` with any static file server (for example, `npx serve dist`, Python's `http.server`, or a hosting provider's static hosting).

### Other available scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start a local development server with hot reloading |
| `npm run build` | Build the application for production into `dist/` |
| `npm run preview` | Preview the production build locally |

## How to run

### Development mode (recommended for local use)

1. Install dependencies if you have not already:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the URL shown in the terminal (by default `http://localhost:5173`) in your web browser.

The development server watches the source files and reloads the page automatically when you save changes.

### Production preview

To test the production build locally:

1. Build the application:

   ```bash
   npm run build
   ```

2. Preview it:

   ```bash
   npm run preview
   ```

3. Open the URL shown in the terminal in your web browser.

### Deployment

Deploy the contents of the `dist/` folder to any static hosting service (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a traditional web server). Because the application is a single-page app, configure your host to serve `index.html` for all routes if you use client-side routing in the future; for this version, simply opening `index.html` after a build works for static serving.

## Data and privacy

All user data — player profiles, ratings, completed lessons, solved puzzles, puzzle points, and saved games — is stored only in your browser's `localStorage`. The application does not create accounts, does not log in to any server, and does not transmit personal information anywhere. Clearing your browser data or using private/incognito mode will remove stored progress.

## Requirements

- A modern web browser (Chrome, Edge, Firefox, Safari, or similar).
- Node.js 16 or newer is required only for development and building; the finished application runs in the browser without Node.js.
- An internet connection is needed only the first time the page loads, to fetch the Nunito font from Google Fonts. After that, the app works fully offline.

## License

This is a private application. No public license is applied.