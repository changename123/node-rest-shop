const jwt = require('jsonwebtoken');

const checkAuth = (req, res, next) => {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
        return res.status(401).json({
            message: 'Auth failed'
        });
    }

    const [scheme, token, ...extraParts] = authorizationHeader.split(' ');

    if (scheme !== 'Bearer' || !token || extraParts.length > 0) {
        return res.status(401).json({
            message: 'Auth failed'
        });
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_KEY);
        req.userData = decodedToken;
        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Auth failed'
        });
    }
};

module.exports = checkAuth;