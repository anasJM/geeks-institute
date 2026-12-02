const express = require("express");
const gameRouter = express.Router();
const Game = require("../models/game.js");

// Get all games
gameRouter.get("/", async (req, res) => {
  try {
    const games = await Game.find();
    res.json(games);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get one game
gameRouter.get("/:gameId", getGame, (req, res) => {
  res.json(res.game);
});

// Create a game
gameRouter.post("/", async (req, res) => {
  const game = new Game({
    title: req.body.title,
    description: req.body.description,
    image: req.body.image,
    releaseDate: req.body.releaseDate,
    genre: req.body.genre,
    publisher: req.body.publisher,
    platforms: req.body.platforms,
  });

  try {
    const newGame = await game.save();
    res.status(201).json(newGame);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// Update a game
gameRouter.patch("/:gameId", getGame, async (req, res) => {
  if (req.body.title != null) {
    res.game.title = req.body.title;
  }

  if (req.body.description != null) {
    res.game.description = req.body.description;
  }

  if (req.body.image != null) {
    res.game.image = req.body.image;
  }

  if (req.body.releaseDate != null) {
    res.game.releaseDate = req.body.releaseDate;
  }

  if (req.body.genre != null) {
    res.game.genre = req.body.genre;
  }

  if (req.body.publisher != null) {
    res.game.publisher = req.body.publisher;
  }

  if (req.body.platforms != null) {
    res.game.platforms = req.body.platforms;
  }

  try {
    const updatedGame = await res.game.save();
    res.json(updatedGame);
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
});

// Delete a game
gameRouter.delete("/:gameId", getGame, async (req, res) => {
  try {
    await res.game.deleteOne();
    res.json({
      message: "game deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// get game Middleware
async function getGame(req, res, next) {
  let game;
  try {
    game = await Game.findById(req.params.gameId);
    if (game == null) {
      return res.status(404).json({
        message: "game not found!",
      });
    }
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }

  res.game = game;
  next();
}

module.exports = gameRouter;
