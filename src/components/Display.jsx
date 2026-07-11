import { useCalculator } from '../context/CalculatorContext';
import { useTheme } from '../context/ThemeContext';

export function Display() {
  const { state } = useCalculator();
  const { theme } = useTheme();

  return (
    <div className="calc-display">
      <div className="display-mode">
        <span className={`mode-badge ${state.mode}`}>{state.mode.toUpperCase()}</span>
        <span className={`angle-badge ${state.angleMode}`}>{state.angleMode.toUpperCase()}</span>
        {state.memory !== 0 && <span className="memory-indicator">M</span>}
      </div>
      <div className="display-value">
        {state.display === 'Error' ? 'ERROR' : formatDisplay(state.display)}
      </div>
      <div className="display-history">
        {state.previousValue !== null && state.operator && 
         `${formatDisplay(state.previousValue)} ${state.operator}`}
      </div>
      <div className="scanline" />
    </div>
  );
}

function formatDisplay(value) {
  const num = parseFloat(value);
  if (isNaN(num)) return value;
  if (!isFinite(num)) return 'ERROR';
  if (Math.abs(num) >= 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
    return num.toExponential(6);
  }
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}