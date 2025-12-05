/**
 * @swagger
 * tags:
 *   name: Pagamentos
 *   description: Gerenciamento de pagamentos dos pedidos
 */

/**
 * @swagger
 * /pagamentos:
 *   get:
 *     summary: Lista todos os pagamentos
 *     tags: [Pagamentos]
 *     security: [bearerAuth: []]
 *     responses:
 *       200:
 *         description: Lista de pagamentos retornada.
 *       500:
 *         description: Erro no servidor.
 *
 *   post:
 *     summary: Registra um novo pagamento
 *     tags: [Pagamentos]
 *     security: [bearerAuth: []]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pedido_id
 *               - valor
 *               - forma_pagamento
 *               - status_pagamento
 *             properties:
 *               pedido_id:
 *                 type: integer
 *               valor:
 *                 type: number
 *                 format: float
 *               forma_pagamento:
 *                 type: string
 *                 example: 'Cartão de Crédito'
 *               status_pagamento:
 *                 type: string
 *                 example: 'pago'
 *     responses:
 *       201:
 *         description: Pagamento registrado.
 *       400:
 *         description: Erro na criação.
 */

/**
 * @swagger
 * /pagamentos/{id}:
 *   get:
 *     summary: Busca um pagamento por ID
 *     tags: [Pagamentos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pagamento encontrado.
 *       404:
 *         description: Pagamento não encontrado.

 *   put:
 *     summary: Atualiza um pagamento
 *     tags: [Pagamentos]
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
 *               valor:
 *                 type: number
 *                 format: float
 *               forma_pagamento:
 *                 type: string
 *               status_pagamento:
 *                 type: string
 *     responses:
 *       200:
 *         description: Pagamento atualizado.
 *       400:
 *         description: Erro na atualização.

 *   delete:
 *     summary: Deleta um pagamento
 *     tags: [Pagamentos]
 *     security: [bearerAuth: []]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pagamento deletado.
 *       404:
 *         description: Pagamento não encontrado.
 */

import { Router } from "express";
import * as pagamentoController from "../controllers/pagamentoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

// Rotas protegidas por autenticação
router.get("/", authMiddleware, pagamentoController.getAllPagamentos);
router.get("/:id", authMiddleware, pagamentoController.getPagamentoById);
router.post("/", authMiddleware, pagamentoController.createPagamento);
router.put("/:id", authMiddleware, pagamentoController.updatePagamento);
router.delete("/:id", authMiddleware, pagamentoController.deletePagamento);

export default router;
