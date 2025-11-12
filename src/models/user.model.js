import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    first_name: String,
    last_name: String,
    email: {type: String, required: true},
    password: String,
    role: { type: String, enum: ['admin', 'user'] }
})

const User = mongoose.model("User", UserSchema);

export default User;