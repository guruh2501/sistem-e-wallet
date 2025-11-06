const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transaction.controller');
const auth = require('../middleware/auth.middleware');

/**
 * @swagger
 * /balance:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Cek saldo (alias)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan saldo
 */
router.get('/balance', auth, transactionController.getBalanceAlias);

/**
 * @swagger
 * /topup:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Top up saldo (alias)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount]
 *             properties:
 *               amount:
 *                 type: number
 *     responses:
 *       200:
 *         description: Top up berhasil
 */
router.post('/topup', auth, transactionController.topUpAlias);

/**
 * @swagger
 * /transaction:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Buat transaksi umum
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [type, amount]
 *             properties:
 *               type:
 *                 type: string
 *               amount:
 *                 type: number
 *               details:
 *                 type: object
 *     responses:
 *       200:
 *         description: Transaksi diproses
 */
router.post('/', auth, transactionController.createTransaction);

/**
 * @swagger
 * /transaction/history:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Riwayat transaksi
 *     description: Endpoint untuk melihat riwayat transaksi
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan riwayat transaksi
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.get('/history', auth, transactionController.getTransactionHistory);

/**
 * @swagger
 * /transaction/pulsa:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Beli pulsa
 *     description: Endpoint untuk pembelian pulsa
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - phoneNumber
 *               - amount
 *             properties:
 *               phoneNumber:
 *                 type: string
 *                 description: Nomor telepon tujuan
 *               amount:
 *                 type: number
 *                 description: Nominal pulsa
 *     responses:
 *       200:
 *         description: Transaksi berhasil
 *       400:
 *         description: Data tidak valid atau saldo tidak cukup
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/pulsa', auth, transactionController.buyPulsa);

/**
 * @swagger
 * /transaction/game-voucher:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Beli voucher game
 *     description: Endpoint untuk pembelian voucher game
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - gameId
 *               - voucherType
 *               - amount
 *             properties:
 *               gameId:
 *                 type: string
 *                 description: ID game
 *               voucherType:
 *                 type: string
 *                 description: Jenis voucher
 *               amount:
 *                 type: number
 *                 description: Harga voucher
 *     responses:
 *       200:
 *         description: Transaksi berhasil
 *       400:
 *         description: Data tidak valid atau saldo tidak cukup
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/game-voucher', auth, transactionController.buyGameVoucher);

module.exports = router;