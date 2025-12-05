import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import corsConfig from "./config/corsConfig.js";
import router from "./routes/router.js";
import sequelize from "./config/db.js";

//importação do swagger
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swaggerConfig.js";

const app = express();

// Middlewares globais
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsConfig));

//swagger
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas
app.use("/api", router);

// Sincronizar models com o banco (ajuste conforme sua estratégia de migração)
sequelize
  .sync()
  .then(() => console.log("Banco de dados sincronizado."))
  .catch((err) => console.error("Erro ao sincronizar o banco de dados:", err));

export default app;
