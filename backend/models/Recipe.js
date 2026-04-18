import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  },
  ingredients: {
    type: String
  },
  steps: {
    type: String
  }
});

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;