import React, { useEffect, useState } from "react";
import AddStockForm from "./components/AddStockForm";
import StockList from "./components/StockList";
import PortfolioValue from "./components/PortfolioValue";
import { fetchStocks, addStock, updateQuantity, fetchPortfolioValue } from "./api";

function App() {
  const [stocks, setStocks] = useState([]);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const data = await fetchStocks();
      setStocks(data);
      const value = await fetchPortfolioValue();
      setPortfolioValue(value);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (stock) => {
    try {
      await addStock(stock);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (symbol, quantity) => {
    try {
      await updateQuantity(symbol, quantity);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Mini Stock Tracker</h1>
      <AddStockForm onAdd={handleAdd} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <StockList stocks={stocks} onUpdate={handleUpdate} />
      <PortfolioValue value={portfolioValue} />
    </div>
  );
}

export default App;
