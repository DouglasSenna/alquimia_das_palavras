import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "DC Store API",
      version: "1.0.0",
      description: "Documentação oficial da API do e-commerce DC Store.",
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Servidor Local",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.js"], // Caminho onde estão suas rotas para ler os comentários
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
