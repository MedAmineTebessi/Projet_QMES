require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const mongoSanitize = require("express-mongo-sanitize");
const cookieParser = require("cookie-parser");
const { connectDB } = require("./config/index");

const agentQualiteRoutes = require("./server/routes/agentQualiteRoutes");
const defautRoutes = require("./server/routes/defautRoutes");
const chefEquipeRoutes = require("./server/routes/chefEquipeRoutes");
const chefDeLigneRoutes = require("./server/routes/chefDeLigneRoutes");
const operateurRoutes = require("./server/routes/OperateurRoutes");

const PORT = process.env.PORT || 3337;
const apiBasePath = process.env.API_BASE_PATH || "/api";

// ===============================
// 🗂️ Connect to MongoDB
// ===============================
connectDB();

// ===============================
// 🛡️ Middlewares
// ===============================

// Sanitize MongoDB requests
app.use(mongoSanitize());

// Parse JSON requests
app.use(express.json());

// Parse cookies
app.use(cookieParser());

// Enable CORS
app.use(
  cors({
    origin: "http://localhost:3000", // adjust for production
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// Serve static files from /public
app.use(
  "/public",
  express.static("public", {
    setHeaders: (res, path) => {
      res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
    },
  })
);

// ===============================
// 🔗 Routes
// ===============================

// Test base route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Mount AgentQualite routes
app.use(apiBasePath, agentQualiteRoutes);
app.use(apiBasePath, defautRoutes);
app.use(apiBasePath, chefEquipeRoutes);
app.use(apiBasePath, chefDeLigneRoutes);
app.use(apiBasePath, operateurRoutes);

// Catch-all for undefined routes
app.all("*", (req, res) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.originalUrl}` });
});

// ===============================
// 🚀 Start the server
// ===============================
app.listen(PORT, () => {
  console.log(
    `✅ Application running at http://localhost:${PORT}${apiBasePath}`
  );
});
