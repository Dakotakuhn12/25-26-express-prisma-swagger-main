const express = require("express");
const router = express.Router();
const gameController = require("../controllers/gameController");

/**
 * @swagger
 * /game:
 *   get:
 *     summary: Get all games - default limit of 200
 *     parameters:
 *         - in: query
 *           name: start
 *         - in: query
 *           name: limit
 *         - in: query
 *           name: name
 *         - in: query
 *           name: game_id
 *         - in: query
 *           name: summary
 *         - in: query
 *           name: category
 *     responses:
 *       200:
 *         description: A list of games that matches given criteria
 */
router.get("/", gameController.getAllGames);

/**
 * @swagger
 * /game/{id}:
 *   get:
 *     summary: retrieves the game with the given id
 *     parameters:
 *         - in: path
 *           name: id
 *     responses:
 *       200:
 *         description: the game with the given id
 */
router.get("/:id", gameController.getGameById);

module.exports = router;
