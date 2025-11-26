import dbConfig from "../config/db.config.js";

const SignSchema = new dbConfig.Schema({
    name: String,
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: String,
});

const SignModel = dbConfig.models.User || dbConfig.model("User", SignSchema, "User");

export default SignModel;

