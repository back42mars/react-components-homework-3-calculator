// import { useState } from 'react';
import { useState } from "react";
import styles from "./App.module.css";

const NUMS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

function App() {
  const [operand1, setOperand1] = useState("");
  const [operand2, setOperand2] = useState("");
  const [operator, setOperator] = useState("");
  const [current, setCurrent] = useState("0");

  const handleClickNum = (num) => {
    if (operator) {
      const newOperand2 = operand2 + num;
      setOperand2(newOperand2);
      setCurrent(newOperand2);
    } else {
      const newOperand1 = operand1 + num;
      setOperand1(newOperand1);
      setCurrent(newOperand1);
    }
  };

  const handleCleare = () => {
    setOperand1("");
    setOperand2("");
    setOperator("");
    setCurrent("0");
  };

  const handleOperator = (op) => {
    setOperator(op);
  };

  const handleEqual = () => {
    let result;
    switch (operator) {
      case "+":
        result = Number(operand1) + Number(operand2);
        break;
      case "-":
        result = Number(operand1) - Number(operand2);
        break;
      default:
        return;
    }
    setCurrent(String(result));
    setOperand1(String(result));
    setOperand2("");
    setOperator("");
  };

  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.title}>Calculator</h1>
        <div className={styles.calculator}>
          <div className={styles.display}>{current}</div>
          <div className={styles.keyboard}>
            <div className={styles.nums}>
              {NUMS.map((num) => (
                <button
                  key={num}
                  className={styles.button}
                  onClick={() => handleClickNum(num)}
                >
                  {num}
                </button>
              ))}
            </div>
            <div className={styles.operators}>
              <button
                className={styles.button + " " + styles.operatorsBtn}
                onClick={() => handleOperator("+")}
              >
                +
              </button>
              <button
                className={styles.button + " " + styles.operatorsBtn}
                onClick={() => handleOperator("-")}
              >
                -
              </button>
              <button
                className={styles.button + " " + styles.operatorsBtn}
                onClick={handleEqual}
              >
                =
              </button>
              <button
                className={styles.button + " " + styles.operatorClear}
                onClick={handleCleare}
              >
                C
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
