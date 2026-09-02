import { type NextFunction, type Request, type Response } from "express";
import { activeRequestsGauge } from "./activeRequests.js";
import { httpRequestDurationMicroseconds } from "./requestCount.js";
import { requestCounter } from "./requestCounter.js";
import { memoryUsedGauge } from "./memoryUsage.js";


export const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const startTime = Date.now();
    activeRequestsGauge.inc();

    memoryUsedGauge.set(process.memoryUsage().rss);

    res.on('finish', () => {
        const endTime = Date.now();
        const duration = endTime - startTime;

        httpRequestDurationMicroseconds.observe(
            {
                method: req.method,
                route: req.url,
                code: res.statusCode.toString()
            },
            duration
        );

        requestCounter.inc({
            method: req.method,
            route: req.url,
            status_code: res.statusCode
        });

        activeRequestsGauge.dec();
    });

    next();
};