const express = require('express');
const router = express.Router();
const walletController = require('../controllers/wallet.controller');
const auth = require('../middleware/auth.middleware');

/**
 * @swagger
 * /api/wallet/balance:
 *   get:
 *     tags:
 *       - Wallet
 *     summary: Cek saldo
 *     description: Endpoint untuk mengecek saldo pengguna
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan saldo
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.get('/balance', auth, walletController.getBalance);

/**
 * @swagger
 * /api/wallet/topup:
 *   post:
 *     tags:
 *       - Wallet
 *     summary: Top up saldo
 *     description: Endpoint untuk menambah saldo
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *                 description: Jumlah top up
 *     responses:
 *       200:
 *         description: Top up berhasil
 *       400:
 *         description: Jumlah tidak valid
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/topup', auth, walletController.topUp);

module.exports = router;