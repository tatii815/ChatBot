import React from "react";
import ChatBox from "./components/ChatBox";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Makers Tech ChatBot</h1>
        <ChatBox />
      </div>
    </div>
  );
}

export default App;
