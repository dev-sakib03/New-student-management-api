const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token = req.header('Authorization');

    if (!token || !token.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
        // Remove 'Bearer ' string
        token = token.split(' ')[1];
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Store user ID in request
        next(); // Move to the next middleware/controller
    } catch (error) {
        res.status(401).json({ message: "Token is not valid" });
    }
};

module.exports = protect;