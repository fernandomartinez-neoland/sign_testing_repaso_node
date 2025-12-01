import express from "express";
import { loginController } from "../controllers/sign.controller.js";
import cors from "cors";

const router = express.Router();





// RUTAS
router.get("/", (req, res) => {
    res.send("Hello World!");
});

router.post("/login", async (req, res) => {
    // req.body ya estará disponible aquí gracias al middleware express.json()
    console.log("esto es el body", req.body);
    const { email, password } = req.body;
    const response = await loginController(email, password);
    res.status(response.status).send(response.response);
});

router.post("/register", (req, res) => {
    // Aquí puedes usar req.body para procesar la información de registro
    res.send("Register");
});

export default router;