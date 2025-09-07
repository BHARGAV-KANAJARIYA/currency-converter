import React, { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState(null);

  // API call on mount
  useEffect(() => {
    fetch("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates))
      .catch((err) => console.error("API Error:", err));
  }, []);

  // Convert currency
  const convert = () => {
    if (!rates) return;
    const fromRate = rates[fromCurrency];
    const toRate = rates[toCurrency];
    const converted = (amount / fromRate) * toRate;
    setResult(converted.toFixed(2));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>💱 Currency Converter</h1>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />

      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      >
        {Object.keys(rates).map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <span> ➡️ </span>

      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      >
        {Object.keys(rates).map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </select>

      <br />
      <button
        onClick={convert}
        style={{
          padding: "17px 161px",
          margin: "20px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "10px",
          
        }}
      >
        Convert
      </button>

      {result && (
        <h2>
          {amount} {fromCurrency} = {result} {toCurrency}
        </h2>
      )}
    </div>
  );
}
