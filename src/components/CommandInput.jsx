import { useState } from "react";

export default function CommandInput({ onCommand }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onCommand(input.trim().toUpperCase());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        className="
          w-full px-4 py-2 rounded-lg
          bg-black border border-white/10
          text-white placeholder-gray-500
          focus:outline-none focus:border-lime-400
        "
        type="text"
        placeholder="Introduce un comando"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        className="
          w-full py-2 rounded-lg
          bg-lime-400 text-black font-semibold
          hover:bg-lime-300 transition
        "
      >
        Ejecutar comando
      </button>
    </form>
  );
}