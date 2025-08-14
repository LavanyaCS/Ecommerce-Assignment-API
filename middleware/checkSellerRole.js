const currentUser = require('../controller/UserController');
const checkSellerRole = (req,res,next) =>{
    if(currentUser && currentUser.role === 'seller'){
    next();
    }
    else{
       return res.status(403).json({ message: "Access denied. Only sellers can perform this action." });
    }
};
module.exports = checkSellerRole;