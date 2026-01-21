

import './App.css'

import React, { useEffect, useState } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState(null);

  
  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates));
  }, []);

 
  useEffect(() => {
    if (rates[fromCurrency] && rates[toCurrency]) {
      const converted =
        (amount / rates[fromCurrency]) * rates[toCurrency];
      setResult(converted.toFixed(2));
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Currency Converter</h2>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={styles.input}
        />

        <select
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value)}
          style={styles.select}
        >
          {Object.keys(rates).map((cur) => (
            <option key={cur}>{cur}</option>
          ))}
        </select>

        <select
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value)}
          style={styles.select}
        >
          {Object.keys(rates).map((cur) => (
            <option key={cur}>{cur}</option>
          ))}
        </select>

        {result && (
          <h3>
            {amount} {fromCurrency} = {result} {toCurrency}
          </h3>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef2ff",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 10px 20px hsla(259, 88%, 46%, 0.10)",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  select: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
};

export default App;

