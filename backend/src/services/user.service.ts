import { User } from "../models/User.model";

export function getUsers() {
    return User.find({
        phoneNumber: { $ne: null },
        refreshToken: { $ne: null }
    });
}