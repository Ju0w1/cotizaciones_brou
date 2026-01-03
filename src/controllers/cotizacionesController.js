const { getBrouRates } = require('../services/brouScraper');
const { findCurrencyByCode } = require('../utils/textUtils');

/**
 * Controlador para obtener las cotizaciones del BROU
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 */
async function getCotizaciones(req, res) {
  try {
    const rates = await getBrouRates();
    const { moneda } = req.query;
    
    // Si se especifica una moneda, filtrar la respuesta
    if (moneda) {
      const currencyData = findCurrencyByCode(rates, moneda);
      
      if (!currencyData) {
        return res.status(404).json({
          error: 'Moneda no encontrada',
          message: `No se encontró cotización para la moneda: ${moneda}`
        });
      }
      
      return res.json(currencyData);
    }
    
    // Si no se especifica moneda, retornar todas
    res.json(rates);
  } catch (error) {
    console.error('Error en getCotizaciones:', error);
    res.status(500).json({
      error: 'Error al obtener las cotizaciones',
      message: error.message
    });
  }
}

module.exports = {
  getCotizaciones
};

