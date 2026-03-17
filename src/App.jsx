import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Plus, Search, Zap, Flame, Droplets, Leaf, Swords, Grid3x3, List,
  Edit2, Trash2, Play, LogOut, Users, Type, Home, BookOpen, Wand2,
  ChevronRight, AlertCircle, Check, X, Volume2, BarChart3, TrendingUp,
  ArrowLeft, Shield, Sparkles, Trophy, Award, RotateCcw, Trash, Circle
} from 'lucide-react';

// ============================================================================
// FIREBASE CONFIGURATION
// ============================================================================

const DB_URL = 'https://the-pokedex-c4896-default-rtdb.firebaseio.com';

const firebaseConfig = {
  apiKey: "AIzaSyCMRjK8D7cz2P2zrkwyrE5E8nRUeLPQkGU",
  authDomain: "the-pokedex-c4896.firebaseapp.com",
  databaseURL: "https://the-pokedex-c4896-default-rtdb.firebaseio.com",
  projectId: "the-pokedex-c4896",
  storageBucket: "the-pokedex-c4896.firebasestorage.app",
  messagingSenderId: "449272686430",
  appId: "1:449272686430:web:c0b93adad2d1d7838cd1cf",
  measurementId: "G-TLSKV3Z6W8"
};

// ============================================================================
// SVG POKÉMON COMPONENTS
// ============================================================================

const BlazetailSVG = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <defs>
      <linearGradient id="blazetail-tail" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FF6B35', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
      </linearGradient>
      <radialGradient id="blazetail-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: '#FFE4B5', stopOpacity: 0.6 }} />
        <stop offset="100%" style={{ stopColor: '#FF6B35', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="55" fill="url(#blazetail-glow)" />
    <ellipse cx="60" cy="65" rx="28" ry="32" fill="#D84030" />
    <circle cx="50" cy="45" r="12" fill="#D84030" />
    <circle cx="70" cy="45" r="12" fill="#D84030" />
    <circle cx="48" cy="38" r="5" fill="#FFA500" />
    <circle cx="72" cy="38" r="5" fill="#FFA500" />
    <circle cx="60" cy="75" r="8" fill="#2C2C2C" />
    <path d="M 90 60 Q 105 50 110 35 Q 105 45 95 55 Z" fill="url(#blazetail-tail)" />
    <path d="M 92 62 Q 108 72 112 85 Q 107 75 98 68 Z" fill="url(#blazetail-tail)" />
    <circle cx="100" cy="50" r="6" fill="#FFD700" opacity="0.8" />
    <circle cx="108" cy="70" r="5" fill="#FFD700" opacity="0.8" />
  </svg>
);

const AquashellSVG = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <defs>
      <linearGradient id="aquashell-body" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#4A90E2', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#1E5A96', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="75" rx="26" ry="20" fill="url(#aquashell-body)" />
    <circle cx="60" cy="45" r="18" fill="url(#aquashell-body)" />
    <path d="M 42 50 L 48 35 L 54 50 Z" fill="#4A90E2" />
    <path d="M 66 50 L 72 35 L 78 50 Z" fill="#4A90E2" />
    <polygon points="35,45 45,50 40,60" fill="#B0B0B0" />
    <polygon points="85,45 75,50 80,60" fill="#B0B0B0" />
    <g id="shell">
      <path d="M 40 70 L 48 60 L 56 68 L 50 75 Z" fill="#C0C0C0" stroke="#999" strokeWidth="0.5" />
      <path d="M 56 68 L 64 60 L 72 68 L 66 76 Z" fill="#D3D3D3" stroke="#999" strokeWidth="0.5" />
      <path d="M 48 75 L 56 68 L 64 75 Z" fill="#C0C0C0" stroke="#999" strokeWidth="0.5" />
      <path d="M 64 75 L 72 68 L 80 76 L 72 82 Z" fill="#D3D3D3" stroke="#999" strokeWidth="0.5" />
    </g>
    <circle cx="50" cy="40" r="3" fill="#000" />
    <circle cx="70" cy="40" r="3" fill="#000" />
    <circle cx="60" cy="52" r="2.5" fill="#000" />
    <circle cx="50" cy="85" r="3" fill="#E0F7FF" opacity="0.7" />
    <circle cx="70" cy="88" r="2.5" fill="#E0F7FF" opacity="0.7" />
  </svg>
);

const ThornvineSVG = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <defs>
      <linearGradient id="thornvine-body" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#6DB84D', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#3D7A38', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="70" rx="22" ry="26" fill="url(#thornvine-body)" />
    <path d="M 50 45 Q 45 35 50 25" fill="none" stroke="#6DB84D" strokeWidth="4" strokeLinecap="round" />
    <path d="M 60 40 Q 55 28 62 18" fill="none" stroke="#6DB84D" strokeWidth="4" strokeLinecap="round" />
    <path d="M 70 45 Q 75 35 70 25" fill="none" stroke="#6DB84D" strokeWidth="4" strokeLinecap="round" />
    <circle cx="60" cy="20" r="9" fill="#A020A0" />
    <path d="M 56 18 Q 58 15 62 18 Q 60 22 56 18 Z" fill="#8B008B" />
    <path d="M 62 18 Q 64 15 68 18 Q 66 22 62 18 Z" fill="#8B008B" />
    <polygon points="35,55 32,65 38,68" fill="#3D7A38" />
    <polygon points="85,55 88,65 82,68" fill="#3D7A38" />
    <polygon points="45,80 40,88 48,85" fill="#3D7A38" />
    <polygon points="75,80 80,88 72,85" fill="#3D7A38" />
    <path d="M 52 60 Q 50 55 52 50" fill="none" stroke="#8B008B" strokeWidth="2" strokeLinecap="round" />
    <path d="M 68 60 Q 70 55 68 50" fill="none" stroke="#8B008B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="60" cy="70" r="3" fill="#2C2C2C" />
    <ellipse cx="55" cy="75" rx="2" ry="3" fill="#8B008B" />
    <ellipse cx="65" cy="75" rx="2" ry="3" fill="#8B008B" />
  </svg>
);

const SparkfoxSVG = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full">
    <defs>
      <radialGradient id="sparkfox-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: '#FFE4B5', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: '#FFD700', stopOpacity: 0 }} />
      </radialGradient>
      <linearGradient id="sparkfox-fur" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#FFD700', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#FFA500', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="50" fill="url(#sparkfox-glow)" opacity="0.6" />
    <ellipse cx="60" cy="68" rx="20" ry="22" fill="url(#sparkfox-fur)" />
    <ellipse cx="60" cy="45" rx="18" ry="16" fill="url(#sparkfox-fur)" />
    <path d="M 45 35 L 38 28 L 42 40 Z" fill="url(#sparkfox-fur)" />
    <path d="M 75 35 L 82 28 L 78 40 Z" fill="url(#sparkfox-fur)" />
    <ellipse cx="43" cy="35" rx="5" ry="7" fill="#FFB6C1" />
    <ellipse cx="77" cy="35" rx="5" ry="7" fill="#FFB6C1" />
    <circle cx="50" cy="42" r="3" fill="#000" />
    <circle cx="70" cy="42" r="3" fill="#000" />
    <path d="M 55 50 L 65 50" fill="none" stroke="#FFB6C1" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="60" cy="60" r="2.5" fill="#000" />
    <path d="M 45 65 Q 55 68 65 65" fill="none" stroke="#FFB6C1" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 30 55 L 35 50 M 25 60 L 32 58" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" />
    <path d="M 90 55 L 85 50 M 95 60 L 88 58" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="35" r="2" fill="#FFD700" opacity="0.9" />
    <circle cx="70" cy="35" r="2" fill="#FFD700" opacity="0.9" />
    <circle cx="55" cy="28" r="1.5" fill="#FFD700" opacity="0.7" />
    <circle cx="65" cy="28" r="1.5" fill="#FFD700" opacity="0.7" />
  </svg>
);

// ============================================================================
// POKÉMON IMAGE COMPONENT
// ============================================================================

const PokemonImage = ({ imageUrl, pokemonName, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48',
    '2xl': 'w-64 h-64',
    '9xl': 'w-96 h-96'
  };

  const getSVGComponent = (id) => {
    switch (id) {
      case 'blazetail-default':
        return <BlazetailSVG />;
      case 'aquashell-default':
        return <AquashellSVG />;
      case 'thornvine-default':
        return <ThornvineSVG />;
      case 'sparkfox-default':
        return <SparkfoxSVG />;
      default:
        return null;
    }
  };

  const svgComponent = getSVGComponent(imageUrl);

  if (svgComponent) {
    return <div className={`${sizeClasses[size] || sizeClasses.md}`}>{svgComponent}</div>;
  }

  if (imageUrl && imageUrl.startsWith('data:')) {
    return <img src={imageUrl} alt={pokemonName} className={`${sizeClasses[size] || sizeClasses.md} object-cover rounded`} />;
  }

  const firstLetter = pokemonName?.charAt(0).toUpperCase() || '?';
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'];
  const colorIndex = (pokemonName?.charCodeAt(0) || 0) % colors.length;

  return (
    <div className={`${sizeClasses[size] || sizeClasses.md} ${colors[colorIndex]} rounded flex items-center justify-center text-white font-bold text-2xl`}>
      {firstLetter}
    </div>
  );
};

