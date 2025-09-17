import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    // Intentionally throw error on count 5
    throw new Error("Counter crashed at 5!");
  }

  return (
    <div className="flex flex-col items-center gap-3 p-6 border rounded shadow w-60 m-auto mt-12">
      <h1 className="text-2xl font-bold">Counter</h1>
      <span className="text-xl">{count}</span>
      <div className="flex gap-2">
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded"
          onClick={() => setCount((c) => c + 1)}
        >
          Increment
        </button>
        <button
          className="px-3 py-1 bg-gray-600 text-white rounded"
          onClick={() => setCount((c) => c - 1)}
          disabled={count === 0}
        >
          Decrement
        </button>
        <button
          className="px-3 py-1 bg-green-700 text-white rounded"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
      <p className="text-gray-500 text-xs">It will crash at 5!</p>
    </div>
  );
}

export default Counter;
