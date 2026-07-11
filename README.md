# DUM-CALC

A retro scientific calculator with three CRT-inspired themes. [Try it live →](https://Nduoma132.github.io/dum-calc/)

## Features

- **Two modes**: BASIC (4-function + memory) and SCIENTIFIC (full CASIO fx-991ES PLUS layout)
- **Three themes**: Retro (green phosphor), Modern (GitHub Dark blue), Amber (warm phosphor)
- **Full keyboard support**: Numbers, operators, functions, memory, angle toggle
- **State persistence**: Mode, theme, angle unit, memory survive reload
- **Accessibility**: Respects `prefers-reduced-motion`, focus visible, semantic HTML
- **Responsive**: Works on mobile (iPhone SE+), tablet, desktop

## Screenshots

| Retro (Green) | Modern (Blue) | Amber (Warm) |
|---|---|---|
| ![Retro](https://via.placeholder.com/200x300/0a0f0a/00ff00?text=Retro) | ![Modern](https://via.placeholder.com/200x300/0d1117/58a6ff?text=Modern) | ![Amber](https://via.placeholder.com/200x300/1a1200/ffb700?text=Amber) |

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `0-9` `.` | Input digits/decimal |
| `+` `-` `*` `/` `^` | Operators |
| `Enter` `=` | Calculate |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |
| `%` | Percentage |
| `s` `c` `t` | sin / cos / tan |
| `l` `n` | log / ln |
| `r` | √ (square root) |
| `p` `e` | π / e constants |
| `!` | Factorial |
| `m` | Memory add (M+) |
| `d` | Toggle DEG/RAD |

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Lint
npm run lint

# Production build
npm run build

# Preview production build locally
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## Tech Stack

- **React 19** + **Vite 8**
- **CSS Custom Properties** for theming (no CSS-in-JS)
- **Context + useReducer** for state management
- **Oxlint** for fast linting
- **GH Pages** for deployment

## Project Structure

```
src/
├── components/
│   ├── Calculator.jsx    # Main layout
│   ├── Display.jsx       # Display with badges
│   └── ButtonGrid.jsx    # Dynamic button grid (4-col/6-col)
├── context/
│   ├── CalculatorContext.jsx  # All calculator logic
│   └── ThemeContext.jsx       # 3 themes + persistence
├── App.jsx
├── App.css               # Complete design system
└── main.jsx
```

## License

MIT — use freely.