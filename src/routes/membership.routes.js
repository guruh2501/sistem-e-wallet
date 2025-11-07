const express = require('express')
const router = express.Router()
const membershipController = require('../controllers/membership.controller')
const auth = require('../middleware/auth.middleware')

/**
 * @swagger
 * /api/membership/profile:
 *   get:
 *     tags:
 *       - Module Membership
 *     summary: Get profile
 *     description: Mendapatkan profil pengguna
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan profil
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
 *                     profile:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         username:
 *                           type: string
 *                         email:
 *                           type: string
 *                         balance:
 *                           type: number
 *                         imageUrl:
 *                           type: string
 *                         createdAt:
 *                           type: string
 *                           format: date-time
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.get('/profile', auth, membershipController.getProfile)

/**
 * @swagger
 * /api/membership/profile/update:
 *   put:
 *     tags:
 *       - Module Membership
 *     summary: Update profile
 *     description: Update username dan email pengguna
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Username baru
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Email baru
 *     responses:
 *       200:
 *         description: Update berhasil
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
 *                     profile:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         username:
 *                           type: string
 *                         email:
 *                           type: string
 *                         balance:
 *                           type: number
 *                         imageUrl:
 *                           type: string
 *                         createdAt:
 *                           type: string
 *                           format: date-time
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.put('/profile/update', auth, membershipController.updateProfile)

/**
 * @swagger
 * /api/membership/profile/image:
 *   put:
 *     tags:
 *       - Module Membership
 *     summary: Update profile image
 *     description: Update URL gambar profil pengguna
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - imageUrl
 *             properties:
 *               imageUrl:
 *                 type: string
 *                 description: URL gambar baru
 *     responses:
 *       200:
 *         description: Update image berhasil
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
 *                     profile:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         username:
 *                           type: string
 *                         email:
 *                           type: string
 *                         balance:
 *                           type: number
 *                         imageUrl:
 *                           type: string
 *                         createdAt:
 *                           type: string
 *                           format: date-time
 *       400:
 *         description: imageUrl diperlukan
 *       401:
 *         description: Tidak terautentikasi
 *       500:
 *         description: Server error
 */
router.put('/profile/image', auth, membershipController.updateProfileImage)


module.exports = router
