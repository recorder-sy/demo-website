# Meridian Demo Website

A responsive React demo for Meridian, a fictional design studio working across interiors, landscape, and identity.

The project uses Vite for development and builds into a static `dist` directory. A small Node server provides the page and API endpoints for production.

## Features

- Filterable studio projects
- 404 handling for unknown routes
- Contact form validation
- JSON work and contact API endpoints
- Responsive layout and accessible navigation
- Production server for the built React app

## Tech Stack

- React 19
- Vite 7
- Node.js
- Vanilla CSS

## Requirements

- Node.js 20 or later
- npm

## Getting Started

Install dependencies:

```bash
npm ci
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production

Create the production build:

```bash
npm run build
```

Start the Node server:

```bash
npm start
```

The server listens on `http://localhost:3000` by default. Set `PORT` to use another port:

```bash
PORT=8080 npm start
```

You can also preview the build with Vite:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with API middleware |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build with Vite |
| `npm start` | Serve the built application and API with Node.js |
| `npm run clean` | Remove generated or non-project files at the repository root |

## API

### Get work

```text
GET /api/work
GET /api/work?category=Interiors
```

Supported categories are `Interiors`, `Identity`, and `Landscape`.

### Submit contact form

```text
POST /api/contact
Content-Type: application/json

{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "message": "I would like to discuss a new project."
}
```

The API validates the fields and returns a JSON response. This demo does not send or store emails or persist form submissions.

## Project Structure

```text
demo-website/
├── index.html        # HTML entry point
├── lib/site.js       # Work data and API validation helpers
├── public/           # Static assets
├── scripts/clean.js  # Repository cleanup utility
├── server.js         # Production Node.js server
├── src/
│   ├── App.jsx       # React application
│   ├── main.jsx      # React entry point
│   └── styles.css    # Application styles
└── vite.config.js    # Vite and local API middleware configuration
```
