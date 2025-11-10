const express = require('express');
const User = require('../model/User')
//const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { responseObjectV1 } = require('../utils/responseObj');
const fetchUser = require('../middleware/fetchUser');

const router = express.Router();
const JWT_SECRETE = 'g$g124';

router.post('/create', async (req, res) => {

    try {
        console.log(req.body);
        const { name, email, password } = req.body;
        let user = await User.findOne({ email: email });
        if (user) {
            return res.status(400).json({ error: `User already exist with email ${email}` });
        }
        const salt = await bcrypt.genSalt(10);
        const secPass = await bcrypt.hash(password, salt);
        const data = { name: name, email: email, password: secPass };
        console.log("user data ", data)
        user = User(data);
        const savedUser = await user.save();
        const authToken = jwt.sign({ email }, JWT_SECRETE);
        //res.status(201).json(savedUser);
        //res.status(201).json({authToken});
        res.send(
            responseObjectV1({
                type: 'ok',
                message: "User Created",
                data: { authToken },
            })
        );
    } catch (error) {
        console.error('Error saving user:', error);
        res.status(500).json({ message: 'Error saving user', error: error.message });
    }


})

router.post('/login', async (req, res) => {

    try {
        //console.log(req.body);
        const { email, password } = req.body;
        let user = await User.findOne({ email });
        if (!user) {
            console.log("user not present " || user);
            return res.send(responseObjectV1({
                type: 'error',
                message: "Invalid email id",
                data: { email },
                errors:["Invalid email id"]
            })
            )
        }

        const authToken = jwt.sign({ name: user.name, email: user.email }, JWT_SECRETE);
        //res.status(201).json(savedUser);
        //res.status(201).json({authToken});
        res.send(
            responseObjectV1({
                message: "User Login Success",
                data: { authToken },
            })
        );
    } catch (error) {
        console.error('Error login user:', error);
        res.status(500).json({ message: 'Error login user', error: error.message });
    }


})

router.post('/getUser',fetchUser, async (req, res) => {

    try {
        const email=req.user.email;
        const user= await User.findOne({email}).select("-password");
        res.send(
            responseObjectV1({
                type: 'ok',
                message: "User Details",
                data: user,
            })
        );
    } catch (error) {
        console.error('Error login user:', error);
        res.status(500).json({ message: 'Error get user', error: error.message });
    }


})

module.exports = router;