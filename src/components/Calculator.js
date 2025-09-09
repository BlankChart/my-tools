"use client";
import { useState, useEffect } from "react";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [activeKey, setActiveKey] = useState("");
  const [history, setHistory] = useState([]); // History array

  const buttons = [
    "7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"
  ];

  // ========================
  // Keyboard input listener
  // ========================
  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys = "0123456789+-*/.=";

      if (allowedKeys.includes(e.key)) {
        setInput((prev) => prev + (e.key === "=" ? "" : e.key));
        setActiveKey(e.key);
        if (e.key === "=") calculate();
      } else if (e.key === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
        setResult("");
        setActiveKey("Backspace");
      } else if (e.key === "Enter") {
        calculate();
        setActiveKey("=");
      } else if (e.key === "Escape") {
        clearInput();
        setActiveKey("Clear");
      }
    };

    const handleKeyUp = () => {
      setActiveKey("");
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [input]);

  // ========================
  // Button click handler
  // ========================
  const handleClick = (value) => {
    setInput((prev) => prev + value);
    if (value === "=") calculate();
    setActiveKey(value);
    setTimeout(() => setActiveKey(""), 150);
  };

  // ========================
  // Clear input & result
  // ========================
  const clearInput = () => {
    setInput("");
    setResult("");
    setActiveKey("Clear");
  };

  // ========================
  // Calculate & update history
  // ========================
  const calculate = () => {
    try {
      const res = eval(input).toString(); // ⚠️ eval for demo
      setResult(res);
      setHistory((prev) => [...prev, `${input} = ${res}`]);
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl shadow-xl mt-8 w-80 mx-auto">
      {/* Display */}
      <div className="mb-6">
        <input
          type="text"
          value={input}
          readOnly
          className="w-full p-4 text-2xl rounded-xl bg-white dark:bg-gray-800 text-black dark:text-white shadow-inner"
        />
        <div className="text-right text-2xl font-bold text-black dark:text-white mt-3">
          {result}
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-4">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => handleClick(btn)}
            className={`p-5 rounded-xl text-xl font-semibold bg-gray-200 dark:bg-gray-700 text-black dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-150
              ${activeKey === btn ? "ring-4 ring-blue-400" : ""}`}
          >
            {btn}
          </button>
        ))}

        {/* Clear button */}
        <button
          onClick={clearInput}
          className={`col-span-4 p-5 rounded-xl text-xl font-bold bg-red-500 text-white hover:bg-red-600 transition-all duration-150
            ${activeKey === "Clear" ? "ring-4 ring-blue-400" : ""}`}
        >
          Clear
        </button>
      </div>

      {/* ========================
          Calculation History
      ======================== */}
      {history.length > 0 && (
        <div className="mt-6 p-4 rounded-xl bg-gray-200 dark:bg-gray-700 max-h-64 overflow-y-auto shadow-inner">
          <h3 className="font-bold mb-2 text-lg dark:text-white">History</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-800 dark:text-gray-200">
            {history.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
