const express = require('express');
const router = express.Router();
const membershipController = require('../controllers/membership.controller');
const auth = require('../middleware/auth.middleware');

/**
 * @swagger
 * /profile:
 *   get:
 *     tags:
 *       - Module Membership
 *     summary: Get profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Berhasil mendapatkan profil
 */
router.get('/profile', auth, membershipController.getProfile);

/**
 * @swagger
 * /profile/update:
 *   put:
 *     tags:
 *       - Module Membership
 *     summary: Update profile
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
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Update berhasil
 */
router.put('/profile/update', auth, membershipController.updateProfile);

/**
 * @swagger
 * /profile/image:
 *   put:
 *     tags:
 *       - Module Membership
 *     summary: Update profile image
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [imageUrl]
 *             properties:
 *               imageUrl:
 *                 type: string
 *                 description: URL gambar
 *     responses:
 *       200:
 *         description: Update image berhasil
 */
router.put('/profile/image', auth, membershipController.updateProfileImage);


module.exports = router;