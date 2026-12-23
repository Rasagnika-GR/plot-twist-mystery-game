# Plot Twist — Enter the Mystery

**A cinematic, interactive murder-mystery investigation game built with HTML, CSS and vanilla JavaScript.**

## Live Demo

[Play Plot Twist — Enter the Mystery](https://rasagnika-gr.github.io/plot-twist-mystery-game/)

## About the Project

**Plot Twist — Enter the Mystery** is a browser-based mystery game that began as a landing-page project for the Oasis Infobyte Web Development and Designing Internship and evolved into an interactive investigation experience.

### Case File 014: The Midnight Archive

At 11:47 PM, the archive's final recording vanished without a trace. Six people are under suspicion, but only three have authorised access to the Restricted Wing. As the investigator, you must examine nine evidence documents, identify which clocks can be trusted, reconstruct the sequence of events and make a formal accusation.

You have only two attempts to solve the case.

## How to Play

1. **Examine the evidence:** Open documents in the Evidence Locker. Documents 1–4 and at least six documents in total are required to unlock the timeline.
2. **Calibrate the clocks:** Investigate the building's recording devices and determine their clock errors.
3. **Reconstruct the timeline:** Apply the corrections and arrange all 13 events from earliest to latest.
4. **Make your accusation:** Choose from six suspects. You have two formal accusations, and each requires confirmation. A wrong accusation uses an attempt and reveals a fact that clears that suspect.

When both attempts are used, the investigation ends and the solution is revealed.

- **Reopen the Case:** Restores your accusation attempts while retaining your evidence, notes and timeline progress.
- **Play Again:** Starts a fresh investigation.

Your progress is saved automatically using browser `localStorage`. Saved progress belongs to the browser and device you're using; it does not synchronise between devices.

## Features

- Cinematic design with a dark, red and paper-inspired visual theme.
- Sticky navigation and smooth scrolling.
- Case briefing and six detailed suspect profiles.
- Evidence Locker containing nine investigation documents.
- Interactive clock-calibration puzzle.
- Timeline reconstruction challenge with 13 events.
- Two-attempt accusation system with confirmation and suspect-specific feedback.
- Success and failure endings.
- Detective's notebook with automatic saving.
- Investigation progress bar and stage tracker.
- Responsive layouts for desktop, tablet and mobile.
- Keyboard-friendly controls and accessible interaction feedback.

## Technologies Used

- **HTML5** — Page structure and content.
- **CSS3** — Styling, Grid, Flexbox, custom properties and responsive layouts.
- **Vanilla JavaScript** — Game logic, evidence handling, puzzles and investigation progress.
- **Browser localStorage** — Saving progress between visits.

No external libraries, frameworks, build tools or dependencies are required.

## Project Structure

```text
plot-twist-mystery-game/
├── index.html       Main page and game interface
├── style.css        Styling and responsive layouts
├── script.js        Game logic and interactions
├── case-data.js     Suspects, evidence, clocks and timeline data
└── README.md        Project documentation
```

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.
4. Navigate to **The Detective's Desk** and begin investigating.

No installation or build process is required.

## Current Scope

The current version contains one complete playable investigation: **Case File 014 — The Midnight Archive**.

Case information is separated from the main game logic, providing a foundation for developing additional mysteries in the future. A multi-case selection system is not included in the current version.

## Testing

Development checks covered:

- Opening evidence documents and checking investigation progress.
- Evidence requirements and timeline unlock conditions.
- Clock calibration and event ordering.
- Accusation limits and confirmation behaviour.
- Protection against rapid double-clicks.
- Success, failure, reopening and replay flows.
- Progress persistence after refreshing the browser.
- Responsive layouts at desktop, tablet and mobile viewport sizes.

A final manual playtest on an actual mobile device is recommended before release.

## Project Background

Originally developed as part of the **Oasis Infobyte Web Development and Designing Internship**, this project was expanded beyond a static landing page into an interactive browser-based mystery game.

The project demonstrates the use of core web technologies to build an interactive experience without relying on external frameworks.
