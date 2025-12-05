/**
 * @swagger
 * tags:
 *   name: Pedidos
 *   description: Gerenciamento de pedidos de clientes
 */

/**
 * @swagger
 * /pedidos:
 *   get:
 *     summary: Lista todos os pedidos
 *     tags: [Pedidos]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de pedidos retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Cria um novo pedido
 *     tags: [Pedidos]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cliente_id
 *             properties:
 *               cliente_id:
 *                 type: integer
 *               status:
 *                 type: string
 *                 example: pendente
 *     responses:
 *       201:
 *         description: Pedido criado.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /pedidos/{id}:
 *   get:
 *     summary: Busca um pedido por ID
 *     tags: [Pedidos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pedido encontrado.
 *       404:
 *         description: Pedido não encontrado.

 *   put:
 *     summary: Atualiza um pedido
 *     tags: [Pedidos]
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
 *               cliente_id:
 *                 type: integer
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Pedido atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um pedido
 *     tags: [Pedidos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pedido deletado.
 *       404:
 *         description: Pedido não encontrado.
 */

import { Router } from "express";
import * as pedidoController from "../controllers/pedidoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, pedidoController.getAllPedidos);
router.get("/:id", authMiddleware, pedidoController.getPedidoById);
router.post("/", authMiddleware, pedidoController.createPedido);
router.put("/:id", authMiddleware, pedidoController.updatePedido);
router.delete("/:id", authMiddleware, pedidoController.deletePedido);

export default router;
