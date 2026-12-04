import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);
  const reset = () => setCount(0);

  return (
    <div className="counter">
      <h1>Counter App</h1>
      <p className="count">{count}</p>

      {count === 0 && <p className="message">Minimum limit reached</p>}

      <div className="buttons">
        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>Increment</button>
      </div>
    </div>
  );
}

export default Counter;