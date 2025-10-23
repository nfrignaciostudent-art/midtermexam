import { useState } from "react";
import "./App.css";

const data = {
  "1": "Being On Time",
  "2": "Making An Effort",
  "3": "Being High Energy",
  "4": "Having A Positive Attitude",
  "5": "Being Passionate",
  "6": "Using Good Body Language",
  "7": "Being Coachable",
  "8": "Doing A Little Extra",
  "9": "Being Prepared",
  "0": "Having A Strong Work Ethic",
  NAME: "NHICO FRANCIS R. IGNACIO",
  SUBJ: "BSIT-3B",
};

function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  const handleClick = (key) => {
    if (data[key]) {
      setDisplay(data[key]);
    }
  };

  return (
    <div className="container">
      <h1>NHICO FRANCIS R. IGNACIO - IT3B</h1>

      <div className="display">{display}</div>

      <div className="buttons">
        {["7", "8", "9", "4", "5", "6", "1", "2", "3", "NAME", "0", "SUBJ"].map(
          (key) => (
            <button
              key={key}
              className="btn"
              onClick={() => handleClick(key)}
            >
              {key}
            </button>
          )
        )}
      </div>
    </div>
  );
}

export default App;
