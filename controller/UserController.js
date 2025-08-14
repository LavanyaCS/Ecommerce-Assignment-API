const userModel = require("../model/UserModel");
// const checkSellerRole = require("../middleware/checkSellerRole");
let currentUser = null;
//Register User
const registerUser = (req, res) => {
    const { firstname, lastname, email, password, role } = req.body;
    if (!firstname || !lastname || !email || !password || !role) {
        return res.status(400).json({ message: "All field was required to fill" });
    }
    const existingUser = userModel.find(user => user.email === email);
    if (existingUser) {
        return res.status(409).json({ message: "Email already registered" });
    }

    const newUser = {
        id: userModel.length ? userModel[userModel.length - 1].id + 1 : 1,
        firstname,
        lastname,
        email, password,
        role
    }
    userModel.push(newUser);
    res.status(200).json({ message: "User Created Successfully", NewUser: newUser })
}
//Login User
const loginUser = (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Both Field required' });
    }
    const loggedUser = userModel.find(data => data.email === email && data.password === password);
    if (loggedUser) {
        currentUser = loggedUser; // store logged in user
        return res.status(200).json({
            message: "Logged in Successfully",
            loggedUser: {
                id: loggedUser.id,
                email: loggedUser.email,
                password: loggedUser.password,
                role: loggedUser.role
            }
        });
    }
    else {
        return res.status(401).json({ message: "User is not found" })
    }

}
//Users - All 
const allUsers = (req, res) => {
    res.status(200).json({
        userModel
    })
}
module.exports = {
    registerUser,
    loginUser,
    allUsers,
    currentUser
}