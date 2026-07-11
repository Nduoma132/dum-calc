import { useCalculator } from '../context/CalculatorContext';

const basicButtons = [
  ['C', '⌫', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['±', '0', '.', '='],
];

const scientificButtons = [
  ['SHIFT', 'ALPHA', '(', ')', 'π', 'e'],
  ['x⁻¹', 'x²', '√', '^', 'log', 'ln'],
  ['sin', 'cos', 'tan', 'sin⁻¹', 'cos⁻¹', 'tan⁻¹'],
  ['sinh', 'cosh', 'tanh', 'sinh⁻¹', 'cosh⁻¹', 'tanh⁻¹'],
  ['x!', 'Ran#', 'DEG/RAD', 'Pol', 'Rec', 'M+'],
  ['STO', 'RCL', '7', '8', '9', 'DEL'],
  ['x⁻¹', 'π', '4', '5', '6', '×'],
  ['Pol', 'Rec', '1', '2', '3', '÷'],
  ['∫', 'd/dx', '0', '.', '=', '+'],
];

const buttonTypeMap = {
  '÷': 'operator', '×': 'operator', '-': 'operator', '+': 'operator', '^': 'operator', '=': 'operator',
  'sin': 'function', 'cos': 'function', 'tan': 'function',
  'sin⁻¹': 'function', 'cos⁻¹': 'function', 'tan⁻¹': 'function',
  'sinh': 'function', 'cosh': 'function', 'tanh': 'function',
  'sinh⁻¹': 'function', 'cosh⁻¹': 'function', 'tanh⁻¹': 'function',
  'log': 'function', 'ln': 'function', 'x²': 'function', 'x³': 'function',
  '√': 'function', '10ˣ': 'function', 'eˣ': 'function', '1/x': 'function',
  'x!': 'function', 'abs': 'function', 'floor': 'function', 'ceil': 'function', 'round': 'function',
  'π': 'function', 'e': 'function', '(': 'function', ')': 'function',
  'x⁻¹': 'function', 'Pol': 'function', 'Rec': 'function', 'Ran#': 'function',
  'sin⁻¹': 'function', 'cos⁻¹': 'function', 'tan⁻¹': 'function',
  'sinh⁻¹': 'function', 'cosh⁻¹': 'function', 'tanh⁻¹': 'function',
  '∫': 'function', 'd/dx': 'function',
  'SHIFT': 'function', 'ALPHA': 'function', 'DEG/RAD': 'function',
  'MC': 'memory', 'MR': 'memory', 'M+': 'memory', 'M-': 'memory', 'MS': 'memory',
  'STO': 'memory', 'RCL': 'memory',
  'C': 'danger', '⌫': 'danger', 'DEL': 'danger',
};

export function ButtonGrid() {
  const { state, dispatch } = useCalculator();
  const buttons = state.mode === 'basic' ? basicButtons : scientificButtons;

  const handleButton = (btn) => {
    if (btn === 'C') dispatch({ type: 'CLEAR' });
    else if (btn === '⌫' || btn === 'DEL') dispatch({ type: 'BACKSPACE' });
    else if (btn === '=') dispatch({ type: 'CALCULATE' });
    else if (btn === '±') dispatch({ type: 'TOGGLE_SIGN' });
    else if (btn === '%') dispatch({ type: 'PERCENT' });
    else if (btn === 'DEG/RAD') dispatch({ type: 'TOGGLE_ANGLE_MODE' });
    else if (btn === 'MC') dispatch({ type: 'MEMORY_CLEAR' });
    else if (btn === 'MR') dispatch({ type: 'MEMORY_RECALL' });
    else if (btn === 'M+') dispatch({ type: 'MEMORY_ADD' });
    else if (btn === 'M-') dispatch({ type: 'MEMORY_SUBTRACT' });
    else if (btn === 'MS') dispatch({ type: 'MEMORY_STORE' });
    else if (btn === 'STO') dispatch({ type: 'MEMORY_STORE' });
    else if (btn === 'RCL') dispatch({ type: 'MEMORY_RECALL' });
    else if (['÷', '×', '-', '+', '^'].includes(btn)) dispatch({ type: 'INPUT_OPERATOR', operator: btn });
    else if (!isNaN(btn) || btn === '.') {
      if (btn === '.') dispatch({ type: 'INPUT_DECIMAL' });
      else dispatch({ type: 'INPUT_DIGIT', digit: btn });
    }
    else dispatch({ type: 'SCIENTIFIC_FUNCTION', fn: btn });
  };

  const getButtonClass = (btn) => {
    const type = buttonTypeMap[btn];
    if (type) return `calc-btn ${type}`;
    return 'calc-btn';
  };

  const getButtonLabel = (btn) => {
    if (btn === '⌫' || btn === 'DEL') return '⌫';
    if (btn === '±') return '±';
    if (btn === 'x²') return 'x²';
    if (btn === 'x³') return 'x³';
    if (btn === '10ˣ') return '10ˣ';
    if (btn === 'eˣ') return 'eˣ';
    if (btn === '1/x') return '1/x';
    if (btn === 'x!') return 'x!';
    if (btn === '√') return '√';
    if (btn === 'x⁻¹') return 'x⁻¹';
    if (btn === 'sin⁻¹') return 'sin⁻¹';
    if (btn === 'cos⁻¹') return 'cos⁻¹';
    if (btn === 'tan⁻¹') return 'tan⁻¹';
    if (btn === 'sinh⁻¹') return 'sinh⁻¹';
    if (btn === 'cosh⁻¹') return 'cosh⁻¹';
    if (btn === 'tanh⁻¹') return 'tanh⁻¹';
    if (btn === 'DEG/RAD') return 'DEG/RAD';
    return btn;
  };

  return (
    <div className="button-grid" style={{ gridTemplateColumns: `repeat(${buttons[0].length}, 1fr)` }}>
      {buttons.map((row, r) => row.map((btn, c) => {
        if (!btn) return <div key={`${r}-${c}`} className="btn-spacer" />;
        return (
          <button
            key={`${r}-${c}`}
            className={getButtonClass(btn)}
            onClick={() => handleButton(btn)}
            onTouchStart={(e) => { e.preventDefault(); handleButton(btn); }}
          >
            {getButtonLabel(btn)}
          </button>
        );
      }))}
    </div>
  );
}