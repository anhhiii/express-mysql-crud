import bcrypt from 'bcryptjs';
import User from '../models/user';

const salt = bcrypt.genSaltSync(10);

// 1. Chức năng CREATE (Thêm mới)
let createNewUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            let hashPassword = await bcrypt.hashSync(data.password, salt);
            await User.create({
                email: data.email,
                password: hashPassword,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId
            });
            resolve('Tạo người dùng thành công!');
        } catch (e) { reject(e); }
    });
}

// 2. Chức năng READ (Lấy danh sách)
let getAllUser = async () => {
    return new Promise(async (resolve, reject) => {
        try {
            let users = await User.find().lean();
            resolve(users);
        } catch (e) { reject(e); }
    });
}

// 3. Chức năng UPDATE (Lấy data cũ & Cập nhật)
let getUserInfoById = async (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            let user = await User.findById(userId).lean();
            resolve(user || {});
        } catch (e) { reject(e); }
    });
}

let updateUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            await User.findByIdAndUpdate(data.id, {
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address
            });
            let allUsers = await User.find().lean();
            resolve(allUsers);
        } catch (e) { reject(e); }
    });
}

// 4. Chức năng DELETE (Xóa)
let deleteUserById = async (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            await User.findByIdAndDelete(userId);
            resolve();
        } catch (e) { reject(e); }
    });
}

module.exports = {
    createNewUser, getAllUser, getUserInfoById, updateUser, deleteUserById
};