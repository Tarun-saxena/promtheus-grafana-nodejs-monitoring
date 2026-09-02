import express from "express";
import { metricsMiddleware } from "./metrics/index.js";
import client from "prom-client";


const app = express();

app.use(express.json());

app.get("/user", metricsMiddleware, async (req, res) => {
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 1000));
    res.send({
        name: "John Doe",
        age: 25,
    });
});

app.get("/test", metricsMiddleware, async (req, res) => {
    await new Promise(resolve => setTimeout(resolve, 10000));

    res.send("Done");
});

app.post("/user", metricsMiddleware, (req, res) => {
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