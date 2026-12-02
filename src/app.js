const cors = require("cors");
const express = require("express");
const app = express();

const authRoutes = require("./routes/authRoute");
const chronicleRoutes = require("./routes/chronicleRoutes");
const uploadRoutes = require("./routes/uploadRoute");
const e2eeRoutes = require("./routes/e2eeRoutes");
const avatarRoutes = require("./routes/avatarRoute");
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
const allowedOrigins = new Set(
  clientUrl
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
);

for (const origin of [...allowedOrigins]) {
  try {
    const url = new URL(origin);
    if (url.hostname.startsWith("www.")) {
      allowedOrigins.add(`${url.protocol}//${url.hostname.slice(4)}`);
    } else if (
      !url.hostname.includes("localhost") &&
      !url.hostname.includes("127.0.0.1")
    ) {
      allowedOrigins.add(`${url.protocol}//www.${url.hostname}`);
    }
  } catch {}
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "400kb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/chronicle", chronicleRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/e2ee", e2eeRoutes);
app.use("/api/avatar", avatarRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Image must be 5MB or smaller"
        : err.message;

    return res.status(400).json({ message });
  }

  if (err.message === "Only image files are allowed") {
    return res.status(400).json({ message: err.message });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
