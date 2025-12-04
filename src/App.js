import React, { useEffect, useState } from "react";
import RecipeForm from "./RecipeForm";
import RecipeList from "./RecipeList";
import "./Recipe.css";

export default function App() {
  const [recipes, setRecipes] = useState(() => {
    return JSON.parse(localStorage.getItem("recipes")) || [];
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [editData, setEditData] = useState({ title: "", ingredients: "" });

  const [search, setSearch] = useState("");


  const [currentPage, setCurrentPage] = useState(1);
  const recipesPerPage = 3; 

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (recipe) => {
    setRecipes([...recipes, recipe]);
  };

  const deleteRecipe = (index) => {
    const updated = recipes.filter((_, i) => i !== index);
    setRecipes(updated);
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditData(recipes[index]);
  };

  const updateRecipe = () => {
    let updated = [...recipes];
    updated[editingIndex] = editData;
    setRecipes(updated);
    setEditingIndex(null);
  };


  const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(search.toLowerCase()) ||
    recipe.ingredients.toLowerCase().includes(search.toLowerCase())
  );


  const indexOfLastRecipe = currentPage * recipesPerPage;
  const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
  const currentRecipes = filteredRecipes.slice(
    indexOfFirstRecipe,
    indexOfLastRecipe
  );

  const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="container">
      <h1>🍽️ Recipe Book</h1>

      <RecipeForm addRecipe={addRecipe} />

      {editingIndex !== null && (
        <div className="form" style={{ marginTop: "1rem" }}>
          <h3>Edit Recipe</h3>

          <input
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
          />
          <textarea
            value={editData.ingredients}
            onChange={(e) =>
              setEditData({ ...editData, ingredients: e.target.value })
            }
          ></textarea>

          <button onClick={updateRecipe}>Update</button>
        </div>
      )}

        <input
        type="text"
        placeholder="Search recipe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "97%",
          marginBottom: "1rem",
          borderRadius: "5px",
          border: "1px solid #ddd",
          marginTop: "10px"
        }}
      />

      <RecipeList
        recipes={currentRecipes}
        deleteRecipe={deleteRecipe}
        startEdit={startEdit}
      />

      {filteredRecipes.length > recipesPerPage && (
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "20px" }}>
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            style={{
              padding: "8px 14px",
              borderRadius: "5px",
              backgroundColor: "#777",
              color: "white",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
            }}
          >
            ⬅ Previous
          </button>

          <span style={{ fontSize: "1.2rem", marginTop: "5px" }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            style={{
              padding: "8px 14px",
              borderRadius: "5px",
              backgroundColor: "#777",
              color: "white",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
            }}
          >
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}
