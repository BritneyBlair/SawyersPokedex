# Sawyer's Pokédex - Vercel Deployable React App

A fully functional Pokédex application built with React, Vite, Tailwind CSS, and Firebase Realtime Database.

## Project Structure

```
sawyers-pokedex-deploy/
├── src/
│   ├── App.jsx           # Main application component (2340 lines)
│   ├── main.jsx          # React DOM entry point
│   └── index.css         # Tailwind CSS configuration
├── public/
│   └── pokeball.svg      # Favicon
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── vercel.json           # Vercel deployment configuration
└── .gitignore            # Git ignore rules
```

## Features

- Create, view, edit, and delete custom Pokémon
- Drawing canvas for custom Pokémon artwork
- Type effectiveness chart
- Battle simulator
- Team management
- Firebase Realtime Database integration
- Mobile-responsive design
- Lucide icons for UI elements

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel

1. Push the project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. Visit [Vercel](https://vercel.com) and import your GitHub repository

3. Vercel will auto-detect Vite and configure the build settings

4. Deploy with a single click

## Technologies Used

- **React 18** - UI framework
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Firebase Realtime Database** - Backend data storage

## Key Dependencies

- `react@^18.2.0` - React library
- `react-dom@^18.2.0` - React DOM rendering
- `lucide-react@^0.383.0` - Icon components

## Development Dependencies

- `vite@^5.1.0` - Build tool
- `@vitejs/plugin-react@^4.2.1` - React plugin for Vite
- `tailwindcss@^3.4.1` - CSS framework
- `autoprefixer@^10.4.17` - CSS vendor prefixer
- `postcss@^8.4.35` - CSS processor

## Notes

- The app includes Firebase configuration for data persistence
- Custom SVG components are used for Pokémon artwork
- Mobile-optimized with touch-action handling
- Dark theme optimized for user experience
