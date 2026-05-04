import CRUDService from '../services/CRUDService';

let getHomePage = (req, res) => { return res.render('homepage.ejs'); }

let getCRUD = (req, res) => { return res.render('crud.ejs'); }

let postCRUD = async (req, res) => {
    await CRUDService.createNewUser(req.body);
    return res.redirect('/get-crud'); // Tạo xong chuyển về trang danh sách
}

let getFindAllCrud = async (req, res) => {
    let data = await CRUDService.getAllUser();
    return res.render('users/findAllUser.ejs', { datalist: data });
}

let getEditCRUD = async (req, res) => {
    let userId = req.query.id;
    if (userId) {
        let userData = await CRUDService.getUserInfoById(userId);
        return res.render('users/editUser.ejs', { data: userData });
    }
    return res.send('Không tìm thấy ID người dùng!');
}

let putCRUD = async (req, res) => {
    let data = await CRUDService.updateUser(req.body);
    return res.render('users/findAllUser.ejs', { datalist: data });
}

let deleteCRUD = async (req, res) => {
    let id = req.query.id;
    if (id) {
        await CRUDService.deleteUserById(id);
        return res.redirect('/get-crud');
    }
    return res.send('Người dùng không tồn tại!');
}

module.exports = {
    getHomePage, getCRUD, postCRUD, getFindAllCrud, getEditCRUD, putCRUD, deleteCRUD
};