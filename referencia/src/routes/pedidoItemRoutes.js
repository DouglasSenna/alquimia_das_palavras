/**
 * @swagger
 * tags:
 *   name: Pedido Itens
 *   description: Gerenciamento dos itens dos pedidos
 */

/**
 * @swagger
 * /pedido-itens:
 *   get:
 *     summary: Lista todos os itens de pedidos
 *     tags: [Pedido Itens]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de itens de pedidos retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Adiciona um item a um pedido
 *     tags: [Pedido Itens]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pedido_id
 *               - produto_id
 *               - quantidade
 *               - preco_unitario
 *             properties:
 *               pedido_id:
 *                 type: integer
 *               produto_id:
 *                 type: integer
 *               quantidade:
 *                 type: integer
 *               preco_unitario:
 *                 type: number
 *                 format: float
 *     responses:
 *       201:
 *         description: Item adicionado ao pedido.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /pedido-itens/{id}:
 *   get:
 *     summary: Busca um item de pedido por ID
 *     tags: [Pedido Itens]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Item de pedido encontrado.
 *       404:
 *         description: Item de pedido não encontrado.

 *   put:
 *     summary: Atualiza um item de pedido
 *     tags: [Pedido Itens]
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
 *               pedido_id:
 *                 type: integer
 *               produto_id:
 *                 type: integer
 *               quantidade:
 *                 type: integer
 *               preco_unitario:
 *                 type: number
 *                 format: float
 *     responses:
 *       200:
 *         description: Item de pedido atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um item de pedido
 *     tags: [Pedido Itens]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Item de pedido deletado.
 *       404:
 *         description: Item de pedido não encontrado.
 */

import { Router } from "express";
import * as pedidoItemController from "../controllers/pedidoItemController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, pedidoItemController.getAllPedidoItens);
router.get("/:id", authMiddleware, pedidoItemController.getPedidoItemById);
router.post("/", authMiddleware, pedidoItemController.createPedidoItem);
router.put("/:id", authMiddleware, pedidoItemController.updatePedidoItem);
router.delete("/:id", authMiddleware, pedidoItemController.deletePedidoItem);

export default router;
