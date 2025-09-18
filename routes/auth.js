// Här skapar ni upp era routes för auth.
import express from "express";
import bcrypt from "bcrypt";
import { users } from "../data/users.js";
import jwt from "jsonwebtoken";

// import { hashPassword, comparePassword } from "../utils/bcrypt.js"; // dina framtida bcrypt-funktioner
// import { createToken } from "../utils/token.js"; // dina framtida token-funktioner

const router = express.Router();

// POST /api/auth/register  //  
router.post("/register", async (req, res) => {
    try {
        const { username, password, role } = req.body;

        // Validering
        if (!username || !password || !role) {
            return res.status(400).json({ error: "Alla fält måste fyllas i" });
        }

        // Kolla om användaren redan finns
        const existingUser = users.find(u => u.username === username);
        if (existingUser) {
            return res.status(400).json({ error: "Användaren finns redan" });
        }

        // Hasha lösenordet
        const hashedPassword = await bcrypt.hash(password, 10);

        // Spara användaren
        const newUser = { username, password: hashedPassword, role };
        users.push(newUser);

        res.status(201).json({ message: "Användare registrerad!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Något gick fel vid registrering" });
    }
});

const SECRET_KEY = "superhemligt123";

// POST /api/auth/login // // POST login user
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validera att fälten finns
        if (!username || !password) {
            return res.status(400).json({ error: "Username och password krävs" });
        }

        // Hitta användaren
        const user = users.find(u => u.username === username);
        if (!user) {
            return res.status(400).json({ error: "Fel användarnamn eller lösenord" });
        }

        // Kolla lösenord (bcrypt)
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ error: "Fel användarnamn eller lösenord" });
        }

        // Skapa JWT-token
        const token = jwt.sign(
            { username: user.username, role: user.role },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.status(200).json({ message: "Inloggning lyckad!", authToken: token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Något gick fel vid inloggning" });
    }
});

export default router;