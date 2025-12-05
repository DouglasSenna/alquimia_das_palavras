/**
 * @swagger
 * tags:
 *   name: Categorias
 *   description: Gerenciamento de categorias de produtos
 */

/**
 * @swagger
 * /categorias:
 *   get:
 *     summary: Lista todas as categorias
 *     tags: [Categorias]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de categorias retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Cria uma nova categoria
 *     tags: [Categorias]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *             properties:
 *               nome:
 *                 type: string
 *     responses:
 *       201:
 *         description: Categoria criada.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /categorias/{id}:
 *   get:
 *     summary: Busca uma categoria por ID
 *     tags: [Categorias]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Categoria encontrada.
 *       404:
 *         description: Categoria não encontrada.

 *   put:
 *     summary: Atualiza uma categoria
 *     tags: [Categorias]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *     responses:
 *       200:
 *         description: Categoria atualizada.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta uma categoria
 *     tags: [Categorias]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Categoria deletada.
 *       404:
 *         description: Categoria não encontrada.
 */

import { Router } from "express";
import * as categoriaController from "../controllers/categoriaController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, categoriaController.getAllCategorias);
router.get("/:id", authMiddleware, categoriaController.getCategoriaById);
router.post("/", authMiddleware, categoriaController.createCategoria);
router.put("/:id", authMiddleware, categoriaController.updateCategoria);
router.delete("/:id", authMiddleware, categoriaController.deleteCategoria);

export default router;
