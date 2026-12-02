const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  releaseDate: {
    type: Date,
    required: true,
  },

  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },

  genre: [String],

  publisher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Publisher",
    required: true,
  },

  platforms: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "Platform",
    required: true,
    validate: {
      validator: (arr) => Array.isArray(arr) && arr.length > 0,
      message:
        "platforms array must be an array and has at least one platform ID",
    },
  },
});

module.exports = mongoose.model("Game", gameSchema);
