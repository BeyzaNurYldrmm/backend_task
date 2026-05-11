const jwt = require('jsonwebtoken');

const response = require('../lib/response');
const AppError = require('../lib/Error');
const enumm = require('../config/enum');
const config = require('../config/index');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        console.log("Received Authorization header:", authHeader);
        console.log("JWT_SECRET from config:", config.JWT_SECRET );

        if (!authHeader) {
            throw new AppError(enumm.HTTP_CODES.UNAUTHORIZED,'Unauthorized','Authorization header not found');
        }
        const parts = authHeader.split(' ');
        console.log("Authorization header parts:", parts);
        if (parts.length !== 2) {
            throw new AppError(enumm.HTTP_CODES.UNAUTHORIZED, 'Unauthorized', 'Invalid authorization format. Use: Bearer <token>');
        }
        const [scheme, token] = parts;

        console.log("Received scheme:", scheme);
        console.log("Received token:", token);

        if (scheme !== 'Bearer') {
            throw new AppError( enumm.HTTP_CODES.UNAUTHORIZED,'Unauthorized','Authorization scheme must be Bearer' );
        }

        if (!token) {
            throw new AppError( enumm.HTTP_CODES.UNAUTHORIZED,'Unauthorized', 'Token missing' );
        }

        console.log("Received token:", token);
        console.log("JWT_SECRET exists:", !!config.JWT_SECRET);

        if (!config.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined");
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (err) {
        console.log("AUTH ERROR:", err.message);
        res.status(401).json(
            response.error({code: 401, message: 'Unauthorized', description: err.message})
        );
    }
};