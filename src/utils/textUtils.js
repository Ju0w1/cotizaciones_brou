const unidecode = require('unidecode');

/**
 * Normaliza el nombre de la moneda: translitera, convierte a minúsculas
 * y reemplaza espacios con guiones bajos
 * @param {string} currency - Nombre de la moneda
 * @returns {string} - Nombre normalizado
 */
function normalizeCurrency(currency) {
  return unidecode(currency)
    .toLowerCase()
    .replace(/\s+/g, '_');
}

/**
 * Limpia espacios en blanco de un string
 * @param {string} text - Texto a limpiar
 * @returns {string} - Texto sin espacios
 */
function cleanWhitespace(text) {
  return text.replace(/\s+/g, '');
}

/**
 * Mapea códigos de moneda ISO a posibles nombres normalizados
 * @param {string} currencyCode - Código de moneda (USD, ARS, EUR, etc.)
 * @returns {Array<string>} - Array de posibles nombres normalizados
 */
function getCurrencyVariants(currencyCode) {
  const currencyMap = {
    'USD': ['dolar_estadounidense', 'dolar', 'usd', 'dollar'],
    'ARS': ['peso_argentino', 'ars', 'peso'],
    'EUR': ['euro', 'eur'],
    'GBP': ['libra_esterlina', 'libra', 'gbp', 'pound'],
    'BRL': ['real_brasileno', 'real', 'brl'],
    'CLP': ['peso_chileno', 'clp'],
    'MXN': ['peso_mexicano', 'mxn'],
    'PYG': ['guarani', 'pyg']
  };
  
  const code = currencyCode.toUpperCase();
  return currencyMap[code] || [currencyCode.toLowerCase()];
}

/**
 * Busca una moneda en el objeto de rates usando el código de moneda
 * @param {Object} rates - Objeto con todas las cotizaciones
 * @param {string} currencyCode - Código de moneda a buscar
 * @returns {Object|null} - Objeto con la cotización o null si no se encuentra
 */
function findCurrencyByCode(rates, currencyCode) {
  const code = currencyCode.toUpperCase();
  
  // Caso especial para USD: retornar tanto dolar como dolar_brou
  if (code === 'USD') {
    const result = {};
    let found = false;
    
    // Buscar variantes de "dolar" (sin "brou")
    const dolarKeys = Object.keys(rates).filter(key => 
      (key.includes('dolar') || key.includes('dollar')) && 
      !key.includes('brou')
    );
    
    // Buscar variantes de "dolar_brou"
    const dolarBrouKeys = Object.keys(rates).filter(key => 
      (key.includes('dolar') || key.includes('dollar')) && 
      key.includes('brou')
    );
    
    // Agregar todas las variantes encontradas
    [...dolarKeys, ...dolarBrouKeys].forEach(key => {
      result[key] = rates[key];
      found = true;
    });
    
    return found ? result : null;
  }
  
  // Para otras monedas, usar la lógica original
  const variants = getCurrencyVariants(currencyCode);
  
  for (const variant of variants) {
    if (rates[variant]) {
      return { [variant]: rates[variant] };
    }
  }
  
  // Buscar por coincidencia parcial (por si el nombre normalizado varía)
  const codeLower = currencyCode.toLowerCase();
  for (const key in rates) {
    if (key.includes(codeLower) || codeLower.includes(key)) {
      return { [key]: rates[key] };
    }
  }
  
  return null;
}

module.exports = {
  normalizeCurrency,
  cleanWhitespace,
  getCurrencyVariants,
  findCurrencyByCode
};

