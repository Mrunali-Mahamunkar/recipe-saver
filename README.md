🍽️ Recipe Book App

A simple and elegant React Recipe Manager that lets you add, edit, delete, search, and paginate recipes, all while saving them to LocalStorage so your data never disappears on refresh.

🚀 Features

✔ Add Recipes
Create recipes with a title and ingredients.

✔ Edit Recipes
Modify existing recipes using a built-in edit form.

✔ Delete Recipes
Remove recipes instantly with a single click.

✔ LocalStorage Support
All recipes are saved in the browser using LocalStorage.
Even after refresh or closing the browser — your data stays!

✔ Search Recipes
Search by recipe title or ingredients in real time.

✔ Pagination
Recipes are divided into pages for a clean and smooth browsing experience.

✔ Clean UI
A simple and modern design built using pure CSS.

📸 Screenshots
 
 ![alt text](image.png)
 ![alt text](image-1.png)
 ![alt text](image-2.png)
 ![alt text](image-3.png)

📂 Project Structure
src/
│── App.js
│── Recipe.css
│── RecipeForm.js
│── RecipeList.js
│── index.js

🛠️ Technologies Used

React.js
JavaScript (ES6+)
LocalStorage API
CSS3

🧩 How It Works

1. LocalStorage Sync

Data is loaded using:

const [recipes, setRecipes] = useState(() => {
  return JSON.parse(localStorage.getItem("recipes")) || [];
});


Data is saved using:

useEffect(() => {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}, [recipes]);

2. Pagination Logic
const indexOfLast = currentPage * recipesPerPage;
const indexOfFirst = indexOfLast - recipesPerPage;
const currentRecipes = filteredRecipes.slice(indexOfFirst, indexOfLast);

3. Search Filter
const filteredRecipes = recipes.filter(recipe =>
  recipe.title.toLowerCase().includes(search.toLowerCase()) ||
  recipe.ingredients.toLowerCase().includes(search.toLowerCase())
);

🧪 How to Run Locally
Step 1 — Clone the Repo
git clone https://github.com/Mrunali-Mahamunkar/recipe-saver.git

Step 2 — Install Dependencies
npm install

Step 3 — Start Development Server
npm start


Your app will be live at:
👉 http://localhost:3000/

📦 Build for Production
npm run build

🌟 Future Enhancements (Optional)

Image upload for recipes
Category filters (Breakfast, Lunch, Dinner)
Dark mode
Export/Import recipes
Cloud sync with backend

🙌 Author
Mrunali Mahamunkar
Feel free to connect with me or open issues in this repository.
