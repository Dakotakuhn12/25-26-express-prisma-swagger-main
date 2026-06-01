const Game = require("../models/game");

async function getAllGames(req, res) {
    try {
        const { start, limit, name, category, summary, id } = req.query;
        const where = {};
        if (name) {
            where.name = {
                contains: name,
            };
        }
        if (category) {
            where.category = parseInt(category);
        }
        if (summary) {
            where.summary = {
                contains: summary,
            };
        }
        if (id) {
            where.id = parseInt(id);
        }
        const games = await Game.getAllGames(start, limit, where);
        res.status(200).json(games);
    } catch (err) {
        res.status(500).json({
            error: "Failed to fetch games",
            msg: err.message,
        });
    }
}

async function getGameById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const game = await Game.getGameById(id);
        res.status(200).json(game);
    } catch (err) {
        res.status(500).json({
            error: "Failed to fetch game by id",
            msg: err.message,
        });
    }
}

module.exports = { getAllGames, getGameById };
