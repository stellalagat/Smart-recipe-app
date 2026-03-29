import { useParams } from "react-router-dom";

const RecipeDetails = () => {
  const { id } = useParams();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Recipe Details
      </h1>

      <p className="mt-4 text-gray-600">
        Recipe ID: {id}
      </p>
    </div>
  );
};

export default RecipeDetails;