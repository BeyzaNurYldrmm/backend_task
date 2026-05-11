const swaggerJSDoc = require('swagger-jsdoc');
const path = require('path');

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {title: 'Task API', version: '1.0.0',description: 'JWT Auth + Task CRUD API'},
    servers: [{url: 'http://localhost:3000' }],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        }
    },
    security: [
        {
            bearerAuth: []
        }
    ]
};

const options = {
    definition: swaggerDefinition,
    apis: [path.join(__dirname, '../routes/*.js')]
};
const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;