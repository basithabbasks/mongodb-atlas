// src/components/RecipeCard.jsx
function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = [],
}) {
  // difficulty classes for colors
  const difficultyClass = `difficulty-${difficulty.toLowerCase()}`;

  return (
    <div className="recipe-card">
      {/* Image with fallback */}
      <img
        src={image || "https://via.placeholder.com/300x200?text=No+Image"}
        alt={name}
      />

      <h2>{name}</h2>
      <p><strong>Time:</strong> {cookingTime} mins</p>
      <p className={difficultyClass}><strong>Difficulty:</strong> {difficulty}</p>
      <p>{description}</p>

      {/* Dietary Tags */}
      {dietaryTags.length > 0 && (
        <div className="tags">
          {dietaryTags.map((tag, i) => (
            <span key={i} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {/* Ingredients */}
      {ingredients.length > 0 && (
        <div>
          <h4>Ingredients:</h4>
          <ul>
            {ingredients.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RecipeCard;
