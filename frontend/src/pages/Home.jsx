import { useState } from "react";
import SearchBar from "../components/SearchBar";
import RecipeList from "../components/RecipeList";
import recipesData from "../data/recipes";

export default function Home() {
  const [recipes] = useState(recipesData);
  const [query, setQuery] = useState("");

  const filtered = recipes.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-bold text-green-600">
          Smart Recipe Finder
        </h1>
        <p className="text-gray-500 mt-2">
          Find your next meal instantly
        </p>
      </div>

      {/* SEARCH */}
      <SearchBar setQuery={setQuery} />

      {/* RESULTS */}
      <RecipeList recipes={filtered} />
    </div>
  );
}