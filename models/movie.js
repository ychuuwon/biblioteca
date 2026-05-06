const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const movieSchema = new Schema({
  title: { type: String, required: true },
  director: { type: String, required: true },
  summary: { type: String, required: true },
  release: { type: String, required: true },
  imdb_note: [{ type: String, required: false }],
});

// Virtual for movie's URL
movieSchema.virtual("url").get(function () {
  // We don't use an arrow function as we'll need the this object
  return `/catalog/movie/${this._id}`;
});

// Export model
module.exports = mongoose.model("movie", movieSchema);