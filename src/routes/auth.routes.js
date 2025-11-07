const express = require('express')
const router = express.Router()
const authController = require('../controllers/auth.controller')

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Module Membership
 *     summary: Register pengguna baru
 *     description: Endpoint untuk mendaftarkan pengguna baru
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Username pengguna
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email pengguna
 *               password:
 *                 type: string
 *                 format: password
 *                 description: Password pengguna
 *     responses:
 *       201:
 *         description: Registrasi berhasil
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
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         username:
 *                           type: string
 *                         email:
 *                           type: string
 *                         balance:
 *                           type: number
 *                     token:
 *                       type: string
 *       400:
 *         description: Data tidak valid atau pengguna sudah ada
 *       500:
 *         description: Server error
 */
router.post('/register', authController.register)

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Module Membership
 *     summary: Login pengguna
 *     description: Endpoint untuk login pengguna
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Username pengguna
 *               password:
 *                 type: string
 *                 format: password
 *                 description: Password pengguna
 *     responses:
 *       200:
 *         description: Login berhasil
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
 *                     user:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         username:
 *                           type: string
 *                         email:
 *                           type: string
 *                         balance:
 *                           type: number
 *                     token:
 *                       type: string
 *       401:
 *         description: Kredensial tidak valid
 *       500:
 *         description: Server error
 */
router.post('/login', authController.login)



module.exports = router
