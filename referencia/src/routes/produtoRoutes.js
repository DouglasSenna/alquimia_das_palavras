/**
 * @swagger
 * tags:
 *   name: Produtos
 *   description: Gerenciamento de produtos da loja
 */

/**
 * @swagger
 * /produtos:
 *   get:
 *     summary: Lista todos os produtos
 *     tags: [Produtos]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de produtos retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Cria um novo produto
 *     tags: [Produtos]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - preco
 *               - estoque
 *             properties:
 *               nome:
 *                 type: string
 *               preco:
 *                 type: number
 *                 format: float
 *               estoque:
 *                 type: integer
 *               categoria_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Produto criado.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /produtos/{id}:
 *   get:
 *     summary: Busca um produto por ID
 *     tags: [Produtos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto encontrado.
 *       404:
 *         description: Produto não encontrado.

 *   put:
 *     summary: Atualiza um produto
 *     tags: [Produtos]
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
 *               preco:
 *                 type: number
 *                 format: float
 *               estoque:
 *                 type: integer
 *               categoria_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Produto atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um produto
 *     tags: [Produtos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produto deletado.
 *       404:
 *         description: Produto não encontrado.
 */

import { Router } from "express";
import * as produtoController from "../controllers/produtoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, produtoController.getAllProdutos);
router.get("/:id", authMiddleware, produtoController.getProdutoById);
router.post("/", authMiddleware, produtoController.createProduto);
router.put("/:id", authMiddleware, produtoController.updateProduto);
router.delete("/:id", authMiddleware, produtoController.deleteProduto);

export default router;
