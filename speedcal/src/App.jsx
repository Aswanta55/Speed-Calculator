import { useState } from 'react';
import './App.css';

function App() {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState(null);

  const calculate = () => {
    if (distance === "" || time === "") {
      alert("Please enter both values!");
      return;
    }

    const d = parseFloat(distance);
    const t = parseFloat(time);

    if (isNaN(d) || isNaN(t) || t === 0) {
      alert("Please enter valid numbers! (time must be > 0)");
      return;
    }

    const resultSpeed = d / t; 
    setSpeed(resultSpeed.toFixed(2));
  };

  return (
    <>
      <div className="container">
        <h1>Speed Calculator</h1>
        <input className='input'
          type="number"
          placeholder="Enter the Distance"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
        <br /><br />
        <input className='input'
          type="number"
          placeholder="Enter the Time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <br /><br />
        <button onClick={calculate}>Calculate</button>
      </div>

      {speed !== null && (
        <div className="result">
          <h3>Calculated Speed: {speed} units</h3>
        </div>
      )}
    </>
  );
}

export default App;
