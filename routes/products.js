// Här skapar ni upp era 2 routes för products.
import express from "express";
import { verifyToken, verifyAdmin } from "../middlewares/index.js";
import products from "../data/products.js";

const router = express.Router();

// GET all products - /api/products - alla inloggade användare
router.get("/", verifyToken, (req, res) => {
    res.status(200).json(products);
});

// POST // POST new product - /api/products - endast admin
router.post("/", verifyToken, verifyAdmin, (req, res) => {
    const { name, price } = req.body;
    if (!name || !price) {
        return res.status(400).json({ error: "Fälten name och price krävs" });
    }

    const newProduct = { id: products.length + 1, name, price };
    products.push(newProduct);

    res.status(201).json({ message: "Produkt skapad!", product: newProduct });
});

export default router;