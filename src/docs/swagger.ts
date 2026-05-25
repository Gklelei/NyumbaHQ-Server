import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Nyumbahq',
            version: '1.0.0',
            description: 'Backend API documentation',
        },
        servers: [
            {
                url: 'http://localhost:3030/api/v1',
            },
        ],
    },
    apis: ['./src/docs/schemas/*.ts', './src/routes/*.ts'],
});
