const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swaggerConfig");
const app = express();
const PORT = 3000;

const gameRoutes = require("./routes/gameRoutes");
app.use("/game", gameRoutes);
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Docs available at http://localhost:${PORT}/docs`);
});
