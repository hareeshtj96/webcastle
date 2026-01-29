import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
    {
        email: { type: String, required: true, unique: true },
        name: { type: String },
        image: { type: String },
        phoneNumber: { type: String, default: null },
        refreshToken: { type: String, select: true },
    },
    { timestamps: true }
);

const User = models.User || mongoose.model("User", UserSchema);

export default User;