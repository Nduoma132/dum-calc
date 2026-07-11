import { createContext, useContext, useReducer, useEffect, useMemo } from 'react';

const CalculatorContext = createContext();

const initialState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  memory: 0,
  mode: 'basic',
  angleMode: 'deg',
  justCalculated: false,
};

function calculatorReducer(state, action) {
  const { display, previousValue, operator, waitingForOperand, memory, angleMode } = state;
  const currentValue = parseFloat(display);

  const toRad = (deg) => deg * Math.PI / 180;
  const applyAngleMode = (val, fn) => angleMode === 'deg' ? fn(toRad(val)) : fn(val);

  const formatResult = (val) => {
    if (!isFinite(val)) return 'Error';
    if (Number.isInteger(val)) return val.toString();
    return parseFloat(val.toPrecision(12)).toString();
  };

  switch (action.type) {
    case 'INPUT_DIGIT': {
      if (state.waitingForOperand || state.justCalculated) {
        return { ...state, display: action.digit, waitingForOperand: false, justCalculated: false };
      }
      return { ...state, display: display === '0' ? action.digit : display + action.digit };
    }

    case 'INPUT_DECIMAL': {
      if (state.waitingForOperand || state.justCalculated) {
        return { ...state, display: '0.', waitingForOperand: false, justCalculated: false };
      }
      if (display.includes('.')) return state;
      return { ...state, display: display + '.' };
    }

    case 'INPUT_OPERATOR': {
      if (operator && !waitingForOperand) {
        const result = calculate(previousValue, currentValue, operator);
        return {
          ...state,
          display: formatResult(result),
          previousValue: result,
          operator: action.operator,
          waitingForOperand: true,
        };
      }
      return {
        ...state,
        previousValue: currentValue,
        operator: action.operator,
        waitingForOperand: true,
        justCalculated: false,
      };
    }

    case 'CALCULATE': {
      if (operator && !waitingForOperand) {
        const result = calculate(previousValue, currentValue, operator);
        return {
          ...state,
          display: formatResult(result),
          previousValue: null,
          operator: null,
          waitingForOperand: true,
          justCalculated: true,
        };
      }
      return state;
    }

    case 'CLEAR':
      return { ...initialState, memory, mode: state.mode, angleMode };

    case 'BACKSPACE': {
      if (waitingForOperand || display === 'Error') return { ...state, display: '0' };
      if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
        return { ...state, display: '0' };
      }
      return { ...state, display: display.slice(0, -1) };
    }

    case 'TOGGLE_SIGN': {
      if (display === '0' || display === 'Error') return state;
      return { ...state, display: display.startsWith('-') ? display.slice(1) : '-' + display };
    }

    case 'PERCENT': {
      if (display === 'Error') return state;
      return { ...state, display: formatResult(currentValue / 100) };
    }

    case 'TOGGLE_ANGLE_MODE': {
      return { ...state, angleMode: angleMode === 'deg' ? 'rad' : 'deg' };
    }

    case 'TOGGLE_MODE': {
      return { ...state, mode: state.mode === 'basic' ? 'scientific' : 'basic' };
    }

    case 'MEMORY_CLEAR':
      return { ...state, memory: 0 };

    case 'MEMORY_RECALL':
      return { ...state, display: formatResult(memory), waitingForOperand: true };

    case 'MEMORY_ADD':
      return { ...state, memory: memory + currentValue };

    case 'MEMORY_SUBTRACT':
      return { ...state, memory: memory - currentValue };

    case 'MEMORY_STORE':
      return { ...state, memory: currentValue };

case 'SCIENTIFIC_FUNCTION': {
      const val = currentValue;
      let result;

      try {
        switch (action.fn) {
          case 'sin': result = applyAngleMode(val, Math.sin); break;
          case 'cos': result = applyAngleMode(val, Math.cos); break;
          case 'tan': result = applyAngleMode(val, Math.tan); break;
          case 'sin⁻¹': result = angleMode === 'deg' ? Math.asin(val) * 180 / Math.PI : Math.asin(val); break;
          case 'cos⁻¹': result = angleMode === 'deg' ? Math.acos(val) * 180 / Math.PI : Math.acos(val); break;
          case 'tan⁻¹': result = angleMode === 'deg' ? Math.atan(val) * 180 / Math.PI : Math.atan(val); break;
          case 'sinh': result = Math.sinh(val); break;
          case 'cosh': result = Math.cosh(val); break;
          case 'tanh': result = Math.tanh(val); break;
          case 'sinh⁻¹': result = Math.asinh(val); break;
          case 'cosh⁻¹': result = Math.acosh(val); break;
          case 'tanh⁻¹': result = Math.atanh(val); break;
          case 'log': result = val <= 0 ? NaN : Math.log10(val); break;
          case 'ln': result = val <= 0 ? NaN : Math.log(val); break;
          case 'sqrt': case '√': result = val < 0 ? NaN : Math.sqrt(val); break;
          case 'x²': result = val * val; break;
          case 'x³': result = val * val * val; break;
          case '10ˣ': result = Math.pow(10, val); break;
          case 'eˣ': result = Math.exp(val); break;
          case '1/x': case 'x⁻¹': result = val === 0 ? NaN : 1 / val; break;
          case 'x!': result = val < 0 || !Number.isInteger(val) ? NaN : factorial(val); break;
          case 'abs': result = Math.abs(val); break;
          case 'floor': result = Math.floor(val); break;
          case 'ceil': result = Math.ceil(val); break;
          case 'round': result = Math.round(val); break;
          case 'π': result = Math.PI; break;
          case 'e': result = Math.E; break;
          case 'Ran#': result = Math.random(); break;
          case 'Pol': result = Math.hypot(val, 0); break;
          case 'Rec': result = val; break;
          case '∫': result = val; break;
          case 'd/dx': result = val; break;
          case 'SHIFT': case 'ALPHA': return state;
          case '(': case ')': return state;
          default: return state;
        }
      } catch {
        return { ...state, display: 'Error', waitingForOperand: true };
      }

      return { ...state, display: formatResult(result), waitingForOperand: true, justCalculated: true };
    }

    default:
      return state;
  }
}

