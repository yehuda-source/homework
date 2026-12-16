

export default function Recipe({ recipe }) {
	console.log(recipe);
	console.log("is recipe");
	return (
		<div id="recipeDisplay">
			<h1 id="recipeName">{recipe.name}</h1>
			<img src={recipe.image} alt="" id="recipeImg" />
			<div id="ingredients">
				<h2>Ingredients</h2>
				<ul id="ingredientList">
					{recipe.ingredients.map((ingr, index) => (
						<li key={index}>{ingr}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
