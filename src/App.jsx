import { useEffect, useState } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [rates, setRates] = useState({});
  const [result, setResult] = useState("");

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-blue-800">
      {/* Animated Border */}
      <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 animate-pulse">
        {/* Card */}
        <div className="bg-white rounded-2xl w-[360px] p-6 shadow-2xl transform transition hover:-translate-y-2 hover:shadow-indigo-500/50">
          <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
            💱 Currency Converter
          </h1>

          <label className="text-sm font-semibold">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full mt-1 mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <label className="text-sm font-semibold">From</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full mt-1 mb-4 px-3 py-2 border rounded-lg"
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur}>{cur}</option>
            ))}
          </select>

          <div className="text-center text-xl my-2">⬇️</div>

          <label className="text-sm font-semibold">To</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full mt-1 mb-5 px-3 py-2 border rounded-lg"
          >
            {Object.keys(rates).map((cur) => (
              <option key={cur}>{cur}</option>
            ))}
          </select>

          {result && (
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-sm">Converted Amount</p>
              <p className="text-2xl font-bold text-indigo-600">
                {result} {toCurrency}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
