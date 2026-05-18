const jwt = require("jsonwebtoken");

exports.isAuthenticated = (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Please login to access this resource"
            });
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.userId = decode.id;
        req.userRole = decode.role;
        next();
    } catch (error) {
        return res.status(401).clearCookie("token").json({
            success: false,
            message: error.message
        });
    }
};

exports.isAdmin = (req, res, next) => {
    if (req.userRole !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Admin access only"
        });
    }
    next();
};