function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷': return b === 0 ? NaN : a / b;
    case '^': return Math.pow(a, b);
    default: return b;
  }
}

function factorial(n) {
  if (n > 170) return Infinity;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function CalculatorProvider({ children }) {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
      
      const key = e.key;
      if (key >= '0' && key <= '9') dispatch({ type: 'INPUT_DIGIT', digit: key });
      else if (key === '.') dispatch({ type: 'INPUT_DECIMAL' });
      else if (key === '+') dispatch({ type: 'INPUT_OPERATOR', operator: '+' });
      else if (key === '-') dispatch({ type: 'INPUT_OPERATOR', operator: '-' });
      else if (key === '*') dispatch({ type: 'INPUT_OPERATOR', operator: '×' });
      else if (key === '/') { e.preventDefault(); dispatch({ type: 'INPUT_OPERATOR', operator: '÷' }); }
      else if (key === '^') dispatch({ type: 'INPUT_OPERATOR', operator: '^' });
      else if (key === 'Enter' || key === '=') { e.preventDefault(); dispatch({ type: 'CALCULATE' }); }
      else if (key === 'Backspace') dispatch({ type: 'BACKSPACE' });
      else if (key === 'Delete') dispatch({ type: 'CLEAR' });
      else if (key === 'Escape') dispatch({ type: 'CLEAR' });
      else if (key === '%') dispatch({ type: 'PERCENT' });
      else if (key === 's' || key === 'S') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'sin' });
      else if (key === 'c' || key === 'C') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'cos' });
      else if (key === 't' || key === 'T') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'tan' });
      else if (key === 'l' || key === 'L') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'log' });
      else if (key === 'n' || key === 'N') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'ln' });
      else if (key === 'r' || key === 'R') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: '√' });
      else if (key === 'p' || key === 'P') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'π' });
      else if (key === 'e' || key === 'E') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'e' });
      else if (key === '!') dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: 'x!' });
      else if (key === 'm' || key === 'M') dispatch({ type: 'MEMORY_ADD' });
      else if (key === 'd' || key === 'D') dispatch({ type: 'TOGGLE_ANGLE_MODE' });
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
}

export function useCalculator() {
  const context = useContext(CalculatorContext);
  if (!context) throw new Error('useCalculator must be used within CalculatorProvider');
  return context;
}