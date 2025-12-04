import React from "react";

function RecipeList({ recipes, deleteRecipe, startEdit }) {
  return (
    <div className="recipe-list">
      <h2>📜 All Recipes</h2>
      {recipes.length === 0 ? (
        <p>No recipes yet.</p>
      ) : (
        recipes.map((recipe, index) => (
          <div key={index} className="recipe-card">
            <h3>{recipe.title}</h3>
            <p>{recipe.ingredients}</p>

            <button onClick={() => deleteRecipe(index)}>Delete</button>
            <button
              style={{ marginLeft: "10px", background: "#009688" }}
              onClick={() => startEdit(index)}
            >
              Edit
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default RecipeList;
