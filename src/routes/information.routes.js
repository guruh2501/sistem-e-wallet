const express = require('express')
const router = express.Router()
const infoController = require('../controllers/information.controller')

/**
 * @swagger
 * /api/information/banner:
 *   get:
 *     tags:
 *       - Module Information
 *     summary: Get banners
 *     description: Mendapatkan daftar banner promosi
 *     responses:
 *       200:
 *         description: Daftar banner berhasil didapatkan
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
 *                     banners:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: integer
 *                           title:
 *                             type: string
 *                           image:
 *                             type: string
 *       500:
 *         description: Server error
 */
router.get('/banner', infoController.getBanners)

/**
 * @swagger
 * /api/information/services:
 *   get:
 *     tags:
 *       - Module Information
 *     summary: Get services
 *     description: Mendapatkan daftar layanan yang tersedia
 *     responses:
 *       200:
 *         description: Daftar layanan berhasil didapatkan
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
 *                     services:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           name:
 *                             type: string
 *       500:
 *         description: Server error
 */
router.get('/services', infoController.getServices)

module.exports = router
