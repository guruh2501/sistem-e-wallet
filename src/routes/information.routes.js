const express = require('express');
const router = express.Router();
const infoController = require('../controllers/information.controller');

/**
 * @swagger
 * /banner:
 *   get:
 *     tags:
 *       - Module Information
 *     summary: Get banners
 *     responses:
 *       200:
 *         description: Daftar banner
 */
router.get('/banner', infoController.getBanners);

/**
 * @swagger
 * /services:
 *   get:
 *     tags:
 *       - Module Information
 *     summary: Get services
 *     responses:
 *       200:
 *         description: Daftar layanan
 */
router.get('/services', infoController.getServices);

module.exports = router;