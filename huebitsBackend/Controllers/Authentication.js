const UserModel = require('../Models/UserModel.js');
const { generateToken } = require('../utils/cookies.js');

async function loginUser(req, res) {
    const { userEmail, password } = req.body;
    try {
        const user = await UserModel.findOne({ userEmail, password }).select('-password');
        if (user) {
            const token = generateToken(user);
            res.cookie('token', token, { httpOnly: true, maxAge: 3600000, sameSite: 'Lax', secure: false });
            res.status(200).json({ message: "Login Successful", user, token });
        } else {
            res.status(401).json({ message: "Invalid Credentials" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}

async function registerUser(req, res) {
    const { userEmail, password, systemConnect ,address} = req.body;
    try {
        const existingUser = await UserModel.findOne({
            userEmail
        });
        if (existingUser) {
            return res.status(400).json({ message: "User Already Exists" });
        }
        const newUser = new UserModel({ userEmail, password, systemConnect,address });
        await newUser.save();
        res.status(201).json({ message: "User Registered Successfully", newUser });
    } catch (err) {
        res.status(500).json({ message: "Server Error", error: err.message });
    }
}

module.exports = { loginUser, registerUser };