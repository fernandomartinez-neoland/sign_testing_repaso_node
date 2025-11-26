import { loginService } from "../services/sign.services.js";

export async function loginController(email, password) {
    const user = await loginService(email, password);
    return user;
}