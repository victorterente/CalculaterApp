import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [firstinputvalue, setfirstinputvalue] = useState("");
  const [secondinputvalue, secondsetinputvalue] = useState("");
  const [operator, setoperator] = useState("");

  const associarvariaveis = (num) => {
    if (firstinputvalue === "") {
      setfirstinputvalue(num.toString());
    } else {
      secondsetinputvalue(num.toString());
    }
  };

  const resetButton = () => {
    setfirstinputvalue("");
    secondsetinputvalue("");
    setoperator("");
    setResult(null);
  };
  const setResultCalc = () => {
    const first = parseFloat(firstinputvalue);
    const second = parseFloat(secondinputvalue);
    let calc;
    switch (operator) {
      case "+":
        calc = first + second;
        break;
      case "-":
        calc = first - second;
        break;

      case "*":
        calc = first * second;
        break;

      case "/":
        calc = second !== 0 ? first / second : "Error"; // handle divide by 0
        break;

      default:
        return;
    }
    setResult(calc);
  };
  // const handleinput = (event) => {
  //   setinputvalue(event.target.value);
  // };

  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      <header className="header">Calculater app</header>

      <div className="display">
        {result !== null
          ? result
          : `${firstinputvalue} ${operator} ${secondinputvalue}`}
      </div>

      <div className="card">
        <div className="row">
          <button className="btn number" onClick={() => associarvariaveis(7)}>
            7
          </button>
          <button className="btn number" onClick={() => associarvariaveis(8)}>
            8
          </button>
          <button className="btn number" onClick={() => associarvariaveis(9)}>
            9
          </button>
          <button className="btn operator" onClick={() => setoperator("+")}>
            +
          </button>
        </div>
        <div className="row">
          <button className="btn number" onClick={() => associarvariaveis(4)}>
            4
          </button>
          <button className="btn number" onClick={() => associarvariaveis(5)}>
            5
          </button>
          <button className="btn number" onClick={() => associarvariaveis(6)}>
            6
          </button>
          <button className="btn operator" onClick={() => setoperator("-")}>
            -
          </button>
        </div>
        <div className="row">
          <button className="btn number" onClick={() => associarvariaveis(1)}>
            1
          </button>
          <button className="btn number" onClick={() => associarvariaveis(2)}>
            2
          </button>
          <button className="btn number" onClick={() => associarvariaveis(3)}>
            3
          </button>
          <button className="btn operator" onClick={() => setoperator("*")}>
            X
          </button>
        </div>
        <div className="row">
          <button className="btn reset" onClick={resetButton}>
            reset input
          </button>
          <button className="btn equals" onClick={setResultCalc}>
            =
          </button>
          <button className="btn operator" onClick={() => setoperator("/")}>
            /
          </button>
        </div>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
