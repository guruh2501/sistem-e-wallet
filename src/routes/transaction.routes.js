const express = require('express')
const router = express.Router()
const transactionController = require('../controllers/transaction.controller')
const auth = require('../middleware/auth.middleware')

/**
 * @swagger
 * /api/payment/balance:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Cek saldo
 *     description: Endpoint untuk mengecek saldo pengguna
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan saldo
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     balance:
 *                       type: number
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.get('/balance', auth, transactionController.getBalanceAlias)

/**
 * @swagger
 * /api/payment/topup:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Top up saldo
 *     description: Endpoint untuk menambah saldo pengguna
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
 *                 minimum: 1
 *     responses:
 *       200:
 *         description: Top up berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     balance:
 *                       type: number
 *                     transactionId:
 *                       type: string
 *       400:
 *         description: Jumlah top up harus > 0
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/topup', auth, transactionController.topUpAlias)

/**
 * @swagger
 * /api/payment/transaction:
 *   post:
 *     tags:
 *       - Transaction
 *     summary: Buat transaksi umum
 *     description: Endpoint untuk membuat transaksi umum
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - amount
 *             properties:
 *               type:
 *                 type: string
 *                 description: Tipe transaksi
 *               amount:
 *                 type: number
 *                 description: Jumlah transaksi
 *                 minimum: 1
 *               details:
 *                 type: object
 *                 description: Detail tambahan transaksi
 *     responses:
 *       200:
 *         description: Transaksi berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     transaction:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         type:
 *                           type: string
 *                         amount:
 *                           type: number
 *                         details:
 *                           type: object
 *                         status:
 *                           type: string
 *       400:
 *         description: Data transaksi tidak valid atau saldo tidak cukup
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/transaction', auth, transactionController.createTransaction)

/**
 * @swagger
 * /api/payment/transaction/pulsa:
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
 *                 minimum: 1
 *     responses:
 *       200:
 *         description: Transaksi berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     transaction:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         type:
 *                           type: string
 *                         amount:
 *                           type: number
 *                         details:
 *                           type: object
 *                         status:
 *                           type: string
 *                         createdAt:
 *                           type: string
 *                           format: date-time
 *       400:
 *         description: Data tidak valid atau saldo tidak cukup
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/transaction/pulsa', auth, transactionController.buyPulsa)

/**
 * @swagger
 * /api/payment/transaction/game-voucher:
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
 *                 minimum: 1
 *     responses:
 *       200:
 *         description: Transaksi berhasil
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     transaction:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         type:
 *                           type: string
 *                         amount:
 *                           type: number
 *                         details:
 *                           type: object
 *                         status:
 *                           type: string
 *                         createdAt:
 *                           type: string
 *                           format: date-time
 *       400:
 *         description: Data tidak valid atau saldo tidak cukup
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.post('/transaction/game-voucher', auth, transactionController.buyGameVoucher)

/**
 * @swagger
 * /api/payment/transaction/history:
 *   get:
 *     tags:
 *       - Transaction
 *     summary: Riwayat transaksi
 *     description: Endpoint untuk melihat riwayat transaksi pengguna
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan riwayat transaksi
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     transactions:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           type:
 *                             type: string
 *                           amount:
 *                             type: number
 *                           details:
 *                             type: object
 *                           status:
 *                             type: string
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.get('/transaction/history', auth, transactionController.getTransactionHistory)

module.exports = router
