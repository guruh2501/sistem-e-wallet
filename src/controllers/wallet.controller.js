const User = require('../models/user.model');
const Transaction = require('../models/transaction.model');

// Get Balance
exports.getBalance = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({
            status: 'success',
            data: {
                balance: user.balance
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Gagal mengambil data saldo'
        });
    }
};

// Top Up Balance
exports.topUp = async (req, res) => {
    try {
        const { amount } = req.body;

        if (amount <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Jumlah top up harus lebih dari 0'
            });
        }

        // Create transaction record
        const transaction = new Transaction({
            userId: req.user._id,
            type: 'TOPUP',
            amount: amount,
            status: 'SUCCESS'
        });

        // Update user balance
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $inc: { balance: amount } },
            { new: true }
        );

        await transaction.save();

        res.json({
            status: 'success',
            data: {
                balance: user.balance,
                transaction: {
                    id: transaction._id,
                    amount: transaction.amount,
                    type: transaction.type,
                    status: transaction.status,
                    createdAt: transaction.createdAt
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Gagal melakukan top up'
        });
    }
};