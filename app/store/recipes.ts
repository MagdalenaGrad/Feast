import { defineStore } from 'pinia';

interface Recipe {
  id: number;
  title: string;
//  ...
}

interface RecipesState {
    recipes: Array<Recipe>;
    searchQuery: string;
    searchResults: Array<Recipe>;
}

export const useRecipesStore = defineStore('recipes', {
  state: (): RecipesState => ({
    recipes: [],
    searchQuery: '',
    searchResults: []
  }),
  
  getters: {
    filteredRecipes(state): Array<Recipe> {
      return state.recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    }
  },

  actions: {
    setSearchQuery(query: string) {
      this.searchQuery = query;
    },

    setRecipes(recipes: Array<Recipe>) {
      this.recipes = recipes;
    },

    setSearchResults(results: Array<Recipe>) {
      this.searchResults = results;
    }
  }
});