import express from "express";
import { loginController } from "../controllers/sign.controller.js";
const router = express.Router();

router.get("/", (req, res) => {
    res.send("Hello World!");
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const response = await loginController(email, password);
    res.status(response.status).send(response.response);
});

router.post("/register", (req, res) => {
    res.send("Register");
});



export default router;
