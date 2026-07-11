import { useCalculator } from '../context/CalculatorContext';
import { useTheme } from '../context/ThemeContext';
import { Display } from './Display';
import { ButtonGrid } from './ButtonGrid';

export function Calculator() {
  const { state, dispatch } = useCalculator();
  const { theme, themeName, setThemeName, themes } = useTheme();

  return (
    <div className="calculator">
      <div className="calculator-header">
        <div className="mode-toggle">
          <button
            className={`mode-btn ${state.mode === 'basic' ? 'active' : ''}`}
            data-mode="basic"
            onClick={() => dispatch({ type: 'TOGGLE_MODE' })}
          >
            BASIC
          </button>
          <button
            className={`mode-btn ${state.mode === 'scientific' ? 'active' : ''}`}
            data-mode="scientific"
            onClick={() => dispatch({ type: 'TOGGLE_MODE' })}
          >
            SCI
          </button>
        </div>
        <div className="theme-toggle">
          <select
            className="theme-select"
            value={themeName}
            onChange={(e) => setThemeName(e.target.value)}
          >
            {Object.entries(themes).map(([key, t]) => (
              <option key={key} value={key}>{t.icon} {t.label}</option>
            ))}
          </select>
        </div>
      </div>
      
      <Display />
      
      <div className="angle-mode">
        <span>ANGLE: {state.angleMode.toUpperCase()}</span>
        <button
          className="angle-toggle"
          onClick={() => dispatch({ type: 'TOGGLE_ANGLE_MODE' })}
        >
          {state.angleMode === 'deg' ? 'RAD' : 'DEG'}
        </button>
      </div>
      
      <div className="button-grid">
        <ButtonGrid />
      </div>
    </div>
  );
}