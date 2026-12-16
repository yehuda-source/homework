import { useState } from "react";
import recipeList from "./jsons/index.json";
import RecipeAdder from "./RecipeAdder.jsx";
import RecipeSelector from "./RecipeSelector.jsx";

export default function App() {
	const [recipes, setRecipes] = useState(() => [
		...(recipeList?.recipes || []),
		...(JSON.parse(localStorage.getItem("addedRecipes")) || []),
	]);
	const addedRecipes = JSON.parse(localStorage.getItem("addedRecipes")) || [];
	let nextId = Number(JSON.parse(localStorage.getItem("nextId"))) || 10000;
	console.log(recipes);
	function addRecipe(recipe) {
		recipe.id = nextId;
		nextId++;
		localStorage.setItem("nextId", nextId);
		setRecipes([...recipes, recipe]);
		addedRecipes.push(recipe);
		localStorage.setItem("addedRecipes", JSON.stringify(addedRecipes));
	}

	return (
		<div>
			{<RecipeAdder onSubmit={addRecipe} />}
			<RecipeSelector recipes={recipes}></RecipeSelector>
		</div>
	);
}
