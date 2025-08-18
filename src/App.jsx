import './App.css'
import Toggle from './Components/Toggle.jsx';
import Screen from './Components/Screen.jsx';
import KeyPad from './Components/KeyPad.jsx';
import React,{useState} from 'react';

function App() {
  const [displayValue,setDisplayValue] = useState("0");
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);


  const formatNumber = (num) => {
    if (num === null || num === undefined || isNaN(num)) return "";
    
    // Handle decimal numbers
    if (num.toString().includes('.')) {
      const [integer, decimal] = num.toString().split('.');
      return parseInt(integer).toLocaleString("en-US") + '.' + decimal;
    }
    
    return parseInt(num).toLocaleString("en-US");
  };

  const handleNumberClick = (num) => {
    if (waitingForSecondOperand) {
      setDisplayValue(num === '.' ? '0.' : num);
      setWaitingForSecondOperand(false);
    } else {
      if (num === '.' && displayValue.includes('.')) return;
      setDisplayValue(displayValue === '0' && num !== '.' ? num : displayValue + num);
    }
  };


  const handleOperatorClick = (op) => {
    if (waitingForSecondOperand) {
    setOperator(op);
    return;
    }
    if (firstOperand === null) {
      setFirstOperand(parseFloat(displayValue.replace(/,/g, '')));
    } else if (operator) {
      const result = calculate(firstOperand, parseFloat(displayValue.replace(/,/g, '')), operator);
      setDisplayValue(String(result));
      setFirstOperand(result);
    }
    setOperator(op);
    setWaitingForSecondOperand(true);
  };
  const handleReset = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };
  const handleDelete = () => {
    if (displayValue === 'Error') {
    setDisplayValue('0');
    return;
  }
    setDisplayValue(displayValue.length > 1 ? displayValue.slice(0, -1) : '0');
  };
  const handleEqual = () => {
    if (operator && firstOperand !== null) {
      const result = calculate(firstOperand, parseFloat(displayValue.replace(/,/g, '')), operator);
      setDisplayValue(String(result));
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    }
  };
  const calculate = (first, second, op) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '×': return first * second;
      case '/': return second !== 0 ? first / second : 'Error';
      default: return second;
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center transition-all duration-300"
      style={{
        backgroundColor: 'var(--main-bg)',
        color: 'var(--text-color)',
      }}
    >     
       <div className="flex flex-col items-center sm:w-11/12 md:w-10/12 lg:w-10/12 xl:w-8/12 2xl:w-8/12 mx-auto mt-10 mb-5">
          <div className="flex items-center flex-row justify-between w-full mb-8">
            <span className="ml-2 text-3xl sm:text-4xl md:text-5xl">calc</span>
            <Toggle className="mr-9" />
          </div>
          <Screen value={displayValue === 'Error' ? displayValue : formatNumber(displayValue)} />
          <KeyPad className="grid grid-cols-4 gap-4 p-4 rounded-lg">
            {/* Row 1 */}
            <button onClick={() => handleNumberClick('7')} className="key">
              7
            </button>
            <button onClick={() => handleNumberClick('8')} className="key">
              8
            </button>
            <button onClick={() => handleNumberClick('9')} className="key">
              9
            </button>
            <button onClick={handleDelete} className="key-del">
              DEL
            </button>
            {/* Row 2 */}
            <button onClick={() => handleNumberClick('4')} className="key">
              4
            </button>
            <button onClick={() => handleNumberClick('5')} className="key">
              5
            </button>
            <button onClick={() => handleNumberClick('6')} className="key">
              6
            </button>
            <button onClick={() => handleOperatorClick('+')} className="key">
              +
            </button>
            {/* Row 3 */}
            <button onClick={() => handleNumberClick('1')} className="key">
              1
            </button>
            <button onClick={() => handleNumberClick('2')} className="key">
              2
            </button>
            <button onClick={() => handleNumberClick('3')} className="key">
              3
            </button>
            <button onClick={() => handleOperatorClick('-')} className="key">
              -
            </button>
            {/* Row 4 */}
            <button onClick={() => handleNumberClick('.')} className="key">
              .
            </button>
            <button onClick={() => handleNumberClick('0')} className="key">
              0
            </button>
            <button onClick={() => handleOperatorClick('/')} className="key">
              /
            </button>
            <button onClick={() => handleOperatorClick('×')} className="key">
              ×
            </button>
            {/* Row 5 - RESET and = spanning columns */}
            <button onClick={handleReset} className="col-span-2 key-reset">
              RESET
            </button>
            <button onClick={handleEqual} className="col-span-2 key-equal">
              =
            </button>
          </KeyPad>
        </div>
      </div>
  );
}
export default App;