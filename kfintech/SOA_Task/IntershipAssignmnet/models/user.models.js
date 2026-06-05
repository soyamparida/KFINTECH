import mongoose from "mongoose";

const userSchema = new Mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required!"],
        lowercase: [true, "Username must be in lowercase"],
    },
    email: {
        type: String,
        required: [true, "Email is requitred!"],
        unique: [true, "Email must be unique"]
    },
        password: {
            type: String,
            required: true,
            length: 6,
        
    }
});

export default mongoose.model("User", userSchema);