import { ThemeProvider } from './context/ThemeContext';
import { CalculatorProvider } from './context/CalculatorContext';
import { Calculator } from './components/Calculator';
import './App.css';

function App() {
  return (
    <ThemeProvider initialTheme="retro">
      <CalculatorProvider>
        <div className="app">
          <div className="scanline-overlay" />
          <div className="vignette" />
          <main className="main-content">
            <header className="app-header">
              <h1 className="app-title">DUM-CALC</h1>
              <p className="app-subtitle">RETRO SCIENTIFIC</p>
            </header>
            <Calculator />
            <footer className="app-footer">
              <p>
                <kbd>0-9</kbd> <kbd>.</kbd> <kbd>+</kbd> <kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> <kbd>^</kbd> <kbd>Enter</kbd> <kbd>=</kbd> <kbd>Backspace</kbd> <kbd>Esc</kbd> <kbd>%</kbd>
              </p>
              <p>Keyboard supported • 3 themes • State persists</p>
            </footer>
          </main>
        </div>
      </CalculatorProvider>
    </ThemeProvider>
  );
}

export default App;