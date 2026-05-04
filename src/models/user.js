import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
    firstName: String,
    lastName: String,
    address: String,
    phoneNumber: String,
    gender: Boolean, // true: Male, false: Female
    roleId: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;