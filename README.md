# Poll App

**Collect Feedback, Unlock Ideas** – a survey application built with Angular. Create and share surveys in minutes, vote on them and watch the results update live.

> Final project of the Angular module at the Developer Akademie.

## Features

- **Ending soon** – surveys that end soon are highlighted above the list, sorted by end date (earliest first)
- **Survey overview** – switch between active and past surveys, filter both lists by category
- **Create surveys** – overlay form with required and optional fields, multiple questions and answers, validation
- **Vote** – open a survey, choose one or more answers and submit
- **Live results** – results are shown next to the survey and update in real time
- **Past surveys** – finished surveys can be viewed, but no longer voted on
- **Responsive** – desktop, tablet and mobile layout

## Tech Stack

- [Angular](https://angular.dev/) 22 (standalone components)
- TypeScript
- SCSS
- [Supabase](https://supabase.com/) (database & realtime)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Angular CLI](https://angular.dev/tools/cli): `npm install -g @angular/cli`

### Installation

```bash
git clone <repository-url>
cd pollapp
npm install
```

### Development server

```bash
ng serve
```

Open `http://localhost:4200/` in your browser. The app reloads automatically when source files change.

### Build

```bash
ng build
```

The build artifacts are stored in the `dist/` directory.

## Project Structure

```
src/
├── app/          # components, services, models
├── styles.scss   # global styles and design variables
└── index.html
public/           # static assets (favicon, images, fonts)
```

## Author

Sebastian Bara
