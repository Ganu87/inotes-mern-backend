const jwt = require('jsonwebtoken');
const { responseObjectV1 } = require('../utils/responseObj');

const JWT_SECRETE = 'g$g124';

const fetchUser = (req, res, next) => {
    const stringToken = req.header('auth-token');
    if (!stringToken) {
        return res.send(responseObjectV1({
            type: 'unauthorized',
            message: "Invalid token.... ",
            data: '',
            errors: ''
        }))
    }

    try {
        const userData = jwt.verify(stringToken, JWT_SECRETE);
        req.user = userData;
        next();
    } catch (error) {
        console.error('Error login user:', error);
        res.status(500).json({ message: 'Error fetch user', error: error.message });
    }
}

module.exports = fetchUser;