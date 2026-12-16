import React, { useState } from "react";
import FilePicker from "./FilePicker.jsx";

export default function RecipeAdder({ onSubmit }) {
	const [showForm, setShowForm] = useState(false);
	function handleSubmit(e) {
		e.preventDefault();
		const data = Object.fromEntries(new FormData(e.target));
		data.ingredients = data.ingredients.split(",");
		console.log(data);
		console.log("is the added recipe");
		onSubmit(data);
		setShowForm(false);
	}
	return (
		<div>
			{!showForm && (
				<button type="button" onClick={() => setShowForm(true)}>
					add New Recipe
				</button>
			)}
			{showForm && (
				<form
					onSubmit={(e) => {
						handleSubmit(e);
					}}
				>
					<label>
						name
						<input name="name" type="text" required />
					</label>
					<label>
						ingredients (separate with commas)
						<input type="text" name="ingredients" required />
					</label>
					<FilePicker />
					<button type="submit">add your recipe</button>
				</form>
			)}
		</div>
	);
}
