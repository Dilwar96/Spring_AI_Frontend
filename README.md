# SpringAI Frontend

A modern React application built with Vite and Material-UI that provides AI-powered services including chat, image generation, and recipe creation.

## Features

- **AI Chat Interface** - Ask questions and get AI responses in real-time
- **Image Generator** - Generate multiple AI images with customizable count (1-10 images)
- **Recipe Creator** - Generate recipes based on ingredients and dietary preferences
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Modern UI** - Material-UI components with custom theme (Cyan & Orange)
- **Real-time Feedback** - Loading states, error handling, and response display
- **Keyboard Shortcuts** - Press Enter to submit forms

## Tech Stack

- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **UI Library**: Material-UI (MUI) 5.x
- **Icons**: Material Icons
- **Styling**: Emotion (CSS-in-JS)
- **Language**: JavaScript/JSX
- **Package Manager**: npm

## Prerequisites

- Node.js 16+ (18+ recommended)
- npm 8+
- Backend API running (localhost:8080 or Render URL)
- Modern web browser

## Installation

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd Frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Backend URL

The frontend connects to `http://localhost:8080` by default.

For production, update API endpoints in components:
```javascript
// Change to your backend URL
https://your-backend-url.onrender.com
```

## Development

### Start Development Server

```bash
npm run dev
```

Available at `http://localhost:5173`

**Features:**
- Hot Module Replacement (HMR)
- Fast refresh
- Source maps for debugging

## Building

### Production Build

```bash
npm run build
```

Output in `dist/` folder:
- Minified JavaScript
- Optimized assets
- CSS bundled

### Preview Build

```bash
npm run preview
```

## Project Structure

```
Frontend/
├── src/
│   ├── components/
│   │   ├── ChatComponent.jsx
│   │   ├── ImageGenerator.jsx
│   │   ├── RecipeGenerator.jsx
│   │   └── styles.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## Components

### ChatComponent.jsx
AI chat interface with real-time responses
- Multiline input
- Loading states
- Error handling
- **API:** `GET /ask-ai?prompt={prompt}`

### ImageGenerator.jsx
Generate multiple AI images
- Adjustable count (1-10)
- Responsive grid
- Hover effects
- **API:** `GET /generate-images?prompt={prompt}&n={count}`

### RecipeGenerator.jsx
Recipe creation with filters
- Ingredients input
- Cuisine selector
- Dietary restrictions
- **API:** `GET /recipe-creator?ingredients={ingredients}&cuisine={cuisine}&dietaryRestrictions={restrictions}`

## Styling

### Theme Colors
- **Primary**: Cyan (#0891b2)
- **Secondary**: Orange (#f97316)
- **Text**: Slate (#0f172a)

### Responsive Breakpoints
- xs: 0px (mobile)
- sm: 600px (tablet)
- md: 900px (desktop)
- lg: 1200px (large)

## Deployment

### Render
1. Build: `npm run build`
2. Go to [render.com](https://render.com)
3. Create Static Site from GitHub
4. Build command: `npm run build`
5. Publish directory: `dist`

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install --save-dev netlify-cli
netlify deploy --prod --dir=dist
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production |
| `npm run lint` | Run ESLint |

## Troubleshooting

### Port 5173 in use
```bash
npm run dev -- --port 5174
```

### Module not found
```bash
npm install
npm run dev
```

### Backend connection error
- Ensure backend running on 8080
- Check CORS settings
- Verify API endpoint URLs

### Styles not applying
```bash
rm -rf node_modules package-lock.json
npm install
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
