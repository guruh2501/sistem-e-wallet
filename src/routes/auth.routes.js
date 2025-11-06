const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

/**
 * @swagger
 * /register:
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
 *       400:
 *         description: Data tidak valid atau pengguna sudah ada
 *       500:
 *         description: Server error
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /login:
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
 *       401:
 *         description: Kredensial tidak valid
 *       500:
 *         description: Server error
 */
router.post('/login', authController.login);



module.exports = router;