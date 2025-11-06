const User = require('../models/user.model');
const Transaction = require('../models/transaction.model');

// Process Transaction
const processTransaction = async (userId, amount, type, details) => {
    const user = await User.findById(userId);
    if (user.balance < amount) {
        throw new Error('Saldo tidak mencukupi');
    }

    // Create transaction
    const transaction = new Transaction({
        userId,
        type,
        amount,
        details,
        status: 'PENDING'
    });

    // Update balance
    await User.findByIdAndUpdate(userId, {
        $inc: { balance: -amount }
    });

    // Update transaction status
    transaction.status = 'SUCCESS';
    await transaction.save();

    return transaction;
};

// Bayar Pulsa
exports.buyPulsa = async (req, res) => {
    try {
        const { phoneNumber, amount } = req.body;

        if (!phoneNumber || amount <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Data tidak valid'
            });
        }

        const transaction = await processTransaction(
            req.user._id,
            amount,
            'PULSA',
            { phoneNumber }
        );

        res.json({
            status: 'success',
            data: {
                transaction: {
                    id: transaction._id,
                    type: transaction.type,
                    amount: transaction.amount,
                    details: transaction.details,
                    status: transaction.status,
                    createdAt: transaction.createdAt
                }
            }
        });
    } catch (error) {
        res.status(error.message === 'Saldo tidak mencukupi' ? 400 : 500).json({
            status: 'error',
            message: error.message || 'Gagal memproses transaksi'
        });
    }
};

// Beli Voucher Game
exports.buyGameVoucher = async (req, res) => {
    try {
        const { gameId, voucherType, amount } = req.body;

        if (!gameId || !voucherType || amount <= 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Data tidak valid'
            });
        }

        const transaction = await processTransaction(
            req.user._id,
            amount,
            'GAME_VOUCHER',
            { gameId, voucherType }
        );

        res.json({
            status: 'success',
            data: {
                transaction: {
                    id: transaction._id,
                    type: transaction.type,
                    amount: transaction.amount,
                    details: transaction.details,
                    status: transaction.status,
                    createdAt: transaction.createdAt
                }
            }
        });
    } catch (error) {
        res.status(error.message === 'Saldo tidak mencukupi' ? 400 : 500).json({
            status: 'error',
            message: error.message || 'Gagal memproses transaksi'
        });
    }
};

// Get Transaction History
exports.getTransactionHistory = async (req, res) => {
    try {
        const transactions = await Transaction.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .limit(10);

        res.json({
            status: 'success',
            data: {
                transactions: transactions.map(t => ({
                    id: t._id,
                    type: t.type,
                    amount: t.amount,
                    details: t.details,
                    status: t.status,
                    createdAt: t.createdAt
                }))
            }
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Gagal mengambil riwayat transaksi'
        });
    }
};

// Alias: get balance (reuse wallet controller logic)
exports.getBalanceAlias = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        res.json({ status: 'success', data: { balance: user.balance } });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Gagal mengambil saldo' });
    }
};

// Alias: topUp (reuse wallet topUp logic)
exports.topUpAlias = async (req, res) => {
    try {
        const { amount } = req.body;
        if (amount <= 0) return res.status(400).json({ status: 'error', message: 'Jumlah top up harus > 0' });

        const transaction = new Transaction({ userId: req.user._id, type: 'TOPUP', amount, status: 'SUCCESS' });
        const user = await User.findByIdAndUpdate(req.user._id, { $inc: { balance: amount } }, { new: true });
        await transaction.save();

        res.json({ status: 'success', data: { balance: user.balance, transactionId: transaction._id } });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Gagal top up' });
    }
};

// Generic transaction endpoint
exports.createTransaction = async (req, res) => {
    try {
        const { type, amount, details } = req.body;
        if (!type || !amount || amount <= 0) return res.status(400).json({ status: 'error', message: 'Data transaksi tidak valid' });

        const transaction = await processTransaction(req.user._id, amount, type.toUpperCase(), details || {});

        res.json({ status: 'success', data: { transaction: { id: transaction._id, type: transaction.type, amount: transaction.amount, details: transaction.details, status: transaction.status } } });
    } catch (error) {
        res.status(error.message === 'Saldo tidak mencukupi' ? 400 : 500).json({ status: 'error', message: error.message || 'Gagal membuat transaksi' });
    }
};