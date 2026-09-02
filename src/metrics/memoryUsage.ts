import client from "prom-client";

export const memoryUsedGauge = new client.Gauge({
    name: "memory_used_bytes",
    help: "Current memory used by the Node.js process in bytes",
});