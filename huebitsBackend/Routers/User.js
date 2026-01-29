const UserModel = require('../Models/UserModel.js');
const express = require('express');
const UserRouter = express.Router();

const getAllUsers = async (req, res) => {   
    try {
        const users = await UserModel.find({}).select("-password");
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

UserRouter.get('/users', getAllUsers);
module.exports = { UserRouter };