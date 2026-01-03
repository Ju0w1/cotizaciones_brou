const axios = require('axios');
const cheerio = require('cheerio');
const { normalizeCurrency, cleanWhitespace } = require('../utils/textUtils');

const BROU_URL = "https://www.brou.com.uy/c/portal/render_portlet?p_l_id=20593&p_p_id=cotizacionfull_WAR_broutmfportlet_INSTANCE_otHfewh1klyS";

/**
 * Obtiene y parsea las cotizaciones del BROU
 * @returns {Promise<Object>} - Objeto con las cotizaciones por moneda
 */
async function getBrouRates() {
  try {
    // Realizar petición GET a la URL de BROU
    const response = await axios.get(BROU_URL);
    
    // Parsear HTML con Cheerio
    const $ = cheerio.load(response.data);
    
    // Seleccionar la tabla
    const table = $('table').first();
    const rates = {};
    
    // Iterar sobre las filas desde la segunda (índice 1) en adelante
    const rows = table.find('tr');
    
    for (let i = 1; i < rows.length; i++) {
      const row = $(rows[i]);
      const columns = row.find('td');
      
      // Extraer datos de cada columna
      const currency = columns.eq(0).find('p.moneda').text().trim();
      const bid = cleanWhitespace(columns.eq(2).find('p.valor').text());
      const ask = cleanWhitespace(columns.eq(4).find('p.valor').text());
      const spreadBid = cleanWhitespace(columns.eq(6).find('p.valor').text());
      const spreadAsk = cleanWhitespace(columns.eq(8).find('p.valor').text());
      
      // Normalizar el nombre de la moneda
      const normalizedCurrency = normalizeCurrency(currency);
      
      // Solo agregar si tenemos al menos la moneda
      if (normalizedCurrency) {
        rates[normalizedCurrency] = {
          bid,
          ask,
          spread_bid: spreadBid,
          spread_ask: spreadAsk
        };
      }
    }
    
    return rates;
  } catch (error) {
    throw new Error(`Error al obtener cotizaciones del BROU: ${error.message}`);
  }
}

module.exports = {
  getBrouRates
};

