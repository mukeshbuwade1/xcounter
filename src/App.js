import {useState} from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const onIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  const onDecrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  return (
    <div className="main-content">
      <h1>Counter App</h1>
      <p>{`Count: ${count}`}</p>
      <button type="button" onClick={onIncrement}>
        Increment
      </button>
      <button type="button" onClick={onDecrement}>
        Decrement
      </button>
    </div>
  );
}

export default App;
