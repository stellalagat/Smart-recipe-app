import { useState } from "react";

export default function SearchBar({ setQuery }) {
  const [input, setInput] = useState("");

  return (
    <div className="flex justify-center">
      <div className="flex w-full max-w-2xl bg-white/60 backdrop-blur-xl shadow-xl rounded-3xl overflow-hidden border border-white/40 hover:scale-[1.01] transition">

        <input
          type="text"
          placeholder="Search anything delicious..."
          className="w-full px-6 py-5 bg-transparent outline-none text-gray-700"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setQuery(e.target.value);
          }}
        />

        <button className="px-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:opacity-90 transition">
          Explore
        </button>

      </div>
    </div>
  );
}