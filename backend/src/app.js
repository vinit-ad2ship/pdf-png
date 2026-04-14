import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import convertRoutes from "./routes/convertRoutes.js";
import authRoutes from "./routes/authRoutes.js";
const app = express();

// security
app.use(helmet());
app.use(cors({ origin: "*" }));

// rate limit
app.use(rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 10
}));

app.use(express.json());

app.use("/output", express.static("output"));

// routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/convert", convertRoutes);

export default app;