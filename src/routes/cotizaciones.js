const express = require('express');
const router = express.Router();
const { getCotizaciones } = require('../controllers/cotizacionesController');

/**
 * GET /api/cotizaciones
 * Obtiene las cotizaciones de monedas del BROU
 */
router.get('/', getCotizaciones);

module.exports = router;

