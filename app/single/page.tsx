// @ts-nocheck
"use client";

import { useState } from "react";

export default function SingleSignCalculator() {
  const [result, setResult] = useState<any | null>(null);

  const handleCalculate = () => {
    setResult({
      setup: 5,
      materials: 20,
      ink: 3,
      cutting: 6,
      preDelivery: 34,
      delivery: 10,
      deliveryBand: "Under 100 cm",
      total: 44,
      vinylLm: 2.5,
      tiles: 1,
      sheetFraction: 0.5,
      usagePct: 80,
      wastePct: 20,
      notes: ["Example calculation"]
    });
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>Single Sign Calculator</h1>
      <button onClick={handleCalculate}>Calculate Example</button>
      {result && (
        <div style={{ marginTop: 20 }}>
          <div>Setup: £{result.setup?.toFixed(2)}</div>
          <div>Materials: £{result.materials?.toFixed(2)}</div>
          <div>Ink: £{result.ink?.toFixed(2)}</div>
          <div>Cutting: £{result.cutting?.toFixed(2)}</div>
          <div>Pre‑delivery (× profit): £{result.preDelivery?.toFixed(2)}</div>
          <div>Delivery: £{result.delivery?.toFixed(2)} ({result.deliveryBand})</div>
          <div>Total: £{result.total?.toFixed(2)}</div>
          <hr />
          <div>Vinyl: {result.vinylLm.toFixed(3)} lm (incl. +1 m waste)</div>
          <div>Tiles: {result.tiles}</div>
          <div>Substrate charged: {result.sheetFraction * 100}% sheet</div>
          <div>Sheet usage: {result.usagePct}% (waste {result.wastePct}%)</div>
          <ul>
            {result.notes.map((n: string, i: number) => <li key={i}>{n}</li>)}
          </ul>
        </div>
      )}
    </main>
  );
}
