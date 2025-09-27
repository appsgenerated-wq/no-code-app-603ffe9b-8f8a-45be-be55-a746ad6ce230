import React, { useEffect, useState } from 'react';
import { PlusIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';
import config from '../constants.js';

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    description: '',
    ingredients: '',
    instructions: '',
    prepTime: 0,
    cookTime: 0,
    servings: 1
  });

  useEffect(() => {
    onLoadRecipes();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRecipe(prevState => ({ ...prevState, [name]: value }));
  };

  const handleCreateRecipe = (e) => {
    e.preventDefault();
    const recipeData = { ...newRecipe, prepTime: parseInt(newRecipe.prepTime), cookTime: parseInt(newRecipe.cookTime), servings: parseInt(newRecipe.servings) };
    onCreateRecipe(recipeData);
    setIsModalOpen(false);
    setNewRecipe({ title: '', description: '', ingredients: '', instructions: '', prepTime: 0, cookTime: 0, servings: 1 });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">FlavorFinds</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <UserCircleIcon className="h-8 w-8 text-gray-500" />
              <span className="ml-2 font-medium text-gray-700 hidden sm:block">{user?.name}</span>
            </div>
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-indigo-600">Admin Panel</a>
            <button onClick={onLogout} className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              <ArrowRightOnRectangleIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Discover Recipes</h2>
          <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
            New Recipe
          </button>
        </div>

        {recipes.length === 0 ? (
          <div className="text-center bg-white p-12 rounded-lg shadow">
            <h3 className="text-xl font-medium text-gray-900">No recipes found</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating your first recipe!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                <img className="h-56 w-full object-cover" src={recipe.photo?.url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2960&auto=format&fit=crop'} alt={recipe.title} />
                <div className="p-6">
                  <p className="text-sm font-medium text-indigo-600">By {recipe.author?.name || 'Anonymous'}</p>
                  <h3 className="mt-2 text-xl font-semibold text-gray-900">{recipe.title}</h3>
                  <p className="mt-2 text-base text-gray-500 line-clamp-3">{recipe.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleCreateRecipe} className="p-8">
              <h3 className="text-2xl font-bold mb-6">Create a New Recipe</h3>
              <div className="space-y-4">
                <input type="text" name="title" placeholder="Recipe Title" value={newRecipe.title} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                <textarea name="description" placeholder="Description" value={newRecipe.description} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md h-24"></textarea>
                <textarea name="ingredients" placeholder="Ingredients (one per line)" value={newRecipe.ingredients} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md h-32"></textarea>
                <textarea name="instructions" placeholder="Instructions" value={newRecipe.instructions} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md h-32"></textarea>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   <input type="number" name="prepTime" placeholder="Prep Time (min)" value={newRecipe.prepTime} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                   <input type="number" name="cookTime" placeholder="Cook Time (min)" value={newRecipe.cookTime} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                   <input type="number" name="servings" placeholder="Servings" value={newRecipe.servings} onChange={handleInputChange} required className="w-full p-2 border border-gray-300 rounded-md" />
                </div>
              </div>
              <div className="mt-8 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Create Recipe</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
