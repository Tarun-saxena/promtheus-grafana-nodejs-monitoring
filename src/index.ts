import express from "express";
import { middleware } from "./middleware.js";
import { requestCountMiddleware } from "./metrics/requestCounter.js";
import client from "prom-client";


const app = express();

app.use(express.json());

app.get("/user", requestCountMiddleware, async (req, res) => {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    res.send({
        name: "John Doe",
        age: 25,
    });
});

app.get("/cpu", requestCountMiddleware, (req, res) => {
    for (let i = 0; i < 1e8; i++) {
        Math.random();
    }
    res.send("CPU heavy task completed");
});

app.post("/user", requestCountMiddleware, (req, res) => {
    const user = req.body;
    res.send({
        ...user,
        id: 1,
    });
});

app.get("/metrics", async (req, res) => {
    const metrics = await client.register.metrics();
    res.set('Content-Type', client.register.contentType);
    res.end(metrics);
});

app.listen(3000);