import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {
  const recipes = [
    {
      name: "Spaghetti Carbonara",
      cookingTime: 20,
      difficulty: "Easy",
      description: "Perfect creamy pasta dish with eggs and bacon.",
      image: "https://via.placeholder.com/300",
      ingredients: ["Pasta", "Eggs", "Bacon", "Cheese"],
      dietaryTags: ["Vegetarian"],
    },
    {
      name: "Quinoa Salad",
      cookingTime: 15,
      difficulty: "Medium",
      description: "Healthy and filling salad bowl.",
      dietaryTags: ["Vegan", "Gluten-Free"], // No image → fallback
    },
    {
      name: "Chocolate Cake",
      cookingTime: 60,
      difficulty: "Hard",
      description: "Rich and decadent dessert.",
      image: "https://via.placeholder.com/300",
      ingredients: ["Flour", "Cocoa", "Sugar"],
      dietaryTags: ["Vegetarian"],
    },
    {
      name: "Fruit Smoothie",
      cookingTime: 5,
      difficulty: "Easy",
      description: "Refreshing and healthy drink.",
      ingredients: ["Banana", "Milk", "Honey"],
    },
  ];

  return (
    <div className="app">
      {recipes.map((r, i) => (
        <RecipeCard key={i} {...r} />
      ))}
    </div>
  );
}

export default App;
