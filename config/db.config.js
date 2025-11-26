import db from "mongoose";
import dotenv from "dotenv";
dotenv.config();


db.connect(process.env.MONGO_URL).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log("esto es error de conexion", err);
});


export default db;

