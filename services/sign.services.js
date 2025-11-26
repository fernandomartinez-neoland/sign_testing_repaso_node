import SignModel from "../models/sign.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function loginService(email, password) {

    const user = await SignModel.findOne({ email });
    console.log(user);
    if (!user) {
        return {
            status: 400,
            response: { message: "Wrong user or password" }
        }
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return {
            status: 400,
            response: { message: "Wrong user or password" }
        }
    }
    const token = jwt.sign({ name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return {
        status: 200,
        response: {
            message: "User logged in successfully",
            token
        }
    };
}