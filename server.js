require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { testConnection } = require("./src/config/database");

const { apiRateLimiter } = require("./src/middlewares/rateLimiter");
const responseFormat = require("./src/middlewares/responseFormat");
const notFoundHandler = require("./src/middlewares/notFoundHandler");
const exceptionHandler = require("./src/middlewares/exceptionHandler");
const appRoute = require("./src/routes");

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration
const corsOptions = {
    origin: [
        "http://localhost:5173",
        "http://localhost:3000",
        "https://willvn2021.github.io",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(responseFormat);
app.use(apiRateLimiter);

app.use("/api", appRoute);
app.use(notFoundHandler);

app.use(exceptionHandler);

app.listen(PORT, async () => {
    console.log(`Chat App API F8 running on http://localhost:${PORT}`);
    await testConnection();
});
