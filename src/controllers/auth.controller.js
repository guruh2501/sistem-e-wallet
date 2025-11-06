const User = require('../models/user.model')
const jwt = require('jsonwebtoken')

// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '24h' })
};

// Register User
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body

        // Check if user already exists
        const userExists = await User.findOne({ $or: [{ email }, { username }] })
        if (userExists) {
            return res.status(400).json({
                status: 'error',
                message: 'Email atau username sudah terdaftar'
            })
        }

        // Create new user
        const user = new User({
            username,
            email,
            password
        })

        await user.save()

        // Generate token
        const token = generateToken(user._id)

        res.status(201).json({
            status: 'success',
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    balance: user.balance
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan saat registrasi'
        })
    }
}

// Login User
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({
                status: 'error',
                message: 'Username atau password salah'
            })
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                status: 'error',
                message: 'Username atau password salah'
            })
        }

        // Generate token
        const token = generateToken(user._id);

        res.json({
            status: 'success',
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    balance: user.balance
                },
                token
            }
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Terjadi kesalahan saat login'
        })
    }
}

