import express from 'express';

import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

const PORT = 8080;

// Här behöver ni importera era 2 routes
// app.use(...);
app.get("/", (req, res) => {
    res.send("API is running!");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});