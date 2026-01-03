# API de Cotizaciones BROU

API REST en Node.js y Express que obtiene las cotizaciones de monedas del Banco de la República Oriental del Uruguay (BROU) mediante web scraping. Se utilizó como inspiración el siguiente repositorio: https://github.com/AFornio/UruguayAPI

## Características

- Endpoint `/api/cotizaciones` que retorna las cotizaciones en formato JSON
- Filtrado por moneda mediante query parameter (ej: `?moneda=USD`)
- Scraping automático de la página web del BROU
- Normalización de nombres de monedas (transliteración y formato)
- Listo para desplegar en cualquier plataforma que soporte Node.js

## Monedas Aceptadas

Las siguientes monedas pueden ser consultadas usando el parámetro `moneda` en el query string:

- **USD** - Dólar Estadounidense
- **ARS** - Peso Argentino
- **EUR** - Euro
- **GBP** - Libra Esterlina
- **BRL** - Real Brasileño
- **CLP** - Peso Chileno
- **MXN** - Peso Mexicano
- **PYG** - Guaraní

## Instalación

```bash
npm install
```

## Uso Local

```bash
npm start
```

El servidor se iniciará en el puerto 3000 (o el puerto especificado en la variable de entorno `PORT`).

## Endpoints

### GET /api/cotizaciones

Obtiene las cotizaciones de todas las monedas disponibles.

**Query Parameters:**

- `moneda` (opcional): Código de moneda para filtrar. Ver la lista completa de monedas aceptadas más arriba.

**Ejemplos:**

1. Obtener todas las cotizaciones:

```
GET /api/cotizaciones
```

**Respuesta exitosa (200):**

```json
{
  "dolar_estadounidense": {
    "bid": "38.50",
    "ask": "39.20",
    "spread_bid": "0.10",
    "spread_ask": "0.10"
  },
  "euro": {
    "bid": "42.30",
    "ask": "43.00",
    "spread_bid": "0.15",
    "spread_ask": "0.15"
  }
}
```

2. Obtener cotización de una moneda específica:

```
GET /api/cotizaciones?moneda=USD
```

**Respuesta exitosa (200):**

```json
{
  "dolar_estadounidense": {
    "bid": "38.50",
    "ask": "39.20",
    "spread_bid": "0.10",
    "spread_ask": "0.10"
  }
}
```

**Respuesta de error (404) - Moneda no encontrada:**

```json
{
  "error": "Moneda no encontrada",
  "message": "No se encontró cotización para la moneda: XXX"
}
```

### GET /health

Endpoint de health check para verificar que la API está funcionando.

**Respuesta (200):**

```json
{
  "status": "ok",
  "message": "API funcionando correctamente"
}
```

## Despliegue

Esta API puede desplegarse en cualquier plataforma que soporte Node.js, como:

- **Railway**: Conecta tu repositorio y Railway detectará automáticamente el proyecto Node.js
- **Heroku**: Usa el buildpack de Node.js
- **Render**: Conecta tu repositorio y Render detectará automáticamente el proyecto
- **Vercel**: Configura como proyecto Node.js
- **DigitalOcean App Platform**: Conecta tu repositorio
- **Cualquier servidor VPS**: Usa PM2 o similar para mantener el proceso corriendo

**Nota**: Asegúrate de configurar la variable de entorno `PORT` si la plataforma no lo hace automáticamente. El servidor usará el puerto 3000 por defecto si no se especifica.

## Tecnologías

- **Express**: Framework web para Node.js
- **Axios**: Cliente HTTP para realizar peticiones
- **Cheerio**: Parser HTML
- **Unidecode**: Para transliteración de caracteres especiales
