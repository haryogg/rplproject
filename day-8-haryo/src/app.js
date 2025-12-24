import express from "express";
import ticketRoutes from "./routes/ticketRoutes.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res, next) => {
    res.json({ status: "OK" });
});

app.use("/api/tickets", tickertRoutes);

export default app;