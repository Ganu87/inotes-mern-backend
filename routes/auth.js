const express = require('express');
const User = require('../model/User')
const router = express.Router();

router.post('/', async (req, res) => {

    try {
        console.log(req.body);
        const user = User(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        console.error('Error saving user:', error);
        res.status(500).json({ message: 'Error saving user', error: error.message });
    }


})

module.exports = router;