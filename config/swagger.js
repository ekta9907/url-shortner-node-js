const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Product API',
      version: '1.0.0',
      description: 'API documentation'
    }
  },
  apis: ['./routes/api.routes.js'], // where your routes are
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;