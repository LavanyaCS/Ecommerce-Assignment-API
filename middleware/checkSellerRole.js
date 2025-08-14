const { currentUser } = require("../controller/UserController");

const checkSellerRole = (req, res, next) => {
    if (!currentUser) {
        return res.status(401).json({ message: "Please log in first" });
    }

    if (currentUser.role !== "seller") {
        return res.status(403).json({ message: "Access denied: Only sellers can perform this action" });
    }

    next();
};

module.exports = checkSellerRole;
