import React, { useState } from "react";

export default function StockList({ stocks, onUpdate }) {
  const [editingSymbol, setEditingSymbol] = useState(null);
  const [newQty, setNewQty] = useState("");

  const startEdit = (stock) => {
    setEditingSymbol(stock.symbol);
    setNewQty(stock.quantity);
  };

  const saveEdit = () => {
    onUpdate(editingSymbol, +newQty);
    setEditingSymbol(null);
    setNewQty("");
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Quantity</th>
          <th>Average Price</th>
          <th>Total Invested</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {stocks.map((stock) => (
          <tr key={stock.symbol}>
            <td>{stock.symbol}</td>
            <td>
              {editingSymbol === stock.symbol ? (
                <input type="number" value={newQty} onChange={(e) => setNewQty(e.target.value)} />
              ) : (
                stock.quantity
              )}
            </td>
            <td>${stock.averagePrice}</td>
            <td>${stock.totalInvested}</td>
            <td>
              {editingSymbol === stock.symbol ? (
                <>
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setEditingSymbol(null)}>Cancel</button>
                </>
              ) : (
                <button onClick={() => startEdit(stock)}>Edit</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
