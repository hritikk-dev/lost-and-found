import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {

    try {

        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Token not found. Please login first'
            });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store decoded payload in request
        req.user = decoded;

        // Move to next middleware or route
        next();

    } catch (error) {

        return res.status(401).json({
            error: 'Invalid or expired token'
        });

    }
};

export default authMiddleware;