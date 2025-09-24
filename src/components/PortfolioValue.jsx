import React from "react";

export default function PortfolioValue({ value }) {
  return <h3>Total Portfolio Value: ${value.toFixed(2)}</h3>;
}
