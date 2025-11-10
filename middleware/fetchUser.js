const jwt = require('jsonwebtoken');
const { responseObjectV1 } = require('../utils/responseObj');
const User = require('../model/User')

const JWT_SECRETE = 'g$g124';

const fetchUser = async (req, res, next) => {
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
        let user ;
        if(userData){
            user = await User.findOne({email:userData.email}).select("_id email name");
        }else{
            return res.status(500).json({ message: 'Error fetch user', error: error.message });
        }
        req.user = user;
        next();
    } catch (error) {
        console.error('Error login user:', error);
        res.status(500).json({ message: 'Error fetch user', error: error.message });
    }
}

module.exports = fetchUser;