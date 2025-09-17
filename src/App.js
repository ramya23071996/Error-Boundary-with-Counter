import React from "react";
import ErrorBoundary from "./ErrorBoundary";
import Counter from "./Counter";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <ErrorBoundary>
        <Counter />
      </ErrorBoundary>
    </div>
  );
}

export default App;
