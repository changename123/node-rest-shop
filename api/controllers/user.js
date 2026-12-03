const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const user_signup = async (req, res) => {
    try {
        const existingUser = await User.findOne({
            email: req.body.email
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Mail exists'
            });
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const user = new User({
            _id: new mongoose.Types.ObjectId(),
            email: req.body.email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: 'User created'
        });
    } catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Mail exists'
            });
        }

        res.status(500).json({
            error: error.message
        });
    }
};

const user_login = async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {
            return res.status(401).json({
                message: 'Auth failed'
            });
        }

        const passwordMatches = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                message: 'Auth failed'
            });
        }

        if (!process.env.JWT_KEY) {
            return res.status(500).json({
                message: 'JWT_KEY is not configured'
            });
        }

        const token = jwt.sign(
            {
                email: user.email,
                userId: user._id
            },
            process.env.JWT_KEY,
            {
                expiresIn: '1h'
            }
        );

        res.status(200).json({
            message: 'Auth successful',
            token: token
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

const user_delete = async (req, res) => {
    try {
        const result = await User.deleteOne({
            _id: req.params.userID
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted',
            details: result
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    user_signup,
    user_login,
    user_delete
};