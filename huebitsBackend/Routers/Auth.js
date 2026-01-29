const express = require('express');
const AuthRouter = express.Router();
const { loginUser, registerUser } = require('../Controllers/Authentication.js');

AuthRouter.post('/login', loginUser);
AuthRouter.post('/register', registerUser);

module.exports = {AuthRouter};