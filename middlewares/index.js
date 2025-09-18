// Här skapar ni den/de middleware-funktioner som ni vill använda i er app.
import jwt from "jsonwebtoken";

const SECRET_KEY = "superhemligt123";

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ error: "Ingen token hittades" });
    }

    const token = authHeader.split(" ")[1]; // 'Bearer token'
    if (!token) {
        return res.status(401).json({ error: "Token saknas" });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // lägger decoded info i req.user
        next();
    } catch (err) {
        return res.status(403).json({ error: "Ogiltig token" });
    }
};

export const verifyAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: "Ingen användarinformation" });
    }

    if (req.user.role !== "admin") {
        return res.status(403).json({ error: "Endast admin får göra detta" });
    }

    next();
};