// ============================================================================
// DRAWING CANVAS COMPONENT
// ============================================================================

const DrawingCanvas = ({ onSaveImage, initialImage }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentTool, setCurrentTool] = useState('pen');
  const [currentColor, setCurrentColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const COLORS = [
    '#000000', '#FFFFFF', '#FF0000', '#0000FF', '#00AA00', '#FFFF00',
    '#FFA500', '#800080', '#FFC0CB', '#8B4513', '#FF4500', '#00CED1',
    '#FFB6C1', '#4B0082', '#C0C0C0', '#808080', '#006400', '#FF69B4',
    '#00BFFF', '#8B008B'
  ];

  const initializeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (initialImage && initialImage.startsWith('data:')) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, 300, 300);
        ctx.drawImage(img, 0, 0, 300, 300);
        saveToHistory();
      };
      img.src = initialImage;
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 300, 300);
      ctx.strokeStyle = '#CCCCCC';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 300; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 300);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(300, i);
        ctx.stroke();
      }
      saveToHistory();
    }
  }, [initialImage]);

  useEffect(() => {
    initializeCanvas();
  }, [initializeCanvas]);

  const saveToHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(canvas.toDataURL());
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      const canvas = canvasRef.current;
      const img = new Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 300, 300);
        ctx.drawImage(img, 0, 0);
      };
      img.src = history[newIndex];
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      const canvas = canvasRef.current;
      const img = new Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 300, 300);
        ctx.drawImage(img, 0, 0);
      };
      img.src = history[newIndex];
    }
  };

  const clearCanvas = () => {
    if (!window.confirm('Clear canvas? This cannot be undone until you undo.')) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 300, 300);
    saveToHistory();
  };

  const getCanvasCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if (e.touches) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const coords = getCanvasCoordinates(e);

    if (currentTool === 'pen' || currentTool === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
    }
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const coords = getCanvasCoordinates(e);

    if (currentTool === 'pen') {
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    } else if (currentTool === 'eraser') {
      ctx.clearRect(coords.x - brushSize / 2, coords.y - brushSize / 2, brushSize, brushSize);
    }
  };

  const endDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveToHistory();
    }
  };

  const handleCanvasPointerDown = (e) => {
    e.preventDefault();
    startDrawing(e);
  };

  const handleCanvasPointerMove = (e) => {
    e.preventDefault();
    draw(e);
  };

  const handleCanvasPointerUp = (e) => {
    e.preventDefault();
    endDrawing();
  };

  const handleSaveDrawing = () => {
    const canvas = canvasRef.current;
    const imageData = canvas.toDataURL('image/png');
    onSaveImage(imageData);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold mb-4">Drawing Canvas</h3>

      <div className="mb-4 flex justify-center">
        <canvas
          ref={canvasRef}
          width={300}
          height={300}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerLeave={handleCanvasPointerUp}
          className="border-4 border-gray-600 cursor-crosshair bg-white"
          style={{ touchAction: 'none', maxWidth: '100%', height: 'auto' }}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold mb-2">Tool</label>
          <div className="grid grid-cols-3 gap-2">
            {['pen', 'eraser'].map(tool => (
              <button
                key={tool}
                onClick={() => setCurrentTool(tool)}
                className={`px-4 py-3 rounded font-semibold transition min-h-[44px] text-sm capitalize ${
                  currentTool === tool ? 'ring-2 ring-yellow-400 bg-gray-700' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">Brush Size</label>
          <div className="grid grid-cols-4 gap-2">
            {[2, 5, 10, 20].map(size => (
              <button
                key={size}
                onClick={() => setBrushSize(size)}
                className={`px-4 py-3 rounded font-semibold transition min-h-[44px] text-sm ${
                  brushSize === size ? 'ring-2 ring-yellow-400 bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {size}px
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">Color</label>
          <div className="grid grid-cols-5 gap-2">
            {COLORS.map(color => (
              <button
                key={color}
                onClick={() => setCurrentColor(color)}
                className={`w-full h-12 rounded transition border-2 ${
                  currentColor === color ? 'border-white' : 'border-gray-600'
                }`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={undo}
            disabled={historyIndex <= 0}
            className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 px-3 py-3 rounded font-semibold transition min-h-[44px] text-sm"
          >
            Undo
          </button>
          <button
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            className="flex-1 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 px-3 py-3 rounded font-semibold transition min-h-[44px] text-sm"
          >
            Redo
          </button>
          <button
            onClick={clearCanvas}
            className="flex-1 bg-red-600 hover:bg-red-700 px-3 py-3 rounded font-semibold transition min-h-[44px] text-sm"
          >
            Clear
          </button>
        </div>

        <button
          onClick={handleSaveDrawing}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-4 py-3 rounded-lg font-bold transition min-h-[44px] text-base"
        >
          Use This Drawing
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// CUSTOM HOOKS FOR STATE MANAGEMENT - FIREBASE INTEGRATED
// ============================================================================

const STARTER_POKEMON = [
  {
    id: '1',
    name: 'Blazetail',
    types: ['Fire', 'Dragon'],
    description: 'A small dragon with a flaming tail that burns bright even in water.',
    stats: { hp: 65, attack: 89, defense: 65, spAtk: 109, spDef: 66, speed: 80 },
    moves: [
      { name: 'Flame Burst', type: 'Fire', power: 70, accuracy: 100, category: 'special' },
      { name: 'Dragon Rage', type: 'Dragon', power: 85, accuracy: 100, category: 'physical' },
      { name: 'Ember', type: 'Fire', power: 40, accuracy: 100, category: 'special' },
      { name: 'Tailwhip', type: 'Normal', power: 0, accuracy: 100, category: 'status' }
    ],
    imageUrl: 'blazetail-default',
    createdBy: 'System',
    createdAt: new Date('2026-01-15').toISOString(),
    evolution: { evolvesFrom: null, evolvesInto: [], level: null }
  },
  {
    id: '2',
    name: 'Aquashell',
    types: ['Water', 'Steel'],
    description: 'A tough turtle protected by a metallic shell forged from the deepest oceans.',
    stats: { hp: 88, attack: 75, defense: 115, spAtk: 72, spDef: 95, speed: 35 },
    moves: [
      { name: 'Iron Defense', type: 'Steel', power: 0, accuracy: 100, category: 'status' },
      { name: 'Aqua Jet', type: 'Water', power: 60, accuracy: 100, category: 'physical' },
      { name: 'Iron Head', type: 'Steel', power: 80, accuracy: 100, category: 'physical' },
      { name: 'Hydro Pump', type: 'Water', power: 110, accuracy: 80, category: 'special' }
    ],
    imageUrl: 'aquashell-default',
    createdBy: 'System',
    createdAt: new Date('2026-01-20').toISOString(),
    evolution: { evolvesFrom: null, evolvesInto: [], level: null }
  },
  {
    id: '3',
    name: 'Thornvine',
    types: ['Grass', 'Poison'],
    description: 'A mysterious plant creature covered in toxic thorns that glow in the dark.',
    stats: { hp: 72, attack: 82, defense: 71, spAtk: 100, spDef: 80, speed: 83 },
    moves: [
      { name: 'Giga Drain', type: 'Grass', power: 75, accuracy: 100, category: 'special' },
      { name: 'Poison Powder', type: 'Poison', power: 0, accuracy: 75, category: 'status' },
      { name: 'Thorn Strike', type: 'Grass', power: 65, accuracy: 100, category: 'physical' },
      { name: 'Toxic Spikes', type: 'Poison', power: 0, accuracy: 100, category: 'status' }
    ],
    imageUrl: 'thornvine-default',
    createdBy: 'System',
    createdAt: new Date('2026-01-25').toISOString(),
    evolution: { evolvesFrom: null, evolvesInto: [], level: null }
  },
  {
    id: '4',
    name: 'Sparkfox',
    types: ['Electric', 'Fairy'],
    description: 'A glowing fox with magical electrical powers that light up the night sky.',
    stats: { hp: 65, attack: 65, defense: 60, spAtk: 110, spDef: 95, speed: 121 },
    moves: [
      { name: 'Thunderbolt', type: 'Electric', power: 90, accuracy: 100, category: 'special' },
      { name: 'Dazzling Gleam', type: 'Fairy', power: 80, accuracy: 100, category: 'special' },
      { name: 'Quick Attack', type: 'Normal', power: 40, accuracy: 100, category: 'physical' },
      { name: 'Charm', type: 'Fairy', power: 0, accuracy: 100, category: 'status' }
    ],
    imageUrl: 'sparkfox-default',
    createdBy: 'System',
    createdAt: new Date('2026-02-01').toISOString(),
    evolution: { evolvesFrom: null, evolvesInto: [], level: null }
  }
];

const usePokemonStore = (username) => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [syncStatus, setSyncStatus] = useState('connected'); // 'connected', 'syncing', 'offline'
  const eventSourceRef = useRef(null);
  const userHeartbeatRef = useRef(null);

  // Fetch initial data from Firebase
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${DB_URL}/pokemon.json`);

        if (response.ok) {
          const data = await response.json();
          if (data && typeof data === 'object') {
            const pokemonArray = Object.values(data);
            setPokemon(pokemonArray);
            setSyncStatus('connected');
          } else {
            // Database is empty, seed with starters
            await seedDatabase();
            setPokemon(STARTER_POKEMON);
          }
        } else {
          throw new Error('Failed to fetch from Firebase');
        }
      } catch (err) {
        console.error('Error fetching Pokemon:', err);
        setError('Failed to load from database');
        setSyncStatus('offline');
        // Fallback to starters if offline
        setPokemon(STARTER_POKEMON);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  // Seed database with starters (once)
  const seedDatabase = async () => {
    try {
      for (const starter of STARTER_POKEMON) {
        await fetch(`${DB_URL}/pokemon/${starter.id}.json`, {
          method: 'PUT',
          body: JSON.stringify(starter),
          headers: { 'Content-Type': 'application/json' }
        });
      }
    } catch (err) {
      console.error('Error seeding database:', err);
    }
  };

  // Setup real-time listener with EventSource/SSE
  useEffect(() => {
    if (!pokemon.length) return;

    try {
      const eventSource = new EventSource(`${DB_URL}/pokemon.json?auth=&print=pretty`);
      eventSourceRef.current = eventSource;

      eventSource.addEventListener('put', (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.path === '/' && data.data) {
            // Full database update
            const pokemonArray = Object.values(data.data);
            setPokemon(pokemonArray);
          } else if (data.path) {
            // Single pokemon update
            const path = data.path.replace('/', '');
            setPokemon(prev => {
              const updated = [...prev];
              const index = updated.findIndex(p => p.id === path);
              if (index >= 0 && data.data) {
                updated[index] = data.data;
              }
              return updated;
            });
          }
          setSyncStatus('connected');
        } catch (err) {
          console.error('Error processing SSE event:', err);
        }
      });

      eventSource.addEventListener('patch', (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.path && data.data) {
            const path = data.path.replace('/', '');
            setPokemon(prev => {
              const updated = [...prev];
              const index = updated.findIndex(p => p.id === path);
              if (index >= 0) {
                updated[index] = { ...updated[index], ...data.data };
              }
              return updated;
            });
          }
          setSyncStatus('connected');
        } catch (err) {
          console.error('Error processing PATCH event:', err);
        }
      });

      eventSource.onerror = () => {
        setSyncStatus('offline');
        eventSource.close();
      };

      return () => {
        if (eventSourceRef.current) {
          eventSourceRef.current.close();
        }
      };
    } catch (err) {
      console.error('Error setting up EventSource:', err);
      setSyncStatus('offline');
    }
  }, []);

  // User heartbeat - track online users
  useEffect(() => {
    if (!username) return;

    const updateUserStatus = async () => {
      try {
        await fetch(`${DB_URL}/users/${username}.json`, {
          method: 'PUT',
          body: JSON.stringify({
            online: true,
            lastSeen: new Date().toISOString()
          }),
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (err) {
        console.error('Error updating user status:', err);
      }
    };

    updateUserStatus();
    userHeartbeatRef.current = setInterval(updateUserStatus, 30000);

    return () => {
      if (userHeartbeatRef.current) {
        clearInterval(userHeartbeatRef.current);
      }
      // Mark as offline on unmount
      fetch(`${DB_URL}/users/${username}.json`, {
        method: 'PUT',
        body: JSON.stringify({ online: false, lastSeen: new Date().toISOString() }),
        headers: { 'Content-Type': 'application/json' }
      }).catch(err => console.error('Error marking offline:', err));
    };
  }, [username]);

  const createPokemon = async (newPoke) => {
    setSyncStatus('syncing');
    try {
      await fetch(`${DB_URL}/pokemon/${newPoke.id}.json`, {
        method: 'PUT',
        body: JSON.stringify(newPoke),
        headers: { 'Content-Type': 'application/json' }
      });
      // Optimistic update
      setPokemon(prev => [...prev, newPoke]);
      setSyncStatus('connected');
    } catch (err) {
      console.error('Error creating Pokemon:', err);
      setError('Failed to create Pokemon');
      setSyncStatus('offline');
      // Still add locally for offline support
      setPokemon(prev => [...prev, newPoke]);
    }
  };

  const updatePokemon = async (updatedPoke) => {
    setSyncStatus('syncing');
    try {
      await fetch(`${DB_URL}/pokemon/${updatedPoke.id}.json`, {
        method: 'PUT',
        body: JSON.stringify(updatedPoke),
        headers: { 'Content-Type': 'application/json' }
      });
      setPokemon(prev => prev.map(p => p.id === updatedPoke.id ? updatedPoke : p));
      setSyncStatus('connected');
    } catch (err) {
      console.error('Error updating Pokemon:', err);
      setError('Failed to update Pokemon');
      setSyncStatus('offline');
      setPokemon(prev => prev.map(p => p.id === updatedPoke.id ? updatedPoke : p));
    }
  };

  const deletePokemon = async (id) => {
    setSyncStatus('syncing');
    try {
      await fetch(`${DB_URL}/pokemon/${id}.json`, { method: 'DELETE' });
      setPokemon(prev => prev.filter(p => p.id !== id));
      setSyncStatus('connected');
    } catch (err) {
      console.error('Error deleting Pokemon:', err);
      setError('Failed to delete Pokemon');
      setSyncStatus('offline');
      setPokemon(prev => prev.filter(p => p.id !== id));
    }
  };

  return { pokemon, setPokemon: { createPokemon, updatePokemon, deletePokemon }, loading, error, syncStatus };
};

// ============================================================================
// TYPE SYSTEM AND EFFECTIVENESS
// ============================================================================

const DEFAULT_TYPES = {
  Normal: '#A8A878',
  Fire: '#F08030',
  Water: '#6890F0',
  Grass: '#78C850',
  Electric: '#F8D030',
  Ice: '#98D8D8',
  Fighting: '#C03028',
  Poison: '#A040A0',
  Ground: '#E0C068',
  Flying: '#A890F0',
  Psychic: '#F85888',
  Bug: '#A8B820',
  Rock: '#B8A038',
  Ghost: '#705898',
  Dragon: '#7038F8',
  Dark: '#705848',
  Steel: '#B8B8D0',
  Fairy: '#EE99AC'
};

const TYPE_EFFECTIVENESS = {
  Normal: { super: [], notVery: ['Rock', 'Steel'], immune: ['Ghost'] },
  Fire: { super: ['Grass', 'Ice', 'Bug', 'Steel'], notVery: ['Fire', 'Water', 'Rock', 'Dragon'], immune: [] },
  Water: { super: ['Fire', 'Ground', 'Rock'], notVery: ['Water', 'Grass', 'Dragon'], immune: [] },
  Grass: { super: ['Water', 'Ground', 'Rock'], notVery: ['Fire', 'Grass', 'Poison', 'Flying', 'Bug', 'Dragon'], immune: [] },
  Electric: { super: ['Water', 'Flying'], notVery: ['Electric', 'Grass', 'Dragon'], immune: [] },
  Ice: { super: ['Fire', 'Fighting', 'Rock', 'Steel'], notVery: ['Ice', 'Water'], immune: [] },
  Fighting: { super: ['Normal', 'Ice', 'Rock', 'Dark', 'Steel'], notVery: ['Flying', 'Psychic', 'Fairy'], immune: [] },
  Poison: { super: ['Grass', 'Fairy'], notVery: ['Poison', 'Ground', 'Rock', 'Ghost'], immune: [] },
  Ground: { super: ['Fire', 'Electric', 'Poison', 'Rock', 'Steel'], notVery: ['Grass', 'Bug'], immune: ['Electric'] },
  Flying: { super: ['Fighting', 'Bug', 'Grass'], notVery: ['Rock', 'Steel', 'Electric'], immune: [] },
  Psychic: { super: ['Fighting', 'Poison'], notVery: ['Psychic', 'Steel'], immune: ['Dark'] },
  Bug: { super: ['Grass', 'Psychic', 'Dark'], notVery: ['Fire', 'Fighting', 'Poison', 'Flying', 'Ghost', 'Steel', 'Fairy'], immune: [] },
  Rock: { super: ['Fire', 'Ice', 'Flying', 'Bug'], notVery: ['Fighting', 'Ground', 'Steel'], immune: [] },
  Ghost: { super: ['Psychic', 'Ghost'], notVery: ['Dark'], immune: ['Normal', 'Fighting'] },
  Dragon: { super: ['Dragon'], notVery: ['Steel'], immune: [] },
  Dark: { super: ['Psychic', 'Ghost'], notVery: ['Fighting', 'Dark', 'Fairy'], immune: ['Psychic'] },
  Steel: { super: ['Ice', 'Rock', 'Fairy'], notVery: ['Fire', 'Water', 'Electric', 'Steel'], immune: ['Poison'] },
  Fairy: { super: ['Fighting', 'Dragon', 'Dark'], notVery: ['Poison', 'Steel'], immune: [] }
};

const calculateTypeEffectiveness = (attackType, defendTypes) => {
  if (!TYPE_EFFECTIVENESS[attackType]) return 1;
  const effectiveness = TYPE_EFFECTIVENESS[attackType];

  let multiplier = 1;
  defendTypes.forEach(type => {
    if (effectiveness.super.includes(type)) multiplier *= 1.5;
    if (effectiveness.notVery.includes(type)) multiplier *= 0.67;
    if (effectiveness.immune.includes(type)) multiplier = 0;
  });

  return multiplier;
};

// ============================================================================
// BATTLE LOGIC
// ============================================================================

const calculateDamage = (attacker, move, defender, isRandomize = true) => {
  let power = move.power;
  if (power === 0) return 0;

  const isSuperEffective = move.category === 'special';
  const attackerStat = isSuperEffective ? attacker.stats.spAtk : attacker.stats.attack;
  const defenderStat = isSuperEffective ? defender.stats.spDef : defender.stats.defense;

  let damage = ((2 * 50 + 10) / 250) * (attackerStat / defenderStat) * power + 2;
  const typeEff = calculateTypeEffectiveness(move.type, defender.types);
  damage *= typeEff;

  if (isRandomize) {
    const variance = Math.random() * 0.15 + 0.85;
    damage *= variance;
  }

  return Math.max(1, Math.floor(damage));
};

const getTypeEffectivenessMessage = (multiplier) => {
  if (multiplier >= 1.5) return "It's super effective!";
  if (multiplier < 1 && multiplier > 0) return "It's not very effective...";
  if (multiplier === 0) return "It had no effect!";
  return '';
};

// ============================================================================
// UI COMPONENTS
// ============================================================================

const TypeBadge = ({ type }) => (
  <span
    className="inline-block px-3 py-1 rounded-full text-white text-xs font-semibold"
    style={{ backgroundColor: DEFAULT_TYPES[type] || '#888888' }}
  >
    {type}
  </span>
);

const StatBar = ({ label, value, max = 255, color = 'bg-blue-500' }) => (
  <div className="mb-2">
    <div className="flex justify-between text-xs text-gray-300 mb-1">
      <span className="font-semibold">{label}</span>
      <span>{value}</span>
    </div>
    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-300`}
        style={{ width: `${(value / max) * 100}%` }}
      />
    </div>
  </div>
);

const HPBar = ({ current, max, animated = false }) => {
  const percentage = Math.max(0, (current / max) * 100);
  const color = percentage > 50 ? 'bg-green-500' : percentage > 25 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="h-4 bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-600">
      <div
        className={`h-full ${color} flex items-center justify-center text-white text-sm font-bold ${animated ? 'transition-all duration-300' : ''}`}
        style={{ width: `${percentage}%` }}
      >
        {percentage > 10 && <span className="text-xs">{Math.floor(current)}</span>}
      </div>
    </div>
  );
};

const SyncStatusIndicator = ({ status }) => {
  const statusConfig = {
    connected: { color: 'bg-green-500', label: 'Synced' },
    syncing: { color: 'bg-yellow-500', label: 'Syncing...' },
    offline: { color: 'bg-red-500', label: 'Offline' }
  };

  const config = statusConfig[status] || statusConfig.offline;

  return (
    <div className="flex items-center gap-2">
      <Circle className={`w-3 h-3 ${config.color} fill-current`} />
      <span className="text-xs text-gray-400">{config.label}</span>
    </div>
  );
};

const PokemonCard = ({ poke, onSelect, isSelected = false, onEdit, onDelete, onBattle, currentUser }) => {
  const totalStats = Object.values(poke.stats).reduce((a, b) => a + b, 0);

  return (
    <div
      onClick={onSelect}
      className={`rounded-xl p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
        isSelected ? 'ring-2 ring-yellow-400 bg-gray-700' : 'bg-gray-800 hover:bg-gray-700'
      }`}
    >
      <div className="flex justify-center mb-4">
        <PokemonImage imageUrl={poke.imageUrl} pokemonName={poke.name} size="lg" />
      </div>
      <h3 className="text-lg font-bold text-white mb-3 text-center">{poke.name}</h3>
      {poke.createdBy !== 'System' && <div className="text-xs text-blue-400 mb-2 text-center bg-gray-900 rounded px-2 py-1 inline-block w-full">Custom by {poke.createdBy}</div>}
      <div className="flex gap-2 flex-wrap justify-center mb-3">
        {poke.types.map(type => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
      <div className="bg-gray-900 rounded-lg p-3 mb-4">
        <div className="text-sm text-gray-300">Total Stats: <span className="text-yellow-400 font-bold">{totalStats}</span></div>
      </div>
      <div className="space-y-2">
        {onBattle && (
          <button onClick={(e) => { e.stopPropagation(); onBattle(); }} className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm py-3 rounded-lg transition min-h-[44px] font-semibold">
            <Swords className="inline w-4 h-4 mr-2" /> Battle
          </button>
        )}
        {currentUser === poke.createdBy && poke.createdBy !== 'System' && (
          <div className="flex gap-2">
            <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-3 rounded-lg transition min-h-[44px]">
              <Edit2 className="inline w-4 h-4 mr-1" /> Edit
            </button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm py-3 rounded-lg transition min-h-[44px]">
              <Trash2 className="inline w-4 h-4 mr-1" /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function PokemonApp() {
  const [currentView, setCurrentView] = useState('home');
  const [username, setUsername] = useState('');
  const [usernameSet, setUsernameSet] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [editingPokemon, setEditingPokemon] = useState(null);
  const [battleState, setBattleState] = useState(null);
  const [connectedUsers, setConnectedUsers] = useState(1);
  const [showUsernameModal, setShowUsernameModal] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [newType, setNewType] = useState('');
  const [newTypeColor, setNewTypeColor] = useState('#FF0000');

  const { pokemon, setPokemon: pokemonActions, loading, error, syncStatus } = usePokemonStore(username);

  // Track connected users
  useEffect(() => {
    const updateConnectedUsers = async () => {
      try {
        const response = await fetch(`${DB_URL}/users.json`);
        if (response.ok) {
          const data = await response.json();
          if (data && typeof data === 'object') {
            const now = new Date().getTime();
            const activeUsers = Object.values(data).filter(user => {
              const lastSeen = new Date(user.lastSeen).getTime();
              return now - lastSeen < 60000; // Users active in last 60 seconds
            }).length;
            setConnectedUsers(Math.max(1, activeUsers));
          }
        }
      } catch (err) {
        console.error('Error fetching connected users:', err);
      }
    };

    updateConnectedUsers();
    const interval = setInterval(updateConnectedUsers, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSetUsername = (name) => {
    if (name.trim().length > 0) {
      setUsername(name);
      setUsernameSet(true);
      setShowUsernameModal(false);
    }
  };

  const handleCreatePokemon = (newPoke) => {
    const poke = {
      ...newPoke,
      id: Date.now().toString(),
      createdBy: username,
      createdAt: new Date().toISOString(),
      evolution: { evolvesFrom: null, evolvesInto: [], level: null }
    };
    pokemonActions.createPokemon(poke);
    setCurrentView('pokedex');
  };

  const handleUpdatePokemon = (updatedPoke) => {
    pokemonActions.updatePokemon(updatedPoke);
    setEditingPokemon(null);
    setCurrentView('pokedex');
  };

  const handleDeletePokemon = (id) => {
    pokemonActions.deletePokemon(id);
    setShowDeleteConfirm(null);
    setSelectedPokemon(null);
  };

  const filteredPokemon = useMemo(() => {
    let filtered = pokemon.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'All' || p.types.includes(selectedType);
      return matchesSearch && matchesType;
    });

    if (sortBy === 'newest') {
      filtered = [...filtered].reverse();
    } else if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'stats') {
      filtered = [...filtered].sort((a, b) => {
        const aTot = Object.values(a.stats).reduce((x, y) => x + y, 0);
        const bTot = Object.values(b.stats).reduce((x, y) => x + y, 0);
        return bTot - aTot;
      });
    }

    return filtered;
  }, [pokemon, searchTerm, selectedType, sortBy]);

  const allTypes = useMemo(() => {
    const types = new Set(['All']);
    pokemon.forEach(p => p.types.forEach(t => types.add(t)));
    return Array.from(types).sort();
  }, [pokemon]);

  // ========================================================================
  // MODAL: USERNAME SETUP
  // ========================================================================

  if (showUsernameModal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center p-4" style={{ touchAction: 'manipulation' }}>
        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-gray-700 shadow-2xl">
          <div className="text-center mb-8">
            <div className="text-4xl font-black mb-6 bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 bg-clip-text text-transparent tracking-wider">POKEDEX</div>
            <h1 className="text-4xl font-bold text-white mb-3">Pokédex Creator</h1>
            <p className="text-base text-gray-400">Welcome, Trainer!</p>
          </div>
          <input
            type="text"
            maxLength={20}
            placeholder="Enter your trainer name..."
            className="w-full px-4 py-4 rounded-lg bg-gray-700 text-white placeholder-gray-500 border border-gray-600 focus:border-blue-500 focus:outline-none mb-6 text-base"
            onKeyPress={(e) => e.key === 'Enter' && handleSetUsername(e.target.value)}
          />
          <button
            onClick={(e) => handleSetUsername(e.target.parentElement.querySelector('input').value)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 rounded-lg transition text-base min-h-[44px] flex items-center justify-center"
          >
            Start Adventure
          </button>
        </div>
      </div>
    );
  }

  // ========================================================================
  // MAIN APP LAYOUT
  // ========================================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white" style={{ touchAction: 'manipulation' }}>
      {/* CONNECTION ERROR BANNER */}
      {error && (
        <div className="bg-red-900/80 border-b border-red-700 px-4 py-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}

      {/* HEADER */}
      <header className="bg-gray-900/80 border-b border-gray-700 sticky top-0 z-50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-white border-2 border-gray-600 relative"><div className="absolute inset-0 border-t-2 border-gray-700 top-1/2" /><div className="absolute w-3 h-3 bg-white border-2 border-gray-600 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" /></div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Pokédex Creator
              </h1>
              <p className="text-xs text-gray-400">By Sawyer</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <SyncStatusIndicator status={syncStatus} />
            <div className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg">
              <Users className="w-4 h-4 text-green-400" />
              <span className="text-sm">{connectedUsers}</span>
            </div>
            <div className="bg-gray-800 px-3 py-2 rounded-lg">
              <p className="text-sm"><span className="text-yellow-400 font-bold">{username}</span></p>
            </div>
            <button
              onClick={() => {
                setUsername('');
                setUsernameSet(false);
                setShowUsernameModal(true);
              }}
              className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* LOADING STATE */}
      {loading && (
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <div className="text-gray-400">Loading Pokédex from Firebase...</div>
        </div>
      )}

      {/* NAVIGATION TABS */}
      <nav className="bg-gray-800/50 border-b border-gray-700 sticky top-20 z-40" style={{ WebkitOverflowScrolling: 'touch' }}>
        <div className="max-w-7xl mx-auto px-4 flex gap-2 overflow-x-auto">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'pokedex', label: 'Pokédex', icon: BookOpen },
            { id: 'create', label: 'Create', icon: Plus },
            { id: 'battle', label: 'Battle', icon: Swords },
            { id: 'types', label: 'Types', icon: Type }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 border-b-2 transition whitespace-nowrap min-h-[44px] ${
                  currentView === tab.id
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* HOME VIEW */}
        {currentView === 'home' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-2xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold mb-4">Welcome, {username}!</h2>
                <p className="text-gray-300 mb-6">
                  Create your own unique Pokémon, battle with friends, and build your ultimate team.
                  Share your creations and see what other trainers have imagined!
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setCurrentView('pokedex')}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    <BookOpen className="w-5 h-5" /> Browse Pokédex
                  </button>
                  <button
                    onClick={() => setCurrentView('create')}
                    className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" /> Create Pokémon
                  </button>
                </div>
              </div>
              <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4">Stats</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Pokémon:</span>
                    <span className="font-bold text-yellow-400">{pokemon.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Your Creations:</span>
                    <span className="font-bold text-green-400">{pokemon.filter(p => p.createdBy === username).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Types:</span>
                    <span className="font-bold text-blue-400">{allTypes.length - 1}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {pokemon.slice(0, 4).map(p => (
                <PokemonCard key={p.id} poke={p} onSelect={() => { setSelectedPokemon(p); setCurrentView('pokedex'); }} onBattle={() => setCurrentView('battle')} currentUser={username} />
              ))}
            </div>
          </div>
        )}

        {/* POKÉDEX VIEW */}
        {currentView === 'pokedex' && (
          <div>
            <div className="mb-8 space-y-4">
              <h2 className="text-3xl font-bold">Pokédex</h2>

              {/* SELECTED POKEMON DETAIL */}
              {selectedPokemon && (
                <div className="bg-gray-800 rounded-2xl p-8 border-2 border-yellow-400">
                  <button
                    onClick={() => setSelectedPokemon(null)}
                    className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-4"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="flex flex-col items-center">
                      <div className="mb-4">
                        <PokemonImage imageUrl={selectedPokemon.imageUrl} pokemonName={selectedPokemon.name} size="2xl" />
                      </div>
                      <h1 className="text-4xl font-bold mb-4">{selectedPokemon.name}</h1>
                      <div className="flex gap-3 mb-4">
                        {selectedPokemon.types.map(t => (
                          <TypeBadge key={t} type={t} />
                        ))}
                      </div>
                      <p className="text-gray-400 text-center mb-4">Created by <span className="text-yellow-400 font-bold">{selectedPokemon.createdBy}</span></p>
                      {username === selectedPokemon.createdBy && selectedPokemon.createdBy !== 'System' && (
                        <div className="flex gap-3 w-full mt-4">
                          <button
                            onClick={() => { setEditingPokemon(selectedPokemon); setCurrentView('create'); }}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg transition font-semibold flex items-center justify-center gap-2"
                          >
                            <Edit2 className="w-4 h-4" /> Edit
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(selectedPokemon.id)}
                            className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg transition font-semibold flex items-center justify-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" /> Delete
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => { setBattleState({ poke1: selectedPokemon, poke2: null, turn: 0, log: [] }); setCurrentView('battle'); }}
                        className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 py-3 rounded-lg transition font-bold mt-4 flex items-center justify-center gap-2"
                      >
                        <Swords className="w-5 h-5" /> Battle
                      </button>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-4">Description</h3>
                      <p className="text-gray-300 mb-6">{selectedPokemon.description}</p>
                      <h3 className="text-xl font-bold mb-4">Moves</h3>
                      <div className="space-y-2">
                        {selectedPokemon.moves.map((move, i) => (
                          <div key={i} className="bg-gray-700 p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold">{move.name}</span>
                              <TypeBadge type={move.type} />
                            </div>
                            <div className="text-xs text-gray-400">
                              {move.category === 'status' ? 'Status' : `${move.power} Pow · ${move.accuracy}% Acc`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-4">Base Stats</h3>
                      <StatBar label="HP" value={selectedPokemon.stats.hp} color="bg-red-500" />
                      <StatBar label="Attack" value={selectedPokemon.stats.attack} color="bg-orange-500" />
                      <StatBar label="Defense" value={selectedPokemon.stats.defense} color="bg-yellow-500" />
                      <StatBar label="Sp. Atk" value={selectedPokemon.stats.spAtk} color="bg-blue-500" />
                      <StatBar label="Sp. Def" value={selectedPokemon.stats.spDef} color="bg-green-500" />
                      <StatBar label="Speed" value={selectedPokemon.stats.speed} color="bg-purple-500" />
                      <div className="mt-4 pt-4 border-t border-gray-600">
                        <div className="flex justify-between text-gray-300">
                          <span>Total:</span>
                          <span className="font-bold text-yellow-400">{Object.values(selectedPokemon.stats).reduce((a, b) => a + b, 0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* FILTERS AND SORT */}
              {!selectedPokemon && (
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-4 text-gray-500 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search Pokémon..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-base min-h-[44px]"
                      />
                    </div>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-base min-h-[44px]"
                    >
                      {allTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-base min-h-[44px]"
                    >
                      <option value="newest">Newest First</option>
                      <option value="name">Name (A-Z)</option>
                      <option value="stats">Highest Stats</option>
                    </select>
                    <button
                      onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                      className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition min-h-[44px] flex items-center justify-center"
                    >
                      {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid3x3 className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* POKÉDEX GRID/LIST */}
            {!selectedPokemon && (
              <>
                {filteredPokemon.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-400 text-lg mb-4">No Pokémon found</p>
                    <button
                      onClick={() => setCurrentView('create')}
                      className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
                    >
                      Create your first Pokémon
                    </button>
                  </div>
                ) : (
                  <div className={viewMode === 'grid' ? 'grid grid-cols-2 lg:grid-cols-3 gap-4 mt-6' : 'space-y-3 mt-6'}>
                    {filteredPokemon.map(poke => (
                      <div key={poke.id}>
                        {viewMode === 'grid' ? (
                          <PokemonCard
                            poke={poke}
                            onSelect={() => setSelectedPokemon(poke)}
                            onEdit={() => { setEditingPokemon(poke); setCurrentView('create'); }}
                            onDelete={() => setShowDeleteConfirm(poke.id)}
                            onBattle={() => setCurrentView('battle')}
                            currentUser={username}
                          />
                        ) : (
                          <div
                            onClick={() => setSelectedPokemon(poke)}
                            className="bg-gray-800 rounded-lg p-4 cursor-pointer hover:bg-gray-700 transition flex items-center justify-between"
                          >
                            <div className="flex items-center gap-4">
                              <div>
                                <PokemonImage imageUrl={poke.imageUrl} pokemonName={poke.name} size="md" />
                              </div>
                              <div>
                                <h3 className="font-bold text-lg">{poke.name}</h3>
                                <div className="flex gap-2">
                                  {poke.types.map(t => (
                                    <TypeBadge key={t} type={t} />
                                  ))}
                                </div>
                                <p className="text-xs text-gray-400">By {poke.createdBy}</p>
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-500" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* DELETE CONFIRMATION */}
            {showDeleteConfirm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-gray-800 rounded-2xl p-6 max-w-sm border border-gray-700">
                  <h3 className="text-xl font-bold mb-4">Delete Pokémon?</h3>
                  <p className="text-gray-400 mb-6">This action cannot be undone.</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowDeleteConfirm(null)}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded-lg transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDeletePokemon(showDeleteConfirm)}
                      className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CREATE VIEW */}
        {currentView === 'create' && (
          <PokemonCreator
            pokemon={pokemon}
            onCreatePokemon={handleCreatePokemon}
            onUpdatePokemon={handleUpdatePokemon}
            editingPokemon={editingPokemon}
            username={username}
          />
        )}

        {/* BATTLE VIEW */}
        {currentView === 'battle' && (
          <BattleSimulator
            allPokemon={pokemon}
            onBattleStart={(p1, p2) => setBattleState({ poke1: p1, poke2: p2, turn: 0, log: [], hp1: p1.stats.hp, hp2: p2.stats.hp, activeMove1: null, activeMove2: null })}
            initialPoke={battleState?.poke1}
          />
        )}

        {/* TYPES VIEW */}
        {currentView === 'types' && (
          <TypesViewer />
        )}
      </main>
    </div>
  );
}

// ============================================================================
// POKÉMON CREATOR COMPONENT
// ============================================================================

function PokemonCreator({ pokemon, onCreatePokemon, onUpdatePokemon, editingPokemon, username }) {
  const [formData, setFormData] = useState(
    editingPokemon || {
      name: '',
      description: '',
      imageUrl: 'blazetail-default',
      types: ['Normal'],
      stats: { hp: 80, attack: 80, defense: 80, spAtk: 80, spDef: 80, speed: 80 },
      moves: [
        { name: '', type: 'Normal', power: 50, accuracy: 100, category: 'physical' },
        { name: '', type: 'Normal', power: 50, accuracy: 100, category: 'physical' },
        { name: '', type: 'Normal', power: 50, accuracy: 100, category: 'physical' },
        { name: '', type: 'Normal', power: 0, accuracy: 100, category: 'status' }
      ]
    }
  );

  const [suggestions, setSuggestions] = useState(null);
  const [imageMode, setImageMode] = useState('default');
  const fileInputRef = useRef(null);

  const updateFormField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateStat = (stat, value) => {
    setFormData(prev => ({
      ...prev,
      stats: { ...prev.stats, [stat]: Math.max(1, Math.min(255, parseInt(value) || 0)) }
    }));
  };

  const updateMove = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      moves: prev.moves.map((m, i) => i === index ? { ...m, [field]: value } : m)
    }));
  };

  const toggleType = (type) => {
    setFormData(prev => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...prev.types.slice(0, 2), type].slice(0, 2)
    }));
  };

  const generateSuggestion = () => {
    const randomName = ['Blaze', 'Aqua', 'Terra', 'Volt', 'Frost', 'Zephyr', 'Shadow', 'Radiant', 'Mystic', 'Inferno'][
      Math.floor(Math.random() * 10)
    ] + ['fang', 'shell', 'wing', 'spark', 'thorn', 'stone', 'surge', 'flame', 'wave', 'vortex'][Math.floor(Math.random() * 10)];

    const defaultImages = ['blazetail-default', 'aquashell-default', 'thornvine-default', 'sparkfox-default'];
    const randomImage = defaultImages[Math.floor(Math.random() * defaultImages.length)];

    const allTypeNames = Object.keys(DEFAULT_TYPES);
    const type1 = allTypeNames[Math.floor(Math.random() * allTypeNames.length)];
    const type2 = allTypeNames[Math.floor(Math.random() * allTypeNames.length)];

    const randomSuggestion = {
      name: randomName.charAt(0).toUpperCase() + randomName.slice(1),
      description: `A mysterious Pokémon with incredible powers. Created by ${username}.`,
      imageUrl: randomImage,
      types: [type1, type2],
      stats: {
        hp: Math.floor(Math.random() * 80) + 50,
        attack: Math.floor(Math.random() * 80) + 50,
        defense: Math.floor(Math.random() * 80) + 50,
        spAtk: Math.floor(Math.random() * 80) + 50,
        spDef: Math.floor(Math.random() * 80) + 50,
        speed: Math.floor(Math.random() * 80) + 50
      },
      moves: [
        { name: 'Quick Attack', type: type1, power: Math.floor(Math.random() * 60) + 40, accuracy: 100, category: 'physical' },
        { name: 'Special Blast', type: type2, power: Math.floor(Math.random() * 80) + 60, accuracy: 95, category: 'special' },
        { name: 'Power Surge', type: 'Normal', power: Math.floor(Math.random() * 100) + 50, accuracy: 90, category: 'physical' },
        { name: 'Protect', type: 'Normal', power: 0, accuracy: 100, category: 'status' }
      ]
    };

    setSuggestions(randomSuggestion);
  };

  const applySuggestion = () => {
    if (suggestions) {
      setFormData(suggestions);
      setSuggestions(null);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result;
        if (typeof dataUrl === 'string') {
          updateFormField('imageUrl', dataUrl);
          setImageMode('upload');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCanvasSave = (imageData) => {
    updateFormField('imageUrl', imageData);
    setImageMode('draw');
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || formData.types.length === 0) {
      alert('Please fill in name and at least one type');
      return;
    }

    if (editingPokemon) {
      onUpdatePokemon({ ...formData, id: editingPokemon.id });
    } else {
      onCreatePokemon(formData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">{editingPokemon ? 'Edit Pokémon' : 'Create a Pokémon'}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* PREVIEW */}
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 h-fit sticky top-24">
          <h3 className="text-xl font-bold mb-4">Preview</h3>
          <div className="flex justify-center mb-4">
            <PokemonImage imageUrl={formData.imageUrl} pokemonName={formData.name} size="xl" />
          </div>
          <h4 className="text-2xl font-bold text-center mb-4">{formData.name || 'Pokémon Name'}</h4>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {formData.types.map(t => (
              <TypeBadge key={t} type={t} />
            ))}
          </div>
          <div className="bg-gray-900 rounded-lg p-3 text-xs space-y-1">
            <div className="text-gray-400">Total Stats: <span className="text-yellow-400 font-bold">{Object.values(formData.stats).reduce((a, b) => a + b, 0)}</span></div>
          </div>
        </div>

        {/* FORM */}
        <div className="lg:col-span-2 space-y-6">
          {/* SUGGESTION BOX */}
          {suggestions && (
            <div className="bg-purple-900/30 border border-purple-600 rounded-lg p-4">
              <h4 className="font-bold mb-2 flex items-center gap-2"><Wand2 className="w-4 h-4" /> Generated Idea</h4>
              <p className="text-sm text-gray-300 mb-3">{suggestions.name} - a {suggestions.types.join('/')} type</p>
              <div className="flex gap-2">
                <button onClick={applySuggestion} className="flex-1 bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded text-sm font-semibold transition min-h-[44px]">Use This</button>
                <button onClick={() => setSuggestions(null)} className="flex-1 bg-gray-700 hover:bg-gray-600 px-4 py-3 rounded text-sm font-semibold transition min-h-[44px]">Dismiss</button>
              </div>
            </div>
          )}

          {/* BASIC INFO */}
          <div>
            <label className="block text-base font-bold mb-3">Name</label>
            <input
              type="text"
              maxLength={20}
              value={formData.name}
              onChange={(e) => updateFormField('name', e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-base"
              placeholder="Pokémon name"
            />
          </div>

          <div>
            <label className="block text-base font-bold mb-3">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => updateFormField('description', e.target.value)}
              maxLength={200}
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none text-base"
              placeholder="Describe your Pokémon..."
            />
          </div>

          {/* IMAGE SECTION */}
          <div>
            <label className="block text-base font-bold mb-3">Image</label>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setImageMode('default')}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition min-h-[44px] ${
                  imageMode === 'default' ? 'bg-blue-600 ring-2 ring-yellow-400' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                Default
              </button>
              <button
                onClick={() => setImageMode('draw')}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition min-h-[44px] ${
                  imageMode === 'draw' ? 'bg-blue-600 ring-2 ring-yellow-400' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                Draw
              </button>
              <button
                onClick={() => setImageMode('upload')}
                className={`flex-1 px-4 py-3 rounded-lg font-semibold transition min-h-[44px] ${
                  imageMode === 'upload' ? 'bg-blue-600 ring-2 ring-yellow-400' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                Upload
              </button>
            </div>

            {imageMode === 'default' && (
              <div className="flex gap-2 flex-wrap">
                {['blazetail-default', 'aquashell-default', 'thornvine-default', 'sparkfox-default'].map(id => {
                  const name = id.split('-')[0];
                  return (
                    <button
                      key={id}
                      onClick={() => updateFormField('imageUrl', id)}
                      className={`p-3 rounded-lg transition border-2 min-h-[80px] w-20 flex items-center justify-center ${
                        formData.imageUrl === id ? 'ring-2 ring-yellow-400 bg-gray-700 border-yellow-400' : 'bg-gray-700 hover:bg-gray-600 border-gray-600'
                      }`}
                    >
                      <div className="w-16 h-16">
                        <PokemonImage imageUrl={id} pokemonName={name} size="md" />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {imageMode === 'draw' && (
              <DrawingCanvas onSaveImage={handleCanvasSave} initialImage={formData.imageUrl && formData.imageUrl.startsWith('data:') ? formData.imageUrl : undefined} />
            )}

            {imageMode === 'upload' && (
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-base min-h-[44px]"
                />
                {formData.imageUrl && formData.imageUrl.startsWith('data:') && (
                  <div className="mt-4 flex justify-center">
                    <img src={formData.imageUrl} alt="Uploaded" className="max-w-xs rounded-lg" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* TYPES */}
          <div>
            <label className="block text-base font-bold mb-3">Types (select up to 2)</label>
            <div className="grid grid-cols-3 gap-3">
              {Object.keys(DEFAULT_TYPES).map(type => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`px-4 py-3 rounded font-semibold transition min-h-[44px] text-sm ${
                    formData.types.includes(type)
                      ? 'ring-2 ring-yellow-400 ring-offset-2'
                      : 'opacity-60 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: DEFAULT_TYPES[type] }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* STATS */}
          <div>
            <label className="block text-base font-bold mb-4">Base Stats</label>
            <div className="space-y-4">
              {Object.entries(formData.stats).map(([stat, value]) => (
                <div key={stat}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="capitalize font-semibold">{stat}</span>
                    <input
                      type="number"
                      min="1"
                      max="255"
                      value={value}
                      onChange={(e) => updateStat(stat, e.target.value)}
                      className="w-16 px-3 py-2 rounded bg-gray-700 border border-gray-600 text-right text-base"
                    />
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="255"
                    value={value}
                    onChange={(e) => updateStat(stat, e.target.value)}
                    className="w-full h-2 accent-blue-500"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span className="text-yellow-400">{Object.values(formData.stats).reduce((a, b) => a + b, 0)}</span>
              </div>
            </div>
          </div>

          {/* MOVES */}
          <div>
            <label className="block text-base font-bold mb-4">Moves</label>
            <div className="space-y-4">
              {formData.moves.map((move, i) => (
                <div key={i} className="bg-gray-800 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      maxLength={20}
                      value={move.name}
                      onChange={(e) => updateMove(i, 'name', e.target.value)}
                      placeholder="Move name"
                      className="px-4 py-3 rounded bg-gray-700 border border-gray-600 text-base focus:border-blue-500 focus:outline-none min-h-[44px]"
                    />
                    <select
                      value={move.type}
                      onChange={(e) => updateMove(i, 'type', e.target.value)}
                      className="px-4 py-3 rounded bg-gray-700 border border-gray-600 text-base focus:border-blue-500 focus:outline-none min-h-[44px]"
                    >
                      {Object.keys(DEFAULT_TYPES).map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={move.category}
                      onChange={(e) => updateMove(i, 'category', e.target.value)}
                      className="px-4 py-3 rounded bg-gray-700 border border-gray-600 text-base focus:border-blue-500 focus:outline-none min-h-[44px]"
                    >
                      <option value="physical">Physical</option>
                      <option value="special">Special</option>
                      <option value="status">Status</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm text-gray-400 font-semibold block mb-2">Power</label>
                      <input
                        type="number"
                        min="0"
                        max="200"
                        value={move.power}
                        onChange={(e) => updateMove(i, 'power', parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-3 rounded bg-gray-700 border border-gray-600 text-base min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 font-semibold block mb-2">Accuracy %</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={move.accuracy}
                        onChange={(e) => updateMove(i, 'accuracy', parseInt(e.target.value) || 100)}
                        className="w-full px-4 py-3 rounded bg-gray-700 border border-gray-600 text-base min-h-[44px]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 flex-col sm:flex-row">
            <button
              onClick={generateSuggestion}
              disabled={suggestions !== null}
              className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-6 py-4 rounded-lg font-bold transition flex items-center justify-center gap-2 min-h-[48px] text-base"
            >
              <Wand2 className="w-5 h-5" /> Generate Idea
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6 py-4 rounded-lg font-bold transition min-h-[48px] text-base"
            >
              {editingPokemon ? 'Update Pokémon' : 'Create Pokémon'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// BATTLE SIMULATOR COMPONENT
// ============================================================================

function BattleSimulator({ allPokemon, onBattleStart, initialPoke }) {
  const [selectedPoke1, setSelectedPoke1] = useState(initialPoke || null);
  const [selectedPoke2, setSelectedPoke2] = useState(null);
  const [battleActive, setBattleActive] = useState(false);
  const [hp1, setHp1] = useState(selectedPoke1?.stats.hp || 100);
  const [hp2, setHp2] = useState(selectedPoke2?.stats.hp || 100);
  const [battleLog, setBattleLog] = useState([]);
  const [turn, setTurn] = useState(0);
  const [selectedMove1, setSelectedMove1] = useState(null);
  const [selectedMove2, setSelectedMove2] = useState(null);
  const [awaitingMove2, setAwaitingMove2] = useState(false);
  const [battleWinner, setBattleWinner] = useState(null);
  const [cpuBattle, setCpuBattle] = useState(false);

  const startBattle = () => {
    if (!selectedPoke1) {
      alert('Please select your Pokémon');
      return;
    }

    let poke2 = selectedPoke2;
    if (cpuBattle && !poke2) {
      poke2 = allPokemon[Math.floor(Math.random() * allPokemon.length)];
      setSelectedPoke2(poke2);
    }

    if (!poke2) {
      alert('Please select opponent Pokémon or enable CPU battle');
      return;
    }

    setBattleActive(true);
    setBattleLog([`${selectedPoke1.name} vs ${poke2.name}!`]);
    setHp1(selectedPoke1.stats.hp);
    setHp2(poke2.stats.hp);
    setTurn(0);
    setBattleWinner(null);
  };

  const executeRound = useCallback((move1, move2) => {
    if (!selectedPoke1 || !selectedPoke2) return;

    let newLog = [...battleLog];
    let newHp1 = hp1;
    let newHp2 = hp2;

    const speed1 = selectedPoke1.stats.speed;
    const speed2 = selectedPoke2.stats.speed;
    const isPlayer1First = speed1 >= speed2;

    if (isPlayer1First) {
      if (move1) {
        const damage = calculateDamage(selectedPoke1, move1, selectedPoke2);
        newHp2 = Math.max(0, newHp2 - damage);
        const typeEff = calculateTypeEffectiveness(move1.type, selectedPoke2.types);
        const msg = getTypeEffectivenessMessage(typeEff);
        newLog.push(`${selectedPoke1.name} used ${move1.name}! (${Math.floor(damage)} dmg) ${msg}`);
      }

      if (move2 && newHp2 > 0) {
        const damage = calculateDamage(selectedPoke2, move2, selectedPoke1);
        newHp1 = Math.max(0, newHp1 - damage);
        const typeEff = calculateTypeEffectiveness(move2.type, selectedPoke1.types);
        const msg = getTypeEffectivenessMessage(typeEff);
        newLog.push(`${selectedPoke2.name} used ${move2.name}! (${Math.floor(damage)} dmg) ${msg}`);
      }
    } else {
      if (move2) {
        const damage = calculateDamage(selectedPoke2, move2, selectedPoke1);
        newHp1 = Math.max(0, newHp1 - damage);
        const typeEff = calculateTypeEffectiveness(move2.type, selectedPoke1.types);
        const msg = getTypeEffectivenessMessage(typeEff);
        newLog.push(`${selectedPoke2.name} used ${move2.name}! (${Math.floor(damage)} dmg) ${msg}`);
      }

      if (move1 && newHp1 > 0) {
        const damage = calculateDamage(selectedPoke1, move1, selectedPoke2);
        newHp2 = Math.max(0, newHp2 - damage);
        const typeEff = calculateTypeEffectiveness(move1.type, selectedPoke2.types);
        const msg = getTypeEffectivenessMessage(typeEff);
        newLog.push(`${selectedPoke1.name} used ${move1.name}! (${Math.floor(damage)} dmg) ${msg}`);
      }
    }

    setHp1(newHp1);
    setHp2(newHp2);
    setBattleLog(newLog);
    setSelectedMove1(null);
    setSelectedMove2(null);
    setAwaitingMove2(false);
    setTurn(turn + 1);

    if (newHp1 <= 0) {
      newLog.push(`${selectedPoke2.name} wins!`);
      setBattleLog(newLog);
      setBattleWinner(selectedPoke2);
      setBattleActive(false);
    } else if (newHp2 <= 0) {
      newLog.push(`${selectedPoke1.name} wins!`);
      setBattleLog(newLog);
      setBattleWinner(selectedPoke1);
      setBattleActive(false);
    }
  }, [selectedPoke1, selectedPoke2, hp1, hp2, battleLog, turn]);

  const getCPUMove = useCallback(() => {
    if (!selectedPoke2) return null;
    const moves = selectedPoke2.moves;

    const typeEff = (moveType) => calculateTypeEffectiveness(moveType, selectedPoke1?.types || []);
    const movesWithWeights = moves.map(m => ({
      move: m,
      weight: typeEff(m.type) > 1 ? 3 : typeEff(m.type) < 1 ? 1 : 2
    }));

    const totalWeight = movesWithWeights.reduce((sum, m) => sum + m.weight, 0);
    let random = Math.random() * totalWeight;

    for (let mw of movesWithWeights) {
      random -= mw.weight;
      if (random <= 0) return mw.move;
    }
    return moves[Math.floor(Math.random() * moves.length)];
  }, [selectedPoke1, selectedPoke2]);

  const handleMove1Select = (move) => {
    setSelectedMove1(move);
    setAwaitingMove2(true);

    if (cpuBattle) {
      const cpuMove = getCPUMove();
      setTimeout(() => {
        setSelectedMove2(cpuMove);
        if (cpuMove) {
          executeRound(move, cpuMove);
        }
      }, 1000);
    }
  };

  const handleMove2Select = (move) => {
    setSelectedMove2(move);
    if (selectedMove1) {
      executeRound(selectedMove1, move);
    }
  };

  const resetBattle = () => {
    setBattleActive(false);
    setSelectedPoke1(null);
    setSelectedPoke2(null);
    setBattleLog([]);
    setBattleWinner(null);
    setHp1(100);
    setHp2(100);
    setSelectedMove1(null);
    setSelectedMove2(null);
    setAwaitingMove2(false);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Battle Simulator</h2>

      {!battleActive && !battleWinner && (
        <>
          <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
            <label className="flex items-center gap-3 cursor-pointer min-h-[44px]">
              <input
                type="checkbox"
                checked={cpuBattle}
                onChange={(e) => {
                  setCpuBattle(e.target.checked);
                  if (e.target.checked) setSelectedPoke2(null);
                }}
                className="w-6 h-6"
              />
              <span className="text-lg font-semibold">Battle vs CPU</span>
              <span className="text-sm text-gray-400">(CPU will randomly select opponent)</span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Select Your Pokémon</h3>
              <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                {allPokemon.map(poke => (
                  <button
                    key={poke.id}
                    onClick={() => setSelectedPoke1(poke)}
                    className={`p-4 rounded-lg transition min-h-[44px] ${
                      selectedPoke1?.id === poke.id
                        ? 'ring-2 ring-yellow-400 bg-gray-700'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex justify-center mb-2">
                      <div className="w-12 h-12">
                        <PokemonImage imageUrl={poke.imageUrl} pokemonName={poke.name} size="sm" />
                      </div>
                    </div>
                    <div className="font-bold text-sm">{poke.name}</div>
                    {poke.createdBy !== 'System' && <div className="text-xs text-blue-400">Custom</div>}
                    <div className="text-xs text-gray-400">{poke.types.join('/')}</div>
                  </button>
                ))}
              </div>
            </div>

            {!cpuBattle && (
              <div>
                <h3 className="text-xl font-bold mb-4">Select Opponent</h3>
                <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {allPokemon.map(poke => (
                    <button
                      key={poke.id}
                      onClick={() => setSelectedPoke2(poke)}
                      className={`p-4 rounded-lg transition min-h-[44px] ${
                        selectedPoke2?.id === poke.id
                          ? 'ring-2 ring-yellow-400 bg-gray-700'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex justify-center mb-2">
                        <div className="w-12 h-12">
                          <PokemonImage imageUrl={poke.imageUrl} pokemonName={poke.name} size="sm" />
                        </div>
                      </div>
                      <div className="font-bold text-sm">{poke.name}</div>
                      {poke.createdBy !== 'System' && <div className="text-xs text-blue-400">Custom</div>}
                      <div className="text-xs text-gray-400">{poke.types.join('/')}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}

      {(selectedPoke1 && (selectedPoke2 || cpuBattle)) && !battleActive && !battleWinner && (
        <button
          onClick={startBattle}
          className="mt-8 w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold py-4 rounded-lg transition text-lg flex items-center justify-center gap-3 min-h-[48px]"
        >
          <Swords className="w-6 h-6" /> START BATTLE!
        </button>
      )}

      {(battleActive || battleWinner) && selectedPoke1 && selectedPoke2 && (
        <div className="space-y-6">
          {/* BATTLE ARENA */}
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-6 border-2 border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* PLAYER 1 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <PokemonImage imageUrl={selectedPoke1.imageUrl} pokemonName={selectedPoke1.name} size="lg" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{selectedPoke1.name}</h3>
                <div className="mb-4">
                  <p className="text-base text-gray-400 mb-2 font-semibold">HP</p>
                  <HPBar current={hp1} max={selectedPoke1.stats.hp} animated />
                </div>
                <div className="text-base text-gray-400">
                  <p className="font-semibold">{Math.floor(hp1)} / {selectedPoke1.stats.hp}</p>
                </div>
              </div>

              {/* VS */}
              <div className="flex items-center justify-center">
                <div className="text-5xl font-bold text-red-500">VS</div>
              </div>

              {/* PLAYER 2 */}
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <PokemonImage imageUrl={selectedPoke2.imageUrl} pokemonName={selectedPoke2.name} size="lg" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{selectedPoke2.name}</h3>
                {cpuBattle && <div className="text-xs text-purple-400 mb-2 font-semibold">CPU</div>}
                <div className="mb-4">
                  <p className="text-base text-gray-400 mb-2 font-semibold">HP</p>
                  <HPBar current={hp2} max={selectedPoke2.stats.hp} animated />
                </div>
                <div className="text-base text-gray-400">
                  <p className="font-semibold">{Math.floor(hp2)} / {selectedPoke2.stats.hp}</p>
                </div>
              </div>
            </div>
          </div>

          {/* BATTLE LOG */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 h-48 overflow-y-auto">
            <div className="space-y-1 text-sm">
              {battleLog.map((log, i) => (
                <p key={i} className="text-gray-200">
                  {log.includes('super effective') && <span className="text-yellow-400 font-bold">!! </span>}
                  {log.includes('not very effective') && <span className="text-blue-400 font-bold">~ </span>}
                  {log.includes('wins') && <span className="text-green-400">✓ </span>}
                  {log}
                </p>
              ))}
            </div>
          </div>

          {/* MOVE SELECTION */}
          {battleActive && !battleWinner && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-4 text-lg">{selectedPoke1.name}'s Turn</h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedPoke1.moves.map((move, i) => (
                    <button
                      key={i}
                      onClick={() => handleMove1Select(move)}
                      disabled={awaitingMove2 && !selectedMove1}
                      className={`p-4 rounded-lg text-sm font-semibold transition min-h-[44px] ${
                        selectedMove1?.name === move.name
                          ? 'ring-2 ring-yellow-400 bg-gray-700'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      <div className="font-bold">{move.name}</div>
                      <TypeBadge type={move.type} />
                      {move.power > 0 && <div className="text-xs text-gray-400 mt-2">Pow: {move.power}</div>}
                    </button>
                  ))}
                </div>
              </div>

              {!cpuBattle && (
                <div>
                  <h4 className="font-bold mb-4 text-lg">{selectedPoke2.name}'s Turn</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedPoke2.moves.map((move, i) => (
                      <button
                        key={i}
                        onClick={() => handleMove2Select(move)}
                        disabled={!selectedMove1}
                        className={`p-4 rounded-lg text-sm font-semibold transition min-h-[44px] ${
                          selectedMove2?.name === move.name
                            ? 'ring-2 ring-yellow-400 bg-gray-700'
                            : 'bg-gray-800 hover:bg-gray-700'
                        }`}
                      >
                        <div className="font-bold">{move.name}</div>
                        <TypeBadge type={move.type} />
                        {move.power > 0 && <div className="text-xs text-gray-400 mt-2">Pow: {move.power}</div>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VICTORY SCREEN */}
          {battleWinner && (
            <div className="bg-gradient-to-b from-yellow-900/50 to-orange-900/50 rounded-2xl p-8 border-2 border-yellow-500 text-center">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-4xl font-bold mb-2">{battleWinner.name} Wins!</h3>
              <p className="text-gray-300 mb-6">Congratulations!</p>
              <button
                onClick={resetBattle}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-bold transition"
              >
                Battle Again
              </button>
            </div>
          )}
        </div>
      )}

      {!selectedPoke1 && !selectedPoke2 && (
        <div className="text-center py-12">
          <Swords className="w-16 h-16 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 text-lg">Select two Pokémon to begin</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TYPES VIEWER COMPONENT
// ============================================================================

function TypesViewer() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Type Effectiveness Chart</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.keys(DEFAULT_TYPES).map(type => (
          <div key={type} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full" style={{ backgroundColor: DEFAULT_TYPES[type] }} />
              <h3 className="text-xl font-bold">{type}</h3>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-400 font-semibold mb-2">SUPER EFFECTIVE AGAINST</p>
                <div className="flex flex-wrap gap-1">
                  {TYPE_EFFECTIVENESS[type].super.length > 0 ? (
                    TYPE_EFFECTIVENESS[type].super.map(t => (
                      <TypeBadge key={t} type={t} />
                    ))
                  ) : (
                    <span className="text-xs text-gray-500">None</span>
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-400 font-semibold mb-2">NOT VERY EFFECTIVE AGAINST</p>
                <div className="flex flex-wrap gap-1">
                  {TYPE_EFFECTIVENESS[type].notVery.length > 0 ? (
                    TYPE_EFFECTIVENESS[type].notVery.map(t => (
                      <TypeBadge key={t} type={t} />
                    ))
                  ) : (
                    <span className="text-xs text-gray-500">None</span>
                  )}
                </div>
              </div>

              {TYPE_EFFECTIVENESS[type].immune.length > 0 && (
                <div>
                  <p className="text-xs text-gray-400 font-semibold mb-2">IMMUNE TO</p>
                  <div className="flex flex-wrap gap-1">
                    {TYPE_EFFECTIVENESS[type].immune.map(t => (
                      <TypeBadge key={t} type={t} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
