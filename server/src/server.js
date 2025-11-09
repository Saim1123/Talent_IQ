import express from "express";

import config from "./config/env.js";

const app = express();
const { PORT } = config;

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({ message: "App is running" })
})

app.listen(PORT, () => {
    console.log(`Server started on port: ${PORT}`);
})