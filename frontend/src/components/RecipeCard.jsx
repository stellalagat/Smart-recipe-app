import { useNavigate } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer border border-gray-100 flex flex-col"
    >
      {/* IMAGE (FIXED HEIGHT — NO STRETCHING EVER) */}
      <div className="h-28 w-full overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* CONTENT (CONTROLLED HEIGHT FLOW) */}
      <div className="p-3 flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-gray-800 truncate">
          {recipe.title}
        </h2>

        <p className="text-xs text-gray-500">
          ⏱ {recipe.time}
        </p>

        <div className="flex flex-wrap gap-1 mt-1">
          {recipe.ingredients.slice(0, 2).map((item, i) => (
            <span
              key={i}
              className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full border border-green-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}