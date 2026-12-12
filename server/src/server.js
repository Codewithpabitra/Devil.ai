require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const mediaRoutes = require("./routes/media.routes");
const analysisRoutes = require("./routes/analysis.routes");
const cryptoRoutes = require("./routes/crypto.routes");
const vaultRoutes = require("./routes/vault.routes");

const app = express();

connectDB();

app.use(cors({ exposedHeaders: ["X-Original-Name", "X-Original-Mime", "X-File-Sha256", "X-Detected-Ext"] }));
app.use(express.json());

// test API
app.get("/", (req, res) => {
  res.send("Devil.ai API is running");
});


// actual APIs 
app.use("/api/auth", authRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/crypto", cryptoRoutes);
app.use("/api/vault", vaultRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
