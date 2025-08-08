import React, { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import ChangeButton from "./components/ChangeButton";

function App() {
  const [count, setCount] = useState(0);

  const handleChange = (amount) => {
    setCount(count + amount);
  };

  return (
    <div className="container">
      <CounterDisplay value={count} />

      <div className="buttons">
        <ChangeButton label="+1" amount={1} onChange={handleChange} />
        <ChangeButton label="+10" amount={10} onChange={handleChange} />
        <ChangeButton label="-100" amount={-100} onChange={handleChange} />
        <ChangeButton label="+25" amount={25} onChange={handleChange} />
      </div>
    </div>
  );
}

export default App;
